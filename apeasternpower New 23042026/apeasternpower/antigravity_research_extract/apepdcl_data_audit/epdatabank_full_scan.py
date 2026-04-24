import json
import urllib.request
import urllib.parse
import os
import sys
import time
from datetime import datetime

# CONFIG
HOST = '10.150.19.153'
USER = 'apepdcl_supp1'
PASS = 'bluecurve72'
BASE_URL = f"http://{HOST}:8123/"
DATABASE = 'epdatabank'
REPORTS_DIR = 'reports'
SAMPLE_THRESHOLD = 2_000_000   # Lower threshold for deep scan stability
SAMPLE_RATE = 0.01

def q(sql, label='', retries=2):
    url = BASE_URL + '?query=' + urllib.parse.quote(sql + ' FORMAT JSON')
    req = urllib.request.Request(url, headers={'X-ClickHouse-User': USER, 'X-ClickHouse-Key': PASS})
    for attempt in range(retries + 1):
        try:
            # Increased timeout to 300s for very large tables
            resp = urllib.request.urlopen(req, timeout=300)
            return json.loads(resp.read().decode('utf-8')).get('data', [])
        except Exception as e:
            if attempt < retries:
                time.sleep(2)  # Short backoff
                continue
            if label: print(f"  [ERR] {label} (Attempt {attempt+1}): {str(e)[:100]}")
            return []

def progress(msg):
    print(f"[{datetime.now().strftime('%H:%M:%S')}] {msg}", flush=True)

def detect_date_col(schema):
    patterns = ['date', 'dt', 'time', 'ts', 'occ_ts', 'entry_ts', 'logdate']
    # Prioritize actual Date types
    for col in schema:
        t = col.get('type', '')
        if 'Date' in t or 'DateTime' in t: return col['name']
    for col in schema:
        n = col.get('name', '').lower()
        if any(p in n for p in patterns): return col['name']
    return None

def main():
    os.makedirs(REPORTS_DIR, exist_ok=True)
    progress(f"Starting REFINED DEEP AUDIT of {DATABASE}...")

    # Load metadata
    with open('tables.json', 'r') as f:
        all_tables = json.load(f)
    with open('columns.json', 'r') as f:
        all_columns = json.load(f)

    ep_tables = [t for t in all_tables if t['database'] == DATABASE and t['engine'] != 'View']
    # Build column map: tbl_name -> [col_dicts]
    ep_cols_map = {}
    for c in all_columns:
        if c['database'] == DATABASE:
            key = c['table']
            ep_cols_map.setdefault(key, []).append({'name': c['column_name'], 'type': c['type']})

    progress(f"Found {len(ep_tables)} tables in {DATABASE}.")

    report_data = []

    for t in ep_tables:
        tbl = t['table_name']
        fqt = f"`{DATABASE}`.`{tbl}`"
        reported_rows = t.get('total_rows', 0)
        
        # Row count check
        cr = q(f"SELECT count() AS c FROM {fqt}", label=f"Count {tbl}")
        if not cr or cr[0]['c'] is None:
            progress(f"  [SKIP] Skipping {tbl} due to query error.")
            continue
        live_rows = int(cr[0]['c'])

        # Date boundary
        schema = ep_cols_map.get(tbl, [])
        date_col = detect_date_col(schema)
        min_date, max_date = 'N/A', 'N/A'
        if date_col and live_rows > 0:
            dr = q(f"SELECT min(`{date_col}`) AS mn, max(`{date_col}`) AS mx FROM {fqt}", label=f"Dates {tbl}")
            if dr:
                min_date = str(dr[0].get('mn', 'N/A'))
                max_date = str(dr[0].get('mx', 'N/A'))

        # Column Audit
        col_results = []
        if live_rows > 0:
            use_sample = live_rows > SAMPLE_THRESHOLD
            sample_clause = f" SAMPLE {SAMPLE_RATE}" if use_sample else ""
            multiplier = int(1/SAMPLE_RATE) if use_sample else 1
            
            progress(f"  Audit {tbl} ({len(schema)} cols, {live_rows:,} rows){' [SAMPLED]' if use_sample else ''}...")
            
            # Batch column analysis (Smaller batches for stability - 10 cols)
            batch_size = 10
            for i in range(0, len(schema), batch_size):
                batch = schema[i:i+batch_size]
                selects = []
                for col in batch:
                    cname = col['name']
                    ctype = col['type']
                    selects.append(f"countIf(`{cname}` IS NULL) AS `null_{cname}`")
                    if 'String' in ctype:
                        selects.append(f"countIf(`{cname}` = '' OR `{cname}` = 'NULL' OR `{cname}` = 'N/A') AS `empty_{cname}`")
                    if any(x in ctype for x in ['Int', 'Float', 'Decimal', 'UInt']):
                        selects.append(f"countIf(`{cname}` = 0) AS `zero_{cname}`")
                
                if selects:
                    batch_sql = f"SELECT {', '.join(selects)} FROM {fqt}{sample_clause}"
                    br = q(batch_sql, label=f"Batch {i} {tbl}")
                    if br:
                        res = br[0]
                        for col in batch:
                            cname = col['name']
                            nc = int(res.get(f"null_{cname}", 0)) * multiplier
                            ec = int(res.get(f"empty_{cname}", 0)) * multiplier
                            zc = int(res.get(f"zero_{cname}", 0)) * multiplier
                            
                            col_results.append({
                                'column': cname,
                                'type': col['type'],
                                'null_pct': round((nc/live_rows)*100, 2),
                                'empty_pct': round((ec/live_rows)*100, 2),
                                'zero_pct': round((zc/live_rows)*100, 2)
                            })

        report_data.append({
            'table': tbl,
            'engine': t['engine'],
            'live_rows': live_rows,
            'reported_rows': reported_rows,
            'min_date': min_date,
            'max_date': max_date,
            'date_col': date_col,
            'columns': col_results
        })

    # Writing Report
    report_path = os.path.join(REPORTS_DIR, 'epdatabank_deep_audit.md')
    with open(report_path, 'w', encoding='utf-8') as f:
        f.write(f"# Deep Data Audit Report: `epdatabank` Database\n\n")
        f.write(f"Generated: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n\n")
        
        total_missing = sum(max(0, r['reported_rows'] - r['live_rows']) for r in report_data if r['live_rows'] >= 0)
        f.write(f"## Summary Results\n\n")
        f.write(f"- **Total Tables Audited**: {len(report_data)}\n")
        f.write(f"- **Aggregate Row Gap**: {total_missing:,} rows\n")
        f.write(f"- **Total Columns Scanned**: {sum(len(r['columns']) for r in report_data)}\n\n")
        
        f.write("## Table Quality Breakdown\n")
        f.write("> Issues reported where NULL/Empty > 0% or Zeros > 10%\n\n")
        for r in sorted(report_data, key=lambda x: x['live_rows'], reverse=True):
            f.write(f"### `{DATABASE}.{r['table']}`\n\n")
            f.write(f"**Engine**: {r['engine']} | **Live Rows**: {r['live_rows']:,}\n")
            f.write(f"**Date Range**: {r['min_date']} to {r['max_date']} (via `{r['date_col']}`)\n\n")
            
            if r['columns']:
                issues = [c for c in r['columns'] if c['null_pct'] > 0 or c['empty_pct'] > 0 or c['zero_pct'] > 10]
                if issues:
                    f.write("| Column | Type | NULL % | Empty % | Zero % |\n")
                    f.write("|---|---|---|---|---|\n")
                    for c in sorted(issues, key=lambda x: x['null_pct'] + x['empty_pct'], reverse=True):
                        f.write(f"| `{c['column']}` | {c['type']} | {c['null_pct']}% | {c['empty_pct']}% | {c['zero_pct']}% |\n")
                else:
                    f.write("_No significant column gaps detected (100% data presence)._\n")
            f.write("\n---\n\n")

    progress(f"Audit complete. Report generated at {report_path}")

if __name__ == '__main__':
    main()

import json
import urllib.request
import urllib.parse
import os

HOST = '10.150.19.153'
PORT = 8123
USER = 'apepdcl_supp1'
PASS = 'bluecurve72'
BASE_URL = f"http://{HOST}:{PORT}/"

def query_ch(query):
    req = urllib.request.Request(
        BASE_URL + '?query=' + urllib.parse.quote(query + ' FORMAT JSON'),
        headers={'X-ClickHouse-User': USER, 'X-ClickHouse-Key': PASS}
    )
    try:
        response = urllib.request.urlopen(req)
        data = response.read().decode('utf-8')
        return json.loads(data)['data']
    except Exception as e:
        print(f"Error querying CH: {e}")
        return []

def main():
    with open('tables.json', 'r') as f:
        tables = json.load(f)
        
    # Group tables by their base name (e.g. meter_master)
    # ignoring prefix like 'analysis_user', 'pgsql', 'oracle'
    grouped = {}
    for t in tables:
        full_name = t['table_name']
        if '.' in full_name:
            schema, base = full_name.split('.', 1)
        else:
            base = full_name
        
        base = base.lower()
        if base not in grouped:
            grouped[base] = []
        
        grouped[base].append({
            'database': t['database'],
            'full_name': t['table_name'],
            'rows_reported': t['total_rows']
        })

    # Find bases that appear in multiple different engines/schemas and seem important
    important_terms = ['bill', 'meter', 'consumer', 'outage', 'dtr', 'feeder']
    
    candidates = []
    for base, occ in grouped.items():
        if len(occ) > 1 and any(term in base for term in important_terms):
            candidates.append((base, occ))
    
    # We will pick a few to do live COUNT(*) queries and compare
    # limiting to top 5 most common across systems
    candidates = sorted(candidates, key=lambda x: len(x[1]), reverse=True)
    
    with open('cross_db_mismatch.md', 'w', encoding='utf-8') as out:
        out.write("# Cross-Database Data Mismatch Report\\n\\n")
        out.write("This report validates the synchronization between native ClickHouse storages and their source Postgres/Oracle counterparts by physically running aggregate queries.\\n\\n")
        
        out.write("## Entity Record Count Mismatches\\n\\n")
        out.write("| Entity Base | Environment / Table | Reported Size | Live COUNT(*) | Discrepancy Status |\\n")
        out.write("|-------------|---------------------|---------------|---------------|--------------------|\\n")

        for base, occ in candidates[:8]:
            max_count = 0
            live_counts = []
            
            for table_info in occ:
                # Run live count
                q = f"SELECT count() as c FROM `{table_info['database']}`.`{table_info['full_name']}`"
                res = query_ch(q)
                if res and 'c' in res[0]:
                    live = int(res[0]['c'])
                else:
                    live = -1
                    
                live_counts.append((table_info, live))
                if live > max_count:
                    max_count = live
                    
            for table_info, live in live_counts:
                reported = table_info['rows_reported']
                if reported is None: reported = 0
                
                status = "✅ Synced"
                if live == -1: status = "❌ Error"
                elif max_count > 0 and live < max_count: 
                    diff = max_count - live
                    status = f"⚠️ Missing {diff:,} rows"
                
                out.write(f"| `{base}` | `{table_info['database']}.{table_info['full_name']}` | {reported:,} | {live:,} | {status} |\\n")

if __name__ == '__main__':
    main()

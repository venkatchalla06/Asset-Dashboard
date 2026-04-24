import json
import urllib.request
import urllib.parse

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
        print(f"Error executing: {query}\\nException: {e}")
        return []

def analyze(table, db_type, date_col):
    q = f"SELECT count() as total_rows, max({date_col}) as max_date, min({date_col}) as min_date FROM {table}"
    res = query_ch(q)
    
    # Also find distribution by Year if possible.
    # A generic ISO year extraction using substr if it's standard format.
    # We will try a simple GROUP BY on year if extract(YEAR from date) works.
    try:
        q_year = f"SELECT toYear({date_col}) as yr, count() as c FROM {table} GROUP BY yr ORDER BY yr"
        year_dist = query_ch(q_year)
    except:
        year_dist = []
        
    return res, year_dist

def main():
    source = "epdatabank.oracle.ltbill_details_t"
    target = "clickhouse.`COMMON_MASTER.LTBILL_DETAILS_T`"
    date_col = "BLISSUE_DT"
    
    print("Analyzing Source...")
    src_stats, src_yd = analyze(source, "oracle", date_col)
    
    print("Analyzing Target...")
    tgt_stats, tgt_yd = analyze(target, "clickhouse", date_col)
    
    with open('missing_data_investigation.md', 'w', encoding='utf-8') as f:
        f.write("# Data Attrition Investigation\\n\\n")
        f.write("To take corrective action on the missing data, we need to understand the structural boundaries (Timeframes and Partitions) where the data was truncated during ETL ingestion.\\n\\n")
        
        f.write("## 1. High-Level Boundary Check\\n")
        f.write("| Environment | Table | Total Rows | Earliest Record | Latest Record |\\n")
        f.write("|-------------|-------|------------|-----------------|---------------|\\n")
        
        if src_stats:
            row = src_stats[0]
            f.write(f"| **Source (Oracle)** | `epdatabank.oracle.ltbill_details_t` | {int(row.get('total_rows', 0)):,} | {row.get('min_date')} | {row.get('max_date')} |\\n")
        if tgt_stats:
            row = tgt_stats[0]
            f.write(f"| **Analytics (Native)** | `clickhouse.COMMON_MASTER.LTBILL_DETAILS_T` | {int(row.get('total_rows', 0)):,} | {row.get('min_date')} | {row.get('max_date')} |\\n")
            
        f.write("\\n## 2. Yearly Distribution Comparison\\n")
        f.write("This shows the volumetric drop-off year over year.\\n\\n")
        f.write("| Year | Source (Oracle) | Analytics (Native) | Sync Status |\\n")
        f.write("|------|----------------|--------------------|-------------|\\n")
        
        # Merge yearly stats
        years = {}
        for row in src_yd:
            if row.get('yr'):
                years[str(row['yr'])] = {'src': int(row['c']), 'tgt': 0}
        for row in tgt_yd:
            if row.get('yr'):
                y = str(row['yr'])
                if y not in years: years[y] = {'src': 0, 'tgt': 0}
                years[y]['tgt'] = int(row['c'])
                
        for y in sorted(years.keys()):
            src_c = years[y]['src']
            tgt_c = years[y]['tgt']
            status = "✅ Sync" if src_c == tgt_c and src_c > 0 else (f"⚠️ Missing {src_c - tgt_c:,}" if src_c > tgt_c else "❌ Desync")
            f.write(f"| {y} | {src_c:,} | {tgt_c:,} | {status} |\\n")

if __name__ == '__main__':
    main()

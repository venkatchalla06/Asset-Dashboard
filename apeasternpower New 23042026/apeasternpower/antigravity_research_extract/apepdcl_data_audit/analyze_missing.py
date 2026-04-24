import json
import urllib.request
import urllib.parse
from datetime import datetime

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

def main():
    # Let's inspect ltbill_details_t
    source = "epdatabank.oracle.ltbill_details_t"
    target = "clickhouse.`COMMON_MASTER.LTBILL_DETAILS_T`"
    
    # 1. Get the columns for the table
    schema = query_ch(f"DESCRIBE {target}")
    if not schema:
        print("Failed to get schema")
        return
        
    date_col = None
    for row in schema:
        if 'Date' in row['type'] or 'Time' in row['type'] or 'dt' in row['name'].lower() or 'month' in row['name'].lower() or 'year' in row['name'].lower():
            if 'date' in row['name'].lower() or 'dt' in row['name'].lower() or 'yr' in row['name'].lower() or 'mon' in row['name'].lower():
                date_col = row['name']
                break
                
    if not date_col:
        # Fallback to a sample row to guess or just use first string col
        date_col = "BILL_DT" # typical
        
    print(f"Identified likely time column: {date_col}")
    
    # Check max and min dates for both
    # We will use YEAR() if it's a date or substring if it's string.
    # To be safe, just group by the substring(toString(col), 1, 4) to get year broadly.
    
    q_src = f"SELECT count() as c, substring(toString({date_col}), 1, 7) as yyyy_mm FROM {source} GROUP BY yyyy_mm ORDER BY yyyy_mm DESC LIMIT 20"
    q_tgt = f"SELECT count() as c, substring(toString({date_col}), 1, 7) as yyyy_mm FROM {target} GROUP BY yyyy_mm ORDER BY yyyy_mm DESC LIMIT 20"
    
    print("Querying Source...")
    src_dist = query_ch(q_src)
    print("Querying Target...")
    tgt_dist = query_ch(q_tgt)
    
    with open('missing_data_investigation.md', 'w') as f:
        f.write("# Missing Data Investigation: `ltbill_details_t`\\n\\n")
        f.write(f"Analyzed Time Column: `{date_col}`\\n\\n")
        
        f.write("### Oracle Source Distribution (Top 20 Recent)\\n")
        f.write("| Month | Record Count |\\n|---|---|\\n")
        for row in src_dist:
            f.write(f"| {row.get('yyyy_mm')} | {int(row.get('c')):,.0f} |\\n")
            
        f.write("\\n### ClickHouse Native Distribution (Top 20 Recent)\\n")
        f.write("| Month | Record Count |\\n|---|---|\\n")
        for row in tgt_dist:
            f.write(f"| {row.get('yyyy_mm')} | {int(row.get('c')):,.0f} |\\n")

if __name__ == '__main__':
    main()

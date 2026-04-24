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
        print(f"Error querying CH: {e}")
        return []

def check_nulls(db, table, limit_rows=100000):
    # Getting schema
    schema = query_ch(f"DESCRIBE {db}.{table}")
    if not schema: return []
    
    null_stats = []
    for col in schema:
        # only check int/float/string/nullable
        ctype = col['type']
        cname = col['name']
        if 'Nullable' in ctype or 'String' in ctype:
            q = f"SELECT count() as c FROM `{db}`.`{table}` WHERE `{cname}` IS NULL OR `{cname}` = ''"
            res = query_ch(q)
            c = int(res[0]['c']) if res else 0
            if c > 0:
                null_stats.append({'column': cname, 'empty_or_null_count': c})
    return null_stats

def main():
    report = []
    # Test a few tables
    tables_to_test = [
        ('epdatabank', 'oracle.ltbill_details_t'),
        ('coe_analytics', 'analysis_user.meter_master'),
        ('coe_analytics', 'analysis_user.outages')
    ]
    
    for db, table in tables_to_test:
        print(f"Checking nulls for {db}.{table}...")
        ns = check_nulls(db, table)
        report.append({'db': db, 'table': table, 'nulls': ns})
        
    with open('data_quality.json', 'w') as f:
        json.dump(report, f, indent=2)

if __name__ == '__main__':
    main()

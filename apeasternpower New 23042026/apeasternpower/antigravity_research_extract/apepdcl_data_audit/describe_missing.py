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

def main():
    print("Describing tables...")
    schema_source = query_ch("DESCRIBE epdatabank.oracle.ltbill_details_t")
    schema_target = query_ch("DESCRIBE clickhouse.COMMON_MASTER.LTBILL_DETAILS_T")
    
    with open('schema_source.json', 'w') as f:
        json.dump(schema_source, f, indent=2)
    with open('schema_target.json', 'w') as f:
        json.dump(schema_target, f, indent=2)
        
    print("Done")

if __name__ == '__main__':
    main()

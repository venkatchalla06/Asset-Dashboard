import urllib.request
import urllib.parse
import json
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
    print("Extracting Databases...")
    dbs = query_ch("SELECT name, engine FROM system.databases")
    with open('dbs.json', 'w') as f:
        json.dump(dbs, f, indent=2)

    print("Extracting Tables (excluding system/information_schema)...")
    tables = query_ch("""
        SELECT database, name as table_name, engine, total_rows, total_bytes 
        FROM system.tables 
        WHERE database NOT IN ('system', 'information_schema', 'INFORMATION_SCHEMA')
    """)
    with open('tables.json', 'w') as f:
        json.dump(tables, f, indent=2)
        
    print("Extracting Columns...")
    columns = query_ch("""
        SELECT database, table, name as column_name, type, default_expression, is_in_primary_key 
        FROM system.columns 
        WHERE database NOT IN ('system', 'information_schema', 'INFORMATION_SCHEMA')
    """)
    with open('columns.json', 'w') as f:
        json.dump(columns, f, indent=2)

    print("Extracting PostgreSQL mappings (if any)...")
    # Some engines might be PostgreSQL, let's identify them or check if there are External dictionaries
    dicts = query_ch("SELECT database, name, type, source FROM system.dictionaries")
    with open('dictionaries.json', 'w') as f:
        json.dump(dicts, f, indent=2)

if __name__ == "__main__":
    main()

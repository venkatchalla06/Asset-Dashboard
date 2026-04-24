import json

def main():
    with open('tables.json', 'r') as f:
        tables = json.load(f)
        
    summary = {}
    for t in tables:
        db = t['database']
        engine = t['engine']
        rows = t['total_rows'] or 0
        bytes_ = t['total_bytes'] or 0
        
        if db not in summary:
            summary[db] = {'tables': 0, 'engines': set(), 'total_rows': 0, 'total_bytes': 0}
            
        summary[db]['tables'] += 1
        summary[db]['engines'].add(engine)
        summary[db]['total_rows'] += rows
        summary[db]['total_bytes'] += bytes_

    with open('db_inventory_summary.md', 'w') as out:
        out.write("# Database Inventory Summary\\n\\n")
        out.write("| Database | Table Count | Primary Engines | Total Rows | Total Size (GB) |\\n")
        out.write("|----------|-------------|-----------------|------------|-----------------|\\n")
        
        for db, stats in sorted(summary.items()):
            size_gb = stats['total_bytes'] / (1024**3)
            engines = ", ".join(sorted(list(stats['engines'])))
            out.write(f"| {db} | {stats['tables']} | {engines} | {stats['total_rows']:,} | {size_gb:.2f} |\\n")

        # Now top 10 largest tables
        out.write("\\n## Top 10 Largest Tables\\n\\n")
        sorted_tables = sorted(tables, key=lambda x: x.get('total_bytes') or 0, reverse=True)[:10]
        out.write("| Database | Table | Engine | Rows | Size (GB) |\\n")
        out.write("|----------|-------|--------|------|-----------|\\n")
        for t in sorted_tables:
            size_gb = (t.get('total_bytes') or 0) / (1024**3)
            rows = t.get('total_rows') or 0
            out.write(f"| {t['database']} | {t['table_name']} | {t['engine']} | {rows:,} | {size_gb:.2f} |\\n")

if __name__ == '__main__':
    main()

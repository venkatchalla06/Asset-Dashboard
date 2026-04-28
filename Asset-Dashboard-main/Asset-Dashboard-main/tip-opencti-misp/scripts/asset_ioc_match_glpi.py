#!/usr/bin/env python3
"""
Cross-reference GLPI asset inventory against OpenCTI active IOCs and CISA KEV vulnerabilities.
Input: GLPI CSV with columns [hostname, ip, software, cve]
Output: CSV report with matched IOC and KEV exposure.
"""
import argparse
from typing import Dict, Set

import pandas as pd
import yaml
from pycti import OpenCTIApiClient


def load_config(path):
    with open(path, "r", encoding="utf-8") as f:
        return yaml.safe_load(f)


def get_opencti_ioc_sets(api: OpenCTIApiClient) -> Dict[str, Set[str]]:
    indicators = api.indicator.list(first=4000, withPagination=False)
    ips, domains, cves = set(), set(), set()
    for i in indicators:
        patt = (i.get("pattern") or "").lower()
        score = i.get("x_opencti_score") or 0
        if score < 50:
            continue
        if "ipv4-addr:value" in patt and "'" in patt:
            ips.add(patt.split("'")[1])
        if "domain-name:value" in patt and "'" in patt:
            domains.add(patt.split("'")[1])
        if "cve-" in patt:
            for token in patt.replace(")", " ").replace("(", " ").replace("'", " ").split():
                if token.startswith("cve-"):
                    cves.add(token.upper())
    return {"ips": ips, "domains": domains, "cves": cves}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--config", default="config.yaml")
    parser.add_argument("--input", default=None, help="GLPI CSV path")
    parser.add_argument("--output", default="asset_ioc_match_report.csv")
    args = parser.parse_args()

    cfg = load_config(args.config)
    glpi_csv = args.input or cfg["glpi"]["inventory_csv"]

    api = OpenCTIApiClient(cfg["opencti"]["url"], cfg["opencti"]["token"])
    sets = get_opencti_ioc_sets(api)

    df = pd.read_csv(glpi_csv)
    df.columns = [c.strip().lower() for c in df.columns]

    def classify_boundary(hostname):
        h = str(hostname or "").lower()
        return "OUT" if ("dmz" in h or "public" in h) else "IN"

    rows = []
    for _, r in df.iterrows():
        host = str(r.get("hostname", ""))
        ip = str(r.get("ip", ""))
        software = str(r.get("software", ""))
        cve = str(r.get("cve", "")).upper().strip()

        ioc_match = ip in sets["ips"] or host.lower() in sets["domains"]
        cve_match = cve in sets["cves"] if cve and cve != "NAN" else False

        if ioc_match or cve_match:
            rows.append({
                "hostname": host,
                "ip": ip,
                "software": software,
                "boundary": classify_boundary(host),
                "ioc_match": ioc_match,
                "kev_cve_match": cve_match,
                "matched_cve": cve if cve_match else "",
                "recommended_action": "Immediate triage and isolate if malicious IOC confirmed",
            })

    out_df = pd.DataFrame(rows)
    out_df.to_csv(args.output, index=False)
    print(f"Report generated: {args.output} (rows={len(out_df)})")


if __name__ == "__main__":
    main()

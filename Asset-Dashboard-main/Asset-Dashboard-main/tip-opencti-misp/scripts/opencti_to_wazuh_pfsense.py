#!/usr/bin/env python3
"""
Daily integration job:
1) Pull active malicious IP/domain IOCs from OpenCTI
2) Push IOC lists to Wazuh active-response list
3) Push IOC lists to pfSense alias for block action
4) Send daily top-5 IOC threat briefing email
"""
import argparse
import json
import smtplib
from email.mime.text import MIMEText

import requests
import yaml
from pycti import OpenCTIApiClient


def load_config(path):
    with open(path, "r", encoding="utf-8") as f:
        return yaml.safe_load(f)


def fetch_active_iocs(api: OpenCTIApiClient, limit=2000):
    indicators = api.indicator.list(first=limit, orderBy="updated_at", orderMode="desc", withPagination=False)
    ips, domains = [], []
    for ioc in indicators:
        patt = (ioc.get("pattern") or "").lower()
        score = ioc.get("x_opencti_score") or 0
        if score < 50:
            continue
        if "ipv4-addr:value" in patt:
            val = patt.split("'")[1] if "'" in patt else None
            if val:
                ips.append(val)
        if "domain-name:value" in patt:
            val = patt.split("'")[1] if "'" in patt else None
            if val:
                domains.append(val)
    return sorted(set(ips)), sorted(set(domains))


def update_wazuh_list(cfg, ips, domains):
    payload = {
        "name": cfg["target_list_name"],
        "items": [{"type": "ip", "value": x} for x in ips] + [{"type": "domain", "value": x} for x in domains],
    }
    resp = requests.put(
        f"{cfg['api_url'].rstrip('/')}/lists/{cfg['target_list_name']}",
        auth=(cfg["username"], cfg["password"]),
        json=payload,
        verify=cfg.get("verify_ssl", True),
        timeout=60,
    )
    resp.raise_for_status()
    return resp.json()


def update_pfsense_alias(cfg, ips, domains):
    alias_payload = {
        "name": cfg["alias_name"],
        "type": "network",
        "address": "\n".join(ips + domains),
        "descr": "IOC blocklist from OpenCTI TIP",
    }
    resp = requests.post(
        cfg["alias_update_url"],
        headers={"Authorization": f"Bearer {cfg['api_key']}"},
        json=alias_payload,
        verify=cfg.get("verify_ssl", True),
        timeout=60,
    )
    resp.raise_for_status()
    return resp.json()


def send_briefing_email(cfg, ips, domains):
    top_iocs = (ips[:3] + domains[:2])[:5]
    body = (
        "Daily Threat Briefing (TIP)\n\n"
        f"Total active malicious IPs: {len(ips)}\n"
        f"Total active malicious domains: {len(domains)}\n\n"
        "Top 5 IOCs:\n- " + "\n- ".join(top_iocs if top_iocs else ["No IOC today"])
    )
    msg = MIMEText(body)
    msg["Subject"] = "Discom TIP Daily Threat Briefing"
    msg["From"] = cfg["from_addr"]
    msg["To"] = ", ".join(cfg["to_addrs"])

    with smtplib.SMTP(cfg["smtp_host"], int(cfg["smtp_port"])) as smtp:
        smtp.starttls()
        smtp.login(cfg["smtp_user"], cfg["smtp_password"])
        smtp.sendmail(cfg["from_addr"], cfg["to_addrs"], msg.as_string())


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--config", default="config.yaml", help="YAML config path")
    args = parser.parse_args()

    cfg = load_config(args.config)
    api = OpenCTIApiClient(cfg["opencti"]["url"], cfg["opencti"]["token"])

    ips, domains = fetch_active_iocs(api)
    wz_result = update_wazuh_list(cfg["wazuh"], ips, domains)
    pf_result = update_pfsense_alias(cfg["pfsense"], ips, domains)
    send_briefing_email(cfg["email"], ips, domains)

    print(json.dumps({
        "status": "ok",
        "ips": len(ips),
        "domains": len(domains),
        "wazuh_result": wz_result,
        "pfsense_result": pf_result,
    }, indent=2))


if __name__ == "__main__":
    main()

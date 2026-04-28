# Threat Intelligence Platform (OpenCTI + MISP) for Discom CSOC

Deployable TIP stack for Indian electricity utility use-cases:
- IOC management and enrichment
- Threat actor tracking focused on power/ICS
- CISA KEV and CVE context
- MITRE ATT&CK Enterprise + ICS coverage
- Wazuh/pfSense integration scripts
- GLPI asset IOC/KEV cross-matching

## 1) Prerequisites (Ubuntu 22.04)

```bash
sudo apt update
sudo apt install -y docker.io docker-compose-plugin python3 python3-pip
sudo systemctl enable --now docker
```

Set vm.max_map_count for Elasticsearch:

```bash
echo "vm.max_map_count=262144" | sudo tee -a /etc/sysctl.conf
sudo sysctl -p
```

## 2) Deploy stack

```bash
cd tip-opencti-misp
cp .env.example .env
# edit .env with real tokens/passwords
docker compose up -d
```

Services:
- OpenCTI: `http://<server>:8080`
- RabbitMQ UI: `http://<server>:15672`
- Elasticsearch: `http://<server>:9200`
- MinIO console: `http://<server>:9001`
- MISP: `https://<server>:8443`

## 3) Connectors and feeds

MISP feed mapping and manual NCIIPC import format:
- `connectors/misp/feeds.yaml`
- `connectors/misp/nciipc_import_template.json`

OpenCTI connector config references:
- `connectors/opencti/connector-misp.yml`
- `connectors/opencti/connector-cisa-kev.yml`
- `connectors/opencti/connector-mitre.yml`
- `connectors/opencti/connector-nvd.yml`

## 4) Threat actor profile import

Use OpenCTI import UI (Data > Import) with:
- `data/actors/custom-threat-actors.stix.json`

Contains:
- APT41 / Winnti
- Sandworm
- RedEcho
- Volt Typhoon
- Lazarus Group

## 5) Dashboard template

Use JSON blueprint in:
- `dashboard/opencti-dashboard.json`

Widgets included:
- IOC count by type
- ATT&CK ICS heatmap
- Threat actor timeline (90d)
- KEV matches
- Feed health status

## 6) Wazuh + pfSense automation script

```bash
cd scripts
pip3 install -r requirements.txt
cp config.example.yaml config.yaml
# edit config.yaml
python3 opencti_to_wazuh_pfsense.py --config config.yaml
```

Suggested cron (daily at 06:00 IST):

```bash
0 6 * * * /usr/bin/python3 /opt/tip-opencti-misp/scripts/opencti_to_wazuh_pfsense.py --config /opt/tip-opencti-misp/scripts/config.yaml >> /var/log/tip_daily.log 2>&1
```

## 7) GLPI asset matching script

Input CSV expected fields:
- `hostname`
- `ip`
- `software`
- `cve` (optional)

Run:

```bash
python3 asset_ioc_match_glpi.py --config config.yaml --input ./glpi_assets.csv --output ./asset_ioc_match_report.csv
```

Output:
- `asset_ioc_match_report.csv`
- identifies assets matching active IOC and/or KEV-linked CVEs.

require('dotenv').config();
const path = require('path');
const XLSX = require('xlsx');
const connectDB = require('./config/db');
const { pool } = require('./config/db');

const fileArg = process.argv[2];
if (!fileArg) {
  console.error('Usage: node src/importNessusFindings.js "<absolute-path-to-nessus-xlsx>"');
  process.exit(1);
}

const dryRun = process.argv.includes('--dry-run');
const replace = process.argv.includes('--replace');
const workbookPath = path.resolve(fileArg);

const normalizeText = (v) => (v == null ? '' : String(v).trim());
const normalizeKey = (k) => normalizeText(k).toLowerCase().replace(/[^a-z0-9]+/g, '');

const headerAliases = {
  pluginId: ['pluginid', 'plugin id', 'qid'],
  pluginName: ['pluginname', 'plugin name', 'vulnerability', 'findingname', 'name'],
  severity: ['severity', 'risk', 'riskfactor', 'threat'],
  cve: ['cve', 'cveid', 'cves'],
  cvssScore: ['cvss', 'cvssscore', 'cvssv3', 'cvssbasescore'],
  status: ['status', 'state', 'findingstatus'],
  hostIp: ['host', 'ip', 'ipaddress', 'hostip', 'assetip'],
  hostName: ['hostname', 'host name', 'dnsname', 'assetname'],
  port: ['port', 'serviceport'],
  protocol: ['protocol', 'proto'],
  firstSeen: ['firstseen', 'firstfound', 'discovered', 'published'],
  lastSeen: ['lastseen', 'lastfound', 'modified'],
  solution: ['solution', 'fix', 'remediation'],
  synopsis: ['synopsis', 'title', 'summary'],
  description: ['description', 'details'],
};

const pickValue = (row, logicalName) => {
  const aliases = headerAliases[logicalName] || [];
  const entries = Object.entries(row);
  for (const [key, value] of entries) {
    const keyNorm = normalizeKey(key);
    for (const alias of aliases) {
      if (keyNorm === normalizeKey(alias)) return value;
    }
  }
  return null;
};

const parseSeverity = (raw) => {
  const text = normalizeText(raw).toLowerCase();
  if (!text) return 'Low';
  if (text.includes('critical') || text === '4') return 'Critical';
  if (text.includes('high') || text === '3') return 'High';
  if (text.includes('medium') || text === '2') return 'Medium';
  if (text.includes('low') || text === '1') return 'Low';
  if (text.includes('info') || text === '0') return 'Info';
  return 'Low';
};

const parseStatus = (raw) => {
  const text = normalizeText(raw).toLowerCase();
  if (!text) return 'Open';
  if (text.includes('closed') || text.includes('fixed') || text.includes('resolved')) return 'Closed';
  if (text.includes('accepted') || text.includes('risk accepted')) return 'Risk Accepted';
  if (text.includes('reopen')) return 'Reopened';
  return 'Open';
};

const parseNumber = (v) => {
  if (v == null || v === '') return null;
  const n = Number(String(v).replace(/[^\d.]+/g, ''));
  return Number.isFinite(n) ? n : null;
};

const parseDate = (v) => {
  const text = normalizeText(v);
  if (!text) return null;
  const date = new Date(text);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
};

const looksLikeIp = (v) => /^(\d{1,3}\.){3}\d{1,3}$/.test(normalizeText(v));

const run = async () => {
  await connectDB();
  const workbook = XLSX.readFile(workbookPath, { cellDates: true });

  const findings = [];
  for (const sheetName of workbook.SheetNames) {
    const rows = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { defval: null, raw: false });
    for (const row of rows) {
      const hostIp = normalizeText(pickValue(row, 'hostIp'));
      const pluginName = normalizeText(pickValue(row, 'pluginName'));
      if (!hostIp || !looksLikeIp(hostIp) || !pluginName) continue;

      const finding = {
        source: 'nessus',
        pluginId: normalizeText(pickValue(row, 'pluginId')) || null,
        pluginName,
        severity: parseSeverity(pickValue(row, 'severity')),
        cve: normalizeText(pickValue(row, 'cve')) || null,
        cvssScore: parseNumber(pickValue(row, 'cvssScore')),
        status: parseStatus(pickValue(row, 'status')),
        hostIp,
        hostName: normalizeText(pickValue(row, 'hostName')) || null,
        port: normalizeText(pickValue(row, 'port')) || null,
        protocol: normalizeText(pickValue(row, 'protocol')) || null,
        firstSeen: parseDate(pickValue(row, 'firstSeen')),
        lastSeen: parseDate(pickValue(row, 'lastSeen')),
        solution: normalizeText(pickValue(row, 'solution')) || null,
        synopsis: normalizeText(pickValue(row, 'synopsis')) || null,
        description: normalizeText(pickValue(row, 'description')) || null,
        raw: row,
      };
      findings.push(finding);
    }
  }

  if (dryRun) {
    const openFindings = findings.filter((f) => f.status !== 'Closed').length;
    console.log(`DRY RUN: Parsed Nessus findings: ${findings.length}`);
    console.log(`DRY RUN: Open findings: ${openFindings}`);
    return;
  }

  if (replace) {
    await pool.query("DELETE FROM vulnerability_findings WHERE source = 'nessus'");
  }

  let inserted = 0;
  for (const finding of findings) {
    await pool.query(
      `INSERT INTO vulnerability_findings (
        source, plugin_id, plugin_name, severity, cve, cvss_score, status,
        host_ip, host_name, port, protocol, first_seen, last_seen, solution, synopsis, description, data
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17::jsonb
      )`,
      [
        finding.source, finding.pluginId, finding.pluginName, finding.severity, finding.cve, finding.cvssScore, finding.status,
        finding.hostIp, finding.hostName, finding.port, finding.protocol, finding.firstSeen, finding.lastSeen, finding.solution, finding.synopsis, finding.description, JSON.stringify(finding.raw),
      ]
    );
    inserted++;
  }

  console.log(`Imported Nessus findings: ${inserted}`);
  if (replace) console.log('Old Nessus findings were replaced');
};

run()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Nessus import failed:', err.message);
    process.exit(1);
  });

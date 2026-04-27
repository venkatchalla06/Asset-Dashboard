const https = require('https');

const { query } = require('../db/db_client');
const { upsertIocs } = require('../services/ioc_deduplicator');

const URLHAUS_CSV_URL =
  process.env.URLHAUS_CSV_URL || 'https://urlhaus.abuse.ch/downloads/csv_online/';
const FEODO_CSV_URL =
  process.env.FEODO_CSV_URL || 'https://feodotracker.abuse.ch/downloads/ipblocklist_recommended.csv';
const THREATFOX_API_URL =
  process.env.THREATFOX_API_URL || 'https://threatfox-api.abuse.ch/api/v1/';

const requestText = (url, method = 'GET', body = null) =>
  new Promise((resolve, reject) => {
    const target = new URL(url);
    const payload = body ? JSON.stringify(body) : null;
    const req = https.request(
      {
        method,
        hostname: target.hostname,
        port: target.port || 443,
        path: `${target.pathname}${target.search}`,
        timeout: 30000,
        headers: {
          Accept: 'application/json,text/plain,*/*',
          'Content-Type': 'application/json',
          ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {}),
          'User-Agent': 'apepdcl-threat-intel/1.0',
        },
      },
      (res) => {
        let txt = '';
        res.on('data', (chunk) => {
          txt += chunk;
        });
        res.on('end', () => {
          if (res.statusCode < 200 || res.statusCode >= 300) {
            return reject(new Error(`HTTP ${res.statusCode}: ${txt.slice(0, 200)}`));
          }
          return resolve(txt);
        });
      }
    );
    req.on('timeout', () => req.destroy(new Error(`Timeout calling ${url}`)));
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });

const parseCsvRows = (text) =>
  text
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((line) =>
      line
        .replace(/^"|"$/g, '')
        .split('","')
        .map((x) => x.trim().replace(/^"|"$/g, ''))
    );

const fetchUrlhaus = async () => {
  const csv = await requestText(URLHAUS_CSV_URL);
  const rows = parseCsvRows(csv);
  // Columns: id,dateadded,url,url_status,last_online,threat,tags,urlhaus_link,reporter
  return rows
    .filter((r) => r.length >= 7 && /^https?:\/\//i.test(r[2]))
    .map((r) => ({
      type: 'url',
      value: r[2],
      malware_family: r[5] || null,
      tags: (r[6] || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      confidence: 60,
      first_seen: r[1] || null,
      last_seen: r[4] || null,
      source: 'urlhaus',
      metadata: { url_status: r[3], reporter: r[8] || null },
    }));
};

const fetchFeodo = async () => {
  const csv = await requestText(FEODO_CSV_URL);
  const rows = parseCsvRows(csv);
  // Columns: first_seen_utc,dst_ip,dst_port,c2_status,last_online,malware
  return rows
    .filter((r) => r.length >= 6 && /^(\d{1,3}\.){3}\d{1,3}$/.test(r[1]))
    .map((r) => ({
      type: 'ip',
      value: r[1],
      malware_family: r[5] || null,
      tags: ['botnet', 'c2'],
      confidence: 75,
      first_seen: r[0] || null,
      last_seen: r[4] || null,
      source: 'feodo',
      metadata: { port: r[2], status: r[3] },
    }));
};

const fetchThreatfox = async () => {
  const responseText = await requestText(THREATFOX_API_URL, 'POST', {
    query: 'get_iocs',
    days: 7,
  });
  let payload = {};
  try {
    payload = JSON.parse(responseText);
  } catch {
    payload = {};
  }
  const rows = Array.isArray(payload?.data) ? payload.data : [];
  return rows
    .map((r) => ({
      type: r.ioc_type === 'ip:port' ? 'ip' : r.ioc_type === 'url' ? 'url' : 'domain',
      value: String(r.ioc || '').split(':')[0],
      malware_family: r.malware || null,
      threat_actor: r.threat_type_desc || null,
      tags: [r.threat_type, r.malware].filter(Boolean),
      confidence: 70,
      first_seen: r.first_seen || null,
      last_seen: r.last_seen || null,
      source: 'threatfox',
      metadata: {
        ioc_id: r.id || null,
        confidence_level: r.confidence_level || null,
        reference: r.reference || null,
      },
    }))
    .filter((r) => r.value);
};

const runAbuseChCollector = async () => {
  const startedAt = Date.now();
  const sourceName = 'abuse_ch';
  let all = [];
  let status = 'success';
  let errorMessage = null;
  let totalAdded = 0;
  let totalUpdated = 0;

  try {
    const [urlhaus, feodo, threatfox] = await Promise.all([
      fetchUrlhaus().catch((e) => {
        console.error('[abuse_ch] URLhaus error:', e.message);
        return [];
      }),
      fetchFeodo().catch((e) => {
        console.error('[abuse_ch] Feodo error:', e.message);
        return [];
      }),
      fetchThreatfox().catch((e) => {
        console.error('[abuse_ch] ThreatFox error:', e.message);
        return [];
      }),
    ]);

    all = [...urlhaus, ...feodo, ...threatfox];
    const { added, updated, processed } = await upsertIocs(all, sourceName);
    totalAdded = added;
    totalUpdated = updated;

    await query(
      `INSERT INTO feed_runs (source_name, run_at, duration_ms, iocs_added, iocs_updated, iocs_expired, status, error_message, metadata)
       VALUES ($1, NOW(), $2, $3, $4, 0, $5, NULL, $6::jsonb)`,
      [
        sourceName,
        Date.now() - startedAt,
        totalAdded,
        totalUpdated,
        status,
        JSON.stringify({
          fetched: all.length,
          processed,
          sourceBreakdown: {
            urlhaus: urlhaus.length,
            feodo: feodo.length,
            threatfox: threatfox.length,
          },
        }),
      ]
    );
  } catch (error) {
    status = 'failed';
    errorMessage = error.message;
    await query(
      `INSERT INTO feed_runs (source_name, run_at, duration_ms, iocs_added, iocs_updated, iocs_expired, status, error_message, metadata)
       VALUES ($1, NOW(), $2, 0, 0, 0, $3, $4, $5::jsonb)`,
      [sourceName, Date.now() - startedAt, status, errorMessage, JSON.stringify({ fetched: all.length })]
    );
    throw error;
  }

  return {
    source: sourceName,
    status,
    fetched: all.length,
    added: totalAdded,
    updated: totalUpdated,
    durationMs: Date.now() - startedAt,
  };
};

module.exports = {
  runAbuseChCollector,
  fetchUrlhaus,
  fetchFeodo,
  fetchThreatfox,
};

if (require.main === module) {
  runAbuseChCollector()
    .then((r) => {
      console.log('[Collector:abuse_ch] Completed', r);
      process.exit(0);
    })
    .catch((e) => {
      console.error('[Collector:abuse_ch] Failed', e.message);
      process.exit(1);
    });
}

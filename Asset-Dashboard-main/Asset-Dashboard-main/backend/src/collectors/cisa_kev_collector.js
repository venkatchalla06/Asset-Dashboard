const https = require('https');

const { withTransaction } = require('../db/db_client');

const CISA_KEV_URL =
  process.env.CISA_KEV_URL ||
  'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json';

const requestJson = (url) =>
  new Promise((resolve, reject) => {
    const target = new URL(url);
    const req = https.request(
      {
        method: 'GET',
        hostname: target.hostname,
        port: target.port || 443,
        path: `${target.pathname}${target.search}`,
        timeout: 30000,
        headers: {
          Accept: 'application/json',
          'User-Agent': 'apepdcl-threat-intel/1.0',
        },
      },
      (res) => {
        let body = '';
        res.on('data', (chunk) => {
          body += chunk;
        });
        res.on('end', () => {
          if (res.statusCode < 200 || res.statusCode >= 300) {
            return reject(
              new Error(`CISA KEV HTTP ${res.statusCode}: ${body.slice(0, 200)}`)
            );
          }
          try {
            const parsed = JSON.parse(body);
            return resolve(parsed);
          } catch (error) {
            return reject(new Error(`Failed to parse CISA KEV JSON: ${error.message}`));
          }
        });
      }
    );
    req.on('timeout', () => req.destroy(new Error('CISA KEV request timeout')));
    req.on('error', reject);
    req.end();
  });

const toIsoDate = (value) => {
  if (!value) return null;
  const dt = new Date(value);
  if (Number.isNaN(dt.getTime())) return null;
  return dt.toISOString();
};

const normalizeKevRecord = (item) => {
  const cveId = String(item.cveID || item.cveId || '').trim().toUpperCase();
  if (!cveId) return null;

  return {
    cveId,
    vendorProject: item.vendorProject || null,
    product: item.product || null,
    vulnerabilityName: item.vulnerabilityName || null,
    dateAdded: toIsoDate(item.dateAdded),
    shortDescription: item.shortDescription || null,
    requiredAction: item.requiredAction || null,
    dueDate: toIsoDate(item.dueDate),
    knownRansomwareCampaignUse:
      String(item.knownRansomwareCampaignUse || '').toLowerCase() === 'known',
    notes: item.notes || null,
  };
};

const runCisaKevCollector = async () => {
  const startedAt = Date.now();
  const sourceName = 'cisa_kev';
  let runStatus = 'success';
  let runError = null;

  const payload = await requestJson(CISA_KEV_URL);
  const rawVulnerabilities = Array.isArray(payload?.vulnerabilities)
    ? payload.vulnerabilities
    : [];

  const normalized = rawVulnerabilities
    .map(normalizeKevRecord)
    .filter(Boolean);

  // Deduplicate possible duplicates by CVE ID in feed.
  const uniqueByCve = new Map();
  normalized.forEach((rec) => uniqueByCve.set(rec.cveId, rec));
  const records = Array.from(uniqueByCve.values());

  let added = 0;
  let updated = 0;

  try {
    await withTransaction(async (client) => {
      for (const rec of records) {
        const existing = await client.query(
          'SELECT cve_id FROM cve_context WHERE cve_id = $1 LIMIT 1',
          [rec.cveId]
        );

        const metadata = {
          kev: {
            vendorProject: rec.vendorProject,
            product: rec.product,
            vulnerabilityName: rec.vulnerabilityName,
            dateAdded: rec.dateAdded,
            requiredAction: rec.requiredAction,
            dueDate: rec.dueDate,
            knownRansomwareCampaignUse: rec.knownRansomwareCampaignUse,
            notes: rec.notes,
          },
          source: 'cisa_kev',
          collectedAt: new Date().toISOString(),
        };

        await client.query(
          `
            INSERT INTO cve_context (
              cve_id, exploit_status, in_the_wild, poc_available, threat_actors,
              ransomware_use, kev_listed, last_updated, metadata
            )
            VALUES ($1, 'known_exploited', TRUE, FALSE, '[]'::jsonb, $2, TRUE, NOW(), $3::jsonb)
            ON CONFLICT (cve_id) DO UPDATE
            SET exploit_status = 'known_exploited',
                in_the_wild = TRUE,
                ransomware_use = EXCLUDED.ransomware_use,
                kev_listed = TRUE,
                last_updated = NOW(),
                metadata = COALESCE(cve_context.metadata, '{}'::jsonb) || EXCLUDED.metadata
          `,
          [rec.cveId, rec.knownRansomwareCampaignUse, JSON.stringify(metadata)]
        );

        if (existing.rows.length) updated += 1;
        else added += 1;
      }

      await client.query(
        `
          INSERT INTO feed_runs (
            source_name, run_at, duration_ms, iocs_added, iocs_updated, iocs_expired, status, error_message, metadata
          )
          VALUES ($1, NOW(), $2, $3, $4, 0, $5, $6, $7::jsonb)
        `,
        [
          sourceName,
          Date.now() - startedAt,
          added,
          updated,
          runStatus,
          runError,
          JSON.stringify({
            sourceUrl: CISA_KEV_URL,
            recordsFetched: rawVulnerabilities.length,
            recordsProcessed: records.length,
            catalogVersion: payload?.catalogVersion || null,
            title: payload?.title || null,
            dateReleased: payload?.dateReleased || null,
          }),
        ]
      );
    });
  } catch (error) {
    runStatus = 'failed';
    runError = error.message;

    await withTransaction(async (client) => {
      await client.query(
        `
          INSERT INTO feed_runs (
            source_name, run_at, duration_ms, iocs_added, iocs_updated, iocs_expired, status, error_message, metadata
          )
          VALUES ($1, NOW(), $2, 0, 0, 0, $3, $4, $5::jsonb)
        `,
        [
          sourceName,
          Date.now() - startedAt,
          runStatus,
          runError,
          JSON.stringify({
            sourceUrl: CISA_KEV_URL,
          }),
        ]
      );
    });
    throw error;
  }

  return {
    source: sourceName,
    status: runStatus,
    fetched: rawVulnerabilities.length,
    processed: records.length,
    added,
    updated,
    durationMs: Date.now() - startedAt,
  };
};

module.exports = {
  CISA_KEV_URL,
  normalizeKevRecord,
  runCisaKevCollector,
};

if (require.main === module) {
  runCisaKevCollector()
    .then((result) => {
      console.log('[Collector:cisa_kev] Completed', result);
      process.exit(0);
    })
    .catch((error) => {
      console.error('[Collector:cisa_kev] Failed', error.message);
      process.exit(1);
    });
}

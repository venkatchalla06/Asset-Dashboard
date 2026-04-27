const https = require('https');

const { withTransaction, query } = require('../db/db_client');

const EPSS_BASE_URL =
  process.env.EPSS_API_URL || 'https://api.first.org/data/v1/epss';
const EPSS_BATCH_SIZE = Number(process.env.EPSS_BATCH_SIZE || 100);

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
              new Error(`EPSS HTTP ${res.statusCode}: ${body.slice(0, 200)}`)
            );
          }
          try {
            return resolve(JSON.parse(body));
          } catch (error) {
            return reject(new Error(`Failed parsing EPSS JSON: ${error.message}`));
          }
        });
      }
    );
    req.on('timeout', () => req.destroy(new Error('EPSS request timeout')));
    req.on('error', reject);
    req.end();
  });

const chunk = (arr, size) => {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
};

const normalizeEpssRow = (row) => {
  const cve = String(row.cve || '').trim().toUpperCase();
  if (!cve) return null;
  const epss = Number.parseFloat(row.epss);
  const percentile = Number.parseFloat(row.percentile);
  return {
    cve,
    epss: Number.isFinite(epss) ? epss : null,
    percentile: Number.isFinite(percentile) ? percentile : null,
    date: row.date || null,
  };
};

const fetchEpssBatch = async (cveBatch) => {
  const cveParam = encodeURIComponent(cveBatch.join(','));
  const payload = await requestJson(`${EPSS_BASE_URL}?cve=${cveParam}`);
  const rows = Array.isArray(payload?.data) ? payload.data : [];
  return rows.map(normalizeEpssRow).filter(Boolean);
};

const runEpssCollector = async () => {
  const startedAt = Date.now();
  const sourceName = 'epss';

  const cveRows = await query(`
    SELECT DISTINCT cve_id AS cve FROM cve_context
    WHERE cve_id IS NOT NULL AND cve_id LIKE 'CVE-%'
    UNION
    SELECT DISTINCT cve FROM vulnerabilities
    WHERE cve IS NOT NULL AND cve LIKE 'CVE-%'
  `);

  const cves = cveRows.rows
    .map((r) => String(r.cve || '').trim().toUpperCase())
    .filter(Boolean);

  if (!cves.length) {
    await query(
      `
      INSERT INTO feed_runs (
        source_name, run_at, duration_ms, iocs_added, iocs_updated, iocs_expired, status, error_message, metadata
      )
      VALUES ($1, NOW(), $2, 0, 0, 0, 'success', NULL, $3::jsonb)
      `,
      [
        sourceName,
        Date.now() - startedAt,
        JSON.stringify({ message: 'No CVEs found for EPSS refresh', queriedCves: 0 }),
      ]
    );
    return {
      source: sourceName,
      status: 'success',
      queriedCves: 0,
      fetchedRows: 0,
      updated: 0,
      durationMs: Date.now() - startedAt,
    };
  }

  let fetchedRows = 0;
  let updated = 0;

  try {
    const batches = chunk(cves, EPSS_BATCH_SIZE);
    const epssByCve = new Map();

    for (const batch of batches) {
      const rows = await fetchEpssBatch(batch);
      fetchedRows += rows.length;
      rows.forEach((r) => epssByCve.set(r.cve, r));
    }

    await withTransaction(async (client) => {
      for (const [cve, rec] of epssByCve.entries()) {
        const metadataPatch = {
          epss: {
            source: 'first_org',
            date: rec.date,
            collectedAt: new Date().toISOString(),
          },
        };

        const upsertResult = await client.query(
          `
          INSERT INTO cve_context (
            cve_id, exploit_status, in_the_wild, poc_available, threat_actors,
            ransomware_use, epss_score, kev_listed, last_updated, metadata
          )
          VALUES (
            $1, 'unknown', FALSE, FALSE, '[]'::jsonb,
            FALSE, $2, FALSE, NOW(), $3::jsonb
          )
          ON CONFLICT (cve_id) DO UPDATE
            SET epss_score = EXCLUDED.epss_score,
                last_updated = NOW(),
                metadata = COALESCE(cve_context.metadata, '{}'::jsonb) || EXCLUDED.metadata
          RETURNING cve_id
          `,
          [cve, rec.epss, JSON.stringify(metadataPatch)]
        );

        if (upsertResult.rows.length) updated += 1;

        await client.query(
          `
          UPDATE vulnerabilities
          SET epss_score = $2,
              epss_percentile = $3,
              updated_at = NOW()
          WHERE cve = $1
          `,
          [cve, rec.epss, rec.percentile]
        );
      }

      await client.query(
        `
        INSERT INTO feed_runs (
          source_name, run_at, duration_ms, iocs_added, iocs_updated, iocs_expired, status, error_message, metadata
        )
        VALUES ($1, NOW(), $2, 0, $3, 0, 'success', NULL, $4::jsonb)
        `,
        [
          sourceName,
          Date.now() - startedAt,
          updated,
          JSON.stringify({
            queriedCves: cves.length,
            fetchedRows,
            batchSize: EPSS_BATCH_SIZE,
          }),
        ]
      );
    });
  } catch (error) {
    await query(
      `
      INSERT INTO feed_runs (
        source_name, run_at, duration_ms, iocs_added, iocs_updated, iocs_expired, status, error_message, metadata
      )
      VALUES ($1, NOW(), $2, 0, 0, 0, 'failed', $3, $4::jsonb)
      `,
      [
        sourceName,
        Date.now() - startedAt,
        error.message,
        JSON.stringify({
          queriedCves: cves.length,
          fetchedRows,
          batchSize: EPSS_BATCH_SIZE,
        }),
      ]
    );
    throw error;
  }

  return {
    source: sourceName,
    status: 'success',
    queriedCves: cves.length,
    fetchedRows,
    updated,
    durationMs: Date.now() - startedAt,
  };
};

module.exports = {
  EPSS_BASE_URL,
  EPSS_BATCH_SIZE,
  normalizeEpssRow,
  runEpssCollector,
};

if (require.main === module) {
  runEpssCollector()
    .then((result) => {
      console.log('[Collector:epss] Completed', result);
      process.exit(0);
    })
    .catch((error) => {
      console.error('[Collector:epss] Failed', error.message);
      process.exit(1);
    });
}

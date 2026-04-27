const https = require('https');
const { pool } = require('../config/db');

const NVD_API_KEY = process.env.NVD_API_KEY || '';
const CACHE_TTL_HOURS = 24;

// ─── HTTP helper ─────────────────────────────────────────────────────────────
const httpsGet = (url, headers = {}) =>
  new Promise((resolve, reject) => {
    const u = new URL(url);
    const req = https.request(
      {
        hostname: u.hostname,
        port: u.port || 443,
        path: u.pathname + u.search,
        method: 'GET',
        headers: { 'User-Agent': 'APEPDCL-VulnMgmt/1.0', ...headers },
        timeout: 30000,
      },
      (res) => {
        let data = '';
        res.on('data', (c) => { data += c; });
        res.on('end', () => {
          try { resolve({ statusCode: res.statusCode, body: JSON.parse(data) }); }
          catch { resolve({ statusCode: res.statusCode, body: {} }); }
        });
      }
    );
    req.on('error', reject);
    req.on('timeout', () => req.destroy(new Error('Request timeout')));
    req.end();
  });

// ─── Cache helpers ────────────────────────────────────────────────────────────
const getCachedCve = async (cve) => {
  try {
    const result = await pool.query(
      `SELECT * FROM cve_metadata WHERE cve = $1 AND refreshed_at > NOW() - INTERVAL '${CACHE_TTL_HOURS} hours'`,
      [cve]
    );
    return result.rows[0] || null;
  } catch { return null; }
};

const upsertCveMetadata = async (cve, data) => {
  try {
    await pool.query(
      `INSERT INTO cve_metadata (cve, cvss_v3_base_score, cvss_v3_vector, nvd_description, cwe,
         epss_score, epss_percentile, in_cisa_kev, kev_due_date, refreshed_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,NOW())
       ON CONFLICT (cve) DO UPDATE SET
         cvss_v3_base_score = EXCLUDED.cvss_v3_base_score,
         cvss_v3_vector = EXCLUDED.cvss_v3_vector,
         nvd_description = EXCLUDED.nvd_description,
         cwe = EXCLUDED.cwe,
         epss_score = EXCLUDED.epss_score,
         epss_percentile = EXCLUDED.epss_percentile,
         in_cisa_kev = EXCLUDED.in_cisa_kev,
         kev_due_date = EXCLUDED.kev_due_date,
         refreshed_at = NOW()`,
      [cve, data.cvss_v3_base_score, data.cvss_v3_vector, data.nvd_description, data.cwe,
       data.epss_score, data.epss_percentile, data.in_cisa_kev, data.kev_due_date]
    );
  } catch (e) {
    console.warn(`[CVE] Failed to cache metadata for ${cve}: ${e.message}`);
  }
};

// ─── NVD API v2 ───────────────────────────────────────────────────────────────
const fetchNvdCve = async (cve) => {
  try {
    const headers = NVD_API_KEY ? { apiKey: NVD_API_KEY } : {};
    const { body } = await httpsGet(
      `https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=${encodeURIComponent(cve)}`,
      headers
    );
    const vuln = body?.vulnerabilities?.[0]?.cve;
    if (!vuln) return {};
    const cvssV3 =
      vuln?.metrics?.cvssMetricV31?.[0]?.cvssData ||
      vuln?.metrics?.cvssMetricV30?.[0]?.cvssData || {};
    return {
      cvss_v3_base_score: cvssV3.baseScore ?? null,
      cvss_v3_vector: cvssV3.vectorString ?? null,
      nvd_description: vuln?.descriptions?.find((d) => d.lang === 'en')?.value || null,
      cwe: vuln?.weaknesses?.[0]?.description?.[0]?.value || null,
    };
  } catch (e) {
    console.warn(`[NVD] Fetch failed for ${cve}: ${e.message}`);
    return {};
  }
};

// ─── FIRST EPSS API ───────────────────────────────────────────────────────────
const fetchEpssScores = async (cves) => {
  if (!cves || !cves.length) return {};
  try {
    const batch = cves.slice(0, 100);
    const query = batch.map((c) => `cve=${encodeURIComponent(c)}`).join('&');
    const { body } = await httpsGet(`https://api.first.org/data/v1/epss?${query}`);
    const result = {};
    for (const item of body?.data || []) {
      result[item.cve] = {
        epss: parseFloat(item.epss) || 0,
        percentile: parseFloat(item.percentile) || 0,
      };
    }
    return result;
  } catch (e) {
    console.warn(`[EPSS] Fetch failed: ${e.message}`);
    return {};
  }
};

// ─── CISA KEV (DB lookup — catalog refreshed by cron) ────────────────────────
const getKevStatus = async (cve) => {
  try {
    const result = await pool.query(
      `SELECT * FROM cve_kev_catalog WHERE cve_id = $1`,
      [cve]
    );
    if (!result.rows.length) return { in_cisa_kev: false, kev_due_date: null };
    const row = result.rows[0];
    return { in_cisa_kev: true, kev_due_date: row.due_date || null, kev_required_action: row.required_action };
  } catch {
    return { in_cisa_kev: false, kev_due_date: null };
  }
};

// ─── Main enrichment function ─────────────────────────────────────────────────
const enrichCve = async (cve) => {
  if (!cve) return {};

  const cached = await getCachedCve(cve);
  if (cached) {
    return {
      cvss_v3_base_score: cached.cvss_v3_base_score,
      cvss_v3_vector: cached.cvss_v3_vector,
      nvd_description: cached.nvd_description,
      cwe: cached.cwe,
      epss_score: cached.epss_score,
      epss_percentile: cached.epss_percentile,
      in_cisa_kev: cached.in_cisa_kev,
      kev_due_date: cached.kev_due_date,
    };
  }

  const [nvd, epssMap, kev] = await Promise.all([
    fetchNvdCve(cve),
    fetchEpssScores([cve]),
    getKevStatus(cve),
  ]);
  const epss = epssMap[cve] || { epss: null, percentile: null };

  const enrichment = {
    cvss_v3_base_score: nvd.cvss_v3_base_score ?? null,
    cvss_v3_vector: nvd.cvss_v3_vector ?? null,
    nvd_description: nvd.nvd_description ?? null,
    cwe: nvd.cwe ?? null,
    epss_score: epss.epss,
    epss_percentile: epss.percentile,
    in_cisa_kev: kev.in_cisa_kev,
    kev_due_date: kev.kev_due_date,
  };

  await upsertCveMetadata(cve, enrichment);
  return enrichment;
};

/**
 * Enrich multiple CVEs with EPSS in a single batch call, then NVD one-by-one.
 * Returns map: { [cve]: enrichmentData }
 */
const enrichCveBatch = async (cves) => {
  const unique = [...new Set(cves.filter(Boolean))];
  if (!unique.length) return {};

  const epssMap = await fetchEpssScores(unique);
  const results = {};

  await Promise.all(
    unique.map(async (cve) => {
      const cached = await getCachedCve(cve);
      if (cached) {
        results[cve] = {
          cvss_v3_base_score: cached.cvss_v3_base_score,
          cvss_v3_vector: cached.cvss_v3_vector,
          epss_score: cached.epss_score,
          epss_percentile: cached.epss_percentile,
          in_cisa_kev: cached.in_cisa_kev,
          kev_due_date: cached.kev_due_date,
        };
        return;
      }

      const [nvd, kev] = await Promise.all([fetchNvdCve(cve), getKevStatus(cve)]);
      const epss = epssMap[cve] || { epss: null, percentile: null };

      results[cve] = {
        cvss_v3_base_score: nvd.cvss_v3_base_score ?? null,
        cvss_v3_vector: nvd.cvss_v3_vector ?? null,
        nvd_description: nvd.nvd_description ?? null,
        cwe: nvd.cwe ?? null,
        epss_score: epss.epss,
        epss_percentile: epss.percentile,
        in_cisa_kev: kev.in_cisa_kev,
        kev_due_date: kev.kev_due_date,
      };
      await upsertCveMetadata(cve, results[cve]);
    })
  );

  return results;
};

// ─── CISA KEV catalog refresh (called by daily cron) ─────────────────────────
const refreshKevCatalog = async () => {
  try {
    const { body } = await httpsGet(
      'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json'
    );
    const vulns = body?.vulnerabilities || [];
    let inserted = 0;
    for (const v of vulns) {
      if (!v.cveID) continue;
      await pool.query(
        `INSERT INTO cve_kev_catalog (cve_id, vendor_project, product, vulnerability_name,
           date_added, short_description, required_action, due_date, notes)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
         ON CONFLICT (cve_id) DO UPDATE SET
           vendor_project = EXCLUDED.vendor_project,
           product = EXCLUDED.product,
           vulnerability_name = EXCLUDED.vulnerability_name,
           date_added = EXCLUDED.date_added,
           short_description = EXCLUDED.short_description,
           required_action = EXCLUDED.required_action,
           due_date = EXCLUDED.due_date,
           notes = EXCLUDED.notes,
           updated_at = NOW()`,
        [v.cveID, v.vendorProject, v.product, v.vulnerabilityName,
         v.dateAdded || null, v.shortDescription, v.requiredAction, v.dueDate || null, v.notes || null]
      );
      inserted += 1;
    }
    console.log(`[KEV] Catalog refreshed — ${inserted} entries`);

    // Invalidate stale cve_metadata entries that are now in KEV
    await pool.query(`
      UPDATE cve_metadata SET in_cisa_kev = TRUE, refreshed_at = NOW()
      WHERE cve IN (SELECT cve_id FROM cve_kev_catalog)
        AND in_cisa_kev = FALSE
    `);
  } catch (e) {
    console.error('[KEV] Catalog refresh failed:', e.message);
  }
};

/**
 * Refresh EPSS + NVD for all CVEs in cve_metadata older than 24h.
 * Called by daily enrichCveMetadata cron.
 */
const refreshStaleEnrichment = async () => {
  try {
    const result = await pool.query(
      `SELECT cve FROM cve_metadata WHERE refreshed_at < NOW() - INTERVAL '24 hours' LIMIT 500`
    );
    const cves = result.rows.map((r) => r.cve);
    if (!cves.length) { console.log('[CVE] No stale entries to refresh'); return; }
    const epssMap = await fetchEpssScores(cves);
    for (const cve of cves) {
      const nvd = await fetchNvdCve(cve);
      const kev = await getKevStatus(cve);
      const epss = epssMap[cve] || { epss: null, percentile: null };
      await upsertCveMetadata(cve, {
        ...nvd,
        epss_score: epss.epss,
        epss_percentile: epss.percentile,
        in_cisa_kev: kev.in_cisa_kev,
        kev_due_date: kev.kev_due_date,
      });
    }
    console.log(`[CVE] Refreshed enrichment for ${cves.length} CVEs`);
  } catch (e) {
    console.error('[CVE] Stale enrichment refresh failed:', e.message);
  }
};

module.exports = { enrichCve, enrichCveBatch, fetchEpssScores, refreshKevCatalog, refreshStaleEnrichment };

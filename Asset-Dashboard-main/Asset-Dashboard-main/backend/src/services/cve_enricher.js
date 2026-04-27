const { query } = require('../db/db_client');

const enrichVulnerabilityCves = async () => {
  const result = await query(
    `
    UPDATE vulnerabilities v
    SET
      in_cisa_kev = COALESCE(c.kev_listed, FALSE),
      epss_score = COALESCE(c.epss_score, v.epss_score),
      risk_factor = CASE
        WHEN COALESCE(c.kev_listed, FALSE) = TRUE AND COALESCE(c.epss_score, 0) > 0.5 THEN 'CRITICAL_OVERRIDE'
        ELSE v.risk_factor
      END,
      updated_at = NOW()
    FROM cve_context c
    WHERE v.cve = c.cve_id
    RETURNING v.id
    `
  );
  return { updated: result.rows.length };
};

const getCveThreatContext = async (cveId) => {
  const cve = String(cveId || '').toUpperCase();
  if (!cve) return null;

  const [context, iocHits] = await Promise.all([
    query(`SELECT * FROM cve_context WHERE cve_id = $1 LIMIT 1`, [cve]),
    query(
      `
      SELECT id, type, value, confidence, sources, last_seen, metadata
      FROM threat_iocs
      WHERE type = 'cve' AND upper(value) = $1
      ORDER BY confidence DESC, last_seen DESC NULLS LAST
      LIMIT 50
      `,
      [cve]
    ),
  ]);

  return {
    cveId: cve,
    context: context.rows[0] || null,
    relatedIocs: iocHits.rows,
    activeInWild:
      Boolean(context.rows[0]?.in_the_wild) || iocHits.rows.length > 0,
    ransomwareUse: Boolean(context.rows[0]?.ransomware_use),
  };
};

module.exports = {
  enrichVulnerabilityCves,
  getCveThreatContext,
};

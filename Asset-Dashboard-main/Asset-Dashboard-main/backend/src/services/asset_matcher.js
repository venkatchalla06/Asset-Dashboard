const { query } = require('../db/db_client');

const classify = (confidence) => (confidence >= 50 ? 'COMPROMISED' : 'SUSPICIOUS');

const runAssetMatcher = async () => {
  const matchedRows = await query(
    `
    WITH asset_points AS (
      SELECT
        a.id AS asset_id,
        a.asset_id AS asset_ref,
        a.hostname,
        a.ip_address,
        lower(a.ip_address) AS ip_key,
        lower(a.hostname) AS host_key,
        lower(COALESCE(a.owner_email, '')) AS owner_key
      FROM assets a
    ),
    ioc_points AS (
      SELECT id AS ioc_id, type, lower(value) AS value_key, confidence, sources
      FROM threat_iocs
      WHERE is_active = TRUE
    )
    SELECT
      ap.asset_id,
      ap.asset_ref,
      ap.hostname,
      ap.ip_address,
      ip.ioc_id,
      ip.type AS ioc_type,
      ip.value_key AS ioc_value,
      ip.confidence,
      ip.sources
    FROM asset_points ap
    JOIN ioc_points ip
      ON (
        (ip.type = 'ip' AND ip.value_key = ap.ip_key)
        OR (ip.type = 'domain' AND (ip.value_key = ap.host_key OR ip.value_key = ap.owner_key))
      )
    `
  );

  const byAsset = new Map();
  for (const row of matchedRows.rows) {
    if (!byAsset.has(row.asset_id)) {
      byAsset.set(row.asset_id, {
        assetId: row.asset_id,
        assetRef: row.asset_ref,
        hostname: row.hostname,
        ipAddress: row.ip_address,
        threatStatus: 'CLEAN',
        highestConfidence: 0,
        matches: [],
      });
    }
    const item = byAsset.get(row.asset_id);
    item.matches.push({
      iocId: row.ioc_id,
      iocType: row.ioc_type,
      iocValue: row.ioc_value,
      confidence: Number(row.confidence || 0),
      sources: row.sources || [],
    });
    if (Number(row.confidence || 0) > item.highestConfidence) {
      item.highestConfidence = Number(row.confidence || 0);
      item.threatStatus = classify(item.highestConfidence);
    }
  }

  return Array.from(byAsset.values());
};

const persistAssetAlerts = async () => {
  const matches = await runAssetMatcher();
  let inserted = 0;

  for (const asset of matches) {
    for (const m of asset.matches) {
      const message = `Asset ${asset.hostname || asset.ipAddress} matched IOC ${m.iocValue}`;
      const result = await query(
        `
        INSERT INTO threat_alerts (
          asset_id, asset_ip, asset_hostname, ioc_id, ioc_value, source_name, confidence, severity, status, message, seen_at
        )
        SELECT $1, $2, $3, $4, $5, $6, $7, $8, 'open', $9, NOW()
        WHERE NOT EXISTS (
          SELECT 1 FROM threat_alerts ta
          WHERE ta.asset_id = $1
            AND ta.ioc_id = $4
            AND ta.status = 'open'
        )
        RETURNING id
        `,
        [
          asset.assetId,
          asset.ipAddress,
          asset.hostname,
          m.iocId,
          m.iocValue,
          (m.sources || [])[0] || 'unknown',
          m.confidence,
          classify(m.confidence).toLowerCase(),
          message,
        ]
      );
      if (result.rows.length) inserted += 1;
    }
  }

  return { matchedAssets: matches.length, alertsInserted: inserted, matches };
};

module.exports = {
  runAssetMatcher,
  persistAssetAlerts,
};

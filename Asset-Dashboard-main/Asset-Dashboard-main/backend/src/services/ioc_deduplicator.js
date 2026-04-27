const { withTransaction } = require('../db/db_client');
const { normalizeIoc } = require('./ioc_normalizer');

const computeConfidence = (candidate, existing) => {
  const sourceWeight = Math.min(30, (candidate.sources?.length || 1) * 8);
  const recencyWeight = candidate.last_seen ? 25 : 10;
  const corroborationWeight = existing ? Math.min(35, (existing.source_count || 1) * 6) : 10;
  const base = Number(candidate.confidence || 40);
  return Math.max(0, Math.min(100, Math.round((base + sourceWeight + recencyWeight + corroborationWeight) / 2)));
};

const upsertIocs = async (rawIocs = [], sourceName = 'unknown') => {
  const normalized = rawIocs.map(normalizeIoc).filter(Boolean);
  let added = 0;
  let updated = 0;

  await withTransaction(async (client) => {
    for (const ioc of normalized) {
      const existingRes = await client.query(
        `SELECT id, source_count, confidence FROM threat_iocs WHERE ioc_hash = $1 LIMIT 1`,
        [ioc.ioc_hash]
      );
      const existing = existingRes.rows[0] || null;
      const confidence = computeConfidence(ioc, existing);

      await client.query(
        `
        INSERT INTO threat_iocs (
          ioc_hash, type, value, malware_family, threat_actor, tags, confidence,
          first_seen, last_seen, sources, source_count, ttl_at, tlp, is_active, mitre_techniques, metadata, updated_at
        )
        VALUES (
          $1,$2,$3,$4,$5,$6::jsonb,$7,$8,$9,$10::jsonb,$11,$12,$13,TRUE,$14::jsonb,$15::jsonb,NOW()
        )
        ON CONFLICT (ioc_hash) DO UPDATE
        SET malware_family = COALESCE(EXCLUDED.malware_family, threat_iocs.malware_family),
            threat_actor = COALESCE(EXCLUDED.threat_actor, threat_iocs.threat_actor),
            tags = (
              SELECT to_jsonb(ARRAY(
                SELECT DISTINCT x FROM unnest(
                  ARRAY(SELECT jsonb_array_elements_text(COALESCE(threat_iocs.tags, '[]'::jsonb))) ||
                  ARRAY(SELECT jsonb_array_elements_text(COALESCE(EXCLUDED.tags, '[]'::jsonb)))
                ) AS x
              ))
            ),
            confidence = GREATEST(threat_iocs.confidence, EXCLUDED.confidence),
            first_seen = COALESCE(threat_iocs.first_seen, EXCLUDED.first_seen),
            last_seen = GREATEST(COALESCE(threat_iocs.last_seen, EXCLUDED.last_seen), COALESCE(EXCLUDED.last_seen, threat_iocs.last_seen)),
            sources = (
              SELECT to_jsonb(ARRAY(
                SELECT DISTINCT x FROM unnest(
                  ARRAY(SELECT jsonb_array_elements_text(COALESCE(threat_iocs.sources, '[]'::jsonb))) ||
                  ARRAY(SELECT jsonb_array_elements_text(COALESCE(EXCLUDED.sources, '[]'::jsonb)))
                ) AS x
              ))
            ),
            source_count = threat_iocs.source_count + 1,
            ttl_at = COALESCE(EXCLUDED.ttl_at, threat_iocs.ttl_at),
            tlp = COALESCE(EXCLUDED.tlp, threat_iocs.tlp),
            is_active = TRUE,
            mitre_techniques = (
              SELECT to_jsonb(ARRAY(
                SELECT DISTINCT x FROM unnest(
                  ARRAY(SELECT jsonb_array_elements_text(COALESCE(threat_iocs.mitre_techniques, '[]'::jsonb))) ||
                  ARRAY(SELECT jsonb_array_elements_text(COALESCE(EXCLUDED.mitre_techniques, '[]'::jsonb)))
                ) AS x
              ))
            ),
            metadata = COALESCE(threat_iocs.metadata, '{}'::jsonb) || COALESCE(EXCLUDED.metadata, '{}'::jsonb),
            updated_at = NOW()
        RETURNING (xmax = 0) AS inserted
        `,
        [
          ioc.ioc_hash,
          ioc.type,
          ioc.value,
          ioc.malware_family,
          ioc.threat_actor,
          JSON.stringify(ioc.tags || []),
          confidence,
          ioc.first_seen,
          ioc.last_seen,
          JSON.stringify([...(ioc.sources || []), sourceName]),
          1,
          ioc.ttl_at,
          ioc.tlp,
          JSON.stringify(ioc.mitre_techniques || []),
          JSON.stringify({ ...(ioc.metadata || {}), sourceName }),
        ]
      ).then((r) => {
        if (r.rows[0]?.inserted) added += 1;
        else updated += 1;
      });
    }
  });

  return { added, updated, processed: normalized.length };
};

module.exports = {
  upsertIocs,
  computeConfidence,
};

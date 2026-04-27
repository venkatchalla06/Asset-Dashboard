const https = require('https');

const { query } = require('../db/db_client');
const { upsertIocs } = require('../services/ioc_deduplicator');

const ENDPOINTS = {
  alienvault:
    process.env.OTX_PULSE_SUBSCRIBED_URL ||
    'https://otx.alienvault.com/api/v1/pulses/subscribed',
  openphish:
    process.env.OPENPHISH_FEED_URL ||
    'https://openphish.com/feed.txt',
  phishtank:
    process.env.PHISHTANK_FEED_URL ||
    'http://data.phishtank.com/data/online-valid.json',
  spamhaus:
    process.env.SPAMHAUS_DROP_URL ||
    'https://www.spamhaus.org/drop/drop.txt',
  cins:
    process.env.CINS_ARMY_URL ||
    'https://cinsscore.com/list/ci-badguys.txt',
  blocklist:
    process.env.BLOCKLIST_DE_URL ||
    'https://lists.blocklist.de/lists/all.txt',
  mitre:
    process.env.MITRE_ENTERPRISE_STIX_URL ||
    'https://raw.githubusercontent.com/mitre/cti/master/enterprise-attack/enterprise-attack.json',
  malpedia:
    process.env.MALPEDIA_ACTORS_URL ||
    'https://malpedia.caad.fkie.fraunhofer.de/api/list/actor',
};

const requestText = (url, headers = {}) =>
  new Promise((resolve, reject) => {
    const target = new URL(url);
    const req = https.request(
      {
        method: 'GET',
        hostname: target.hostname,
        port: target.port || (target.protocol === 'http:' ? 80 : 443),
        path: `${target.pathname}${target.search}`,
        timeout: 30000,
        headers: {
          Accept: 'application/json,text/plain,*/*',
          'User-Agent': 'apepdcl-threat-intel/1.0',
          ...headers,
        },
      },
      (res) => {
        let txt = '';
        res.on('data', (chunk) => (txt += chunk));
        res.on('end', () => {
          if (res.statusCode < 200 || res.statusCode >= 300) {
            return reject(new Error(`HTTP ${res.statusCode}: ${txt.slice(0, 200)}`));
          }
          return resolve(txt);
        });
      }
    );
    req.on('error', reject);
    req.on('timeout', () => req.destroy(new Error(`Timeout ${url}`)));
    req.end();
  });

const parseJson = (txt, fallback = {}) => {
  try {
    return JSON.parse(txt);
  } catch {
    return fallback;
  }
};

const parseOpenPhish = async () => {
  const txt = await requestText(ENDPOINTS.openphish);
  return txt
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => /^https?:\/\//i.test(l))
    .slice(0, 2000)
    .map((url) => ({
      type: 'url',
      value: url,
      tags: ['phishing'],
      confidence: 70,
      source: 'openphish',
    }));
};

const parsePhishTank = async () => {
  const txt = await requestText(ENDPOINTS.phishtank);
  const arr = parseJson(txt, []);
  return (Array.isArray(arr) ? arr : [])
    .slice(0, 1500)
    .map((r) => ({
      type: 'url',
      value: r.url,
      tags: ['phishing', 'phishtank'],
      confidence: 65,
      first_seen: r.submission_time || null,
      last_seen: r.verification_time || null,
      source: 'phishtank',
      metadata: { phish_id: r.phish_id },
    }))
    .filter((r) => r.value);
};

const parseSpamhaus = async () => {
  const txt = await requestText(ENDPOINTS.spamhaus);
  return txt
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith(';'))
    .map((l) => l.split(';')[0].trim())
    .filter((cidr) => /^(\d{1,3}\.){3}\d{1,3}(\/\d+)?$/.test(cidr))
    .slice(0, 2000)
    .map((value) => ({
      type: 'ip',
      value: value.split('/')[0],
      tags: ['spamhaus', 'drop'],
      confidence: 75,
      source: 'spamhaus',
    }));
};

const parseCinsAndBlocklist = async () => {
  const [cinsTxt, blockTxt] = await Promise.all([
    requestText(ENDPOINTS.cins).catch(() => ''),
    requestText(ENDPOINTS.blocklist).catch(() => ''),
  ]);
  const cins = cinsTxt
    .split('\n')
    .map((l) => l.trim())
    .filter((v) => /^(\d{1,3}\.){3}\d{1,3}$/.test(v))
    .slice(0, 1500)
    .map((value) => ({ type: 'ip', value, tags: ['cins'], confidence: 70, source: 'cins_army' }));
  const block = blockTxt
    .split('\n')
    .map((l) => l.trim())
    .filter((v) => /^(\d{1,3}\.){3}\d{1,3}$/.test(v))
    .slice(0, 1500)
    .map((value) => ({ type: 'ip', value, tags: ['blocklist_de'], confidence: 65, source: 'blocklist_de' }));
  return [...cins, ...block];
};

const parseMitreTechniques = async () => {
  const txt = await requestText(ENDPOINTS.mitre);
  const stix = parseJson(txt, {});
  const objects = Array.isArray(stix?.objects) ? stix.objects : [];
  const techniques = objects.filter((o) => o.type === 'attack-pattern').slice(0, 500);
  for (const t of techniques) {
    const ext = Array.isArray(t.external_references) ? t.external_references : [];
    const mitreId = (ext.find((x) => x.source_name === 'mitre-attack') || {}).external_id || null;
    if (!mitreId) continue;
    await query(
      `
      INSERT INTO mitre_technique_stats (technique_id, technique_name, tactic, count_seen, last_seen)
      VALUES ($1, $2, $3, 1, NOW())
      ON CONFLICT (technique_id)
      DO UPDATE SET
        technique_name = EXCLUDED.technique_name,
        tactic = COALESCE(EXCLUDED.tactic, mitre_technique_stats.tactic),
        count_seen = mitre_technique_stats.count_seen + 1,
        last_seen = NOW()
      `,
      [mitreId, t.name || mitreId, (t.kill_chain_phases || [])[0]?.phase_name || null]
    );
  }
  return { parsed: techniques.length };
};

const parseMalpediaActors = async () => {
  const txt = await requestText(ENDPOINTS.malpedia).catch(() => '[]');
  const actors = parseJson(txt, []);
  const rows = Array.isArray(actors) ? actors : Object.keys(actors || {}).map((k) => ({ actor: k }));
  let upserted = 0;
  for (const a of rows.slice(0, 500)) {
    const key = String(a.actor || a.name || '').trim().toLowerCase().replace(/\s+/g, '_');
    if (!key) continue;
    await query(
      `
      INSERT INTO threat_actors (actor_key, name, aliases, motivation, target_sectors, reference_links, metadata)
      VALUES ($1, $2, '[]'::jsonb, NULL, '[]'::jsonb, '[]'::jsonb, $3::jsonb)
      ON CONFLICT (actor_key) DO UPDATE
      SET name = EXCLUDED.name,
          metadata = COALESCE(threat_actors.metadata, '{}'::jsonb) || EXCLUDED.metadata,
          updated_at = NOW()
      `,
      [key, a.actor || a.name, JSON.stringify({ source: 'malpedia' })]
    );
    upserted += 1;
  }
  return { upserted };
};

const parseAlienVault = async () => {
  const token = process.env.OTX_API_KEY;
  if (!token) return [];
  const txt = await requestText(ENDPOINTS.alienvault, { 'X-OTX-API-KEY': token });
  const payload = parseJson(txt, {});
  const pulses = Array.isArray(payload?.results) ? payload.results : [];
  const out = [];
  for (const pulse of pulses.slice(0, 100)) {
    const indicators = Array.isArray(pulse?.indicators) ? pulse.indicators : [];
    for (const i of indicators.slice(0, 200)) {
      const value = String(i.indicator || '').trim();
      if (!value) continue;
      const kind = String(i.type || '').toLowerCase();
      out.push({
        type: kind.includes('ipv4') ? 'ip' : kind.includes('domain') ? 'domain' : kind.includes('url') ? 'url' : 'other',
        value,
        tags: [pulse.tags?.[0], 'otx'].filter(Boolean),
        confidence: 68,
        source: 'alienvault_otx',
        metadata: { pulse: pulse.name || null },
      });
    }
  }
  return out;
};

const runRemainingSourcesCollector = async () => {
  const startedAt = Date.now();
  const sourceName = 'remaining_osint';
  let added = 0;
  let updated = 0;
  let fetched = 0;
  const details = {};
  try {
    const [openphish, phishtank, spamhaus, cinsBlock, otx] = await Promise.all([
      parseOpenPhish().catch(() => []),
      parsePhishTank().catch(() => []),
      parseSpamhaus().catch(() => []),
      parseCinsAndBlocklist().catch(() => []),
      parseAlienVault().catch(() => []),
    ]);
    const allIocs = [...openphish, ...phishtank, ...spamhaus, ...cinsBlock, ...otx];
    fetched = allIocs.length;

    const dedupeResult = await upsertIocs(allIocs, sourceName);
    added = dedupeResult.added;
    updated = dedupeResult.updated;
    details.iocFeeds = {
      openphish: openphish.length,
      phishtank: phishtank.length,
      spamhaus: spamhaus.length,
      cinsBlock: cinsBlock.length,
      otx: otx.length,
    };

    details.mitre = await parseMitreTechniques().catch(() => ({ parsed: 0 }));
    details.malpedia = await parseMalpediaActors().catch(() => ({ upserted: 0 }));

    await query(
      `INSERT INTO feed_runs (source_name, run_at, duration_ms, iocs_added, iocs_updated, iocs_expired, status, error_message, metadata)
       VALUES ($1, NOW(), $2, $3, $4, 0, 'success', NULL, $5::jsonb)`,
      [sourceName, Date.now() - startedAt, added, updated, JSON.stringify({ fetched, details })]
    );
    return { source: sourceName, status: 'success', fetched, added, updated, details, durationMs: Date.now() - startedAt };
  } catch (error) {
    await query(
      `INSERT INTO feed_runs (source_name, run_at, duration_ms, iocs_added, iocs_updated, iocs_expired, status, error_message, metadata)
       VALUES ($1, NOW(), $2, 0, 0, 0, 'failed', $3, $4::jsonb)`,
      [sourceName, Date.now() - startedAt, error.message, JSON.stringify({ fetched, details })]
    );
    throw error;
  }
};

module.exports = {
  runRemainingSourcesCollector,
};

if (require.main === module) {
  runRemainingSourcesCollector()
    .then((r) => {
      console.log('[Collector:remaining_osint] Completed', r);
      process.exit(0);
    })
    .catch((e) => {
      console.error('[Collector:remaining_osint] Failed', e.message);
      process.exit(1);
    });
}

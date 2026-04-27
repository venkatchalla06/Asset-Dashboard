const crypto = require('crypto');

const IOC_TYPES = new Set(['ip', 'domain', 'url', 'hash', 'cve', 'email', 'mutex', 'filename', 'other']);

const detectType = (value, fallback = 'other') => {
  const v = String(value || '').trim();
  if (!v) return 'other';
  if (/^(\d{1,3}\.){3}\d{1,3}$/.test(v)) return 'ip';
  if (/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(v)) return 'domain';
  if (/^https?:\/\//i.test(v)) return 'url';
  if (/^[A-Fa-f0-9]{32,64}$/.test(v)) return 'hash';
  if (/^CVE-\d{4}-\d+$/i.test(v)) return 'cve';
  if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) return 'email';
  return IOC_TYPES.has(fallback) ? fallback : 'other';
};

const buildIocHash = (type, value) =>
  crypto.createHash('sha256').update(`${type}:${String(value || '').trim().toLowerCase()}`).digest('hex');

const normalizeIoc = (raw) => {
  const value = String(raw.value || '').trim();
  if (!value) return null;
  const type = detectType(value, raw.type);
  const firstSeen = raw.first_seen ? new Date(raw.first_seen).toISOString() : null;
  const lastSeen = raw.last_seen ? new Date(raw.last_seen).toISOString() : new Date().toISOString();
  const ttlAt = raw.ttl_at ? new Date(raw.ttl_at).toISOString() : null;

  return {
    ioc_hash: buildIocHash(type, value),
    type,
    value,
    malware_family: raw.malware_family || null,
    threat_actor: raw.threat_actor || null,
    tags: Array.isArray(raw.tags) ? raw.tags : [],
    confidence: Number.isFinite(Number(raw.confidence)) ? Math.max(0, Math.min(100, Number(raw.confidence))) : 40,
    first_seen: firstSeen,
    last_seen: lastSeen,
    sources: Array.isArray(raw.sources) ? raw.sources : [raw.source || 'unknown'],
    ttl_at: ttlAt,
    tlp: raw.tlp || 'TLP:WHITE',
    mitre_techniques: Array.isArray(raw.mitre_techniques) ? raw.mitre_techniques : [],
    metadata: raw.metadata && typeof raw.metadata === 'object' ? raw.metadata : {},
  };
};

module.exports = {
  normalizeIoc,
  buildIocHash,
  detectType,
};

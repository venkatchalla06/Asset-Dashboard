-- Threat Intelligence schema (Step 1)
-- Idempotent DDL for SOC Threat Intel module.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS threat_iocs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ioc_hash TEXT NOT NULL UNIQUE,
  type TEXT NOT NULL CHECK (type IN ('ip', 'domain', 'url', 'hash', 'cve', 'email', 'mutex', 'filename', 'other')),
  value TEXT NOT NULL,
  malware_family TEXT,
  threat_actor TEXT,
  tags JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence INTEGER NOT NULL DEFAULT 0 CHECK (confidence >= 0 AND confidence <= 100),
  first_seen TIMESTAMPTZ,
  last_seen TIMESTAMPTZ,
  sources JSONB NOT NULL DEFAULT '[]'::jsonb,
  source_count INTEGER NOT NULL DEFAULT 1,
  ttl_at TIMESTAMPTZ,
  tlp TEXT NOT NULL DEFAULT 'TLP:WHITE' CHECK (tlp IN ('TLP:WHITE', 'TLP:GREEN', 'TLP:AMBER', 'TLP:RED')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  kill_chain JSONB NOT NULL DEFAULT '[]'::jsonb,
  mitre_techniques JSONB NOT NULL DEFAULT '[]'::jsonb,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS threat_actors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_key TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  aliases JSONB NOT NULL DEFAULT '[]'::jsonb,
  motivation TEXT,
  target_sectors JSONB NOT NULL DEFAULT '[]'::jsonb,
  origin_country TEXT,
  active_since DATE,
  ttps JSONB NOT NULL DEFAULT '[]'::jsonb,
  reference_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cve_context (
  cve_id TEXT PRIMARY KEY,
  exploit_status TEXT NOT NULL DEFAULT 'unknown',
  in_the_wild BOOLEAN NOT NULL DEFAULT FALSE,
  poc_available BOOLEAN NOT NULL DEFAULT FALSE,
  threat_actors JSONB NOT NULL DEFAULT '[]'::jsonb,
  ransomware_use BOOLEAN NOT NULL DEFAULT FALSE,
  epss_score NUMERIC(6,5),
  kev_listed BOOLEAN NOT NULL DEFAULT FALSE,
  last_updated TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE IF NOT EXISTS feed_runs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_name TEXT NOT NULL,
  run_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  duration_ms INTEGER,
  iocs_added INTEGER NOT NULL DEFAULT 0,
  iocs_updated INTEGER NOT NULL DEFAULT 0,
  iocs_expired INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'success' CHECK (status IN ('success', 'partial', 'failed')),
  error_message TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb
);

-- Prepared for alerting workflow in later steps.
CREATE TABLE IF NOT EXISTS threat_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  asset_id UUID REFERENCES assets(id) ON DELETE SET NULL,
  asset_ip TEXT,
  asset_hostname TEXT,
  ioc_id UUID NOT NULL REFERENCES threat_iocs(id) ON DELETE CASCADE,
  ioc_value TEXT NOT NULL,
  source_name TEXT,
  confidence INTEGER NOT NULL DEFAULT 0 CHECK (confidence >= 0 AND confidence <= 100),
  severity TEXT NOT NULL DEFAULT 'suspicious' CHECK (severity IN ('suspicious', 'compromised')),
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'dismissed', 'resolved')),
  message TEXT NOT NULL,
  seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  dismissed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS mitre_technique_stats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  technique_id TEXT NOT NULL,
  technique_name TEXT NOT NULL,
  tactic TEXT,
  count_seen INTEGER NOT NULL DEFAULT 0,
  last_seen TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (technique_id, tactic)
);

-- Indexes for large IOC table queries.
CREATE INDEX IF NOT EXISTS idx_threat_iocs_type ON threat_iocs(type);
CREATE INDEX IF NOT EXISTS idx_threat_iocs_value ON threat_iocs(value);
CREATE INDEX IF NOT EXISTS idx_threat_iocs_confidence ON threat_iocs(confidence DESC);
CREATE INDEX IF NOT EXISTS idx_threat_iocs_last_seen ON threat_iocs(last_seen DESC NULLS LAST);
CREATE INDEX IF NOT EXISTS idx_threat_iocs_active ON threat_iocs(is_active);
CREATE INDEX IF NOT EXISTS idx_threat_iocs_ttl_at ON threat_iocs(ttl_at);
CREATE INDEX IF NOT EXISTS idx_threat_iocs_value_active ON threat_iocs(value, is_active);
CREATE INDEX IF NOT EXISTS idx_threat_iocs_type_value ON threat_iocs(type, value);

CREATE INDEX IF NOT EXISTS idx_feed_runs_source_run_at ON feed_runs(source_name, run_at DESC);
CREATE INDEX IF NOT EXISTS idx_cve_context_kev_epss ON cve_context(kev_listed, epss_score DESC NULLS LAST);
CREATE INDEX IF NOT EXISTS idx_threat_alerts_status_seen ON threat_alerts(status, seen_at DESC);
CREATE INDEX IF NOT EXISTS idx_threat_alerts_asset_id ON threat_alerts(asset_id);
CREATE INDEX IF NOT EXISTS idx_threat_alerts_ioc_id ON threat_alerts(ioc_id);
CREATE INDEX IF NOT EXISTS idx_mitre_technique_stats_count ON mitre_technique_stats(count_seen DESC);

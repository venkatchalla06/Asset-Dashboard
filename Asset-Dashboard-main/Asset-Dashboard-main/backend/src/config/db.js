const { Pool } = require('pg');
const { runThreatIntelMigration } = require('../db/migrate');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || 'apepdcl_inventory',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

pool.on('error', (err) => {
  console.error('[DB] Unexpected pool error:', err.message);
});

const initSchema = async () => {
  await pool.query('CREATE EXTENSION IF NOT EXISTS pgcrypto;');

  // ──────────────────────────── Core tables ────────────────────────────
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'Initiator',
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      designation TEXT,
      department TEXT,
      mobile TEXT,
      vlan_zones JSONB NOT NULL DEFAULT '[]'::jsonb,
      data_centres JSONB NOT NULL DEFAULT '[]'::jsonb,
      is_active BOOLEAN NOT NULL DEFAULT TRUE,
      last_login TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS assets (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      asset_id TEXT UNIQUE NOT NULL,
      ip_address TEXT UNIQUE NOT NULL,
      hostname TEXT NOT NULL,
      data JSONB NOT NULL,
      is_public_facing BOOLEAN NOT NULL DEFAULT FALSE,
      owner_email TEXT,
      secondary_owner_email TEXT,
      owner_manager_email TEXT,
      business_unit TEXT,
      risk_score NUMERIC(5,2) DEFAULT 0,
      created_by UUID,
      updated_by UUID,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  // Ensure new asset columns exist (idempotent for existing databases)
  await pool.query(`
    ALTER TABLE assets
      ADD COLUMN IF NOT EXISTS is_public_facing BOOLEAN NOT NULL DEFAULT FALSE,
      ADD COLUMN IF NOT EXISTS owner_email TEXT,
      ADD COLUMN IF NOT EXISTS secondary_owner_email TEXT,
      ADD COLUMN IF NOT EXISTS owner_manager_email TEXT,
      ADD COLUMN IF NOT EXISTS business_unit TEXT,
      ADD COLUMN IF NOT EXISTS risk_score NUMERIC(5,2) DEFAULT 0;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS changes (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      change_id TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Draft',
      change_type TEXT NOT NULL,
      risk_level TEXT NOT NULL,
      urgency TEXT NOT NULL DEFAULT 'Normal',
      created_by UUID,
      updated_by UUID,
      data JSONB NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS audit_logs (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT NOT NULL,
      user_id UUID,
      username TEXT NOT NULL,
      user_role TEXT NOT NULL,
      ip_address TEXT,
      user_agent TEXT,
      old_values JSONB,
      new_values JSONB,
      description TEXT NOT NULL,
      metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  // ──────────────────────── Scan infrastructure ────────────────────────
  await pool.query(`
    CREATE TABLE IF NOT EXISTS scan_jobs (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      nessus_scan_id TEXT NOT NULL,
      scanner TEXT NOT NULL DEFAULT 'nessus',
      scan_name TEXT NOT NULL,
      policy_id TEXT,
      scan_type TEXT NOT NULL DEFAULT 'unauthenticated',
      asset_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
      target_ips JSONB NOT NULL DEFAULT '[]'::jsonb,
      target_hostnames JSONB NOT NULL DEFAULT '[]'::jsonb,
      status TEXT NOT NULL DEFAULT 'launched',
      export_file_hash TEXT,
      initiated_by UUID,
      initiated_by_name TEXT,
      schedule_at TIMESTAMPTZ,
      started_at TIMESTAMPTZ,
      completed_at TIMESTAMPTZ,
      error_message TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    ALTER TABLE scan_jobs
      ADD COLUMN IF NOT EXISTS scan_type TEXT NOT NULL DEFAULT 'unauthenticated',
      ADD COLUMN IF NOT EXISTS export_file_hash TEXT;
  `);

  // ──────────────────────── Vulnerability data ─────────────────────────
  await pool.query(`
    CREATE TABLE IF NOT EXISTS vulnerability_findings (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      source TEXT NOT NULL DEFAULT 'nessus',
      plugin_id TEXT,
      plugin_name TEXT,
      severity TEXT NOT NULL,
      cve TEXT,
      cvss_score NUMERIC(4,1),
      status TEXT NOT NULL DEFAULT 'Open',
      host_ip TEXT,
      host_name TEXT,
      port TEXT,
      protocol TEXT,
      first_seen TIMESTAMPTZ,
      last_seen TIMESTAMPTZ,
      solution TEXT,
      synopsis TEXT,
      description TEXT,
      data JSONB NOT NULL DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS vulnerabilities (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      scan_job_id UUID REFERENCES scan_jobs(id) ON DELETE SET NULL,
      asset_id UUID REFERENCES assets(id) ON DELETE SET NULL,
      plugin_id TEXT,
      plugin_name TEXT,
      plugin_family TEXT,
      plugin_type TEXT,
      cve TEXT,
      cvss_v2_base_score NUMERIC(4,1),
      cvss_v3_base_score NUMERIC(4,1),
      cvss_v3_vector TEXT,
      cvss_score NUMERIC(4,1),
      vpr_score NUMERIC(4,1),
      risk_factor TEXT,
      severity TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      solution TEXT,
      see_also TEXT,
      plugin_output TEXT,
      host_ip TEXT,
      host_fqdn TEXT,
      os TEXT,
      mac_address TEXT,
      port TEXT,
      protocol TEXT,
      exploit_available BOOLEAN,
      exploit_ease TEXT,
      patch_publication_date DATE,
      vuln_publication_date DATE,
      plugin_publication_date DATE,
      epss_score NUMERIC(6,4),
      epss_percentile NUMERIC(6,4),
      in_cisa_kev BOOLEAN NOT NULL DEFAULT FALSE,
      kev_due_date DATE,
      is_public_facing BOOLEAN NOT NULL DEFAULT FALSE,
      sla_due_date TIMESTAMPTZ,
      sla_original_due_date TIMESTAMPTZ,
      sla_extended_by UUID,
      sla_extension_reason TEXT,
      regression BOOLEAN NOT NULL DEFAULT FALSE,
      not_seen_count INTEGER NOT NULL DEFAULT 0,
      scan_type TEXT NOT NULL DEFAULT 'unauthenticated',
      compliance_tags JSONB NOT NULL DEFAULT '[]'::jsonb,
      false_positive BOOLEAN NOT NULL DEFAULT FALSE,
      false_positive_reason TEXT,
      false_positive_by UUID,
      jira_ticket_id TEXT,
      servicenow_ticket_id TEXT,
      first_seen TIMESTAMPTZ,
      last_seen TIMESTAMPTZ,
      status TEXT NOT NULL DEFAULT 'open',
      assigned_to UUID,
      assigned_due_date TIMESTAMPTZ,
      accepted_risk_reason TEXT,
      source TEXT NOT NULL DEFAULT 'nessus',
      data JSONB NOT NULL DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  // Idempotent column additions for existing vuln tables
  await pool.query(`
    ALTER TABLE vulnerabilities
      ADD COLUMN IF NOT EXISTS plugin_name TEXT,
      ADD COLUMN IF NOT EXISTS plugin_family TEXT,
      ADD COLUMN IF NOT EXISTS plugin_type TEXT,
      ADD COLUMN IF NOT EXISTS cvss_v2_base_score NUMERIC(4,1),
      ADD COLUMN IF NOT EXISTS cvss_v3_base_score NUMERIC(4,1),
      ADD COLUMN IF NOT EXISTS cvss_v3_vector TEXT,
      ADD COLUMN IF NOT EXISTS vpr_score NUMERIC(4,1),
      ADD COLUMN IF NOT EXISTS risk_factor TEXT,
      ADD COLUMN IF NOT EXISTS see_also TEXT,
      ADD COLUMN IF NOT EXISTS os TEXT,
      ADD COLUMN IF NOT EXISTS mac_address TEXT,
      ADD COLUMN IF NOT EXISTS exploit_available BOOLEAN,
      ADD COLUMN IF NOT EXISTS exploit_ease TEXT,
      ADD COLUMN IF NOT EXISTS patch_publication_date DATE,
      ADD COLUMN IF NOT EXISTS vuln_publication_date DATE,
      ADD COLUMN IF NOT EXISTS plugin_publication_date DATE,
      ADD COLUMN IF NOT EXISTS epss_score NUMERIC(6,4),
      ADD COLUMN IF NOT EXISTS epss_percentile NUMERIC(6,4),
      ADD COLUMN IF NOT EXISTS in_cisa_kev BOOLEAN NOT NULL DEFAULT FALSE,
      ADD COLUMN IF NOT EXISTS kev_due_date DATE,
      ADD COLUMN IF NOT EXISTS is_public_facing BOOLEAN NOT NULL DEFAULT FALSE,
      ADD COLUMN IF NOT EXISTS sla_due_date TIMESTAMPTZ,
      ADD COLUMN IF NOT EXISTS sla_original_due_date TIMESTAMPTZ,
      ADD COLUMN IF NOT EXISTS sla_extended_by UUID,
      ADD COLUMN IF NOT EXISTS sla_extension_reason TEXT,
      ADD COLUMN IF NOT EXISTS regression BOOLEAN NOT NULL DEFAULT FALSE,
      ADD COLUMN IF NOT EXISTS not_seen_count INTEGER NOT NULL DEFAULT 0,
      ADD COLUMN IF NOT EXISTS scan_type TEXT NOT NULL DEFAULT 'unauthenticated',
      ADD COLUMN IF NOT EXISTS compliance_tags JSONB NOT NULL DEFAULT '[]'::jsonb,
      ADD COLUMN IF NOT EXISTS false_positive BOOLEAN NOT NULL DEFAULT FALSE,
      ADD COLUMN IF NOT EXISTS false_positive_reason TEXT,
      ADD COLUMN IF NOT EXISTS false_positive_by UUID,
      ADD COLUMN IF NOT EXISTS jira_ticket_id TEXT,
      ADD COLUMN IF NOT EXISTS servicenow_ticket_id TEXT;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS vuln_assignments (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      vulnerability_id UUID NOT NULL REFERENCES vulnerabilities(id) ON DELETE CASCADE,
      assigned_to UUID,
      assigned_by UUID,
      priority TEXT,
      due_date TIMESTAMPTZ,
      notes TEXT,
      status TEXT NOT NULL DEFAULT 'open',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS vuln_comments (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      vulnerability_id UUID NOT NULL REFERENCES vulnerabilities(id) ON DELETE CASCADE,
      user_id UUID,
      comment TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS vulnerability_tickets (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      ticket_id TEXT UNIQUE NOT NULL,
      vulnerability_id UUID NOT NULL REFERENCES vulnerabilities(id) ON DELETE CASCADE,
      asset_id UUID REFERENCES assets(id) ON DELETE SET NULL,
      owner_name TEXT,
      owner_email TEXT,
      owner_mobile TEXT,
      title TEXT NOT NULL,
      description TEXT,
      priority TEXT NOT NULL DEFAULT 'P2',
      status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','assigned','in_progress','pending_validation','resolved','closed','rejected')),
      assignee_name TEXT,
      assignee_email TEXT,
      resolution_notes TEXT,
      due_date TIMESTAMPTZ,
      created_by UUID,
      updated_by UUID,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  // ──────────────────────── Suppression & approvals ────────────────────
  await pool.query(`
    CREATE TABLE IF NOT EXISTS vuln_suppressions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      plugin_id TEXT NOT NULL,
      asset_id UUID REFERENCES assets(id) ON DELETE CASCADE,
      port TEXT,
      protocol TEXT,
      reason TEXT NOT NULL,
      scope TEXT NOT NULL DEFAULT 'asset',
      is_active BOOLEAN NOT NULL DEFAULT TRUE,
      expires_at TIMESTAMPTZ,
      created_by UUID,
      approved_by UUID,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS pending_approvals (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      action_type TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT NOT NULL,
      requested_by UUID,
      requested_by_name TEXT,
      payload JSONB NOT NULL DEFAULT '{}'::jsonb,
      status TEXT NOT NULL DEFAULT 'pending',
      approver_id UUID,
      approver_name TEXT,
      approval_notes TEXT,
      approved_at TIMESTAMPTZ,
      expires_at TIMESTAMPTZ DEFAULT NOW() + INTERVAL '7 days',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    ALTER TABLE pending_approvals
      ADD COLUMN IF NOT EXISTS expires_at TIMESTAMPTZ DEFAULT NOW() + INTERVAL '7 days';
  `);

  // ──────────────────────── Enrichment / metadata ──────────────────────
  await pool.query(`
    CREATE TABLE IF NOT EXISTS cve_metadata (
      cve TEXT PRIMARY KEY,
      cvss_v3_base_score NUMERIC(4,1),
      cvss_v3_vector TEXT,
      nvd_description TEXT,
      cwe TEXT,
      epss_score NUMERIC(6,4),
      epss_percentile NUMERIC(6,4),
      in_cisa_kev BOOLEAN NOT NULL DEFAULT FALSE,
      kev_due_date DATE,
      refreshed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS cve_kev_catalog (
      cve_id TEXT PRIMARY KEY,
      vendor_project TEXT,
      product TEXT,
      vulnerability_name TEXT,
      date_added DATE,
      short_description TEXT,
      required_action TEXT,
      due_date DATE,
      notes TEXT,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS plugin_metadata (
      plugin_id TEXT PRIMARY KEY,
      plugin_name TEXT,
      plugin_family TEXT,
      plugin_type TEXT,
      synopsis TEXT,
      refreshed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  // ──────────────────────── Operational tables ─────────────────────────
  await pool.query(`
    CREATE TABLE IF NOT EXISTS email_audit_log (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      trigger_type TEXT NOT NULL,
      recipient_email TEXT NOT NULL,
      vuln_id UUID,
      scan_job_id UUID,
      subject TEXT,
      status TEXT NOT NULL DEFAULT 'sent',
      retry_count INTEGER NOT NULL DEFAULT 0,
      last_error TEXT,
      sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS asset_import_logs (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      source TEXT NOT NULL DEFAULT 'api',
      filename TEXT,
      rows_imported INTEGER NOT NULL DEFAULT 0,
      rows_rejected INTEGER NOT NULL DEFAULT 0,
      notes TEXT,
      imported_by UUID,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS scan_target_blocklist (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      target_type TEXT NOT NULL CHECK (target_type IN ('ip', 'cidr', 'hostname')),
      value TEXT NOT NULL UNIQUE,
      reason TEXT,
      is_active BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS maintenance_windows (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      title TEXT NOT NULL,
      starts_at TIMESTAMPTZ NOT NULL,
      ends_at TIMESTAMPTZ NOT NULL,
      reason TEXT,
      is_active BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  // ──────────────────────── Compliance & reporting ─────────────────────
  await pool.query(`
    CREATE TABLE IF NOT EXISTS compliance_mappings (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      framework TEXT NOT NULL,
      control_id TEXT NOT NULL,
      control_name TEXT NOT NULL,
      plugin_family TEXT,
      severity_threshold TEXT,
      notes TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE(framework, control_id)
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS audit_artifacts (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      framework TEXT NOT NULL,
      report_type TEXT NOT NULL DEFAULT 'compliance',
      generated_by UUID,
      generated_by_name TEXT,
      file_path TEXT,
      file_hash TEXT,
      record_count INTEGER,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  // ──────────────────────── VM Management tables ───────────────────────
  await pool.query(`
    CREATE TABLE IF NOT EXISTS virtual_machines (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      asset_id UUID REFERENCES assets(id) ON DELETE SET NULL,
      vm_name TEXT NOT NULL,
      display_name TEXT,
      site TEXT NOT NULL DEFAULT 'DC' CHECK (site IN ('DC', 'DR', 'CLOUD', 'EDGE')),
      hypervisor TEXT NOT NULL DEFAULT 'Other' CHECK (hypervisor IN ('VMware vSphere', 'Hyper-V', 'KVM', 'Proxmox', 'Nutanix', 'XenServer', 'Other')),
      cluster TEXT,
      datastore TEXT,
      host_node TEXT,
      vm_uuid TEXT UNIQUE,
      operating_system TEXT,
      os_version TEXT,
      cpu_cores INTEGER NOT NULL DEFAULT 1,
      cpu_sockets INTEGER NOT NULL DEFAULT 1,
      ram_gb NUMERIC(8,2) NOT NULL DEFAULT 1,
      disk_gb NUMERIC(10,2) NOT NULL DEFAULT 20,
      ip_addresses JSONB NOT NULL DEFAULT '[]'::jsonb,
      mac_addresses JSONB NOT NULL DEFAULT '[]'::jsonb,
      power_state TEXT NOT NULL DEFAULT 'unknown' CHECK (power_state IN ('running','stopped','suspended','paused','unknown','error')),
      vm_status TEXT NOT NULL DEFAULT 'active' CHECK (vm_status IN ('active','decommissioned','maintenance','provisioning','archived')),
      environment TEXT NOT NULL DEFAULT 'production' CHECK (environment IN ('production','staging','development','test','dr')),
      criticality TEXT NOT NULL DEFAULT 'medium' CHECK (criticality IN ('critical','high','medium','low')),
      owner TEXT,
      department TEXT,
      application_name TEXT,
      application_tier TEXT CHECK (application_tier IN ('presentation','application','database','cache','storage','network') OR application_tier IS NULL),
      tags JSONB NOT NULL DEFAULT '[]'::jsonb,
      notes TEXT,
      backup_enabled BOOLEAN NOT NULL DEFAULT FALSE,
      backup_schedule TEXT,
      last_backup_at TIMESTAMPTZ,
      backup_retention_days INTEGER DEFAULT 30,
      dr_enabled BOOLEAN NOT NULL DEFAULT FALSE,
      dr_rpo_minutes INTEGER,
      dr_rto_minutes INTEGER,
      last_patched_at TIMESTAMPTZ,
      patch_compliance_pct NUMERIC(5,2),
      patch_group TEXT,
      provisioned_at TIMESTAMPTZ,
      decommission_date DATE,
      created_by TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS vm_metrics (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      vm_id UUID NOT NULL REFERENCES virtual_machines(id) ON DELETE CASCADE,
      collected_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      cpu_usage_pct NUMERIC(5,2),
      ram_usage_pct NUMERIC(5,2),
      disk_read_mbps NUMERIC(10,2),
      disk_write_mbps NUMERIC(10,2),
      disk_usage_pct NUMERIC(5,2),
      net_in_mbps NUMERIC(10,2),
      net_out_mbps NUMERIC(10,2),
      uptime_seconds BIGINT,
      iops NUMERIC(10,2),
      latency_ms NUMERIC(8,2),
      metadata JSONB NOT NULL DEFAULT '{}'::jsonb
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS vm_snapshots (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      vm_id UUID NOT NULL REFERENCES virtual_machines(id) ON DELETE CASCADE,
      snapshot_name TEXT NOT NULL,
      description TEXT,
      size_gb NUMERIC(10,2),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      created_by TEXT,
      snapshot_type TEXT NOT NULL DEFAULT 'manual' CHECK (snapshot_type IN ('manual','scheduled','pre-patch','pre-change')),
      status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','deleted','expired','corrupted')),
      retention_days INTEGER DEFAULT 7,
      expires_at TIMESTAMPTZ
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS vm_events (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      vm_id UUID NOT NULL REFERENCES virtual_machines(id) ON DELETE CASCADE,
      event_type TEXT NOT NULL CHECK (event_type IN ('power_on','power_off','restart','suspend','resume','snapshot_create','snapshot_delete','backup_start','backup_complete','backup_failed','migration','config_change','alert','error')),
      triggered_by TEXT,
      message TEXT,
      severity TEXT NOT NULL DEFAULT 'info' CHECK (severity IN ('info','warning','error','critical')),
      metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
      occurred_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_vm_metrics_vm_collected ON vm_metrics(vm_id, collected_at DESC);
    CREATE INDEX IF NOT EXISTS idx_vm_events_vm_occurred ON vm_events(vm_id, occurred_at DESC);
    CREATE INDEX IF NOT EXISTS idx_vm_site ON virtual_machines(site);
    CREATE INDEX IF NOT EXISTS idx_vm_power_state ON virtual_machines(power_state);
    CREATE INDEX IF NOT EXISTS idx_vm_status ON virtual_machines(vm_status);
    CREATE INDEX IF NOT EXISTS idx_vm_criticality ON virtual_machines(criticality);
  `);

  // ──────────────────────── User preferences ───────────────────────────
  await pool.query(`
    CREATE TABLE IF NOT EXISTS user_notification_prefs (
      user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      scan_completion BOOLEAN NOT NULL DEFAULT TRUE,
      new_critical BOOLEAN NOT NULL DEFAULT TRUE,
      sla_due_soon BOOLEAN NOT NULL DEFAULT TRUE,
      sla_breach BOOLEAN NOT NULL DEFAULT TRUE,
      regression_alert BOOLEAN NOT NULL DEFAULT TRUE,
      scan_failure BOOLEAN NOT NULL DEFAULT TRUE,
      delivery_mode TEXT NOT NULL DEFAULT 'immediate',
      cvss_threshold NUMERIC(4,1) DEFAULT 0,
      muted_assets JSONB NOT NULL DEFAULT '[]'::jsonb,
      muted_severities JSONB NOT NULL DEFAULT '[]'::jsonb,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  // ──────────────────────── Audit log protection ───────────────────────
  await pool.query(`
    CREATE OR REPLACE FUNCTION block_audit_logs_update_delete()
    RETURNS trigger AS $$
    BEGIN
      RAISE EXCEPTION 'audit_logs is append-only';
    END;
    $$ LANGUAGE plpgsql;
  `);
  await pool.query(`
    DO $$
    BEGIN
      IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'trg_block_audit_logs_update') THEN
        CREATE TRIGGER trg_block_audit_logs_update
        BEFORE UPDATE ON audit_logs
        FOR EACH ROW EXECUTE FUNCTION block_audit_logs_update_delete();
      END IF;
      IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'trg_block_audit_logs_delete') THEN
        CREATE TRIGGER trg_block_audit_logs_delete
        BEFORE DELETE ON audit_logs
        FOR EACH ROW EXECUTE FUNCTION block_audit_logs_update_delete();
      END IF;
    END;
    $$;
  `);

  // ──────────────────────── Default compliance mappings ────────────────
  await pool.query(`
    INSERT INTO compliance_mappings (framework, control_id, control_name, severity_threshold) VALUES
      ('PCI-DSS v4.0', 'Req 6.3', 'Vulnerability Management Process', 'Medium'),
      ('PCI-DSS v4.0', 'Req 11.3', 'External and Internal Vulnerability Scans', 'High'),
      ('ISO 27001:2022', 'A.8.8', 'Management of Technical Vulnerabilities', 'Medium'),
      ('NIST CSF 2.0', 'ID.RA', 'Risk Assessment', 'Low'),
      ('NIST CSF 2.0', 'RS.MI', 'Mitigation', 'High'),
      ('NIST CSF 2.0', 'RC.RP', 'Recovery Planning', 'Critical'),
      ('CIS Controls v8', 'CIS-7', 'Continuous Vulnerability Management', 'Medium'),
      ('DORA', 'Art-9', 'ICT Risk Management', 'High')
    ON CONFLICT (framework, control_id) DO NOTHING;
  `);

  // ──────────────────────────── Indexes ────────────────────────────────
  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_assets_created_at ON assets(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_assets_updated_at ON assets(updated_at DESC);
    CREATE INDEX IF NOT EXISTS idx_assets_vlan ON assets(((data->>'vlan')::int));
    CREATE INDEX IF NOT EXISTS idx_assets_status ON assets((data->>'status'));
    CREATE INDEX IF NOT EXISTS idx_assets_patch_status ON assets((data->>'patchStatus'));
    CREATE INDEX IF NOT EXISTS idx_assets_data_center ON assets((data->>'dataCenter'));
    CREATE INDEX IF NOT EXISTS idx_assets_public_facing ON assets(is_public_facing);
    CREATE INDEX IF NOT EXISTS idx_assets_secondary_owner_email ON assets(secondary_owner_email);
    CREATE INDEX IF NOT EXISTS idx_assets_business_unit ON assets(business_unit);

    CREATE INDEX IF NOT EXISTS idx_changes_status ON changes(status);
    CREATE INDEX IF NOT EXISTS idx_changes_created_at ON changes(created_at DESC);

    CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_audit_logs_entity ON audit_logs(entity_type, entity_id);

    CREATE INDEX IF NOT EXISTS idx_vuln_severity ON vulnerability_findings(severity);
    CREATE INDEX IF NOT EXISTS idx_vuln_status ON vulnerability_findings(status);
    CREATE INDEX IF NOT EXISTS idx_vuln_host_ip ON vulnerability_findings(host_ip);
    CREATE INDEX IF NOT EXISTS idx_vuln_created_at ON vulnerability_findings(created_at DESC);

    CREATE INDEX IF NOT EXISTS idx_scan_jobs_status ON scan_jobs(status);
    CREATE INDEX IF NOT EXISTS idx_scan_jobs_created_at ON scan_jobs(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_scan_jobs_nessus_scan_id ON scan_jobs(nessus_scan_id);
    CREATE INDEX IF NOT EXISTS idx_scan_jobs_export_hash ON scan_jobs(export_file_hash) WHERE export_file_hash IS NOT NULL;

    CREATE INDEX IF NOT EXISTS idx_vulnerabilities_asset_id ON vulnerabilities(asset_id);
    CREATE INDEX IF NOT EXISTS idx_vulnerabilities_severity ON vulnerabilities(severity);
    CREATE INDEX IF NOT EXISTS idx_vulnerabilities_status ON vulnerabilities(status);
    CREATE INDEX IF NOT EXISTS idx_vulnerabilities_cve ON vulnerabilities(cve);
    CREATE INDEX IF NOT EXISTS idx_vulnerabilities_last_seen ON vulnerabilities(last_seen DESC);
    CREATE INDEX IF NOT EXISTS idx_vulnerabilities_sla_due_date ON vulnerabilities(sla_due_date);
    CREATE INDEX IF NOT EXISTS idx_vulnerabilities_plugin_id ON vulnerabilities(plugin_id);
    CREATE INDEX IF NOT EXISTS idx_vulnerabilities_in_cisa_kev ON vulnerabilities(in_cisa_kev) WHERE in_cisa_kev = TRUE;
    CREATE INDEX IF NOT EXISTS idx_vulnerabilities_regression ON vulnerabilities(regression) WHERE regression = TRUE;
    CREATE INDEX IF NOT EXISTS idx_vulnerabilities_public_facing ON vulnerabilities(is_public_facing);
    CREATE INDEX IF NOT EXISTS idx_vulnerabilities_scan_type ON vulnerabilities(scan_type);

    CREATE INDEX IF NOT EXISTS idx_vuln_assignments_vulnerability_id ON vuln_assignments(vulnerability_id);
    CREATE INDEX IF NOT EXISTS idx_vuln_comments_vulnerability_id ON vuln_comments(vulnerability_id);
    CREATE INDEX IF NOT EXISTS idx_vuln_tickets_vulnerability_id ON vulnerability_tickets(vulnerability_id);
    CREATE INDEX IF NOT EXISTS idx_vuln_tickets_asset_id ON vulnerability_tickets(asset_id);
    CREATE INDEX IF NOT EXISTS idx_vuln_tickets_status ON vulnerability_tickets(status);
    CREATE INDEX IF NOT EXISTS idx_vuln_tickets_owner_email ON vulnerability_tickets(owner_email);

    CREATE INDEX IF NOT EXISTS idx_vuln_suppressions_active ON vuln_suppressions(plugin_id, is_active);
    CREATE INDEX IF NOT EXISTS idx_vuln_suppressions_asset ON vuln_suppressions(asset_id) WHERE asset_id IS NOT NULL;

    CREATE INDEX IF NOT EXISTS idx_scan_target_blocklist_active ON scan_target_blocklist(is_active);
    CREATE INDEX IF NOT EXISTS idx_maintenance_windows_active ON maintenance_windows(is_active);
    CREATE INDEX IF NOT EXISTS idx_maintenance_windows_time ON maintenance_windows(starts_at, ends_at);

    CREATE INDEX IF NOT EXISTS idx_pending_approvals_status ON pending_approvals(status);
    CREATE INDEX IF NOT EXISTS idx_pending_approvals_entity ON pending_approvals(entity_type, entity_id);
    CREATE INDEX IF NOT EXISTS idx_pending_approvals_requester ON pending_approvals(requested_by);

    CREATE INDEX IF NOT EXISTS idx_cve_metadata_refreshed ON cve_metadata(refreshed_at);
    CREATE INDEX IF NOT EXISTS idx_email_audit_log_created ON email_audit_log(sent_at DESC);
    CREATE INDEX IF NOT EXISTS idx_email_audit_log_dedup ON email_audit_log(trigger_type, vuln_id, recipient_email, sent_at);
    CREATE INDEX IF NOT EXISTS idx_asset_import_logs_created_at ON asset_import_logs(created_at DESC);
  `);
};

const connectDB = async () => {
  try {
    await pool.query('SELECT 1;');
    await initSchema();
    await runThreatIntelMigration(pool);
    console.log('[DB] PostgreSQL connected and schema ready');
    return pool;
  } catch (error) {
    console.error(`[DB] Connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
module.exports.pool = pool;

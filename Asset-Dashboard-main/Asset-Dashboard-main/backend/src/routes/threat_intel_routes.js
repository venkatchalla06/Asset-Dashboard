const express = require('express');
const { query } = require('../db/db_client');
const { runThreatIntelRefresh } = require('../scheduler/feed_scheduler');
const { runAssetMatcher } = require('../services/asset_matcher');
const { getCveThreatContext } = require('../services/cve_enricher');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();
router.use(verifyToken);

const FEED_CONFIG = [
  { key: 'cisa_kev', env: 'CISA_KEV_URL' },
  { key: 'epss', env: 'EPSS_API_URL' },
  { key: 'abuse_ch', env: 'URLHAUS_CSV_URL' },
  { key: 'remaining_osint', env: 'OPENPHISH_FEED_URL' },
];

const toInt = (v, d) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};

router.get('/iocs', async (req, res) => {
  try {
    const page = Math.max(1, toInt(req.query.page, 1));
    const limit = Math.min(200, Math.max(1, toInt(req.query.limit, 50)));
    const offset = (page - 1) * limit;
    const type = req.query.type ? String(req.query.type).toLowerCase() : null;
    const minConfidence = req.query.minConfidence ? Number(req.query.minConfidence) : null;
    const search = req.query.search ? `%${String(req.query.search).toLowerCase()}%` : null;

    const clauses = ['is_active = TRUE'];
    const params = [];
    if (type) {
      params.push(type);
      clauses.push(`type = $${params.length}`);
    }
    if (Number.isFinite(minConfidence)) {
      params.push(minConfidence);
      clauses.push(`confidence >= $${params.length}`);
    }
    if (search) {
      params.push(search);
      clauses.push(`lower(value) LIKE $${params.length}`);
    }
    const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';

    const [rows, count] = await Promise.all([
      query(
        `SELECT * FROM threat_iocs ${where} ORDER BY confidence DESC, last_seen DESC NULLS LAST LIMIT $${
          params.length + 1
        } OFFSET $${params.length + 2}`,
        [...params, limit, offset]
      ),
      query(`SELECT COUNT(*)::int AS total FROM threat_iocs ${where}`, params),
    ]);

    return res.json({
      success: true,
      data: rows.rows,
      pagination: { page, limit, total: count.rows[0]?.total || 0 },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/actors', async (req, res) => {
  try {
    const rows = await query(
      'SELECT * FROM threat_actors ORDER BY updated_at DESC LIMIT $1',
      [Math.min(200, Math.max(1, toInt(req.query.limit, 100)))]
    );
    return res.json({ success: true, data: rows.rows });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/cve-context/:cveId', async (req, res) => {
  try {
    const out = await getCveThreatContext(req.params.cveId);
    return res.json({ success: true, data: out });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/asset-match', async (req, res) => {
  try {
    const matches = await runAssetMatcher();
    const onlyFlagged = String(req.query.flaggedOnly || 'false') === 'true';
    const data = onlyFlagged
      ? matches.filter((m) => m.threatStatus === 'SUSPICIOUS' || m.threatStatus === 'COMPROMISED')
      : matches;
    return res.json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/trending', async (req, res) => {
  try {
    const rows = await query(
      `
      SELECT type, COUNT(*)::int AS count
      FROM threat_iocs
      WHERE is_active = TRUE
        AND COALESCE(last_seen, created_at) > NOW() - INTERVAL '1 day'
      GROUP BY type
      ORDER BY count DESC
      LIMIT 10
      `
    );
    return res.json({ success: true, data: rows.rows });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/feed-health', async (req, res) => {
  try {
    const historyLimit = Math.min(20, Math.max(3, toInt(req.query.historyLimit, 8)));
    const latestRuns = await query(
      `
      SELECT DISTINCT ON (source_name)
        source_name,
        run_at,
        duration_ms,
        status,
        error_message,
        metadata
      FROM feed_runs
      ORDER BY source_name, run_at DESC
      `
    );
    const recentRuns = await query(
      `
      SELECT source_name, run_at, duration_ms, status, error_message
      FROM (
        SELECT
          source_name, run_at, duration_ms, status, error_message,
          ROW_NUMBER() OVER (PARTITION BY source_name ORDER BY run_at DESC) AS rn
        FROM feed_runs
      ) r
      WHERE rn <= $1
      ORDER BY source_name, run_at DESC
      `,
      [historyLimit]
    );

    const runBySource = new Map(latestRuns.rows.map((r) => [r.source_name, r]));
    const historyBySource = recentRuns.rows.reduce((acc, row) => {
      if (!acc[row.source_name]) acc[row.source_name] = [];
      acc[row.source_name].push(row);
      return acc;
    }, {});
    const data = FEED_CONFIG.map((f) => {
      const run = runBySource.get(f.key) || null;
      const history = historyBySource[f.key] || [];
      const configured = Boolean(process.env[f.env]);
      const staleMinutes = run?.run_at
        ? Math.floor((Date.now() - new Date(run.run_at).getTime()) / 60000)
        : null;
      const lastFailure = history.find((h) => h.status === 'failed') || null;
      const lastFailureAgeMinutes = lastFailure?.run_at
        ? Math.floor((Date.now() - new Date(lastFailure.run_at).getTime()) / 60000)
        : null;
      return {
        source: f.key,
        configured,
        envKey: f.env,
        hasRun: Boolean(run),
        status: run?.status || (configured ? 'never_run' : 'not_configured'),
        lastRunAt: run?.run_at || null,
        staleMinutes,
        durationMs: run?.duration_ms || null,
        error: run?.error_message || null,
        stats: run?.metadata || null,
        lastFailureAgeMinutes,
        recentDurationsMs: history
          .map((h) => Number(h.duration_ms || 0))
          .filter((d) => Number.isFinite(d) && d >= 0),
        recentStatuses: history.map((h) => h.status),
      };
    });

    const summary = {
      total: data.length,
      healthy: data.filter((x) => x.status === 'success').length,
      failing: data.filter((x) => x.status === 'failed').length,
      stale: data.filter((x) => x.staleMinutes !== null && x.staleMinutes > 180).length,
    };

    return res.json({ success: true, data, summary });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/refresh', async (req, res) => {
  try {
    const out = await runThreatIntelRefresh();
    return res.json({ success: true, data: out });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/mitre-heatmap', async (req, res) => {
  try {
    const rows = await query(
      `
      SELECT technique_id, technique_name, tactic, count_seen, last_seen
      FROM mitre_technique_stats
      ORDER BY count_seen DESC, last_seen DESC
      LIMIT 500
      `
    );
    return res.json({ success: true, data: rows.rows });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/alerts/stream', async (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  const push = async () => {
    try {
      const rows = await query(
        `
        SELECT id, asset_id, asset_ip, asset_hostname, ioc_value, confidence, severity, status, seen_at
        FROM threat_alerts
        WHERE seen_at > NOW() - INTERVAL '24 hours'
        ORDER BY seen_at DESC
        LIMIT 100
        `
      );
      res.write(`data: ${JSON.stringify(rows.rows)}\n\n`);
    } catch (e) {
      res.write(`event: error\ndata: ${JSON.stringify({ message: e.message })}\n\n`);
    }
  };

  await push();
  const timer = setInterval(push, 15000);
  req.on('close', () => {
    clearInterval(timer);
    res.end();
  });
});

module.exports = router;

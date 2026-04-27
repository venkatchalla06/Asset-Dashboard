const cron = require('node-cron');

const { runCisaKevCollector } = require('../collectors/cisa_kev_collector');
const { runEpssCollector } = require('../collectors/epss_collector');
const { runAbuseChCollector } = require('../collectors/abusech_collector');
const { runRemainingSourcesCollector } = require('../collectors/osint_collectors');
const { persistAssetAlerts } = require('../services/asset_matcher');
const { enrichVulnerabilityCves } = require('../services/cve_enricher');
const { expireStaleIocs } = require('../services/ttl_manager');

const THREAT_INTEL_REFRESH_CRON = process.env.THREAT_INTEL_REFRESH_CRON || '*/45 * * * *';
const THREAT_TTL_CRON = process.env.THREAT_TTL_CRON || '0 */2 * * *';

const runThreatIntelRefresh = async () => {
  const summary = {
    cisaKev: null,
    epss: null,
    abuseCh: null,
    remainingOsint: null,
    enrichment: null,
    matcher: null,
    ttl: null,
  };
  summary.cisaKev = await runCisaKevCollector();
  summary.epss = await runEpssCollector();
  summary.abuseCh = await runAbuseChCollector();
  summary.remainingOsint = await runRemainingSourcesCollector();
  summary.enrichment = await enrichVulnerabilityCves();
  summary.matcher = await persistAssetAlerts();
  summary.ttl = await expireStaleIocs();
  return summary;
};

const startThreatIntelScheduler = () => {
  cron.schedule(THREAT_INTEL_REFRESH_CRON, async () => {
    try {
      const result = await runThreatIntelRefresh();
      console.log('[ThreatIntelScheduler] Refresh complete', JSON.stringify(result));
    } catch (error) {
      console.error('[ThreatIntelScheduler] Refresh failed:', error.message);
    }
  });

  cron.schedule(THREAT_TTL_CRON, async () => {
    try {
      const ttl = await expireStaleIocs();
      if (ttl.expired) {
        console.log(`[ThreatIntelScheduler] Expired ${ttl.expired} IOC(s)`);
      }
    } catch (error) {
      console.error('[ThreatIntelScheduler] TTL task failed:', error.message);
    }
  });

  console.log(
    `[ThreatIntelScheduler] Jobs registered (refresh="${THREAT_INTEL_REFRESH_CRON}", ttl="${THREAT_TTL_CRON}")`
  );
};

module.exports = {
  startThreatIntelScheduler,
  runThreatIntelRefresh,
};

import { useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import axios from 'axios'
import useThreatIntel from '../hooks/useThreatIntel'
import useAssetMatching from '../hooks/useAssetMatching'
import IOCFeedTable from '../components/threat-intel/IOCFeedTable'
import AssetRiskEnrichment from '../components/threat-intel/AssetRiskEnrichment'
import GlobalThreatMap from '../components/threat-intel/GlobalThreatMap'
import MitreHeatmap from '../components/threat-intel/MitreHeatmap'
import AlertBar from '../components/threat-intel/AlertBar'
import FeedHealthPanel from '../components/threat-intel/FeedHealthPanel'

export default function ThreatIntelDashboard() {
  const { iocs, actors, trending, heatmap, feedHealth, loading, error, refresh } = useThreatIntel()
  const { matches, refresh: refreshMatches } = useAssetMatching()
  const [autoRefreshing, setAutoRefreshing] = useState(false)

  const runRefresh = async () => {
    await axios.post('/threat-intel/refresh')
    await Promise.all([refresh(), refreshMatches()])
  }

  useEffect(() => {
    const id = setInterval(async () => {
      setAutoRefreshing(true)
      try {
        await Promise.all([refresh(), refreshMatches()])
      } finally {
        setAutoRefreshing(false)
      }
    }, 45000)
    return () => clearInterval(id)
  }, [refresh, refreshMatches])

  const healthSummary = feedHealth?.summary || { healthy: 0, total: 0, failing: 0, stale: 0 }

  return (
    <div className="animate-fadeIn space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Threat Intelligence Dashboard</h1>
          <p className="text-gray-400 text-sm">Live enrichment for IOC, CVE and asset exposure.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded-lg border border-navy-500 bg-navy-700 text-xs">
            <span className="text-gray-500">Feeds:</span>{' '}
            <span className={healthSummary.failing ? 'text-red-400' : 'text-green-400'}>
              {healthSummary.healthy}/{healthSummary.total}
            </span>
            {!!healthSummary.stale && <span className="text-amber-400"> | stale {healthSummary.stale}</span>}
          </div>
          <button onClick={runRefresh} className="flex items-center gap-2 px-3 py-2 bg-teal-400 text-navy-900 rounded-lg text-sm font-semibold hover:bg-teal-500">
            <RefreshCw className={`w-4 h-4 ${autoRefreshing ? 'animate-spin' : ''}`} />
            Refresh Feeds
          </button>
        </div>
      </div>

      <AlertBar matches={matches} />

      {error && <div className="text-sm text-red-400">{error}</div>}
      {loading && <div className="text-sm text-gray-500">Loading threat feeds...</div>}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2"><IOCFeedTable iocs={iocs} /></div>
        <div className="bg-navy-700 border border-navy-600 rounded-xl p-4">
          <div className="text-sm font-semibold text-white mb-2">Threat Actors</div>
          <div className="space-y-2 max-h-[360px] overflow-y-auto">
            {!actors.length && <div className="text-xs text-gray-500">No actor profiles yet</div>}
            {actors.slice(0, 25).map((a) => (
              <div key={a.id} className="bg-navy-800 rounded-lg px-3 py-2">
                <div className="text-sm text-white">{a.name}</div>
                <div className="text-xs text-gray-500">{(a.aliases || []).slice(0, 3).join(', ') || 'No aliases'}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <AssetRiskEnrichment matches={matches} />
        <GlobalThreatMap trending={trending} />
      </div>

      <div className="bg-navy-700 border border-navy-600 rounded-xl p-4">
        <div className="text-sm font-semibold text-white mb-2">TIP Stack (OpenCTI + MISP)</div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 text-xs">
          {[
            { label: 'OpenCTI', url: 'http://localhost:8080' },
            { label: 'MISP', url: 'https://localhost:8443' },
            { label: 'RabbitMQ UI', url: 'http://localhost:15672' },
            { label: 'MinIO Console', url: 'http://localhost:9001' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="bg-navy-800 border border-navy-600 rounded-lg px-3 py-2 text-gray-300 hover:text-teal-400 hover:border-teal-400/40 transition-colors"
            >
              <div className="font-semibold">{item.label}</div>
              <div className="text-gray-500 mt-0.5">{item.url}</div>
            </a>
          ))}
        </div>
      </div>

      <FeedHealthPanel feedHealth={feedHealth} />

      <MitreHeatmap rows={heatmap} />
    </div>
  )
}

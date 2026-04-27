import { useState } from 'react'

export default function FeedHealthPanel({ feedHealth }) {
  const rows = feedHealth?.data || []
  const summary = feedHealth?.summary || { total: 0, healthy: 0, failing: 0, stale: 0 }
  const [expanded, setExpanded] = useState(null)

  const statusClass = (status) => {
    if (status === 'success') return 'text-green-400'
    if (status === 'failed') return 'text-red-400'
    if (status === 'never_run') return 'text-amber-400'
    return 'text-gray-500'
  }
  const sparkBars = (durations = []) => {
    if (!durations.length) return '...'
    const max = Math.max(...durations, 1)
    const blocks = '._-:=+*#'
    return durations
      .slice()
      .reverse()
      .slice(0, 8)
      .map((d) => blocks[Math.min(blocks.length - 1, Math.floor((d / max) * (blocks.length - 1)))])
      .join('')
  }

  return (
    <div className="bg-navy-700 border border-navy-600 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm font-semibold text-white">Feed Health</div>
        <div className="text-xs text-gray-500">
          {summary.healthy}/{summary.total} healthy
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-3">
        <div className="bg-navy-800 rounded px-2 py-1.5">
          <div className="text-[11px] text-gray-500">Healthy</div>
          <div className="text-sm text-green-400 font-semibold">{summary.healthy}</div>
        </div>
        <div className="bg-navy-800 rounded px-2 py-1.5">
          <div className="text-[11px] text-gray-500">Failing</div>
          <div className="text-sm text-red-400 font-semibold">{summary.failing}</div>
        </div>
        <div className="bg-navy-800 rounded px-2 py-1.5">
          <div className="text-[11px] text-gray-500">Stale</div>
          <div className="text-sm text-amber-400 font-semibold">{summary.stale}</div>
        </div>
        <div className="bg-navy-800 rounded px-2 py-1.5">
          <div className="text-[11px] text-gray-500">Total</div>
          <div className="text-sm text-teal-400 font-semibold">{summary.total}</div>
        </div>
      </div>

      <div className="space-y-2 max-h-56 overflow-y-auto">
        {!rows.length && <div className="text-xs text-gray-500">No feed health data yet</div>}
        {rows.map((r) => (
          <div key={r.source} className="bg-navy-800 rounded-lg px-3 py-2">
            <button
              type="button"
              onClick={() => setExpanded((p) => (p === r.source ? null : r.source))}
              className="w-full flex items-center justify-between"
            >
              <div className="text-xs text-white">{r.source}</div>
              <div className={`text-xs font-semibold ${statusClass(r.status)}`}>{r.status}</div>
            </button>
            <div className="text-[11px] text-gray-500 mt-1">
              {r.lastRunAt ? `Last run ${new Date(r.lastRunAt).toLocaleString()}` : 'No runs yet'}
              {r.staleMinutes !== null ? ` | stale ${r.staleMinutes}m` : ''}
            </div>
            <div className="text-[11px] text-gray-500 mt-1 flex items-center gap-2">
              <span className="text-gray-600">Duration trend</span>
              <span className="font-mono text-teal-400">{sparkBars(r.recentDurationsMs || [])}</span>
              {r.lastFailureAgeMinutes !== null && (
                <span className="text-red-400">last fail {r.lastFailureAgeMinutes}m ago</span>
              )}
            </div>
            {r.error && <div className="text-[11px] text-red-400 mt-1 truncate">{r.error}</div>}
            {expanded === r.source && r.stats && (
              <pre className="mt-2 p-2 bg-navy-900 rounded text-[10px] text-gray-400 overflow-x-auto">
                {JSON.stringify(r.stats, null, 2)}
              </pre>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

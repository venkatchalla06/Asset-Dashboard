export default function AlertBar({ matches }) {
  const total = matches.length
  const highest = matches.reduce((m, x) => Math.max(m, x.highestConfidence || 0), 0)
  return (
    <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-2 flex items-center justify-between">
      <div className="text-sm text-red-400 font-semibold">Threat Alerting</div>
      <div className="text-xs text-gray-300">
        {total} matched assets | max confidence {highest}
      </div>
    </div>
  )
}

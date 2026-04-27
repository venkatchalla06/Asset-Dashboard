export default function RiskBadge({ status }) {
  const s = String(status || 'CLEAN').toUpperCase()
  const map = {
    CLEAN: 'bg-green-500/15 text-green-400 border-green-500/30',
    SUSPICIOUS: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    COMPROMISED: 'bg-red-500/15 text-red-400 border-red-500/30',
  }
  return (
    <span className={`px-2 py-0.5 text-xs rounded-full border font-semibold ${map[s] || map.CLEAN}`}>
      {s}
    </span>
  )
}

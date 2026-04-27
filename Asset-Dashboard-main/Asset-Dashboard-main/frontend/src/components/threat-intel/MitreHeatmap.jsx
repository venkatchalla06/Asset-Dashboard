export default function MitreHeatmap({ rows }) {
  return (
    <div className="bg-navy-700 border border-navy-600 rounded-xl p-4">
      <div className="text-sm font-semibold text-white mb-3">MITRE Heatmap</div>
      <div className="space-y-2 max-h-56 overflow-y-auto">
        {!rows.length && <div className="text-xs text-gray-500">No MITRE technique stats yet</div>}
        {rows.slice(0, 20).map((r) => (
          <div key={r.technique_id} className="grid grid-cols-[1fr_auto] gap-3 items-center">
            <div>
              <div className="text-xs text-white">{r.technique_id} - {r.technique_name}</div>
              <div className="text-[11px] text-gray-500">{r.tactic || 'unknown tactic'}</div>
            </div>
            <div className="text-xs text-teal-400 font-semibold">{r.count_seen}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

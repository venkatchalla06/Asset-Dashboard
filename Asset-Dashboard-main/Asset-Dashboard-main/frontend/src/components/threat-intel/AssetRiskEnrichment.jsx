import RiskBadge from '../shared/RiskBadge'

export default function AssetRiskEnrichment({ matches }) {
  const compromised = matches.filter((m) => m.threatStatus === 'COMPROMISED').length
  const suspicious = matches.filter((m) => m.threatStatus === 'SUSPICIOUS').length

  return (
    <div className="bg-navy-700 border border-navy-600 rounded-xl p-4">
      <div className="text-sm font-semibold text-white mb-3">Asset Risk Enrichment</div>
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-navy-800 rounded-lg p-3">
          <div className="text-xs text-gray-500">Matched Assets</div>
          <div className="text-xl text-teal-400 font-bold">{matches.length}</div>
        </div>
        <div className="bg-navy-800 rounded-lg p-3">
          <div className="text-xs text-gray-500">Compromised</div>
          <div className="text-xl text-red-400 font-bold">{compromised}</div>
        </div>
        <div className="bg-navy-800 rounded-lg p-3">
          <div className="text-xs text-gray-500">Suspicious</div>
          <div className="text-xl text-amber-400 font-bold">{suspicious}</div>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <RiskBadge status="COMPROMISED" />
        <RiskBadge status="SUSPICIOUS" />
        <RiskBadge status="CLEAN" />
      </div>
    </div>
  )
}

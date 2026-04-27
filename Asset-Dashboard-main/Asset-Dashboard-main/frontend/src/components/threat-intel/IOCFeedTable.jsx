import ConfidenceScore from '../shared/ConfidenceScore'
import TLPBadge from '../shared/TLPBadge'

export default function IOCFeedTable({ iocs }) {
  return (
    <div className="bg-navy-700 border border-navy-600 rounded-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-navy-600 text-sm font-semibold text-white">IOC Feed</div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-navy-800 border-b border-navy-600">
            <tr>
              <th className="px-3 py-2 text-left text-xs text-gray-500 uppercase">Type</th>
              <th className="px-3 py-2 text-left text-xs text-gray-500 uppercase">Value</th>
              <th className="px-3 py-2 text-left text-xs text-gray-500 uppercase">Confidence</th>
              <th className="px-3 py-2 text-left text-xs text-gray-500 uppercase">TLP</th>
              <th className="px-3 py-2 text-left text-xs text-gray-500 uppercase">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-600/50">
            {!iocs.length && (
              <tr><td colSpan={5} className="px-3 py-8 text-center text-gray-500">No IOC data</td></tr>
            )}
            {iocs.map((ioc) => (
              <tr key={ioc.id} className="hover:bg-navy-600/30">
                <td className="px-3 py-2 text-gray-300">{ioc.type}</td>
                <td className="px-3 py-2 text-white font-mono text-xs">{ioc.value}</td>
                <td className="px-3 py-2"><ConfidenceScore value={ioc.confidence} /></td>
                <td className="px-3 py-2"><TLPBadge value={ioc.tlp} /></td>
                <td className="px-3 py-2 text-gray-400 text-xs">{(ioc.sources || []).slice(0, 2).join(', ') || 'unknown'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function GlobalThreatMap({ trending }) {
  return (
    <div className="bg-navy-700 border border-navy-600 rounded-xl p-4">
      <div className="text-sm font-semibold text-white mb-2">Global Threat Map</div>
      <div className="text-xs text-gray-500 mb-3">
        Map widget placeholder (Leaflet layer integration ready for feed geo metadata).
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {trending.map((t) => (
          <div key={t.type} className="bg-navy-800 rounded-lg p-2">
            <div className="text-xs text-gray-500 uppercase">{t.type}</div>
            <div className="text-lg text-teal-400 font-bold">{t.count}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

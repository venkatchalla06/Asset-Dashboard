export default function TLPBadge({ value }) {
  const tlp = String(value || 'TLP:WHITE').toUpperCase()
  const map = {
    'TLP:WHITE': 'bg-gray-500/15 text-gray-300 border-gray-500/30',
    'TLP:GREEN': 'bg-green-500/15 text-green-400 border-green-500/30',
    'TLP:AMBER': 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    'TLP:RED': 'bg-red-500/15 text-red-400 border-red-500/30',
  }
  return <span className={`px-2 py-0.5 text-xs rounded-full border ${map[tlp] || map['TLP:WHITE']}`}>{tlp}</span>
}

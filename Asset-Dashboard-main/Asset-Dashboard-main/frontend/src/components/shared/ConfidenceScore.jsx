export default function ConfidenceScore({ value }) {
  const v = Math.max(0, Math.min(100, Number(value || 0)))
  const color = v >= 70 ? 'bg-red-500' : v >= 50 ? 'bg-amber-500' : 'bg-green-500'
  return (
    <div className="flex items-center gap-2 min-w-[100px]">
      <div className="flex-1 h-1.5 bg-navy-600 rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${v}%` }} />
      </div>
      <span className="text-xs text-gray-300">{v}</span>
    </div>
  )
}

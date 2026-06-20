export default function StatsBar({ total, active, completed }) {
  const stats = [
    { label: 'Total', value: total },
    { label: 'Active', value: active },
    { label: 'Completed', value: completed },
  ]

  return (
    <div className="stats-bar">
      {stats.map((s) => (
        <div className="stat-card" key={s.label}>
          <span className="stat-value">{s.value}</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </div>
  )
}

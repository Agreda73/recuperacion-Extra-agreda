export default function Stats({ stats, percentActive }) {
  return (
    <section className="stats-section">
      <h2>Estadísticas</h2>
      <div className="stats-layout">
        <table className="stats-table">
          <thead>
            <tr>
              <th>Total</th>
              <th>Activos</th>
              <th>Inactivos</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{stats.total}</td>
              <td className="ok">{stats.activos}</td>
              <td className="warn">{stats.inactivos}</td>
            </tr>
          </tbody>
        </table>
        <div className="pie-wrap">
          <div
            className="pie"
            aria-label={`Activos ${percentActive}%`}
            style={{
              background: `conic-gradient(#22c55e 0 ${percentActive}%, #ef4444 ${percentActive}% 100%)`,
            }}
          />
          <div className="pie-legend">
            <span className="legend-item"><span className="legend-dot ok" /> Activos ({percentActive}%)</span>
            <span className="legend-item"><span className="legend-dot warn" /> Inactivos ({stats.total ? 100 - percentActive : 0}%)</span>
          </div>
        </div>
      </div>
    </section>
  )
}



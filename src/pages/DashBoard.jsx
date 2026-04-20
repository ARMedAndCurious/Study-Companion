
import { useAppContext } from "../Context/AppContext"

export default function Dashboard() {
  const { tasks } = useAppContext()

  const total = tasks.length

  const completed = tasks.filter(task => task.completed).length

  const pending = total - completed

  const progress = total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <div className="card">
      <h2 className="page-title">Dashboard</h2>

      <div className="dashboard-grid">
        <div className="stat-card card">
          <div className="stat-value">{total}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
        <div className="stat-card card">
          <div className="stat-value" style={{ color: 'var(--success-color)' }}>{completed}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card card">
          <div className="stat-value" style={{ color: 'var(--warning-color)' }}>{pending}</div>
          <div className="stat-label">Pending</div>
        </div>
      </div>

      <div className="card" style={{ marginTop: '20px' }}>
        <h3 className="section-title" style={{ marginBottom: '10px' }}>Overall Progress</h3>
        <p style={{ color: 'var(--text-secondary)' }}>You have completed {progress}% of your tasks.</p>
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
    </div>
  )
}
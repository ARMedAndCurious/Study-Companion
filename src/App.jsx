import { Routes, Route, Link, useLocation } from "react-router-dom"
import Dashboard from "./Pages/DashBoard"
import Subjects from "./Pages/Subjects"
import Tasks from "./Pages/Tasks"
import "./App.css"

export default function App() {
  const location = useLocation()

  return (
    <div className="app-container">
      <div className="nav-wrapper">
        <nav className="nav-bar">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Dashboard</Link>
          <Link to="/subjects" className={`nav-link ${location.pathname === '/subjects' ? 'active' : ''}`}>Subjects</Link>
          <Link to="/tasks" className={`nav-link ${location.pathname === '/tasks' ? 'active' : ''}`}>Tasks</Link>
        </nav>
      </div>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/subjects" element={<Subjects />} />
        <Route path="/tasks" element={<Tasks />} />
      </Routes>
    </div>
  )
}
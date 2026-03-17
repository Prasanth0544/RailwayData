import { NavLink } from 'react-router-dom'
import { FlaskConical, Database, Train } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-logo">
          <Train size={24} />
          <span>RailwayData</span>
        </NavLink>
        <div className="navbar-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <FlaskConical size={16} />
            Process
          </NavLink>
          <NavLink
            to="/explorer"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <Database size={16} />
            Data Explorer
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

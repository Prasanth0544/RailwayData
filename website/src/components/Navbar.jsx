import { NavLink } from 'react-router-dom'
import { FlaskConical, Database, Train, Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  const { dark, toggle } = useTheme()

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

          {/* Dark / Light Toggle */}
          <button
            className="theme-toggle"
            onClick={toggle}
            title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </div>
    </nav>
  )
}

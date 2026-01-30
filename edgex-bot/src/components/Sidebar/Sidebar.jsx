import { NavLink } from 'react-router-dom'
import './Sidebar.css'

/**
 * Sidebar Navigation Component
 * 
 * NavLink automatically adds 'active' class to current page
 */
export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-title">EDGEX Bot</h1>
        <span className="sidebar-subtitle">Trading System</span>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/" className="nav-link">
          Dashboard
        </NavLink>
        <NavLink to="/trades" className="nav-link">
          Trades
        </NavLink>
        <NavLink to="/settings" className="nav-link">
          Settings
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <span className="version">v1.0.0</span>
      </div>
    </aside>
  )
}

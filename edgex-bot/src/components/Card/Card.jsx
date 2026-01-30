import './Card.css'

/**
 * Card Component
 * 
 * Reusable card for displaying stats/info
 * 
 * @param {string} title - Card title
 * @param {string|number} value - Main value to display
 * @param {string} subtitle - Optional subtitle
 * @param {string} variant - 'default' | 'success' | 'danger' | 'warning'
 */
export function Card({ title, value, subtitle, variant = 'default', children }) {
  return (
    <div className={`card card--${variant}`}>
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
      </div>
      <div className="card-body">
        {value !== undefined && (
          <p className="card-value">{value}</p>
        )}
        {subtitle && (
          <span className="card-subtitle">{subtitle}</span>
        )}
        {children}
      </div>
    </div>
  )
}

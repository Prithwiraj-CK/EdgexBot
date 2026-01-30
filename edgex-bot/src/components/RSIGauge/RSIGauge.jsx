import { formatRSI } from '../../utils'
import './RSIGauge.css'

/**
 * RSI Gauge Component
 * 
 * Visual representation of RSI value
 */
export function RSIGauge({ value }) {
  const { value: displayValue, status } = formatRSI(value)

  // Calculate position on the gauge (0-100 maps to 0-100%)
  const position = value !== null ? Math.min(Math.max(value, 0), 100) : 50

  return (
    <div className="rsi-gauge">
      <div className="rsi-gauge-header">
        <span className="rsi-label">RSI ({displayValue})</span>
        <span className={`rsi-status rsi-status--${status}`}>
          {status === 'oversold' && 'Oversold'}
          {status === 'overbought' && 'Overbought'}
          {status === 'neutral' && 'Neutral'}
        </span>
      </div>

      <div className="rsi-gauge-bar">
        <div className="rsi-gauge-zones">
          <div className="rsi-zone rsi-zone--oversold" />
          <div className="rsi-zone rsi-zone--neutral" />
          <div className="rsi-zone rsi-zone--overbought" />
        </div>
        <div
          className="rsi-gauge-indicator"
          style={{ left: `${position}%` }}
        />
      </div>

      <div className="rsi-gauge-labels">
        <span>0</span>
        <span>30</span>
        <span>70</span>
        <span>100</span>
      </div>
    </div>
  )
}

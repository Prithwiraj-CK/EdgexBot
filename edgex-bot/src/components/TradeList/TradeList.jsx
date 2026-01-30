import { formatCurrency, formatPercent, formatTime, formatDuration } from '../../utils'
import './TradeList.css'

/**
 * TradeList Component
 * 
 * Displays a list of trades with PnL
 */
export function TradeList({ trades, limit }) {
  // Show most recent trades first, optionally limited
  const displayTrades = [...trades]
    .reverse()
    .slice(0, limit || trades.length)

  if (displayTrades.length === 0) {
    return (
      <div className="trade-list-empty">
        <p>No trades yet</p>
        <span>Trades will appear here when the bot executes them</span>
      </div>
    )
  }

  return (
    <div className="trade-list">
      {displayTrades.map((trade) => (
        <TradeItem key={trade.id} trade={trade} />
      ))}
    </div>
  )
}

/**
 * Single trade item
 */
function TradeItem({ trade }) {
  const isBuy = trade.type === 'BUY'
  const isSell = trade.type === 'SELL'

  return (
    <div className={`trade-item trade-item--${trade.type.toLowerCase()}`}>
      <div className="trade-item-header">
        <span className={`trade-type trade-type--${trade.type.toLowerCase()}`}>
          {trade.type}
        </span>
        <span className="trade-time">{formatTime(trade.timestamp)}</span>
      </div>

      <div className="trade-item-body">
        <div className="trade-price">
          <span className="trade-label">Price</span>
          <span className="trade-value">{formatCurrency(trade.price)}</span>
        </div>

        {isSell && (
          <>
            <div className="trade-entry">
              <span className="trade-label">Entry</span>
              <span className="trade-value">{formatCurrency(trade.entryPrice)}</span>
            </div>
            <div className={`trade-pnl ${trade.pnl >= 0 ? 'trade-pnl--profit' : 'trade-pnl--loss'}`}>
              <span className="trade-label">PnL</span>
              <span className="trade-value">
                {formatCurrency(trade.pnl)} ({formatPercent(trade.pnlPercent)})
              </span>
            </div>
            <div className="trade-duration">
              <span className="trade-label">Hold Time</span>
              <span className="trade-value">{formatDuration(trade.holdTime)}</span>
            </div>
          </>
        )}

        {isBuy && (
          <div className="trade-reason">
            <span className="trade-label">Reason</span>
            <span className="trade-value">{trade.reason}</span>
          </div>
        )}
      </div>
    </div>
  )
}

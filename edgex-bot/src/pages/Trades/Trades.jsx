import { useBotContext } from '../../context'
import { TradeList } from '../../components'
import { formatCurrency, formatPercent } from '../../utils'
import './Trades.css'

/**
 * Trades Page
 * 
 * Full trade history with statistics
 */
export function Trades() {
  const { trades, tradeCount, totalPnl } = useBotContext()

  // Calculate stats
  const completedTrades = trades.filter(t => t.type === 'SELL')
  const winningTrades = completedTrades.filter(t => t.pnl > 0)
  const losingTrades = completedTrades.filter(t => t.pnl < 0)

  const winRate = completedTrades.length > 0
    ? (winningTrades.length / completedTrades.length) * 100
    : 0

  const avgWin = winningTrades.length > 0
    ? winningTrades.reduce((sum, t) => sum + t.pnl, 0) / winningTrades.length
    : 0

  const avgLoss = losingTrades.length > 0
    ? losingTrades.reduce((sum, t) => sum + t.pnl, 0) / losingTrades.length
    : 0

  return (
    <div className="trades-page">
      <header className="trades-header">
        <h1>Trade History</h1>
        <p>{trades.length} total trades</p>
      </header>

      {/* Stats Summary */}
      <section className="trades-stats">
        <div className="stat-item">
          <span className="stat-label">Completed Trades</span>
          <span className="stat-value">{completedTrades.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Win Rate</span>
          <span className="stat-value">{winRate.toFixed(1)}%</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Total PnL</span>
          <span className={`stat-value ${totalPnl >= 0 ? 'profit' : 'loss'}`}>
            {formatCurrency(totalPnl)}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Avg Win</span>
          <span className="stat-value profit">{formatCurrency(avgWin)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Avg Loss</span>
          <span className="stat-value loss">{formatCurrency(avgLoss)}</span>
        </div>
      </section>

      {/* Full Trade List */}
      <section className="trades-list-section">
        <TradeList trades={trades} />
      </section>
    </div>
  )
}

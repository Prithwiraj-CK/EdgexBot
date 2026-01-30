import { useBotContext } from '../../context'
import { Card, Button, TradeList, RSIGauge } from '../../components'
import { formatCurrency, formatPercent, formatTime } from '../../utils'
import './Dashboard.css'

/**
 * Dashboard Page
 * 
 * Main control center for the trading bot
 */
export function Dashboard() {
  const {
    // State
    isRunning,
    currentPrice,
    rsi,
    position,
    entryPrice,
    balance,
    initialBalance,
    totalPnl,
    tradeCount,
    trades,
    lastUpdate,

    // Actions
    startBot,
    stopBot,
    resetBot
  } = useBotContext()

  // Calculate unrealized PnL if in a position
  const unrealizedPnl = position === 'LONG' && currentPrice > 0
    ? currentPrice - entryPrice
    : 0

  const unrealizedPnlPercent = position === 'LONG' && entryPrice > 0
    ? ((currentPrice - entryPrice) / entryPrice) * 100
    : 0

  // Overall performance
  const totalReturn = initialBalance > 0
    ? ((balance - initialBalance) / initialBalance) * 100
    : 0

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p className="dashboard-subtitle">
            {isRunning ? (
              <span className="status-running">● Bot Running</span>
            ) : (
              <span className="status-stopped">○ Bot Stopped</span>
            )}
            {lastUpdate && (
              <span className="last-update">Last update: {formatTime(lastUpdate)}</span>
            )}
          </p>
        </div>

        <div className="dashboard-controls">
          {!isRunning ? (
            <Button variant="success" onClick={startBot}>
              Start Bot
            </Button>
          ) : (
            <Button variant="danger" onClick={stopBot}>
              Stop Bot
            </Button>
          )}
          <Button variant="secondary" onClick={resetBot} disabled={isRunning}>
            Reset
          </Button>
        </div>
      </header>

      {/* Stats Grid */}
      <section className="stats-grid">
        <Card title="Current Price" value={formatCurrency(currentPrice)} />

        <Card
          title="Balance"
          value={formatCurrency(balance)}
          subtitle={`${formatPercent(totalReturn)} overall`}
          variant={totalPnl >= 0 ? 'success' : 'danger'}
        />

        <Card
          title="Total PnL"
          value={formatCurrency(totalPnl)}
          subtitle={`${tradeCount} completed trades`}
          variant={totalPnl >= 0 ? 'success' : 'danger'}
        />

        <Card
          title="Position"
          value={position || 'None'}
          subtitle={position === 'LONG' ? `Entry: ${formatCurrency(entryPrice)}` : 'No open position'}
        />
      </section>

      {/* RSI and Position Details */}
      <section className="indicators-section">
        <div className="indicator-card">
          <h2>RSI Indicator</h2>
          <RSIGauge value={rsi} />
        </div>

        {position === 'LONG' && (
          <div className="position-card">
            <h2>Open Position</h2>
            <div className="position-details">
              <div className="position-row">
                <span>Entry Price</span>
                <span>{formatCurrency(entryPrice)}</span>
              </div>
              <div className="position-row">
                <span>Current Price</span>
                <span>{formatCurrency(currentPrice)}</span>
              </div>
              <div className={`position-row position-pnl ${unrealizedPnl >= 0 ? 'profit' : 'loss'}`}>
                <span>Unrealized PnL</span>
                <span>{formatCurrency(unrealizedPnl)} ({formatPercent(unrealizedPnlPercent)})</span>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Recent Trades */}
      <section className="trades-section">
        <h2>Recent Trades</h2>
        <TradeList trades={trades} limit={5} />
      </section>
    </div>
  )
}

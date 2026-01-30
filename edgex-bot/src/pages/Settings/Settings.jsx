import { useState } from 'react'
import { useBotContext } from '../../context'
import { Button } from '../../components'
import './Settings.css'

/**
 * Settings Page
 * 
 * Configure bot parameters
 */
export function Settings() {
  const { settings, updateSettings, isRunning } = useBotContext()

  // Local state for form (so we don't update on every keystroke)
  const [formData, setFormData] = useState({
    rsiPeriod: settings.rsiPeriod,
    oversold: settings.oversold,
    overbought: settings.overbought,
    tickInterval: settings.tickInterval,
    initialBalance: settings.initialBalance,
    startPrice: settings.startPrice
  })

  const [saved, setSaved] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: Number(value)
    }))
    setSaved(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    updateSettings(formData)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="settings-page">
      <header className="settings-header">
        <h1>Settings</h1>
        <p>Configure bot parameters. Stop the bot before making changes.</p>
      </header>

      <form onSubmit={handleSubmit} className="settings-form">
        {/* RSI Settings */}
        <section className="settings-section">
          <h2>RSI Indicator</h2>

          <div className="form-group">
            <label htmlFor="rsiPeriod">RSI Period</label>
            <input
              type="number"
              id="rsiPeriod"
              name="rsiPeriod"
              value={formData.rsiPeriod}
              onChange={handleChange}
              min="2"
              max="50"
              disabled={isRunning}
            />
            <span className="form-hint">Number of periods for RSI calculation (default: 14)</span>
          </div>

          <div className="form-group">
            <label htmlFor="oversold">Oversold Threshold</label>
            <input
              type="number"
              id="oversold"
              name="oversold"
              value={formData.oversold}
              onChange={handleChange}
              min="0"
              max="50"
              disabled={isRunning}
            />
            <span className="form-hint">RSI below this triggers BUY (default: 30)</span>
          </div>

          <div className="form-group">
            <label htmlFor="overbought">Overbought Threshold</label>
            <input
              type="number"
              id="overbought"
              name="overbought"
              value={formData.overbought}
              onChange={handleChange}
              min="50"
              max="100"
              disabled={isRunning}
            />
            <span className="form-hint">RSI above this triggers SELL (default: 70)</span>
          </div>
        </section>

        {/* Simulation Settings */}
        <section className="settings-section">
          <h2>Simulation</h2>

          <div className="form-group">
            <label htmlFor="tickInterval">Tick Interval (ms)</label>
            <input
              type="number"
              id="tickInterval"
              name="tickInterval"
              value={formData.tickInterval}
              onChange={handleChange}
              min="500"
              max="10000"
              step="500"
              disabled={isRunning}
            />
            <span className="form-hint">Time between price updates in milliseconds</span>
          </div>

          <div className="form-group">
            <label htmlFor="startPrice">Starting Price</label>
            <input
              type="number"
              id="startPrice"
              name="startPrice"
              value={formData.startPrice}
              onChange={handleChange}
              min="1"
              disabled={isRunning}
            />
            <span className="form-hint">Initial simulated price</span>
          </div>

          <div className="form-group">
            <label htmlFor="initialBalance">Initial Balance</label>
            <input
              type="number"
              id="initialBalance"
              name="initialBalance"
              value={formData.initialBalance}
              onChange={handleChange}
              min="0"
              disabled={isRunning}
            />
            <span className="form-hint">Starting paper trading balance</span>
          </div>
        </section>

        <div className="settings-actions">
          <Button type="submit" disabled={isRunning}>
            Save Settings
          </Button>
          {saved && <span className="save-message">Settings saved!</span>}
          {isRunning && <span className="warning-message">Stop the bot to change settings</span>}
        </div>
      </form>
    </div>
  )
}

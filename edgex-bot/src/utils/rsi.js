/**
 * RSI (Relative Strength Index) Calculator
 * 
 * RSI measures momentum by comparing recent gains to recent losses.
 * Range: 0-100
 * - Below 30 = Oversold (potential buy)
 * - Above 70 = Overbought (potential sell)
 * 
 * @param {number[]} prices - Array of prices (oldest to newest)
 * @param {number} period - Number of periods for calculation (default 14)
 * @returns {number|null} - RSI value or null if not enough data
 */
export function calculateRSI(prices, period = 14) {
  // Need at least period + 1 prices to calculate RSI
  if (prices.length < period + 1) {
    return null
  }

  // Use only the last (period + 1) prices
  const relevantPrices = prices.slice(-(period + 1))

  // Calculate price changes
  const changes = []
  for (let i = 1; i < relevantPrices.length; i++) {
    changes.push(relevantPrices[i] - relevantPrices[i - 1])
  }

  // Separate gains and losses
  const gains = []
  const losses = []

  for (const change of changes) {
    if (change > 0) {
      gains.push(change)
      losses.push(0)
    } else {
      gains.push(0)
      losses.push(Math.abs(change))
    }
  }

  // Calculate averages
  const avgGain = gains.reduce((sum, val) => sum + val, 0) / period
  const avgLoss = losses.reduce((sum, val) => sum + val, 0) / period

  // Handle edge case: no losses = RSI is 100
  if (avgLoss === 0) {
    return 100
  }

  // Calculate RS and RSI
  const rs = avgGain / avgLoss
  const rsi = 100 - (100 / (1 + rs))

  return Math.round(rsi * 100) / 100 // Round to 2 decimal places
}

/**
 * Determine trade action based on RSI value
 * 
 * @param {number|null} rsi - Current RSI value
 * @param {Object} thresholds - Custom thresholds
 * @returns {'BUY' | 'SELL' | 'HOLD'} - Trade action
 */
export function getSignalFromRSI(rsi, thresholds = { oversold: 30, overbought: 70 }) {
  if (rsi === null) {
    return 'HOLD'
  }

  if (rsi < thresholds.oversold) {
    return 'BUY'
  }

  if (rsi > thresholds.overbought) {
    return 'SELL'
  }

  return 'HOLD'
}

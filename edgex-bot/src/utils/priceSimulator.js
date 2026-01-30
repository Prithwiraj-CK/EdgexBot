/**
 * Price Simulator
 * 
 * Generates realistic-looking fake price movements for testing.
 * This will be replaced with real EDGEX API later.
 */

/**
 * Generate a random price movement
 * 
 * @param {number} currentPrice - Current price
 * @param {number} volatility - How much price can move (default 0.02 = 2%)
 * @returns {number} - New price
 */
export function generatePriceMovement(currentPrice, volatility = 0.02) {
  // Random walk with slight mean reversion
  const change = (Math.random() - 0.5) * 2 * volatility * currentPrice
  const newPrice = currentPrice + change

  // Prevent negative prices
  return Math.max(newPrice, 0.01)
}

/**
 * Generate initial price history
 * 
 * @param {number} startPrice - Starting price
 * @param {number} count - Number of prices to generate
 * @param {number} volatility - Price volatility
 * @returns {number[]} - Array of prices
 */
export function generatePriceHistory(startPrice, count = 20, volatility = 0.02) {
  const prices = [startPrice]

  for (let i = 1; i < count; i++) {
    const lastPrice = prices[prices.length - 1]
    prices.push(generatePriceMovement(lastPrice, volatility))
  }

  return prices.map(p => Math.round(p * 100) / 100)
}

/**
 * Create a price feed that calls a callback with new prices
 * 
 * @param {number} startPrice - Initial price
 * @param {number} intervalMs - Milliseconds between updates
 * @param {Function} onPrice - Callback function(price)
 * @returns {Function} - Stop function
 */
export function createPriceFeed(startPrice, intervalMs = 2000, onPrice) {
  let currentPrice = startPrice
  let isRunning = true

  const tick = () => {
    if (!isRunning) return

    currentPrice = generatePriceMovement(currentPrice)
    currentPrice = Math.round(currentPrice * 100) / 100
    onPrice(currentPrice)
  }

  const intervalId = setInterval(tick, intervalMs)

  // Return stop function
  return () => {
    isRunning = false
    clearInterval(intervalId)
  }
}

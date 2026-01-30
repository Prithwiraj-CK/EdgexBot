/**
 * Trading Engine
 * 
 * Handles trade execution logic.
 * These are pure functions - they take state and return new state.
 * React will manage the actual state.
 */

/**
 * Generate a unique trade ID
 * @returns {string} - Unique ID
 */
export function generateTradeId() {
  return `trade_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Execute a buy order
 * 
 * @param {Object} currentState - Current bot state
 * @param {number} price - Current price
 * @param {string} reason - Why this trade was made
 * @returns {Object} - New state after buy
 */
export function executeBuy(currentState, price, reason = 'RSI Signal') {
  // Don't buy if already in a position
  if (currentState.position !== null) {
    return currentState
  }

  const trade = {
    id: generateTradeId(),
    type: 'BUY',
    price: price,
    timestamp: Date.now(),
    reason: reason
  }

  return {
    ...currentState,
    position: 'LONG',
    entryPrice: price,
    entryTime: Date.now(),
    trades: [...currentState.trades, trade]
  }
}

/**
 * Execute a sell order
 * 
 * @param {Object} currentState - Current bot state
 * @param {number} price - Current price
 * @param {string} reason - Why this trade was made
 * @returns {Object} - New state after sell
 */
export function executeSell(currentState, price, reason = 'RSI Signal') {
  // Don't sell if not in a position
  if (currentState.position !== 'LONG') {
    return currentState
  }

  const pnl = price - currentState.entryPrice
  const pnlPercent = ((price - currentState.entryPrice) / currentState.entryPrice) * 100

  const trade = {
    id: generateTradeId(),
    type: 'SELL',
    price: price,
    timestamp: Date.now(),
    reason: reason,
    pnl: Math.round(pnl * 100) / 100,
    pnlPercent: Math.round(pnlPercent * 100) / 100,
    entryPrice: currentState.entryPrice,
    holdTime: Date.now() - currentState.entryTime
  }

  return {
    ...currentState,
    position: null,
    entryPrice: 0,
    entryTime: null,
    balance: currentState.balance + pnl,
    totalPnl: currentState.totalPnl + pnl,
    tradeCount: currentState.tradeCount + 1,
    trades: [...currentState.trades, trade]
  }
}

/**
 * Process a new price tick
 * 
 * @param {Object} currentState - Current bot state
 * @param {number} newPrice - New price
 * @param {string} signal - Trade signal ('BUY', 'SELL', 'HOLD')
 * @returns {Object} - New state
 */
export function processTick(currentState, newPrice, signal) {
  // Update price history (keep last 50 prices)
  const newPrices = [...currentState.prices, newPrice].slice(-50)

  let newState = {
    ...currentState,
    prices: newPrices,
    currentPrice: newPrice,
    lastUpdate: Date.now()
  }

  // Execute trade based on signal
  if (signal === 'BUY') {
    newState = executeBuy(newState, newPrice)
  } else if (signal === 'SELL') {
    newState = executeSell(newState, newPrice)
  }

  return newState
}

/**
 * Create initial bot state
 * 
 * @param {number} initialBalance - Starting balance
 * @returns {Object} - Initial state
 */
export function createInitialState(initialBalance = 1000) {
  return {
    // Position state
    position: null,        // null | 'LONG'
    entryPrice: 0,
    entryTime: null,

    // Price data
    prices: [],
    currentPrice: 0,
    lastUpdate: null,

    // Account state
    balance: initialBalance,
    initialBalance: initialBalance,
    totalPnl: 0,
    tradeCount: 0,

    // Trade history
    trades: [],

    // Bot status
    isRunning: false,
    startTime: null
  }
}

/**
 * Formatting Utilities
 * 
 * Helper functions for displaying data nicely.
 */

/**
 * Format a number as currency
 * 
 * @param {number} value - Number to format
 * @param {string} currency - Currency symbol
 * @returns {string} - Formatted string
 */
export function formatCurrency(value, currency = '$') {
  if (value === null || value === undefined) {
    return '--'
  }

  const formatted = Math.abs(value).toFixed(2)
  const sign = value >= 0 ? '' : '-'

  return `${sign}${currency}${formatted}`
}

/**
 * Format a number as percentage
 * 
 * @param {number} value - Number to format
 * @returns {string} - Formatted string
 */
export function formatPercent(value) {
  if (value === null || value === undefined) {
    return '--'
  }

  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toFixed(2)}%`
}

/**
 * Format a timestamp as readable time
 * 
 * @param {number} timestamp - Unix timestamp
 * @returns {string} - Formatted string
 */
export function formatTime(timestamp) {
  if (!timestamp) {
    return '--'
  }

  return new Date(timestamp).toLocaleTimeString()
}

/**
 * Format a timestamp as readable date and time
 * 
 * @param {number} timestamp - Unix timestamp
 * @returns {string} - Formatted string
 */
export function formatDateTime(timestamp) {
  if (!timestamp) {
    return '--'
  }

  return new Date(timestamp).toLocaleString()
}

/**
 * Format milliseconds as duration
 * 
 * @param {number} ms - Milliseconds
 * @returns {string} - Formatted string (e.g., "2h 30m")
 */
export function formatDuration(ms) {
  if (!ms) {
    return '--'
  }

  const seconds = Math.floor(ms / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)

  if (hours > 0) {
    return `${hours}h ${minutes % 60}m`
  }

  if (minutes > 0) {
    return `${minutes}m ${seconds % 60}s`
  }

  return `${seconds}s`
}

/**
 * Format RSI value with color hint
 * 
 * @param {number|null} rsi - RSI value
 * @returns {Object} - { value: string, status: 'oversold' | 'overbought' | 'neutral' }
 */
export function formatRSI(rsi) {
  if (rsi === null) {
    return { value: '--', status: 'neutral' }
  }

  let status = 'neutral'
  if (rsi < 30) status = 'oversold'
  if (rsi > 70) status = 'overbought'

  return {
    value: rsi.toFixed(2),
    status
  }
}

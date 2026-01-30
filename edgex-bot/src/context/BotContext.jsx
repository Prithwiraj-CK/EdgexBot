import { createContext, useContext, useReducer, useCallback, useRef, useEffect } from 'react'
import {
  createInitialState,
  processTick,
  calculateRSI,
  getSignalFromRSI,
  createPriceFeed,
  generatePriceHistory
} from '../utils'

/**
 * Bot Context
 * 
 * This manages ALL bot state in one place.
 * Any component can access it via useBotContext()
 */

// Create the context
const BotContext = createContext(null)

// Action types - what can happen to the bot state
const ACTIONS = {
  START_BOT: 'START_BOT',
  STOP_BOT: 'STOP_BOT',
  PRICE_UPDATE: 'PRICE_UPDATE',
  RESET: 'RESET',
  SET_SETTINGS: 'SET_SETTINGS'
}

// Default settings
const DEFAULT_SETTINGS = {
  rsiPeriod: 14,
  oversold: 30,
  overbought: 70,
  tickInterval: 2000,
  initialBalance: 1000,
  startPrice: 100
}

// Initial state includes settings
const createFullInitialState = (settings = DEFAULT_SETTINGS) => ({
  ...createInitialState(settings.initialBalance),
  settings,
  rsi: null
})

/**
 * Reducer - handles all state updates
 * This is a pure function: (state, action) => newState
 */
function botReducer(state, action) {
  switch (action.type) {
    case ACTIONS.START_BOT:
      return {
        ...state,
        isRunning: true,
        startTime: Date.now(),
        prices: action.payload.initialPrices
      }

    case ACTIONS.STOP_BOT:
      return {
        ...state,
        isRunning: false
      }

    case ACTIONS.PRICE_UPDATE: {
      const { price } = action.payload
      const newPrices = [...state.prices, price].slice(-50)
      const rsi = calculateRSI(newPrices, state.settings.rsiPeriod)
      const signal = getSignalFromRSI(rsi, {
        oversold: state.settings.oversold,
        overbought: state.settings.overbought
      })

      const newState = processTick(state, price, signal)

      return {
        ...newState,
        rsi
      }
    }

    case ACTIONS.RESET:
      return createFullInitialState(state.settings)

    case ACTIONS.SET_SETTINGS:
      return {
        ...state,
        settings: { ...state.settings, ...action.payload }
      }

    default:
      return state
  }
}

/**
 * Bot Provider Component
 * Wrap your app with this to give all components access to bot state
 */
export function BotProvider({ children }) {
  const [state, dispatch] = useReducer(botReducer, createFullInitialState())

  // Ref to hold the stop function for price feed
  const stopFeedRef = useRef(null)

  // Start the bot
  const startBot = useCallback(() => {
    if (state.isRunning) return

    // Generate initial price history
    const initialPrices = generatePriceHistory(
      state.settings.startPrice,
      state.settings.rsiPeriod + 1
    )

    dispatch({
      type: ACTIONS.START_BOT,
      payload: { initialPrices }
    })

    // Start price feed
    const lastPrice = initialPrices[initialPrices.length - 1]
    stopFeedRef.current = createPriceFeed(
      lastPrice,
      state.settings.tickInterval,
      (price) => {
        dispatch({
          type: ACTIONS.PRICE_UPDATE,
          payload: { price }
        })
      }
    )
  }, [state.isRunning, state.settings])

  // Stop the bot
  const stopBot = useCallback(() => {
    if (stopFeedRef.current) {
      stopFeedRef.current()
      stopFeedRef.current = null
    }
    dispatch({ type: ACTIONS.STOP_BOT })
  }, [])

  // Reset everything
  const resetBot = useCallback(() => {
    stopBot()
    dispatch({ type: ACTIONS.RESET })
  }, [stopBot])

  // Update settings
  const updateSettings = useCallback((newSettings) => {
    dispatch({
      type: ACTIONS.SET_SETTINGS,
      payload: newSettings
    })
  }, [])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (stopFeedRef.current) {
        stopFeedRef.current()
      }
    }
  }, [])

  // Value provided to all components
  const value = {
    // State
    ...state,

    // Actions
    startBot,
    stopBot,
    resetBot,
    updateSettings
  }

  return (
    <BotContext.Provider value={value}>
      {children}
    </BotContext.Provider>
  )
}

/**
 * Hook to use bot context
 * Use this in any component to access bot state
 */
export function useBotContext() {
  const context = useContext(BotContext)

  if (!context) {
    throw new Error('useBotContext must be used within a BotProvider')
  }

  return context
}

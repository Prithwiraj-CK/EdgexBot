# EDGEX Trading Bot

A professional RSI-based automated trading bot built with React.

## 🏗️ Project Structure

```
edgex-bot/
├── src/
│   ├── components/          # Reusable UI pieces
│   │   ├── Sidebar/         # Navigation sidebar
│   │   ├── Card/            # Stats display cards
│   │   ├── Button/          # Reusable button
│   │   ├── TradeList/       # Trade history display
│   │   └── RSIGauge/        # Visual RSI indicator
│   │
│   ├── pages/               # Full page components
│   │   ├── Dashboard/       # Main control page
│   │   ├── Trades/          # Trade history page
│   │   └── Settings/        # Bot configuration
│   │
│   ├── context/             # Global state management
│   │   └── BotContext.jsx   # Bot state + actions
│   │
│   ├── utils/               # Pure utility functions
│   │   ├── rsi.js           # RSI calculation
│   │   ├── tradingEngine.js # Trade execution logic
│   │   ├── priceSimulator.js# Fake price feed
│   │   └── formatters.js    # Display formatting
│   │
│   ├── styles/              # Global CSS
│   ├── App.jsx              # Main app + routing
│   └── main.jsx             # Entry point
│
├── index.html               # HTML shell
├── package.json             # Dependencies
└── vite.config.js           # Build config
```

## 🎯 Key Concepts You're Learning

### 1. Component-Based Architecture
Each UI piece is a separate component with its own:
- JSX (structure)
- CSS (styling)
- Logic (behavior)

This makes code reusable and maintainable.

### 2. React Context (Global State)
Instead of passing data through every component, we use Context:
```jsx
// Provide state
<BotProvider>
  <App />
</BotProvider>

// Use anywhere
const { balance, startBot } = useBotContext()
```

### 3. Pure Functions (Utils)
Functions that:
- Take input, return output
- No side effects
- Easy to test
- Easy to understand

```js
// Pure function - same input always gives same output
function calculateRSI(prices) {
  // ... calculation
  return rsi
}
```

### 4. Separation of Concerns
- **Utils** → Logic (how things work)
- **Components** → UI (how things look)
- **Context** → State (what data exists)
- **Pages** → Composition (putting it together)

### 5. Professional Patterns
- Each component in its own folder with index.js
- CSS modules next to components
- Single responsibility principle
- Clean imports via index files

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📚 What's Next?

After mastering this foundation:

1. **Day 11-15**: Connect real EDGEX price feed
2. **Day 16-20**: Add safety controls (stop-loss, cooldowns)
3. **Day 21-25**: Polish UI, add charts
4. **Day 26-30**: Real EDGEX API integration

## 🧠 Understanding the Code

### RSI Calculation (src/utils/rsi.js)
RSI measures momentum. It compares recent gains to recent losses.
- Below 30 = Oversold (price may go up) → BUY signal
- Above 70 = Overbought (price may go down) → SELL signal

### Trading Engine (src/utils/tradingEngine.js)
Handles the state transitions:
- No position + BUY signal → Open LONG position
- LONG position + SELL signal → Close position, record PnL

### Bot Context (src/context/BotContext.jsx)
Central nervous system of the bot:
- Holds all state (position, balance, trades, prices)
- Provides actions (start, stop, reset)
- Updates state when prices change

## 💡 Tips for Learning

1. **Read the code top-to-bottom** - Comments explain everything
2. **Change one thing, see what breaks** - Best way to understand
3. **Console.log everywhere** - See data flowing
4. **Draw the data flow** - Paper and pen helps

## 🎓 This is Professional Because:

- ✅ Clear folder structure
- ✅ Separation of concerns
- ✅ Reusable components
- ✅ Global state management
- ✅ Pure utility functions
- ✅ Consistent naming
- ✅ Comments and documentation
- ✅ CSS organization
- ✅ No prop drilling
- ✅ Clean imports

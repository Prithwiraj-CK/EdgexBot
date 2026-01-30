import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { BotProvider } from './context'
import { Sidebar } from './components'
import { Dashboard, Trades, Settings } from './pages'
import './App.css'

/**
 * Main App Component
 * 
 * Sets up:
 * - Routing (BrowserRouter)
 * - Global state (BotProvider)
 * - Layout (Sidebar + Content)
 */
function App() {
  return (
    <BotProvider>
      <BrowserRouter>
        <div className="app">
          <Sidebar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/trades" element={<Trades />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </BotProvider>
  )
}

export default App

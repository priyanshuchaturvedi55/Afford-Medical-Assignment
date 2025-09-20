import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import RedirectPage from './RedirectPage'
import StatsPage from './StatsPage'
import { LoggingProvider } from './LoggingProvider'

const root = createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <LoggingProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/stats/:shortcode" element={<StatsPage />} />
          {/* redirect route: when someone visits /:shortcode it will redirect */}
          <Route path="/:shortcode" element={<RedirectPage />} />
        </Routes>
      </BrowserRouter>
    </LoggingProvider>
  </React.StrictMode>
)

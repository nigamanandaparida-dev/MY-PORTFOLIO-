import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="min-h-screen bg-gradient-to-br from-[#3b0a1a] via-[#5a0f2a] to-[#3b0a1a] text-white overflow-hidden">
      <App />
    </div>
  </StrictMode>,
)

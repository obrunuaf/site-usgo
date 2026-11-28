import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import UniformesPage from './pages/UniformesPage.jsx'
import TermoPage from './pages/TermoPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/uniformes" element={<UniformesPage />} />
        <Route path="/termo" element={<TermoPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)


import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import AgentDashboard from './pages/AgentDashboard'
import SupplierPanel from './pages/SupplierPanel'
import AdminConsole from './pages/AdminConsole'
import EuropeTour from './pages/EuropeTour'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/agent" element={<AgentDashboard />} />
          <Route path="/supplier" element={<SupplierPanel />} />
          <Route path="/admin" element={<AdminConsole />} />
          <Route path="/europe-tour" element={<EuropeTour />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

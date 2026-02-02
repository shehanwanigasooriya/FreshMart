import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Storefront from './components/Storefront'
import InventoryDashboard from './components/admin/InventoryDashboard'
import POSInterface from './components/admin/POSInterface'
import AnalyticsDashboard from './components/admin/AnalyticsDashboard'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />

        <main className="flex-grow pt-24">
          <Routes>
            <Route path="/" element={<Storefront />} />
            <Route path="/admin/inventory" element={<InventoryDashboard />} />
            <Route path="/admin/pos" element={<POSInterface />} />
            <Route path="/admin/analytics" element={<AnalyticsDashboard />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  )
}

export default App

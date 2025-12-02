import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import QRScanner from './pages/QRScanner'
import RestaurantProfile from './pages/RestaurantProfile'
import Layout from './components/Layout'
import { OrderProvider } from './context/OrderContext'

import Checkout from './pages/Checkout'

function App() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return (
    <OrderProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home toggleTheme={toggleTheme} currentTheme={theme} />} />
          <Route path="/scanner" element={<QRScanner />} />
          <Route path="/restaurant/:id" element={<RestaurantProfile />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </Layout>
    </OrderProvider>
  )
}

export default App

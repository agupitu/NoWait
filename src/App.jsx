import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import QRScanner from './pages/QRScanner'
import RestaurantProfile from './pages/RestaurantProfile'
import Layout from './components/Layout'
import { OrderProvider } from './context/OrderContext'
import { AuthProvider } from './context/AuthContext'
import { MenuProvider } from './context/MenuContext'
import Checkout from './pages/Checkout'
import RegisterConsumer from './pages/RegisterConsumer'
import RegisterBusiness from './pages/RegisterBusiness'

function App() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return (
    <AuthProvider>
      <MenuProvider>
        <OrderProvider>
          <Layout toggleTheme={toggleTheme} currentTheme={theme}>
            <Routes>
              <Route path="/" element={<Home toggleTheme={toggleTheme} currentTheme={theme} />} />
              <Route path="/scanner" element={<QRScanner />} />
              <Route path="/restaurant/:id" element={<RestaurantProfile />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/register/consumer" element={<RegisterConsumer />} />
              <Route path="/register/business" element={<RegisterBusiness />} />
            </Routes>
          </Layout>
        </OrderProvider>
      </MenuProvider>
    </AuthProvider>
  )
}

export default App

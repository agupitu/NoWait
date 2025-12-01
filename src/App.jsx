import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import QRScanner from './pages/QRScanner'
import RestaurantProfile from './pages/RestaurantProfile'
import Layout from './components/Layout'

function App() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home toggleTheme={toggleTheme} currentTheme={theme} />} />
          <Route path="/scanner" element={<QRScanner />} />
          <Route path="/profile" element={<RestaurantProfile />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App

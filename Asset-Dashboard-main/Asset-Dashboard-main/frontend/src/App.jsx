import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import axios from 'axios'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Assets from './pages/Assets'
import Changes from './pages/Changes'
import ComplianceAlerts from './pages/ComplianceAlerts'
import AdminPanel from './pages/AdminPanel'
import Scans from './pages/Scans'
import ThreatIntelDashboard from './pages/ThreatIntelDashboard'
import Sidebar from './components/Sidebar'

axios.defaults.baseURL = import.meta.env.VITE_API_URL || '/api'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useState(() => localStorage.getItem('apepdcl_theme') || 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
    localStorage.setItem('apepdcl_theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  useEffect(() => {
    const token    = localStorage.getItem('apepdcl_token')
    const userData = localStorage.getItem('apepdcl_user')
    if (token && userData) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      setUser(JSON.parse(userData))
    }
    setLoading(false)
  }, [])

  const handleLogin = (userData, token) => {
    localStorage.setItem('apepdcl_token', token)
    localStorage.setItem('apepdcl_user', JSON.stringify(userData))
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    setUser(userData)
  }

  const handleLogout = () => {
    localStorage.removeItem('apepdcl_token')
    localStorage.removeItem('apepdcl_user')
    delete axios.defaults.headers.common['Authorization']
    setUser(null)
  }

  // Handle expired token
  useEffect(() => {
    const id = axios.interceptors.response.use(
      r => r,
      err => {
        if (err.response?.status === 401 && user) handleLogout()
        return Promise.reject(err)
      }
    )
    return () => axios.interceptors.response.eject(id)
  }, [user])

  if (loading) return (
    <div className="min-h-screen bg-navy-900 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <BrowserRouter>
      {!user ? (
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} theme={theme} onToggleTheme={toggleTheme} />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      ) : (
        <div className="flex min-h-screen bg-navy-900">
          <Sidebar user={user} onLogout={handleLogout} theme={theme} onToggleTheme={toggleTheme} />
          <main className="flex-1 ml-60 p-6 max-w-full overflow-x-hidden">
            <Routes>
              <Route path="/"           element={<Dashboard user={user} />} />
              <Route path="/assets"     element={<Assets user={user} />} />
              <Route path="/changes"    element={<Changes user={user} />} />
              <Route path="/compliance" element={<ComplianceAlerts user={user} />} />
              <Route path="/scans"      element={<Scans user={user} />} />
              <Route path="/vulnerabilities" element={<Scans user={user} />} />
              <Route path="/threat-intel" element={<ThreatIntelDashboard user={user} />} />
              <Route path="/admin"      element={<AdminPanel user={user} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      )}
    </BrowserRouter>
  )
}

export default App

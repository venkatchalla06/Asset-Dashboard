import { useState } from 'react'
import axios from 'axios'
import { Shield, Eye, EyeOff, Zap, Sun, Moon } from 'lucide-react'

const DEMO_ACCOUNTS = [
  { label: 'System Admin', username: 'admin',      password: 'Admin@123',     role: 'Full access' },
  { label: 'DEE/IT',       username: 'dee_it',     password: 'Dee@123456',    role: 'Level-3 approver' },
  { label: 'AEE/IT (DC)',  username: 'aee_it1',    password: 'Aee@123456',    role: 'Level-2 approver' },
  { label: 'Team Lead',    username: 'tl_infra',   password: 'Lead@123456',   role: 'Level-1 approver' },
  { label: 'Initiator',    username: 'initiator1', password: 'Init@123456',   role: 'Create CRs' },
  { label: 'Auditor',      username: 'auditor',    password: 'Audit@123456',  role: 'Read-only' },
]

export default function Login({ onLogin, theme, onToggleTheme }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true)
    try {
      const res = await axios.post('/auth/login', { username, password })
      if (res.data.success) onLogin(res.data.data.user, res.data.data.token)
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check credentials.')
    } finally { setLoading(false) }
  }

  const quickLogin = (acc) => { setUsername(acc.username); setPassword(acc.password) }

  return (
    <div className="min-h-screen bg-navy-900 flex items-center justify-center p-4 relative">
      {/* Theme toggle – top right */}
      <button onClick={onToggleTheme}
        className="absolute top-4 right-4 p-2 rounded-lg border border-navy-600 text-gray-400 hover:text-teal-400 hover:border-teal-400/40 transition-all">
        {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>

      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-400 to-amber-400 rounded-2xl mb-4 shadow-lg">
            <Shield className="w-9 h-9 text-navy-900" />
          </div>
          <h1 className="text-2xl font-bold text-white">APEPDCL SOC</h1>
          <p className="text-gray-400 text-sm mt-1">Asset Inventory & Change Management System</p>
          <p className="text-gray-600 text-xs mt-0.5">IT Infrastructure Management Division</p>
        </div>

        {/* Form */}
        <div className="bg-navy-800 border border-navy-600 rounded-2xl p-7">
          <h2 className="text-lg font-semibold text-white mb-5">Sign In</h2>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">{error}</div>
          )}

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1.5 font-medium">Username</label>
              <input type="text" value={username} onChange={e => setUsername(e.target.value)} required
                className="w-full px-4 py-2.5 bg-navy-700 border border-navy-600 rounded-xl text-white text-sm
                  placeholder-gray-600 focus:outline-none focus:border-teal-400 transition-colors"
                placeholder="Your APEPDCL username" />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1.5 font-medium">Password</label>
              <div className="relative">
                <input type={showPwd ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required
                  className="w-full px-4 py-2.5 bg-navy-700 border border-navy-600 rounded-xl text-white text-sm
                    placeholder-gray-600 focus:outline-none focus:border-teal-400 transition-colors"
                  placeholder="Your password" />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors">
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-2.5 bg-gradient-to-r from-teal-400 to-teal-500 text-navy-900 font-semibold
                rounded-xl hover:from-teal-500 hover:to-teal-600 transition-all disabled:opacity-50 text-sm mt-2">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>

        {/* Demo accounts */}
        <div className="mt-5 p-4 bg-navy-800/60 border border-navy-600 rounded-xl">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider">Demo Accounts</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {DEMO_ACCOUNTS.map(acc => (
              <button key={acc.username} onClick={() => quickLogin(acc)}
                className="text-left px-3 py-2 bg-navy-700 hover:bg-navy-600 rounded-lg transition-colors border border-navy-600 hover:border-navy-500 group">
                <div className="text-xs font-semibold text-white group-hover:text-teal-400 transition-colors">{acc.label}</div>
                <div className="text-xs text-gray-600 font-mono">{acc.username}</div>
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-600 mt-2 text-center">Click any account to auto-fill credentials</p>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import axios from 'axios'
import { Eye, EyeOff, Zap, Sun, Moon } from 'lucide-react'

// One demo account per role
const DEMO_ACCOUNTS = [
  { role: 'R1 — Admin',             color: 'text-red-400',    border: 'border-red-900/40',    label: 'System Admin',    username: 'admin',       password: 'Admin@123'    },
  { role: 'R2 — Security Manager',  color: 'text-amber-400',  border: 'border-amber-900/40',  label: 'AEE/IT (DC)',     username: 'aee_it1',     password: 'Aee@123456'   },
  { role: 'R3 — Sysadmin',          color: 'text-blue-400',   border: 'border-blue-900/40',   label: 'Sysadmin',        username: 'sysadmin1',   password: 'Sysadmin@123' },
  { role: 'R4 — Telecom',           color: 'text-cyan-400',   border: 'border-cyan-900/40',   label: 'Telecom',         username: 'telecom1',    password: 'Telecom@123'  },
  { role: 'R5 — Asset Owner',       color: 'text-teal-400',   border: 'border-teal-900/40',   label: 'Asset Owner',     username: 'assetowner1', password: 'Owner@123456' },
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
          <img
            src="/apepdcl-logo.png"
            alt="APEPDCL Logo"
            className="inline-block w-16 h-16 mb-4 rounded-2xl shadow-lg object-cover"
          />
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
            <div className="rounded-lg border border-teal-500/30 bg-teal-500/10 px-3 py-2">
              <p className="text-xs text-teal-300">
                Admin login: <span className="font-mono">admin@apeasternpower.com / Admin@123</span>
              </p>
            </div>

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

        {/* Demo accounts — grouped by role */}
        <div className="mt-5 p-4 bg-navy-800/60 border border-navy-600 rounded-xl">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider">Demo Accounts</span>
          </div>

          <div className="space-y-1.5">
            {DEMO_ACCOUNTS.map(acc => (
              <button
                key={acc.username}
                onClick={() => quickLogin(acc)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border ${acc.border} bg-navy-800 hover:bg-navy-700 transition-colors text-left group`}
              >
                <div className={`text-xs font-bold w-28 flex-shrink-0 ${acc.color}`}>{acc.role}</div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white group-hover:text-teal-400 transition-colors">{acc.label}</div>
                  <div className="text-xs text-gray-500 font-mono">{acc.username}</div>
                </div>
              </button>
            ))}
          </div>

          <p className="text-xs text-gray-600 mt-2.5 text-center">Click any account to auto-fill credentials</p>
        </div>
      </div>
    </div>
  )
}

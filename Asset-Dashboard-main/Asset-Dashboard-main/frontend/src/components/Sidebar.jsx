import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Server, GitBranch, LogOut, AlertTriangle, Users, Sun, Moon, ShieldAlert, Radar } from 'lucide-react'

const NAV = [
  { path: '/',          icon: LayoutDashboard, label: 'Dashboard',           roles: null },
  { path: '/assets',    icon: Server,          label: 'Asset Register',      roles: null },
  { path: '/changes',   icon: GitBranch,       label: 'Change Requests',     roles: null },
  { path: '/compliance',icon: AlertTriangle,   label: 'Compliance Alerts',   roles: null },
  { path: '/scans',     icon: ShieldAlert,     label: 'Vulnerability Scans', roles: null },
  { path: '/threat-intel', icon: Radar,        label: 'Threat Intelligence',  roles: null },
  { path: '/admin',     icon: Users,           label: 'User Management',     roles: null },
]

const ROLE_COLORS = {
  'System Admin': 'text-red-400',
  'DEE/IT':       'text-orange-400',
  'AEE/IT':       'text-amber-400',
  'Team Lead':    'text-teal-400',
  'Initiator':    'text-blue-400',
  'Auditor':      'text-gray-400',
}

export default function Sidebar({ user, onLogout, theme, onToggleTheme }) {
  const visibleNav = NAV.filter(item => !item.roles || item.roles.includes(user?.role))

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-navy-800 border-r border-navy-600 flex flex-col z-40">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-navy-600">
        <div className="flex items-center gap-3">
          <img
            src="/apepdcl-logo.png"
            alt="APEPDCL Logo"
            className="w-9 h-9 rounded-xl flex-shrink-0 object-cover"
          />
          <div className="min-w-0">
            <div className="text-base font-bold text-white leading-tight">APEPDCL</div>
            <div className="text-xs text-gray-500 leading-tight">SOC Asset Inventory</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <ul className="space-y-1">
          {visibleNav.map(item => (
            <li key={item.path}>
              <NavLink to={item.path} end={item.path === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-teal-400/10 text-teal-400 border border-teal-400/20'
                      : 'text-gray-400 hover:text-white hover:bg-navy-700'
                  }`
                }>
                <item.icon className="w-4 h-4 flex-shrink-0" />
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* User block */}
      <div className="px-3 pb-3 border-t border-navy-600 pt-3">
        <div className="flex items-center gap-3 mb-3 px-2">
          <div className="w-8 h-8 rounded-full bg-navy-700 flex items-center justify-center text-teal-400 font-bold text-xs flex-shrink-0">
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-white truncate">{user?.firstName} {user?.lastName}</div>
            <div className={`text-xs ${ROLE_COLORS[user?.role] || 'text-gray-400'}`}>{user?.role}</div>
          </div>
        </div>
        {/* Theme toggle */}
        <button onClick={onToggleTheme}
          className="w-full flex items-center gap-2 px-3 py-2 text-gray-500 hover:text-teal-400 hover:bg-teal-400/10 rounded-lg transition-all text-xs mb-1">
          {theme === 'dark'
            ? <><Sun className="w-3.5 h-3.5" /><span>Light Mode</span></>
            : <><Moon className="w-3.5 h-3.5" /><span>Dark Mode</span></>}
          <span className={`ml-auto w-8 h-4 rounded-full flex items-center px-0.5 transition-colors ${theme === 'light' ? 'bg-teal-400' : 'bg-navy-600'}`}>
            <span className={`w-3 h-3 rounded-full bg-white shadow transition-transform ${theme === 'light' ? 'translate-x-4' : 'translate-x-0'}`} />
          </span>
        </button>

        <button onClick={onLogout}
          className="w-full flex items-center gap-2 px-3 py-2 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all text-xs">
          <LogOut className="w-3.5 h-3.5" />
          Sign Out
        </button>
      </div>
    </aside>
  )
}

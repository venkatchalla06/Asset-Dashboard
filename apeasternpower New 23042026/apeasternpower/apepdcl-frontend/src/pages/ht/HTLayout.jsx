import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import {
  Zap, Home, FileText, CreditCard, BarChart3,
  Activity, Settings, LogOut, User, Bell, Menu, X
} from 'lucide-react';
import Logo from '../../components/ui/Logo';
import useAuthStore from '../../store/authStore';
import { logoutRemote } from '../../api/authSession';

const NAV = [
  { icon: Home,       label: 'Dashboard',     href: '/home-ht' },
  { icon: FileText,   label: 'Bills',          href: '/ht/bills' },
  { icon: CreditCard, label: 'Payments',       href: '/ht/payments' },
  { icon: BarChart3,  label: 'Consumption',    href: '/ht/consumption' },
  { icon: Activity,   label: 'Load Profile',   href: '/ht/load-profile' },
  { icon: Settings,   label: 'Settings',       href: '/ht/settings' },
];

export default function HTLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const user = useAuthStore((s) => s.user);

  async function handleLogout() {
    await logoutRemote();
    useAuthStore.getState().clearClientSession();
    navigate('/login-ht');
  }

  const currentNav = NAV.find(n => location.pathname === n.href || location.pathname.startsWith(n.href + '/'));

  function Sidebar({ mobile }) {
    return (
      <aside className={mobile
        ? 'fixed inset-0 z-50 flex'
        : 'hidden lg:flex w-64 flex-shrink-0'}>
        {mobile && <div className="absolute inset-0 bg-neutral-900/50" onClick={() => setMobileOpen(false)} />}
        <div className={`relative z-10 ${mobile ? 'w-64' : 'w-full'} bg-neutral-900 flex flex-col h-screen`}>

          {/* Logo */}
          <div className="px-5 py-5 border-b border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-sm ring-1 ring-warning-500/40">
                <Logo size="xs" className="h-7 w-7" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">APEPDCL</p>
                <p className="text-warning-400 text-xs">HT Portal</p>
              </div>
            </div>
          </div>

          {/* User */}
          <div className="px-5 py-4 border-b border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-neutral-700 flex items-center justify-center">
                <User size={16} className="text-neutral-300" />
              </div>
              <div className="min-w-0">
                <p className="text-white text-sm font-medium truncate">{user?.username || 'HT Consumer'}</p>
                <p className="text-warning-400 text-xs">HT Consumer</p>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
            {NAV.map(({ icon: Icon, label, href }) => {
              const active = location.pathname === href || (href !== '/home-ht' && location.pathname.startsWith(href));
              return (
                <Link key={href} to={href} onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    active
                      ? 'bg-warning-600/20 text-warning-400 border border-warning-600/30 font-medium'
                      : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
                  }`}>
                  <Icon size={16} /> {label}
                </Link>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="px-3 py-4 border-t border-neutral-800">
            <button onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-neutral-400 hover:bg-red-900/50 hover:text-red-300 transition-colors">
              <LogOut size={16} /> Sign Out
            </button>
          </div>
        </div>
      </aside>
    );
  }

  return (
    <div className="flex h-screen bg-neutral-50 overflow-hidden">
      <Sidebar />
      {mobileOpen && <Sidebar mobile />}

      <main className="flex-1 overflow-y-auto">
        {/* Topbar */}
        <div className="sticky top-0 z-10 bg-white border-b border-neutral-100 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 rounded-lg hover:bg-neutral-100 text-neutral-500"
              onClick={() => setMobileOpen(true)}>
              <Menu size={18} />
            </button>
            <div>
              <h1 className="text-base font-semibold text-neutral-900">
                {currentNav?.label || 'HT Dashboard'}
              </h1>
              <p className="text-xs text-neutral-500">HT Consumer Portal</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100 text-neutral-500">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger-500 rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-warning-100 flex items-center justify-center">
              <Zap size={14} className="text-warning-700" />
            </div>
          </div>
        </div>

        {/* Page content rendered by nested routes */}
        <Outlet />
      </main>
    </div>
  );
}

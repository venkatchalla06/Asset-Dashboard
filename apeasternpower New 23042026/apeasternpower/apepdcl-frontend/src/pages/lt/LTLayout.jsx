import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import {
  Zap, Home, FileText, CreditCard, MessageSquare,
  Sun, Settings, LogOut, User, Bell, Menu, Plus, UserPlus, BatteryCharging
} from 'lucide-react';
import Logo from '../../components/ui/Logo';

const NAV = [
  { icon: Home,            label: 'Dashboard',   href: '/home-lt' },
  { icon: FileText,        label: 'My Bills',     href: '/lt/bills' },
  { icon: CreditCard,      label: 'Payments',     href: '/lt/payments' },
  { icon: MessageSquare,   label: 'Complaints',   href: '/lt/complaints' },
  { icon: BatteryCharging, label: 'Prepaid',      href: '/lt/prepaid' },
  { icon: Sun,             label: 'E-Bill',       href: '/lt/ebill' },
  { icon: Settings,        label: 'Settings',     href: '/lt/settings' },
];

export default function LTLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const user = (() => {
    try { return JSON.parse(localStorage.getItem('apepdcl_user')); } catch { return null; }
  })();

  function handleLogout() {
    localStorage.removeItem('apepdcl_token');
    localStorage.removeItem('apepdcl_user');
    navigate('/login');
  }

  const currentNav = NAV.find(n => location.pathname === n.href || (n.href !== '/home-lt' && location.pathname.startsWith(n.href)));

  function Sidebar({ mobile }) {
    return (
      <aside className={mobile ? 'fixed inset-0 z-50 flex' : 'hidden lg:flex w-64 flex-shrink-0'}>
        {mobile && <div className="absolute inset-0 bg-neutral-900/50" onClick={() => setMobileOpen(false)} />}
        <div className={`relative z-10 ${mobile ? 'w-64' : 'w-full'} bg-brand-900 flex flex-col h-screen`}>

          <div className="px-5 py-5 border-b border-brand-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-sm">
                <Logo size="xs" className="h-7 w-7" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">APEPDCL</p>
                <p className="text-brand-400 text-xs">Consumer Portal</p>
              </div>
            </div>
          </div>

          <div className="px-5 py-4 border-b border-brand-800">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-brand-700 flex items-center justify-center">
                <User size={16} className="text-brand-200" />
              </div>
              <div className="min-w-0">
                <p className="text-white text-sm font-medium truncate">{user?.username || 'Consumer'}</p>
                <p className="text-brand-400 text-xs">LT Consumer</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
            {NAV.map(({ icon: Icon, label, href }) => {
              const active = location.pathname === href || (href !== '/home-lt' && location.pathname.startsWith(href));
              return (
                <Link key={href} to={href} onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    active ? 'bg-brand-600 text-white font-medium' : 'text-brand-300 hover:bg-brand-800 hover:text-white'
                  }`}>
                  <Icon size={16} /> {label}
                </Link>
              );
            })}
          </nav>

          <div className="px-3 py-4 border-t border-brand-800 space-y-1">
            <Link to="/home-lt"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-brand-300 hover:bg-brand-800 hover:text-white transition-colors">
              <UserPlus size={16} /> Manage Accounts
            </Link>
            <button onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-brand-300 hover:bg-red-900/50 hover:text-red-300 transition-colors">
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
        <div className="sticky top-0 z-10 bg-white border-b border-neutral-100 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 rounded-lg hover:bg-neutral-100 text-neutral-500" onClick={() => setMobileOpen(true)}>
              <Menu size={18} />
            </button>
            <div>
              <h1 className="text-base font-semibold text-neutral-900">{currentNav?.label || 'Dashboard'}</h1>
              <p className="text-xs text-neutral-500">Welcome, {user?.username}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100 text-neutral-500">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger-500 rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center">
              <User size={14} className="text-brand-700" />
            </div>
          </div>
        </div>
        <Outlet />
      </main>
    </div>
  );
}

import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import {
  LayoutDashboard, Users, CreditCard, FileText, Settings,
  AlertTriangle, BarChart3, Shield, Bell, LogOut,
  Database, Menu, X, ChevronRight, Zap
} from 'lucide-react';
import Logo from '../../components/ui/Logo';
import useAuthStore from '../../store/authStore';
import { logoutRemote } from '../../api/authSession';

const NAV = [
  { icon: LayoutDashboard, label: 'Overview',        href: '/admin' },
  { icon: Users,           label: 'Users',            href: '/admin/users' },
  { icon: CreditCard,      label: 'Transactions',     href: '/admin/transactions' },
  { icon: FileText,        label: 'Service Requests', href: '/admin/services' },
  { icon: AlertTriangle,   label: 'Complaints',       href: '/admin/complaints' },
  { icon: BarChart3,       label: 'Analytics',        href: '/admin/analytics' },
  { icon: Database,        label: 'System Health',    href: '/admin/system' },
  { icon: Settings,        label: 'Configuration',    href: '/admin/config' },
];

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const user = useAuthStore((s) => s.user);

  async function handleLogout() {
    await logoutRemote();
    useAuthStore.getState().clearClientSession();
    navigate('/login');
  }

  const currentNav = NAV.find(n => location.pathname === n.href || (n.href !== '/admin' && location.pathname.startsWith(n.href)));

  function Sidebar({ mobile }) {
    return (
      <aside className={mobile ? 'fixed inset-0 z-50 flex' : 'hidden lg:flex w-60 flex-shrink-0'}>
        {mobile && <div className="absolute inset-0 bg-neutral-900/60" onClick={() => setMobileOpen(false)} />}
        <div className={`relative z-10 ${mobile ? 'w-60' : 'w-full'} bg-neutral-950 flex flex-col h-screen`}>

          <div className="px-5 py-5 border-b border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-sm">
                <Logo size="xs" className="h-7 w-7" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">APEPDCL</p>
                <p className="text-neutral-500 text-xs">Admin Panel</p>
              </div>
            </div>
          </div>

          <div className="px-4 py-3 border-b border-neutral-800">
            <div className="flex items-center gap-2 px-2 py-2 rounded-lg bg-neutral-800/50">
              <div className="w-7 h-7 rounded-full bg-brand-600 flex items-center justify-center flex-shrink-0">
                <Shield size={13} className="text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-white text-xs font-medium truncate">{user?.username || 'Admin'}</p>
                <p className="text-neutral-500 text-xs">{user?.userType || 'ADMIN'}</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
            {NAV.map(({ icon: Icon, label, href }) => {
              const active = location.pathname === href || (href !== '/admin' && location.pathname.startsWith(href));
              return (
                <Link key={href} to={href} onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    active ? 'bg-brand-600 text-white font-medium' : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
                  }`}>
                  <Icon size={15} /> {label}
                </Link>
              );
            })}
          </nav>

          <div className="px-3 py-4 border-t border-neutral-800">
            <button onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-neutral-500 hover:bg-red-900/40 hover:text-red-400 transition-colors">
              <LogOut size={15} /> Sign Out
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
              <h1 className="text-base font-semibold text-neutral-900">{currentNav?.label || 'Admin'}</h1>
              <p className="text-xs text-neutral-400 flex items-center gap-1">
                Admin <ChevronRight size={10} /> {currentNav?.label || 'Overview'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100 text-neutral-500">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger-500 rounded-full" />
            </button>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-neutral-50 border border-neutral-200 rounded-lg">
              <Shield size={13} className="text-brand-600" />
              <span className="text-xs font-medium text-neutral-700">{user?.username || 'Admin'}</span>
            </div>
          </div>
        </div>
        <Outlet />
      </main>
    </div>
  );
}

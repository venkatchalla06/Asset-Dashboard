import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import {
  Home, FileText, CreditCard, MessageSquare, Sun, Settings,
  LogOut, User, Bell, Menu, X, UserPlus, BatteryCharging,
  ChevronRight,
} from 'lucide-react';
import Logo from '../../components/ui/Logo';
import useAuthStore from '../../store/authStore';
import { logoutRemote } from '../../api/authSession';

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
  const navigate  = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const user = useAuthStore((s) => s.user);

  async function handleLogout() {
    await logoutRemote();
    useAuthStore.getState().clearClientSession();
    navigate('/login');
  }

  function isActive(href) {
    return location.pathname === href || (href !== '/home-lt' && location.pathname.startsWith(href));
  }

  const currentNav = NAV.find(n => isActive(n.href));

  /* ── Sidebar ──────────────────────────────────────────────── */
  function SidebarContent({ onClose }) {
    return (
      <div className="flex flex-col h-full bg-brand-950">

        {/* Logo */}
        <div className="px-4 py-4 border-b border-brand-900 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
              <Logo size="xs" className="h-6 w-6" />
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-tight">APEPDCL</p>
              <p className="text-brand-400 text-[11px] tracking-wide uppercase">Consumer Portal</p>
            </div>
          </div>
          {onClose && (
            <button onClick={onClose} className="text-brand-400 hover:text-white transition-colors p-1">
              <X size={18} />
            </button>
          )}
        </div>

        {/* User */}
        <div className="px-4 py-3.5 border-b border-brand-900">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-700 border border-brand-600 flex items-center justify-center flex-shrink-0">
              <User size={14} className="text-brand-200" />
            </div>
            <div className="min-w-0">
              <p className="text-white text-sm font-medium truncate leading-tight">
                {user?.username || 'Consumer'}
              </p>
              <p className="text-brand-400 text-[11px] truncate">LT Consumer</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
          <p className="text-[10px] font-semibold text-brand-600 uppercase tracking-widest px-3 mb-2">Navigation</p>
          {NAV.map(({ icon: Icon, label, href }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                to={href}
                onClick={() => onClose && onClose()}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                  active
                    ? 'bg-brand-600 text-white font-medium'
                    : 'text-brand-300 hover:bg-brand-900 hover:text-white'
                }`}
              >
                <Icon size={15} className="flex-shrink-0" />
                <span className="flex-1">{label}</span>
                {active && <ChevronRight size={13} className="text-brand-300" />}
              </Link>
            );
          })}
        </nav>

        {/* Bottom actions */}
        <div className="px-3 py-3 border-t border-brand-900 space-y-0.5">
          <Link
            to="/home-lt"
            onClick={() => onClose && onClose()}
            className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-brand-400 hover:bg-brand-900 hover:text-white transition-colors"
          >
            <UserPlus size={15} />
            <span>Manage Accounts</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-brand-400 hover:bg-red-950 hover:text-red-300 transition-colors"
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Build info */}
        <div className="px-4 py-2 border-t border-brand-900">
          <p className="text-[10px] text-brand-700">APEPDCL Portal v2.0</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-neutral-50 overflow-hidden">

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-56 flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-neutral-900/60" onClick={() => setMobileOpen(false)} />
          <aside className="relative z-10 w-56 flex-shrink-0 flex flex-col">
            <SidebarContent onClose={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Top bar */}
        <header className="sticky top-0 z-10 bg-white border-b border-neutral-100 px-4 sm:px-6 h-14 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-1.5 rounded-md hover:bg-neutral-100 text-neutral-500 transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
            <div>
              <h1 className="text-sm font-semibold text-neutral-900 leading-tight">
                {currentNav?.label || 'Dashboard'}
              </h1>
              <p className="text-[11px] text-neutral-400 leading-tight">
                Welcome back, <span className="text-neutral-600">{user?.username}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button className="relative p-2 rounded-md hover:bg-neutral-100 text-neutral-500 transition-colors" aria-label="Notifications">
              <Bell size={17} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-danger-500 rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-brand-100 border border-brand-200 flex items-center justify-center">
              <User size={13} className="text-brand-700" />
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

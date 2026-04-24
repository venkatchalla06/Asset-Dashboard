import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, User, LogOut, FileText, CreditCard } from 'lucide-react';
import Logo from '../ui/Logo';
import ThemeSwitcher from './ThemeSwitcher';
import { cn } from '../../lib/utils';
import useAuthStore from '../../store/authStore';
import { logoutRemote } from '../../api/authSession';

/** Same assets / palette as https://www.apeasternpower.com/ (HeaderFooter.css `.mian-menu-area`). */
export const OFFICIAL_PORTAL = 'https://www.apeasternpower.com/';
export const OFFICIAL_NAV_BLUE = '#19559f';
export const OFFICIAL_CM_IMAGE = `${OFFICIAL_PORTAL}resources/images/newImages24/Chandrababu_CM_sir.jpeg`;

const NAV_GROUPS = [
  {
    label: 'Corporate',
    links: [
      { to: '/about', label: 'About APEPDCL' },
      { to: '/vision', label: 'Vision & Mission' },
      { to: '/achievements', label: 'Achievements' },
      { to: '/finance-resources', label: 'Financial Reports' },
      { to: '/csr', label: 'CSR Policy' },
      { to: '/careers', label: 'Careers' },
    ],
  },
  {
    label: 'Services',
    links: [
      { to: '/bill-fetch', label: 'View & Pay Bill' },
      { to: '/payment-options', label: 'Payment Methods' },
      { to: '/new-connection', label: 'New Connection' },
      { to: '/solar-registration', label: 'Solar Rooftop' },
      { to: '/map-scno', label: 'Map Mobile to SCNO' },
      { to: '/complaint-registration', label: 'Service Complaint' },
      { to: '/outages', label: 'Outage Status' },
    ],
  },
  {
    label: 'Technical',
    links: [
      { to: '/technical-hub', label: 'Technical Hub' },
      { to: '/project-reports', label: 'Project Reports' },
      { to: '/tenders', label: 'Active Tenders' },
      { to: '/material-rates', label: 'Material Rates' },
      { to: '/standardization', label: 'Standards' },
      { to: '/district-map', label: 'District Map' },
    ],
  },
  {
    label: 'Governance',
    links: [
      { to: '/regulatory', label: 'Regulatory' },
      { to: '/eodb', label: 'EoDB / BRAP' },
      { to: '/rti', label: 'RTI Disclosure' },
      { to: '/cgrf', label: 'CGRF Portal' },
      { to: '/contacts', label: 'Contact Directory' },
      { to: '/sitemap', label: 'Site Index' },
    ],
  },
];

const navBlueClass = 'text-white hover:bg-white/10';
const navActiveClass = 'bg-white/15 text-white';

function topMenuLabel(groupLabel) {
  if (groupLabel === 'Corporate') return 'BUSINESS AREA';
  if (groupLabel === 'Services') return 'CUSTOMERS';
  if (groupLabel === 'Governance') return 'REGULATORY';
  return groupLabel.toUpperCase();
}

function DropdownMenu({ group, onClose }) {
  return (
    <div className="absolute top-full left-0 mt-0 min-w-[13rem] bg-white border border-neutral-200 shadow-xl py-1.5 z-50 rounded-b-md">
      {group.links.map(({ to, label }) => (
        <Link
          key={to}
          to={to}
          onClick={onClose}
          className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-[#19559f] transition-colors normal-case font-medium tracking-normal"
        >
          {label}
        </Link>
      ))}
    </div>
  );
}

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const closeTimer = useRef(null);

  const user = useAuthStore((s) => s.user);

  async function handleLogout() {
    await logoutRemote();
    useAuthStore.getState().clearClientSession();
    navigate('/');
    setMobileOpen(false);
  }

  function openGroup(label) {
    clearTimeout(closeTimer.current);
    setActiveGroup(label);
  }
  function scheduleClose() {
    closeTimer.current = setTimeout(() => setActiveGroup(null), 120);
  }

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top band — logo + company; CM portrait sits after login (far right) */}
      <div className="border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 sm:py-2.5 flex flex-wrap items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-3 min-w-0 flex-1 sm:flex-none">
            <Logo size="md" />
            <div className="min-w-0 border-l border-neutral-200 pl-3 hidden sm:block">
              <p className="font-bold text-[#19559f] text-sm leading-tight">APEPDCL</p>
              <p className="text-neutral-500 text-[11px] leading-snug max-w-xl">
                Eastern Power Distribution Company of Andhra Pradesh Limited
              </p>
              <p className="text-neutral-400 text-[10px] mt-0.5 hidden md:block">
                CIN: U40109AP2000SGC034117 · GSTIN: 37AAACE9876B1ZH
              </p>
            </div>
            <div className="sm:hidden min-w-0">
              <p className="font-bold text-[#19559f] text-sm">APEPDCL</p>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <span className="hidden lg:inline text-xs text-neutral-500 max-w-[10rem] xl:max-w-xs leading-snug border-r border-neutral-200 pr-3 mr-1">
              <span className="text-amber-600 font-semibold">1912</span>
              {' '}Emergency helpline · 24/7
            </span>
            <ThemeSwitcher variant="light" className="hidden sm:flex" />
            <div className="hidden lg:flex items-center gap-2">
              {user ? (
                <>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-neutral-50 rounded-lg border border-neutral-200">
                    <div className="w-6 h-6 rounded-full bg-[#19559f]/10 flex items-center justify-center">
                      <User size={12} className="text-[#19559f]" />
                    </div>
                    <span className="text-sm text-neutral-700 max-w-28 truncate">{user.username}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-neutral-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors border border-neutral-200"
                  >
                    <LogOut size={14} /> Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login-ht"
                    className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-[#19559f] border-2 border-[#19559f] rounded-md hover:bg-[#19559f]/5 transition-colors"
                  >
                    HT Login
                  </Link>
                  <Link
                    to="/login"
                    className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white bg-[#19559f] rounded-md hover:bg-[#154a87] transition-colors shadow-sm"
                  >
                    Consumer Login
                  </Link>
                </>
              )}
            </div>
            <a
              href={OFFICIAL_PORTAL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="header-official-cm"
              className="shrink-0 rounded-md border-2 border-[#19559f]/25 overflow-hidden bg-neutral-100 shadow-sm hover:border-[#19559f]/50 transition-colors ms-0 sm:ms-1"
              title="Government of Andhra Pradesh — apeasternpower.com"
            >
              <img
                src={OFFICIAL_CM_IMAGE}
                alt="Hon'ble Chief Minister of Andhra Pradesh (official portrait from apeasternpower.com)"
                className="h-12 sm:h-14 w-auto max-w-[3.25rem] sm:max-w-[3.75rem] object-cover object-top block"
                width={60}
                height={56}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Thick blue main menu — colour from apeasternpower.com HeaderFooter.css */}
      <div className="text-white shadow-inner" style={{ backgroundColor: OFFICIAL_NAV_BLUE }}>
        <div className="max-w-7xl mx-auto px-3 sm:px-6 flex items-center justify-between min-h-[2.75rem] lg:min-h-[3rem]">
          <button
            type="button"
            className="lg:hidden inline-flex items-center gap-2 px-2 py-2 text-xs font-bold uppercase tracking-wider text-white/95 hover:bg-white/10 rounded"
            onClick={() => setMobileOpen(o => !o)}
            aria-expanded={mobileOpen}
            aria-label="Open menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            <span>Menu</span>
          </button>

          <nav className="hidden lg:flex flex-1 items-center justify-end gap-0 flex-wrap">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                cn(
                  'px-2.5 py-2.5 text-[11px] font-bold uppercase tracking-wide transition-colors',
                  navBlueClass,
                  isActive && navActiveClass,
                )
              }
            >
              HOME
            </NavLink>
            {NAV_GROUPS.map((group) => (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => openGroup(group.label)}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  className={cn(
                    'flex items-center gap-0.5 px-2.5 py-2.5 text-[11px] font-bold uppercase tracking-wide transition-colors',
                    navBlueClass,
                    activeGroup === group.label && navActiveClass,
                  )}
                >
                  {topMenuLabel(group.label)}
                  <ChevronDown size={12} className={cn('opacity-90', activeGroup === group.label && 'rotate-180')} />
                </button>
                {activeGroup === group.label && (
                  <DropdownMenu group={group} onClose={() => setActiveGroup(null)} />
                )}
              </div>
            ))}
            <NavLink
              to="/bill-fetch"
              className={({ isActive }) =>
                cn(
                  'px-2.5 py-2.5 text-[11px] font-bold uppercase tracking-wide transition-colors',
                  navBlueClass,
                  isActive && navActiveClass,
                )
              }
            >
              VIEW BILL
            </NavLink>
          </nav>

          <div className="flex lg:hidden items-center gap-2 py-1">
            <ThemeSwitcher variant="dark" />
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/20 bg-[#154a87] text-white max-h-[min(85vh,32rem)] overflow-y-auto shadow-lg">
          <div className="px-4 py-3 space-y-1">
            <div className="pb-3 mb-2 border-b border-white/15">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-white/70 mb-2">Corporate UI theme</p>
              <ThemeSwitcher variant="dark" className="[&_select]:w-full [&_select]:max-w-none" />
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
              <Link
                to="/bill-fetch"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 p-3 bg-white/10 rounded-lg text-sm font-medium text-white"
              >
                <CreditCard size={16} /> Pay Bill
              </Link>
              <Link
                to="/complaint-registration"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 p-3 bg-white/5 rounded-lg text-sm font-medium text-white/95"
              >
                <FileText size={16} /> Complaint
              </Link>
            </div>

            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-sm font-semibold border-b border-white/10"
            >
              HOME
            </Link>

            {NAV_GROUPS.map((group) => (
              <div key={group.label} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setMobileExpanded((e) => (e === group.label ? null : group.label))}
                  className="w-full flex items-center justify-between py-2.5 text-sm font-semibold text-left"
                >
                  {topMenuLabel(group.label)}
                  <ChevronDown
                    size={14}
                    className={cn('text-white/70 transition-transform', mobileExpanded === group.label && 'rotate-180')}
                  />
                </button>
                {mobileExpanded === group.label && (
                  <div className="pb-2 space-y-0.5 pl-2">
                    {group.links.map(({ to, label }) => (
                      <Link
                        key={to}
                        to={to}
                        onClick={() => setMobileOpen(false)}
                        className="block py-2 text-sm text-white/85 hover:text-white"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="flex flex-col gap-2 pt-4 pb-4">
              {user ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full py-2.5 text-sm font-medium text-white border border-white/30 rounded-lg hover:bg-white/10"
                >
                  Sign Out
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="w-full py-2.5 text-center text-sm font-semibold text-[#19559f] bg-white rounded-lg"
                  >
                    Consumer Login
                  </Link>
                  <Link
                    to="/login-ht"
                    onClick={() => setMobileOpen(false)}
                    className="w-full py-2.5 text-center text-sm font-medium text-white border border-white/40 rounded-lg"
                  >
                    HT Login
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

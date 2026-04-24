import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Zap, FileText, Phone, Sun, AlertTriangle, ArrowRight,
  Search, Shield, Clock, Users, TrendingDown, Wifi,
  ChevronRight, Bell, Map, HelpCircle, Building2,
  Activity, BarChart3, Landmark, Award, ExternalLink,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import { Card, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import StatCard from '../../components/ui/StatCard';
import { formatDate } from '../../lib/utils';
import axiosInstance from '../../api/axiosInstance';

/** Store badges from www.apeasternpower.com (same paths as legacy “Download App” popup). */
const OFFICIAL_PORTAL = 'https://www.apeasternpower.com';
const MOBILE_APP_BADGE_ANDROID = `${OFFICIAL_PORTAL}/resources/images/newImages24/android.png`;
const MOBILE_APP_BADGE_IOS = `${OFFICIAL_PORTAL}/resources/images/newImages24/IOS.png`;
const MOBILE_APP_URL_PLAY = 'https://play.google.com/store/search?q=epdcl&c=apps&hl=en_IN';
const MOBILE_APP_URL_APPLE = 'https://apps.apple.com/in/app/eastern-power/id6605936671';

const SERVICES = [
  {
    icon: FileText, label: 'View & Pay Bill', desc: 'Fetch bill by service number and pay online',
    link: '/bill-fetch', color: 'brand', badge: 'Quick Pay',
  },
  {
    icon: Zap, label: 'New Connection', desc: 'Apply for LT or HT service connection',
    link: '/new-connection', color: 'success',
  },
  {
    icon: Phone, label: 'File Complaint', desc: 'Report power outage or billing issues',
    link: '/complaint-registration', color: 'warning',
  },
  {
    icon: Sun, label: 'Solar Rooftop', desc: 'Register your solar panel installation',
    link: '/solar-registration', color: 'warning',
  },
  {
    icon: AlertTriangle, label: 'Outage Status', desc: 'View planned and unplanned outages',
    link: '/outages', color: 'danger',
  },
  {
    icon: Shield, label: 'CGRF Portal', desc: 'Consumer Grievance Redressal Forum',
    link: '/cgrf', color: 'neutral',
  },
];

const KPI_DATA = [
  { label: 'Consumers Served', value: '47 Lakh+', icon: Users, color: 'brand' },
  { label: 'Districts Covered', value: '13', icon: Map, color: 'brand' },
  { label: 'Circuit km Network', value: '1,42,000+', icon: Activity, color: 'brand' },
  { label: 'Year Established', value: '2000', icon: Landmark, color: 'neutral' },
  { label: '33 KV Feeders', value: '180+', icon: Zap, color: 'brand' },
  { label: '11 KV Feeders', value: '4,200+', icon: Activity, color: 'brand' },
  { label: 'Substations', value: '350+', icon: Building2, color: 'success' },
  { label: 'Transformers', value: '1,25,000+', icon: Wifi, color: 'success' },
  { label: 'Peak MD', value: '3,500 MW', icon: BarChart3, color: 'warning' },
  { label: 'AT&C Losses', value: '9.5%', icon: TrendingDown, color: 'success', trend: 'down', trendValue: 'Improved' },
];

const QUICK_LINKS = [
  { icon: Map, label: 'District Map', link: '/district-map' },
  { icon: Landmark, label: 'Tenders', link: '/tenders' },
  { icon: Award, label: 'Achievements', link: '/achievements' },
  { icon: HelpCircle, label: 'RTI', link: '/rti' },
  { icon: Users, label: 'Careers', link: '/careers' },
  { icon: BarChart3, label: 'Reports', link: '/reports' },
];

/** Mirrors “Latest News” on https://www.apeasternpower.com/ when the API is unavailable. */
const ANNOUNCEMENTS_FALLBACK = [
  { ID: 'n1', UPLOAD_DATE: '2025-11-12', TITLE: 'Expression of Interest from Eligible Firms for Design, Development, Deployment and Maintenance of Head End System (HES) for Advanced Metering Infrastructure.' },
  { ID: 'n2', UPLOAD_DATE: '2025-11-11', TITLE: 'Expression of Interest (EoI) from Eligible Firms for Provisioning, Management and Monitoring of Networking Services — AMI eSIM Connectivity for Smart Meters.' },
  { ID: 'n3', UPLOAD_DATE: '2025-10-06', TITLE: 'Results for Main Written Test conducted on 15-09-2025 for the post of Junior Engineer (IT & Telecom).' },
  { ID: 'n4', UPLOAD_DATE: '2025-09-25', TITLE: 'Expression of interest for empanelment of external faculty institutions with APEPDCL Training Center.' },
  { ID: 'n5', UPLOAD_DATE: '2025-03-17', TITLE: 'Expression of Interest (EoI) No. CGM/O/CS/APEPDCL/VSP/02/2024-25.' },
  { ID: 'n6', UPLOAD_DATE: '2025-03-14', TITLE: 'EoI for termination and testing of already laid 218 km of 96F OFC cable under R-APDRP project in Visakhapatnam city, and O&M for a period of 10 years.' },
  { ID: 'n7', UPLOAD_DATE: '2024-12-04', TITLE: 'APEPDCL — HRD Training Calendar for O&M staff for FY 2024-25.' },
  { ID: 'n8', UPLOAD_DATE: '2024-12-04', TITLE: 'APEPDCL HRD report on trainings conducted.' },
];

function newsExternalUrl(item) {
  const u = item?.LINK_URL;
  if (!u || typeof u !== 'string') return null;
  const t = u.trim();
  return /^https?:\/\//i.test(t) ? t : null;
}

function QuickBillFetch() {
  const [scno, setScno] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = scno.trim();
    if (trimmed) navigate(`/bill-fetch?scno=${encodeURIComponent(trimmed)}`);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-lg">
      <div className="flex-1 relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
        <input
          value={scno}
          onChange={e => setScno(e.target.value)}
          placeholder="Enter Service Connection Number (SCNO)"
          className="w-full h-12 pl-10 pr-4 rounded-xl border-0 bg-white/90 backdrop-blur text-neutral-900 placeholder-neutral-400 text-sm shadow-card-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
          aria-label="Service Connection Number"
        />
      </div>
      <Button type="submit" size="lg" className="h-12 rounded-xl px-6 whitespace-nowrap shadow-card-lg">
        Get Bill
        <ArrowRight size={16} />
      </Button>
    </form>
  );
}

export default function Home() {
  const [announcements, setAnnouncements] = useState(ANNOUNCEMENTS_FALLBACK);

  useEffect(() => {
    axiosInstance.get('/static/news')
      .then(r => { if (r.data?.data?.length) setAnnouncements(r.data.data); })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-neutral-50">

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-5">
              <Badge variant="info" className="bg-brand-700 text-brand-100 border-brand-600">
                <Zap size={11} />
                APEPDCL Digital Portal
              </Badge>
              <span className="text-brand-300 text-xs">•</span>
              <span className="text-brand-300 text-xs">Serving Andhra Pradesh since 2000</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight mb-4">
              Powering Andhra Pradesh,<br />
              <span className="font-semibold text-brand-300">Digitally.</span>
            </h1>
            <p className="text-brand-200 text-lg sm:text-xl mb-10 max-w-xl leading-relaxed">
              Manage your electricity account, pay bills, track outages and apply for services — all in one place.
            </p>

            <QuickBillFetch />

            <div className="flex flex-wrap items-center gap-4 mt-8">
              <Link to="/login" className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors">
                <Shield size={14} className="text-brand-300" />
                Consumer Login
                <ChevronRight size={14} />
              </Link>
              <span className="text-white/20">|</span>
              <Link to="/login-ht" className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors">
                <Zap size={14} className="text-brand-300" />
                HT Consumer Login
                <ChevronRight size={14} />
              </Link>
              <span className="text-white/20">|</span>
              <a href="tel:1912" className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors">
                <Phone size={14} className="text-brand-300" />
                Helpline: 1912
              </a>
            </div>
          </div>
        </div>

        {/* Wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" className="block">
            <path d="M0,40 C360,0 1080,0 1440,40 L1440,40 L0,40 Z" fill="#F9FAFB" />
          </svg>
        </div>
      </section>

      {/* ── Quick Services ───────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-semibold text-neutral-900">Consumer Services</h2>
            <p className="text-neutral-500 mt-1 text-sm">Everything you need, in one click</p>
          </div>
          <Link to="/bill-fetch" className="hidden sm:flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700 font-medium">
            View all services <ChevronRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {SERVICES.map(({ icon: Icon, label, desc, link, badge }) => (
            <Link
              key={link}
              to={link}
              className="group flex flex-col items-center text-center p-5 bg-white rounded-xl border border-neutral-200 shadow-card hover:shadow-card-hover hover:border-brand-200 transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-50 group-hover:bg-brand-100 flex items-center justify-center mb-3 transition-colors">
                <Icon size={22} className="text-brand-600" />
              </div>
              <span className="text-sm font-semibold text-neutral-800 leading-tight">{label}</span>
              <span className="text-xs text-neutral-400 mt-1 leading-snug hidden sm:block">{desc}</span>
              {badge && (
                <span className="mt-2 text-2xs bg-brand-50 text-brand-600 border border-brand-200 rounded-full px-2 py-0.5 font-medium text-xs">
                  {badge}
                </span>
              )}
            </Link>
          ))}
          {/* Mobile app — official badge artwork from apeasternpower.com */}
          <div
            className="group flex flex-col items-center text-center p-5 bg-white rounded-xl border border-neutral-200 shadow-card hover:shadow-card-hover hover:border-brand-200 transition-all duration-200"
            data-testid="home-mobile-app-tile"
          >
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-3 min-h-[3rem]">
              <a
                href={MOBILE_APP_URL_PLAY}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex hover:opacity-90 focus:opacity-90 focus:outline-none focus:ring-2 focus:ring-brand-500 rounded"
                aria-label="Get Eastern Power on Google Play"
              >
                <img
                  src={MOBILE_APP_BADGE_ANDROID}
                  alt=""
                  width={120}
                  height={40}
                  className="h-9 sm:h-10 w-auto max-w-[7.5rem] object-contain"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </a>
              <a
                href={MOBILE_APP_URL_APPLE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex hover:opacity-90 focus:opacity-90 focus:outline-none focus:ring-2 focus:ring-brand-500 rounded"
                aria-label="Download Eastern Power on the App Store"
              >
                <img
                  src={MOBILE_APP_BADGE_IOS}
                  alt=""
                  width={120}
                  height={40}
                  className="h-9 sm:h-10 w-auto max-w-[7.5rem] object-contain"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </a>
            </div>
            <span className="text-sm font-semibold text-neutral-800 leading-tight">Mobile App</span>
            <span className="text-xs text-neutral-400 mt-1 leading-snug hidden sm:block">
              Download the Eastern Power app (same listings as the official portal)
            </span>
            <span className="mt-2 text-2xs bg-brand-50 text-brand-600 border border-brand-200 rounded-full px-2 py-0.5 font-medium text-xs">
              Android · iOS
            </span>
          </div>
        </div>
      </section>

      {/* ── KPI Stats ────────────────────────────────────────── */}
      <section className="bg-white border-y border-neutral-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-600 mb-2">Infrastructure</p>
            <h2 className="text-2xl font-semibold text-neutral-900">Our Distribution Network</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {KPI_DATA.map(({ label, value, icon, color, trend, trendValue }) => (
              <StatCard
                key={label}
                label={label}
                value={value}
                icon={icon}
                color={color}
                trend={trend}
                trendValue={trendValue}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Announcements + Quick Links ─────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Latest news + featured announcement (aligned with www.apeasternpower.com) */}
          <div className="lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div>
                <h2 className="text-xl font-semibold text-neutral-900 flex items-center gap-2">
                  <Bell size={18} className="text-brand-600" />
                  Latest News
                </h2>
                <p className="text-xs text-neutral-500 mt-0.5">Official notices and tenders from APEPDCL</p>
              </div>
              <a
                href="https://www.apeasternpower.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
              >
                View all on apeasternpower.com
                <ExternalLink size={14} aria-hidden />
              </a>
            </div>

            <div className="mb-5 rounded-xl border border-amber-200/80 bg-gradient-to-br from-amber-50 to-orange-50/60 p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                  <Sun size={20} className="text-amber-700" aria-hidden />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-amber-800/90">Announcements</p>
                  <p className="text-sm text-neutral-800 mt-1 leading-snug">
                    <strong>PM Surya Ghar: Muft Bijli Yojana</strong> was launched on 13 Feb 2024. Consumers can apply for rooftop solar on the national portal (earlier solarrooftop.gov.in is now part of this programme).
                  </p>
                  <a
                    href="https://pmsuryaghar.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-3 text-sm font-semibold text-brand-700 hover:text-brand-800"
                  >
                    Apply on PM Surya Ghar portal
                    <ExternalLink size={14} aria-hidden />
                  </a>
                </div>
              </div>
            </div>

            <Card>
              <div className="divide-y divide-neutral-100">
                {announcements.slice(0, 6).map((item, idx) => {
                  const ext = newsExternalUrl(item);
                  const key = item.ID != null ? String(item.ID) : `news-${idx}`;
                  const body = (
                    <>
                      <div className="flex-shrink-0 mt-0.5">
                        <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center">
                          <FileText size={14} className="text-brand-600" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-neutral-700 leading-snug line-clamp-2">{item.TITLE || item.DESCRIPTION || '—'}</p>
                        <p className="text-xs text-neutral-400 mt-1 flex items-center gap-1">
                          <Clock size={11} aria-hidden />
                          {formatDate(item.UPLOAD_DATE)}
                        </p>
                      </div>
                      {ext ? (
                        <ExternalLink size={14} className="flex-shrink-0 text-brand-500 mt-1" aria-hidden />
                      ) : (
                        <ChevronRight size={14} className="flex-shrink-0 text-neutral-300 mt-1" aria-hidden />
                      )}
                    </>
                  );
                  const rowClass = 'flex items-start gap-4 px-5 py-4 hover:bg-neutral-50 transition-colors';
                  if (ext) {
                    return (
                      <a key={key} href={ext} target="_blank" rel="noopener noreferrer" className={`${rowClass} group`}>
                        {body}
                      </a>
                    );
                  }
                  return (
                    <div key={key} className={rowClass}>
                      {body}
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Quick Links + Emergency */}
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-neutral-900 mb-5">Quick Links</h2>
              <Card>
                <div className="grid grid-cols-2 gap-px bg-neutral-100 rounded-xl overflow-hidden">
                  {QUICK_LINKS.map(({ icon: Icon, label, link }) => (
                    <Link
                      key={link}
                      to={link}
                      className="flex flex-col items-center gap-2 p-4 bg-white hover:bg-brand-50 transition-colors"
                    >
                      <Icon size={20} className="text-neutral-500 group-hover:text-brand-600" />
                      <span className="text-xs font-medium text-neutral-600 text-center">{label}</span>
                    </Link>
                  ))}
                </div>
              </Card>
            </div>

            {/* Emergency Card */}
            <div className="rounded-xl bg-gradient-to-br from-brand-900 to-brand-800 p-5 text-white">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <Phone size={16} />
                </div>
                <span className="font-semibold">24/7 Emergency</span>
              </div>
              <div className="text-3xl font-bold mb-1">1912</div>
              <p className="text-brand-200 text-xs">Power outage, safety hazard or urgent supply issues</p>
              <a
                href="tel:1912"
                className="mt-4 flex items-center justify-center gap-2 w-full bg-white/10 hover:bg-white/20 rounded-lg py-2.5 text-sm font-medium transition-colors"
              >
                Call Now <ChevronRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Strip ────────────────────────────────────────── */}
      <section className="bg-brand-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-white text-center sm:text-left">
            <h3 className="text-xl font-semibold mb-1">Register for an online account</h3>
            <p className="text-brand-200 text-sm">View bills, track payments and manage your connection — anytime, anywhere.</p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 bg-white text-brand-700 hover:bg-brand-50 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
            >
              Sign In <ArrowRight size={14} />
            </Link>
            <Link
              to="/new-connection"
              className="inline-flex items-center gap-2 bg-brand-700 hover:bg-brand-800 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
            >
              New Connection
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer spacer handled by layout ─────────────────── */}
    </div>
  );
}

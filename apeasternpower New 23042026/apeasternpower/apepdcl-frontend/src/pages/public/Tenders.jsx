import React, { useState, useEffect } from 'react';
import { Scale, FileText, Monitor, FileCheck, AlertCircle, ExternalLink, Search, Filter, Download, Loader2 } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';

/* ── Fallback mock data (shown while API loads or on error) ── */
const MOCK_ACTIVE = [
  { TENDER_ID: 'APE/T/2025/1234', DETAILS: 'Supply of 25 kVA Distribution Transformers (250 Nos.)', LOCATION: 'Materials', SUBMISSION_DT: '10-FEB-2026', ISSUE_DT: '15-01-2026', TENDER_TYPE: 'OPEN', FILEPATH: '' },
  { TENDER_ID: 'APE/T/2025/1198', DETAILS: 'Construction of 33/11 kV Substations — Vizianagaram Circle', LOCATION: 'Civil', SUBMISSION_DT: '05-FEB-2026', ISSUE_DT: '10-01-2026', TENDER_TYPE: 'OPEN', FILEPATH: '' },
];

const MOCK_ALLOTTED = [
  { ID: '1', TENDER_BID_NO: 'APE/T/2025/0998', WORK_DESC: 'Supply of PSC Poles — Vizag Circle', AGENCY: 'M/s. Gayatri Poles Pvt. Ltd.', AMOUNT: '1.9 Cr', OPENING_DT: '15-12-2025' },
];

const TABS = ['Active Tenders', 'Allotted Tenders', 'Judicial Preview', 'Blacklisted Firms', 'Notifications'];

const PAPER_ADS = [
  { title: 'Public Notice — Paper Notification (English)', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/Regulatory/PETETIONSANDNOTICES/PUBLICNOTICE ON SRT/&fileName=Paper_English.pdf' },
  { title: 'Public Notice — Paper Notification (Telugu)', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/Regulatory/PETETIONSANDNOTICES/PUBLICNOTICE ON SRT/&fileName=Paper_Telugu.pdf' },
];

export default function Tenders() {
  const [tab, setTab] = useState(0);
  const [search, setSearch] = useState('');
  const [locationFilter, setLocationFilter] = useState('All');

  const [activeTenders, setActiveTenders] = useState([]);
  const [allottedTenders, setAllottedTenders] = useState([]);
  const [judicialTenders, setJudicialTenders] = useState([]);
  const [blacklisted, setBlacklisted] = useState([]);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    setError('');
    try {
      const [activeRes, allottedRes, judicialRes, blackRes, dropRes] = await Promise.allSettled([
        axiosInstance.get('/tender/active'),
        axiosInstance.get('/tender/allotted'),
        axiosInstance.get('/tender/judicial'),
        axiosInstance.get('/tender/blacklisted'),
        axiosInstance.get('/tender/dropdowns'),
      ]);

      setActiveTenders(activeRes.status === 'fulfilled' && activeRes.value?.data?.data ? activeRes.value.data.data : MOCK_ACTIVE);
      setAllottedTenders(allottedRes.status === 'fulfilled' && allottedRes.value?.data?.data ? allottedRes.value.data.data : MOCK_ALLOTTED);
      setJudicialTenders(judicialRes.status === 'fulfilled' && judicialRes.value?.data?.data ? judicialRes.value.data.data : []);
      setBlacklisted(blackRes.status === 'fulfilled' && blackRes.value?.data?.data ? blackRes.value.data.data : []);
      if (dropRes.status === 'fulfilled' && dropRes.value?.data?.data?.locations) {
        setLocations(dropRes.value.data.data.locations);
      }
    } catch {
      setError('Could not load tender data');
      setActiveTenders(MOCK_ACTIVE);
      setAllottedTenders(MOCK_ALLOTTED);
    } finally {
      setLoading(false);
    }
  }

  const filteredActive = activeTenders.filter(t => {
    const matchLocation = locationFilter === 'All' || t.LOCATION === locationFilter;
    const matchSearch = search === '' ||
      (t.DETAILS || '').toLowerCase().includes(search.toLowerCase()) ||
      (t.TENDER_ID || '').toLowerCase().includes(search.toLowerCase());
    return matchLocation && matchSearch;
  });

  const allLocations = ['All', ...new Set(activeTenders.map(t => t.LOCATION).filter(Boolean))];

  return (
    <div>
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Procurement &amp; Contracts</p>
          <h1 className="text-4xl font-light text-white mb-4">Tenders &amp; Procurement</h1>
          <p className="text-brand-200 max-w-xl text-base leading-relaxed">
            APEPDCL ensures fair, transparent bidding. All high-value procurements are subject to judicial preview and published for public verification.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-12">

        {/* Tabs */}
        <div className="flex gap-1 border-b border-neutral-200 mb-8 overflow-x-auto">
          {TABS.map((t, i) => (
            <button key={t} onClick={() => setTab(i)}
              className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors -mb-px whitespace-nowrap ${
                tab === i ? 'border-brand-600 text-brand-600' : 'border-transparent text-neutral-500 hover:text-neutral-900'
              }`}>
              {t}
            </button>
          ))}
        </div>

        {loading && (
          <div className="flex items-center justify-center py-16 gap-3 text-neutral-400">
            <Loader2 size={20} className="animate-spin" /> Loading tender data…
          </div>
        )}

        {error && !loading && (
          <div className="bg-warning-50 border border-warning-200 rounded-xl p-4 text-sm text-warning-700 mb-6">{error}</div>
        )}

        {/* Active Tenders */}
        {!loading && tab === 0 && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-3">
              <div className="relative flex-1 min-w-[200px]">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by title or tender ID…"
                  className="w-full pl-9 pr-3 h-10 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
              <select value={locationFilter} onChange={e => setLocationFilter(e.target.value)}
                className="h-10 px-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white">
                {allLocations.map(d => <option key={d} value={d}>{d === 'All' ? 'All Locations' : d}</option>)}
              </select>
            </div>

            <p className="text-xs text-neutral-400">{filteredActive.length} tender{filteredActive.length !== 1 ? 's' : ''} found</p>

            <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-card">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-100">
                    {['Tender ID', 'Description', 'Location', 'Issue Date', 'Closing Date', 'Type', ''].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-medium text-neutral-500 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-50">
                  {filteredActive.map(t => (
                    <tr key={t.TENDER_ID} className="hover:bg-neutral-50 transition-colors">
                      <td className="px-5 py-3.5 font-mono text-xs text-brand-700 font-medium whitespace-nowrap">{t.TENDER_ID}</td>
                      <td className="px-5 py-3.5 text-neutral-800 max-w-xs"><p className="truncate">{t.DETAILS}</p></td>
                      <td className="px-5 py-3.5 text-neutral-500 text-xs whitespace-nowrap">{t.LOCATION}</td>
                      <td className="px-5 py-3.5 text-neutral-500 whitespace-nowrap">{t.ISSUE_DT}</td>
                      <td className="px-5 py-3.5 text-neutral-500 whitespace-nowrap">{t.SUBMISSION_DT}</td>
                      <td className="px-5 py-3.5">
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full text-success-700 bg-success-50">
                          {t.TENDER_TYPE || 'Open'}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        {t.FILEPATH ? (
                          <a href={t.FILEPATH} target="_blank" rel="noreferrer"
                            className="text-xs text-brand-600 hover:underline font-medium flex items-center gap-1">
                            Download <Download size={10} />
                          </a>
                        ) : (
                          <a href="https://www.apeprocurement.gov.in/" target="_blank" rel="noreferrer"
                            className="text-xs text-brand-600 hover:underline font-medium flex items-center gap-1">
                            Bid <ExternalLink size={10} />
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                  {filteredActive.length === 0 && (
                    <tr><td colSpan={7} className="text-center py-10 text-neutral-400 text-sm">No tenders match your search.</td></tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between p-4 bg-brand-50 border border-brand-100 rounded-xl">
              <p className="text-sm text-brand-700">All bids must be submitted via AP e-Procurement portal only.</p>
              <a href="https://www.apeprocurement.gov.in/" target="_blank" rel="noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:underline whitespace-nowrap">
                Open Portal <ExternalLink size={11} />
              </a>
            </div>
          </div>
        )}

        {/* Allotted Tenders */}
        {!loading && tab === 1 && (
          <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-100">
                  {['Tender / Bid No', 'Work Description', 'Agency', 'Amount', 'Opening Date'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-medium text-neutral-500 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-50">
                {allottedTenders.map((t, i) => (
                  <tr key={t.ID || i} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-5 py-3.5 font-mono text-xs text-neutral-600">{t.TENDER_BID_NO}</td>
                    <td className="px-5 py-3.5 text-neutral-800 max-w-xs"><p className="truncate">{t.WORK_DESC}</p></td>
                    <td className="px-5 py-3.5 text-neutral-700 text-xs">{t.AGENCY}</td>
                    <td className="px-5 py-3.5 font-semibold text-neutral-900">{t.AMOUNT}</td>
                    <td className="px-5 py-3.5 text-neutral-500">{t.OPENING_DT}</td>
                  </tr>
                ))}
                {allottedTenders.length === 0 && (
                  <tr><td colSpan={5} className="text-center py-10 text-neutral-400 text-sm">No allotted tenders found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Judicial Preview */}
        {!loading && tab === 2 && (
          <div className="space-y-5">
            <p className="text-sm text-neutral-500">High-value procurements subject to judicial review for maximum transparency.</p>
            {judicialTenders.length === 0 && (
              <p className="text-sm text-neutral-400 text-center py-10">No judicial tenders at this time.</p>
            )}
            {judicialTenders.map((j, i) => (
              <div key={j.TENDER_ID || i} className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-card flex items-center justify-between gap-6">
                <div>
                  <p className="font-mono text-xs text-neutral-400 mb-1">{j.TENDER_ID}</p>
                  <p className="font-semibold text-neutral-900">{j.DETAILS}</p>
                  <p className="text-sm text-neutral-500 mt-1">Issued: {j.ISSUE_DT}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-xs font-semibold px-3 py-1.5 rounded-full text-brand-700 bg-brand-50">{j.TENDER_NATURE || 'Judicial'}</span>
                  {j.FILEPATH && (
                    <a href={j.FILEPATH} target="_blank" rel="noreferrer"
                      className="text-xs text-brand-600 hover:underline font-medium flex items-center gap-1">
                      View <ExternalLink size={10} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Blacklisted Firms */}
        {!loading && tab === 3 && (
          <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-100">
                  {['Sl.No', 'Firm / Contractor', 'Address', 'Work Name', 'Period', 'Reason'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-medium text-neutral-500 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-50">
                {blacklisted.map((b, i) => (
                  <tr key={b.SLNO || i} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-5 py-3.5 text-xs text-neutral-500">{b.SLNO}</td>
                    <td className="px-5 py-3.5 font-medium text-neutral-800">{b.FIRMNAMEORCONTRACTOR}</td>
                    <td className="px-5 py-3.5 text-neutral-600 text-xs max-w-xs truncate">{b.CONT_ADDRESS}</td>
                    <td className="px-5 py-3.5 text-neutral-700 text-xs max-w-xs truncate">{b.WORKNAME}</td>
                    <td className="px-5 py-3.5 text-neutral-500 text-xs">{b.PERIOD_BLACKLIST}</td>
                    <td className="px-5 py-3.5 text-neutral-600 text-xs max-w-xs truncate">{b.REASON}</td>
                  </tr>
                ))}
                {blacklisted.length === 0 && (
                  <tr><td colSpan={6} className="text-center py-10 text-neutral-400 text-sm">No blacklisted firms found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Notifications */}
        {!loading && tab === 4 && (
          <div className="space-y-5">
            <div className="bg-neutral-900 rounded-2xl p-8 text-white">
              <h3 className="text-lg font-semibold mb-2">Official Notifications</h3>
              <p className="text-sm text-neutral-400 mb-6">Paper notifications and public announcements as published in major dailies.</p>
              <div className="space-y-3">
                {PAPER_ADS.map(ad => (
                  <a key={ad.title} href={ad.href} target="_blank" rel="noreferrer"
                    className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl p-4 transition-colors no-underline text-white">
                    <FileText size={16} className="flex-shrink-0 text-brand-300" />
                    <span className="text-sm flex-1">{ad.title}</span>
                    <Download size={13} className="text-neutral-400 flex-shrink-0" />
                  </a>
                ))}
              </div>
            </div>
            <div className="bg-brand-50 border border-brand-100 rounded-2xl p-6 text-center">
              <AlertCircle size={32} className="text-brand-600 mx-auto mb-3" />
              <h4 className="font-semibold text-neutral-900 mb-2">Stay Updated</h4>
              <p className="text-sm text-neutral-500 mb-4">Register on the AP e-Procurement portal to receive email alerts for new tenders in your category.</p>
              <a href="https://www.apeprocurement.gov.in/" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium rounded-xl transition-colors">
                Register on e-Procurement <ExternalLink size={13} />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

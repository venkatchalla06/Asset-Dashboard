import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import {
  Search, Plus, X, ChevronLeft, ChevronRight, Download,
  Server, Shield, AlertTriangle, CheckCircle, Clock,
  Wifi, Database, HardDrive, Package, Monitor, Cpu,
  RefreshCw, Filter, ExternalLink, Upload, Pencil
} from 'lucide-react'
import RiskBadge from '../components/shared/RiskBadge'

// ── Constants ──────────────────────────────────────────────────────────────────
const VLANS = [0, 1, 2, 3, 9, 10, 19, 20, 26]
const VLAN_NAMES = { 0:'Management', 1:'Server LAN', 2:'Production', 3:'ERP/SAP', 9:'DR LAN', 10:'DR Production', 19:'DMZ', 20:'Telecom', 26:'CCTV/Physical' }

const DEVICE_TYPES = [
  'Virtual Machine','Physical Server','Network Switch','UTM/Firewall',
  'Storage Array','SAN Switch','Proxy Server','DNS Server','IIS Server',
  'Tape Backup Server','PDU','CCTV','Video Conference','Telecom','Application','Database'
]

const OS_TYPES = [
  'Linux SUSE','Linux RHEL','Linux Ubuntu','Linux CentOS',
  'Windows Server 2019','Windows Server 2022','Windows Server 2016',
  'VMware ESXi','Fortinet FortiOS','HPE-UX','AIX',
  'Cisco IOS','Cisco NX-OS','Juniper JunOS','Windows 10','Windows 11','N/A','Other'
]

const DATA_CENTRES = [
  'Main Building - Visakhapatnam',
  'DC - Visakhapatnam',
  'DR - Vijayawada'
]

// ── Status helpers ─────────────────────────────────────────────────────────────
const STATUS_STYLES = {
  Running:      'bg-green-500/15 text-green-400 border border-green-500/30',
  Stopped:      'bg-gray-500/15 text-gray-400 border border-gray-500/30',
  Decommissioned:'bg-red-500/15 text-red-400 border border-red-500/30',
  Maintenance:  'bg-blue-500/15 text-blue-400 border border-blue-500/30',
}
const CRITICALITY_STYLES = {
  Critical: 'bg-red-500/15 text-red-400',
  High:     'bg-orange-500/15 text-orange-400',
  Medium:   'bg-yellow-500/15 text-yellow-400',
  Low:      'bg-green-500/15 text-green-400',
}
const PATCH_STYLES = {
  'Up to Date':   'text-green-400',
  'In Progress':  'text-amber-400',
  'Pending':      'text-orange-400',
  'Not Applicable': 'text-gray-500',
}
const AV_STYLES = {
  'Installed':     'text-green-400',
  'Not Installed': 'text-red-400',
  'Expired':       'text-amber-400',
  'N/A':           'text-gray-500',
}
const BACKUP_STYLES = {
  'Yes': 'text-green-400',
  'No':  'text-red-400',
  'In Progress': 'text-amber-400',
  'N/A': 'text-gray-500',
}

const DEVICE_ICONS = {
  'Virtual Machine': Cpu, 'Physical Server': Server, 'Network Switch': Wifi,
  'UTM/Firewall': Shield, 'Storage Array': HardDrive, 'SAN Switch': HardDrive,
  'Database': Database, 'Application': Package, 'Proxy Server': Monitor,
}

const getIcon = (type) => DEVICE_ICONS[type] || Server

// ── Form Field ─────────────────────────────────────────────────────────────────
function Field({ label, value, onChange, type = 'text', options, required, placeholder, half }) {
  const cls = `w-full px-3 py-2 bg-navy-800 border border-navy-600 rounded-lg text-white text-sm
    placeholder-gray-600 focus:outline-none focus:border-teal-400 transition-colors`
  return (
    <div className={half ? '' : 'col-span-2 md:col-span-1'}>
      <label className="block text-xs text-gray-400 mb-1">{label}{required && <span className="text-red-400 ml-0.5">*</span>}</label>
      {options ? (
        <select value={value} onChange={e => onChange(e.target.value)} className={cls}>
          <option value="">Select...</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input type={type} value={value} onChange={e => onChange(e.target.value)}
          className={cls} placeholder={placeholder} required={required} />
      )}
    </div>
  )
}

// ── Asset Detail Slide-over ────────────────────────────────────────────────────
function AssetDetailPanel({ asset, onClose, onEdit, user }) {
  if (!asset) return null
  const DetailRow = ({ label, value, className }) => (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs text-gray-500 uppercase tracking-wider">{label}</span>
      <span className={`text-sm text-white break-all ${className}`}>{value || '—'}</span>
    </div>
  )
  const Section = ({ title, children }) => (
    <div className="mb-5">
      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 pb-1 border-b border-navy-600">{title}</div>
      <div className="grid grid-cols-2 gap-3">{children}</div>
    </div>
  )

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-black/40" onClick={onClose} />
      <div className="w-full max-w-2xl bg-navy-800 border-l border-navy-600 overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-navy-800 border-b border-navy-600 px-6 py-4 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-teal-400 text-sm">{asset.assetId}</span>
              <span className={`px-2 py-0.5 text-xs rounded-full ${CRITICALITY_STYLES[asset.criticality]}`}>{asset.criticality}</span>
              <span className={`px-2 py-0.5 text-xs rounded-full ${STATUS_STYLES[asset.status] || 'bg-gray-500/15 text-gray-400'}`}>{asset.status}</span>
            </div>
            <h2 className="text-lg font-bold text-white mt-0.5">{asset.hostname}</h2>
          </div>
          <div className="flex items-center gap-2">
            {onEdit && ['System Admin','AEE/IT','Team Lead'].includes(user?.role) && (
              <button onClick={onEdit}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-400 text-navy-900 text-xs font-semibold rounded-lg hover:bg-teal-500 transition-colors">
                <Pencil className="w-3.5 h-3.5" />
                Edit Asset
              </button>
            )}
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-white hover:bg-navy-700 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 px-6 py-5">
          <Section title="Identity & Network">
            <DetailRow label="IP Address" value={asset.ipAddress} />
            <DetailRow label="MAC Address" value={asset.macAddress} />
            <DetailRow label="NAT / Public IP" value={asset.natIp} />
            <DetailRow label="Hostname / FQDN" value={asset.fqdn || asset.hostname} />
            <DetailRow label="VLAN" value={`VLAN ${asset.vlan} — ${VLAN_NAMES[asset.vlan] || ''}`} />
            <DetailRow label="Data Centre" value={asset.dataCenter} />
            <DetailRow label="Serial Number" value={asset.serialNumber} />
            <DetailRow label="Asset Tag" value={asset.assetTag} />
          </Section>

          <Section title="Hardware">
            <DetailRow label="Device Type" value={asset.deviceType} />
            <DetailRow label="Make & Model" value={[asset.serverMake, asset.serverModel].filter(Boolean).join(' ')} />
            <DetailRow label="CPU" value={asset.cpu} />
            <DetailRow label="RAM" value={asset.ram ? `${asset.ram} GB` : null} />
            <DetailRow label="Storage" value={asset.storageCapacity ? `${asset.storageCapacity} TB` : null} />
            <DetailRow label="Disk Type" value={asset.diskType} />
            <DetailRow label="Hardware EOL" value={asset.hardwareEolDate ? new Date(asset.hardwareEolDate).toLocaleDateString('en-IN') : null} className={asset.hardwareEolDate && new Date(asset.hardwareEolDate) < new Date() ? 'text-red-400' : ''} />
          </Section>

          <Section title="Software & OS">
            <DetailRow label="OS Type" value={asset.osType} />
            <DetailRow label="OS Version" value={asset.osVersion} />
            <DetailRow label="OS EOL" value={asset.osEolDate ? new Date(asset.osEolDate).toLocaleDateString('en-IN') : null} className={asset.osEolDate && new Date(asset.osEolDate) < new Date() ? 'text-red-400' : ''} />
            <DetailRow label="VM Status" value={asset.vmStatus} />
            <DetailRow label="VM Created" value={asset.vmCreationDate ? new Date(asset.vmCreationDate).toLocaleDateString('en-IN') : null} />
            <DetailRow label="Dev Language" value={asset.devLanguage} />
          </Section>

          {asset.applicationName && (
            <Section title="Application">
              <DetailRow label="Application Name" value={asset.applicationName} />
              <DetailRow label="App Type" value={asset.applicationType} />
              <DetailRow label="Category" value={asset.applicationCategory} />
              <div className="col-span-2">
                {asset.applicationUrl && (
                  <div className="flex flex-col gap-0.5 mb-2">
                    <span className="text-xs text-gray-500 uppercase tracking-wider">Internal URL</span>
                    <a href={asset.applicationUrl} target="_blank" rel="noopener noreferrer"
                      className="text-sm text-teal-400 hover:underline flex items-center gap-1">
                      {asset.applicationUrl} <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
                {asset.natApplicationUrl && (
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs text-gray-500 uppercase tracking-wider">Public URL</span>
                    <a href={asset.natApplicationUrl} target="_blank" rel="noopener noreferrer"
                      className="text-sm text-amber-400 hover:underline flex items-center gap-1">
                      {asset.natApplicationUrl} <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            </Section>
          )}

          <Section title="Ownership">
            <DetailRow label="Owner Name" value={asset.ownerName} />
            <DetailRow label="Designation" value={asset.ownerDesignation} />
            <DetailRow label="Email" value={asset.ownerEmail} />
            <DetailRow label="Mobile" value={asset.ownerMobile} />
            <DetailRow label="Department" value={asset.department} />
          </Section>

          <Section title="Compliance & Operations">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-gray-500 uppercase tracking-wider">Backup Status</span>
              <span className={`text-sm font-medium ${BACKUP_STYLES[asset.backupStatus]}`}>{asset.backupStatus || '—'}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-gray-500 uppercase tracking-wider">Patch Status</span>
              <span className={`text-sm font-medium ${PATCH_STYLES[asset.patchStatus]}`}>{asset.patchStatus || '—'}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-gray-500 uppercase tracking-wider">Antivirus</span>
              <span className={`text-sm font-medium ${AV_STYLES[asset.antivirusStatus]}`}>{asset.antivirusStatus || '—'}</span>
            </div>
            <DetailRow label="Environment" value={asset.environment} />
          </Section>

          <Section title="Lifecycle">
            <DetailRow label="Commissioned" value={asset.assetCommissionedDate ? new Date(asset.assetCommissionedDate).toLocaleDateString('en-IN') : null} />
            <DetailRow label="Last Audited" value={asset.lastAuditDate ? new Date(asset.lastAuditDate).toLocaleDateString('en-IN') : null} />
            <DetailRow label="Created" value={new Date(asset.createdAt).toLocaleDateString('en-IN')} />
            <DetailRow label="Last Modified" value={new Date(asset.updatedAt).toLocaleDateString('en-IN')} />
          </Section>

          {asset.comments && (
            <div className="mb-5">
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Comments</div>
              <p className="text-sm text-gray-300 bg-navy-700 rounded-lg p-3">{asset.comments}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Add/Edit Asset Modal ───────────────────────────────────────────────────────
const BLANK_ASSET = {
  hostname:'', ipAddress:'', macAddress:'', natIp:'', fqdn:'',
  vlan:'', dataCenter:'', site:'DC', deviceType:'Virtual Machine',
  osType:'', osVersion:'', vmStatus:'N/A', vmCreationDate:'',
  serverMake:'', serverModel:'', cpu:'', ram:'', storageCapacity:'', diskType:'', hardwareEolDate:'',
  applicationName:'', applicationType:'N/A', applicationCategory:'N/A',
  applicationUrl:'', natApplicationUrl:'',
  ownerName:'', ownerDesignation:'', ownerEmail:'', ownerMobile:'', department:'',
  backupStatus:'N/A', patchStatus:'Pending', antivirusStatus:'N/A',
  criticality:'Medium', environment:'Production', status:'Running',
  classification:'Unclassified', biaMapped: false,
  devLanguage:'', comments:'', serialNumber:'', assetTag:'',
  osEolDate:'', assetCommissionedDate:'', lastAuditDate:'',
}

function AssetModal({ editAsset, onClose, onSaved }) {
  const [form, setForm] = useState(editAsset || BLANK_ASSET)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [changeRequestId, setChangeRequestId] = useState(null)

  const set = (key, val) => setForm(p => ({ ...p, [key]: val }))

  // Auto-set site from dataCenter
  useEffect(() => {
    const siteMap = { 'DC - Visakhapatnam': 'DC', 'Main Building - Visakhapatnam': 'Main', 'DR - Vijayawada': 'DR' }
    if (form.dataCenter) set('site', siteMap[form.dataCenter] || 'DC')
  }, [form.dataCenter])

  const submit = async (e) => {
    e.preventDefault(); setError(''); setSaving(true)
    try {
      if (editAsset?._id) {
        const res = await axios.post(`/assets/${editAsset._id}/change-request`, form)
        setChangeRequestId(res.data.data?.changeId || 'CR submitted')
      } else {
        const res = await axios.post('/assets', form)
        onSaved(res.data.data)
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving asset')
    } finally { setSaving(false) }
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-navy-800 border border-navy-600 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-navy-800 border-b border-navy-600 px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">{editAsset ? 'Edit Asset' : 'Add New Asset'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><X className="w-5 h-5" /></button>
        </div>

        {error && <div className="mx-6 mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">{error}</div>}

        {changeRequestId && (
          <div className="mx-6 mt-4 p-4 bg-teal-500/10 border border-teal-500/30 rounded-lg">
            <div className="text-teal-400 text-sm font-semibold mb-1">Change Request Submitted</div>
            <div className="text-gray-300 text-sm">
              <span className="font-mono text-teal-400">{changeRequestId}</span> has been raised and is pending approval.
            </div>
            <button onClick={() => { onSaved(null) }}
              className="mt-3 px-4 py-1.5 bg-teal-400 text-navy-900 text-sm font-semibold rounded-lg hover:bg-teal-500 transition-colors">
              Close
            </button>
          </div>
        )}

        <form onSubmit={submit} className="p-6 space-y-5" style={changeRequestId ? { display: 'none' } : {}}>
          {/* Identity */}
          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Identity & Network</div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Hostname" value={form.hostname} onChange={v => set('hostname', v)} required placeholder="e.g. SRV-DC-001" />
              <Field label="IP Address" value={form.ipAddress} onChange={v => set('ipAddress', v)} required placeholder="10.x.x.x" />
              <Field label="MAC Address" value={form.macAddress} onChange={v => set('macAddress', v)} placeholder="AA:BB:CC:DD:EE:FF" />
              <Field label="NAT / Public IP" value={form.natIp} onChange={v => set('natIp', v)} placeholder="203.x.x.x" />
              <Field label="FQDN" value={form.fqdn} onChange={v => set('fqdn', v)} placeholder="hostname.apeasternpower.com" />
              <Field label="VLAN" value={form.vlan} onChange={v => set('vlan', v)} required options={VLANS.map(v => `${v}`)} />
              <Field label="Data Centre" value={form.dataCenter} onChange={v => set('dataCenter', v)} required options={DATA_CENTRES} />
              <Field label="Serial Number" value={form.serialNumber} onChange={v => set('serialNumber', v)} />
              <Field label="Asset Tag" value={form.assetTag} onChange={v => set('assetTag', v)} placeholder="TAG-001" />
            </div>
          </div>

          {/* Hardware */}
          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Hardware</div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Device Type" value={form.deviceType} onChange={v => set('deviceType', v)} required options={DEVICE_TYPES} />
              <Field label="Server Make" value={form.serverMake} onChange={v => set('serverMake', v)} placeholder="HPE / Dell / IBM" />
              <Field label="Server Model" value={form.serverModel} onChange={v => set('serverModel', v)} placeholder="ProLiant DL380 Gen10" />
              <Field label="CPU" value={form.cpu} onChange={v => set('cpu', v)} placeholder="Intel Xeon Gold 6230" />
              <Field label="RAM (GB)" value={form.ram} onChange={v => set('ram', v)} type="number" placeholder="64" />
              <Field label="Storage (TB)" value={form.storageCapacity} onChange={v => set('storageCapacity', v)} type="number" placeholder="10" />
              <Field label="Disk Type" value={form.diskType} onChange={v => set('diskType', v)} options={['SAS','SSD','HDD','NVMe','N/A']} />
              <Field label="Hardware EOL Date" value={form.hardwareEolDate} onChange={v => set('hardwareEolDate', v)} type="date" />
            </div>
          </div>

          {/* Software */}
          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Software & OS</div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="OS Type" value={form.osType} onChange={v => set('osType', v)} options={OS_TYPES} />
              <Field label="OS Version" value={form.osVersion} onChange={v => set('osVersion', v)} placeholder="SP3 / 23H2 / 8.2" />
              <Field label="VM Status" value={form.vmStatus} onChange={v => set('vmStatus', v)} options={['Running','Stopped','Decommissioned','N/A']} />
              <Field label="VM Creation Date" value={form.vmCreationDate} onChange={v => set('vmCreationDate', v)} type="date" />
              <Field label="OS EOL Date" value={form.osEolDate} onChange={v => set('osEolDate', v)} type="date" />
              <Field label="Dev Language" value={form.devLanguage} onChange={v => set('devLanguage', v)} placeholder="Java / ABAP / .NET" />
            </div>
          </div>

          {/* Application */}
          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Application</div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Application Name" value={form.applicationName} onChange={v => set('applicationName', v)} placeholder="MBC Portal / SAP ERP" />
              <Field label="App Type" value={form.applicationType} onChange={v => set('applicationType', v)} options={['Production','Non-Production','DR','N/A']} />
              <Field label="App Category" value={form.applicationCategory} onChange={v => set('applicationCategory', v)} options={['Web','API','Mobile','Database','Infrastructure','ERP','N/A']} />
              <Field label="Internal URL" value={form.applicationUrl} onChange={v => set('applicationUrl', v)} placeholder="http://hostname.apeasternpower.com" />
              <div className="col-span-2">
                <Field label="Public / NAT URL" value={form.natApplicationUrl} onChange={v => set('natApplicationUrl', v)} placeholder="https://epcc.apeasternpower.com" />
              </div>
            </div>
          </div>

          {/* Ownership */}
          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Ownership</div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Owner Name" value={form.ownerName} onChange={v => set('ownerName', v)} placeholder="Sateesh Kumar" />
              <Field label="Designation" value={form.ownerDesignation} onChange={v => set('ownerDesignation', v)} placeholder="AE-IT" />
              <Field label="Email" value={form.ownerEmail} onChange={v => set('ownerEmail', v)} type="email" placeholder="aee_it1@apeasternpower.com" />
              <Field label="Mobile" value={form.ownerMobile} onChange={v => set('ownerMobile', v)} placeholder="98xxxxxxxx" />
              <Field label="Department" value={form.department} onChange={v => set('department', v)} placeholder="IT / Telecom / ERP" />
            </div>
          </div>

          {/* Compliance */}
          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Compliance</div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Backup Status" value={form.backupStatus} onChange={v => set('backupStatus', v)} options={['Yes','No','In Progress','N/A']} />
              <Field label="Patch Status" value={form.patchStatus} onChange={v => set('patchStatus', v)} options={['Up to Date','In Progress','Pending','Not Applicable']} />
              <Field label="Antivirus Status" value={form.antivirusStatus} onChange={v => set('antivirusStatus', v)} options={['Installed','Not Installed','Expired','N/A']} />
              <Field label="Criticality" value={form.criticality} onChange={v => set('criticality', v)} options={['Critical','High','Medium','Low']} />
              <Field label="Environment" value={form.environment} onChange={v => set('environment', v)} options={['Production','UAT','Dev','Staging','DR']} />
              <Field label="Status" value={form.status} onChange={v => set('status', v)} options={['Running','Stopped','Decommissioned','Maintenance']} />
              <div className="col-span-2 flex items-center gap-3 pt-1">
                <input type="checkbox" id="biaMapped" checked={!!form.biaMapped}
                  onChange={e => set('biaMapped', e.target.checked)}
                  className="w-4 h-4 accent-teal-400 cursor-pointer" />
                <label htmlFor="biaMapped" className="text-sm text-gray-300 cursor-pointer select-none">BIA Mapped</label>
              </div>
            </div>
          </div>

          {/* Lifecycle */}
          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Lifecycle</div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Commissioned Date" value={form.assetCommissionedDate} onChange={v => set('assetCommissionedDate', v)} type="date" />
              <Field label="Last Audit Date" value={form.lastAuditDate} onChange={v => set('lastAuditDate', v)} type="date" />
            </div>
          </div>

          {/* Comments */}
          <div>
            <label className="block text-xs text-gray-400 mb-1">Comments</label>
            <textarea value={form.comments} onChange={e => set('comments', e.target.value)} rows={2}
              className="w-full px-3 py-2 bg-navy-800 border border-navy-600 rounded-lg text-white text-sm
                placeholder-gray-600 focus:outline-none focus:border-teal-400 resize-none" />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-gray-400 hover:text-white transition-colors text-sm">Cancel</button>
            <button type="submit" disabled={saving}
              className="px-5 py-2 bg-teal-400 text-navy-900 font-semibold rounded-lg hover:bg-teal-500 disabled:opacity-50 transition-colors text-sm">
              {saving ? 'Saving...' : editAsset ? 'Update Asset' : 'Create Asset'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ── Main Assets Page ───────────────────────────────────────────────────────────
export default function Assets({ user }) {
  const [assets, setAssets] = useState([])
  const [assetThreatMap, setAssetThreatMap] = useState({})
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState({ page: 1, limit: 25, total: 0, pages: 0 })
  const [filters, setFilters] = useState({ vlan:'', dataCenter:'', deviceType:'', criticality:'', patchStatus:'', backupStatus:'', antivirusStatus:'', status:'', search:'' })
  const [showFilters, setShowFilters] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [editAsset, setEditAsset] = useState(null)
  const [importing, setImporting] = useState(false)
  const [importLogs, setImportLogs] = useState([])

  const canEdit = ['System Admin','AEE/IT','Team Lead'].includes(user?.role)

  const fetchAssets = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ page: pagination.page, limit: pagination.limit })
      Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v) })
      const [res, threat] = await Promise.all([
        axios.get(`/assets?${params}`),
        axios.get('/threat-intel/asset-match').catch(() => ({ data: { data: [] } })),
      ])
      setAssets(res.data.data)
      setPagination(p => ({ ...p, ...res.data.pagination }))
      const byIp = {}
      ;(threat.data?.data || []).forEach((m) => { if (m.ipAddress) byIp[m.ipAddress] = m })
      setAssetThreatMap(byIp)
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }, [pagination.page, filters])

  const fetchImportLogs = useCallback(async () => {
    try {
      const res = await axios.get('/assets/import-logs')
      setImportLogs(res.data?.data || [])
    } catch {
      setImportLogs([])
    }
  }, [])

  useEffect(() => { fetchAssets(); fetchImportLogs() }, [fetchAssets, fetchImportLogs])

  const uploadExcel = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    const form = new FormData()
    form.append('file', file)
    setImporting(true)
    try {
      await axios.post('/assets/import', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      await Promise.all([fetchAssets(), fetchImportLogs()])
    } catch (e) {
      alert(e.response?.data?.message || e.message)
    } finally {
      setImporting(false)
      event.target.value = ''
    }
  }

  const setFilter = (k, v) => {
    setFilters(p => ({ ...p, [k]: v }))
    setPagination(p => ({ ...p, page: 1 }))
  }

  const resetFilters = () => {
    setFilters({ vlan:'', dataCenter:'', deviceType:'', criticality:'', patchStatus:'', backupStatus:'', antivirusStatus:'', status:'', search:'' })
    setPagination(p => ({ ...p, page: 1 }))
  }

  const activeFilterCount = Object.values(filters).filter(Boolean).length

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-2xl font-bold text-white">Asset Register</h1>
          <p className="text-gray-400 text-sm mt-0.5">
            {pagination.total.toLocaleString()} assets across 9 VLANs · DC-DR Environment
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm cursor-pointer transition-colors ${importing ? 'border-gray-600 text-gray-500' : 'border-navy-600 text-gray-400 hover:text-white hover:border-navy-500'}`}>
            <Upload className={`w-4 h-4 ${importing ? 'animate-pulse' : ''}`} />
            {importing ? 'Importing...' : 'Import Excel'}
            <input type="file" accept=".xlsx,.xls" className="hidden" onChange={uploadExcel} disabled={importing} />
          </label>
          <button onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-colors ${showFilters || activeFilterCount ? 'bg-teal-400/10 border-teal-400/40 text-teal-400' : 'border-navy-600 text-gray-400 hover:text-white hover:border-navy-500'}`}>
            <Filter className="w-4 h-4" />
            Filters
            {activeFilterCount > 0 && <span className="bg-teal-400 text-navy-900 text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">{activeFilterCount}</span>}
          </button>
          <button onClick={fetchAssets} className="p-2 border border-navy-600 text-gray-400 hover:text-white rounded-lg transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
          {canEdit && (
            <button onClick={() => { setEditAsset(null); setShowModal(true) }}
              className="flex items-center gap-2 px-4 py-2 bg-teal-400 text-navy-900 font-semibold rounded-lg hover:bg-teal-500 transition-colors text-sm">
              <Plus className="w-4 h-4" />
              Add Asset
            </button>
          )}
        </div>
      </div>

      {!!importLogs.length && (
        <div className="bg-navy-700 border border-navy-600 rounded-xl p-4 mb-4">
          <div className="text-sm font-semibold text-white mb-2">Asset Import Log</div>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {importLogs.slice(0, 10).map((log) => (
              <div key={log.id} className="text-xs text-gray-400 flex items-center justify-between border-b border-navy-600/40 pb-1">
                <span>{new Date(log.created_at).toLocaleString()} - {log.filename || log.source}</span>
                <span className="text-teal-400">{log.rows_imported} imported / {log.rows_rejected} rejected</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input
          type="text" placeholder="Search by hostname, IP, MAC, application name, owner email..."
          value={filters.search} onChange={e => setFilter('search', e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-navy-700 border border-navy-600 rounded-xl text-sm text-white placeholder-gray-600
            focus:outline-none focus:border-teal-400 transition-colors"
        />
        {filters.search && (
          <button onClick={() => setFilter('search', '')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="bg-navy-700 border border-navy-600 rounded-xl p-4 mb-4">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">VLAN</label>
              <select value={filters.vlan} onChange={e => setFilter('vlan', e.target.value)}
                className="w-full px-3 py-2 bg-navy-800 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400">
                <option value="">All VLANs</option>
                {VLANS.map(v => <option key={v} value={v}>VLAN {v} – {VLAN_NAMES[v]}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Data Centre</label>
              <select value={filters.dataCenter} onChange={e => setFilter('dataCenter', e.target.value)}
                className="w-full px-3 py-2 bg-navy-800 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400">
                <option value="">All Locations</option>
                {DATA_CENTRES.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Device Type</label>
              <select value={filters.deviceType} onChange={e => setFilter('deviceType', e.target.value)}
                className="w-full px-3 py-2 bg-navy-800 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400">
                <option value="">All Types</option>
                {DEVICE_TYPES.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Criticality</label>
              <select value={filters.criticality} onChange={e => setFilter('criticality', e.target.value)}
                className="w-full px-3 py-2 bg-navy-800 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400">
                <option value="">All</option>
                {['Critical','High','Medium','Low'].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Patch Status</label>
              <select value={filters.patchStatus} onChange={e => setFilter('patchStatus', e.target.value)}
                className="w-full px-3 py-2 bg-navy-800 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400">
                <option value="">All</option>
                {['Up to Date','In Progress','Pending','Not Applicable'].map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Backup Status</label>
              <select value={filters.backupStatus} onChange={e => setFilter('backupStatus', e.target.value)}
                className="w-full px-3 py-2 bg-navy-800 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400">
                <option value="">All</option>
                {['Yes','No','In Progress','N/A'].map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Antivirus</label>
              <select value={filters.antivirusStatus} onChange={e => setFilter('antivirusStatus', e.target.value)}
                className="w-full px-3 py-2 bg-navy-800 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400">
                <option value="">All</option>
                {['Installed','Not Installed','Expired','N/A'].map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Status</label>
              <select value={filters.status} onChange={e => setFilter('status', e.target.value)}
                className="w-full px-3 py-2 bg-navy-800 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400">
                <option value="">All</option>
                {['Running','Stopped','Decommissioned','Maintenance'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <button onClick={resetFilters} className="text-xs text-gray-400 hover:text-teal-400 transition-colors">↺ Reset all filters</button>
        </div>
      )}

      {/* Table */}
      <div className="bg-navy-700 border border-navy-600 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-navy-800 border-b border-navy-600">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Asset</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">VLAN / Location</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">OS / Type</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Criticality</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Threat</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patch</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Backup</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">AV</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Owner</th>
                {canEdit && <th className="px-4 py-3 w-10" />}
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-600/50">
              {loading ? (
                <tr><td colSpan={10} className="px-4 py-12 text-center">
                  <div className="flex justify-center"><div className="w-6 h-6 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" /></div>
                </td></tr>
              ) : assets.length === 0 ? (
                <tr><td colSpan={10} className="px-4 py-12 text-center text-gray-500">No assets found matching the current filters</td></tr>
              ) : assets.map(asset => {
                const Icon = getIcon(asset.deviceType)
                return (
                  <tr key={asset._id}
                    onClick={() => setSelectedAsset(asset)}
                    className="hover:bg-navy-600/40 cursor-pointer transition-colors group">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="p-1.5 bg-navy-600 rounded-lg flex-shrink-0">
                          <Icon className="w-3.5 h-3.5 text-teal-400" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-medium text-white truncate max-w-[160px]">{asset.hostname}</div>
                          <div className="text-xs text-gray-500 font-mono">{asset.ipAddress}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-xs font-semibold text-teal-400">VLAN {asset.vlan}</div>
                      <div className="text-xs text-gray-500 mt-0.5 truncate max-w-[120px]">{asset.dataCenter?.split(' – ')[0] || asset.dataCenter}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-xs text-gray-300">{asset.deviceType}</div>
                      <div className="text-xs text-gray-500">{asset.osType || '—'}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 text-xs rounded-full ${CRITICALITY_STYLES[asset.criticality] || 'bg-gray-500/15 text-gray-400'}`}>
                        {asset.criticality}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 text-xs rounded-full ${STATUS_STYLES[asset.status] || 'bg-gray-500/15 text-gray-400'}`}>
                        {asset.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <RiskBadge status={assetThreatMap[asset.ipAddress]?.threatStatus || 'CLEAN'} />
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium ${PATCH_STYLES[asset.patchStatus] || 'text-gray-500'}`}>{asset.patchStatus || '—'}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium ${BACKUP_STYLES[asset.backupStatus] || 'text-gray-500'}`}>{asset.backupStatus || '—'}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium ${AV_STYLES[asset.antivirusStatus] || 'text-gray-500'}`}>{asset.antivirusStatus || '—'}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-xs text-gray-300 truncate max-w-[120px]">{asset.ownerName || '—'}</div>
                      <div className="text-xs text-gray-600 truncate">{asset.ownerDesignation}</div>
                    </td>
                    {canEdit && (
                      <td className="px-2 py-3" onClick={e => e.stopPropagation()}>
                        <button
                          onClick={() => { setEditAsset(asset); setShowModal(true) }}
                          className="p-1.5 text-gray-500 hover:text-teal-400 hover:bg-teal-400/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    )}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-navy-600 flex items-center justify-between">
          <div className="text-xs text-gray-500">
            {pagination.total === 0 ? 'No results' : `${((pagination.page - 1) * pagination.limit) + 1}–${Math.min(pagination.page * pagination.limit, pagination.total)} of ${pagination.total.toLocaleString()} assets`}
          </div>
          <div className="flex items-center gap-1">
            <button onClick={() => setPagination(p => ({ ...p, page: p.page - 1 }))} disabled={pagination.page <= 1}
              className="p-1.5 rounded border border-navy-600 text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs text-gray-400 px-3">Page {pagination.page} / {pagination.pages || 1}</span>
            <button onClick={() => setPagination(p => ({ ...p, page: p.page + 1 }))} disabled={pagination.page >= pagination.pages}
              className="p-1.5 rounded border border-navy-600 text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Detail panel */}
      {selectedAsset && (
        <AssetDetailPanel
          asset={selectedAsset}
          onClose={() => setSelectedAsset(null)}
          onEdit={() => { setEditAsset(selectedAsset); setShowModal(true) }}
          user={user}
        />
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <AssetModal
          editAsset={editAsset}
          onClose={() => { setShowModal(false); setEditAsset(null) }}
          onSaved={(updated) => {
            setShowModal(false)
            setEditAsset(null)
            if (updated && selectedAsset?._id === updated._id) setSelectedAsset(updated)
            fetchAssets()
          }}
        />
      )}
    </div>
  )
}

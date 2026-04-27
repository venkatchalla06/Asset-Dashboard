import { useState, useEffect } from 'react'
import axios from 'axios'
import { Plus, X, RefreshCw, Shield, Users } from 'lucide-react'

const ROLES = ['System Admin','DEE/IT','AEE/IT','Team Lead','Initiator','Auditor']
const VLANS = [0,1,2,3,9,10,19,20,26]
const DATA_CENTRES = ['Main Building - Visakhapatnam','DC - Visakhapatnam','DR - Vijayawada']

const ROLE_COLORS = {
  'System Admin': 'bg-red-500/15 text-red-400',
  'DEE/IT':       'bg-orange-500/15 text-orange-400',
  'AEE/IT':       'bg-amber-500/15 text-amber-400',
  'Team Lead':    'bg-teal-500/15 text-teal-400',
  'Initiator':    'bg-blue-500/15 text-blue-400',
  'Auditor':      'bg-gray-500/15 text-gray-400',
}

const BLANK = { username:'', email:'', password:'', firstName:'', lastName:'', designation:'', department:'', mobile:'', role:'Initiator', vlanZones:[], dataCentres:[] }

function UserModal({ onClose, onSaved }) {
  const [form, setForm] = useState({ ...BLANK })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))
  const toggleVlan = v => setForm(p => ({ ...p, vlanZones: p.vlanZones.includes(v) ? p.vlanZones.filter(x=>x!==v) : [...p.vlanZones, v] }))
  const toggleDC = d => setForm(p => ({ ...p, dataCentres: p.dataCentres.includes(d) ? p.dataCentres.filter(x=>x!==d) : [...p.dataCentres, d] }))

  const submit = async e => {
    e.preventDefault(); setError(''); setSaving(true)
    try {
      await axios.post('/auth/register', form)
      onSaved()
    } catch (err) { setError(err.response?.data?.message || 'Error') }
    finally { setSaving(false) }
  }

  const inp = 'w-full px-3 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400'

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-navy-800 border border-navy-600 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-navy-800 border-b border-navy-600 px-6 py-4 flex justify-between">
          <h2 className="font-semibold text-white">Create User</h2>
          <button onClick={onClose}><X className="w-5 h-5 text-gray-400" /></button>
        </div>
        {error && <div className="mx-6 mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">{error}</div>}
        <form onSubmit={submit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {[['username','Username'],['email','Email'],['firstName','First Name'],['lastName','Last Name'],['designation','Designation'],['department','Department'],['mobile','Mobile']].map(([k, l]) => (
              <div key={k}>
                <label className="block text-xs text-gray-400 mb-1">{l}</label>
                <input value={form[k]} onChange={e => set(k, e.target.value)} className={inp} required={['username','email'].includes(k)} />
              </div>
            ))}
            <div>
              <label className="block text-xs text-gray-400 mb-1">Password</label>
              <input type="password" value={form.password} onChange={e => set('password', e.target.value)} className={inp} required />
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">Role</label>
            <select value={form.role} onChange={e => set('role', e.target.value)} className={inp}>
              {ROLES.map(r => <option key={r}>{r}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-2">VLAN Zones (leave empty = all)</label>
            <div className="flex flex-wrap gap-2">
              {VLANS.map(v => (
                <button key={v} type="button" onClick={() => toggleVlan(v)}
                  className={`px-3 py-1 text-xs rounded-full border transition-colors ${form.vlanZones.includes(v) ? 'border-teal-400 bg-teal-400/15 text-teal-400' : 'border-navy-600 text-gray-500 hover:border-navy-500'}`}>
                  VLAN {v}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-2">Data Centres</label>
            <div className="flex flex-col gap-2">
              {DATA_CENTRES.map(d => (
                <label key={d} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.dataCentres.includes(d)} onChange={() => toggleDC(d)}
                    className="rounded border-navy-600 text-teal-400" />
                  <span className="text-sm text-gray-300">{d}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2 text-sm text-gray-400 border border-navy-600 rounded-lg">Cancel</button>
            <button type="submit" disabled={saving}
              className="flex-1 py-2 text-sm font-semibold bg-teal-400 text-navy-900 rounded-lg hover:bg-teal-500 disabled:opacity-50 transition-colors">
              {saving ? 'Creating...' : 'Create User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function AdminPanel({ user }) {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const res = await axios.get('/auth/users')
      setUsers(res.data.data)
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchUsers() }, [])

  const toggleActive = async (u) => {
    try {
      await axios.put(`/auth/users/${u._id}`, { role: u.role, isActive: !u.isActive })
      fetchUsers()
    } catch (err) { alert('Error') }
  }

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-2xl font-bold text-white">User Management</h1>
          <p className="text-gray-400 text-sm mt-0.5">{users.length} users · Role-based access control</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={fetchUsers} className="p-2 border border-navy-600 text-gray-400 hover:text-white rounded-lg">
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-teal-400 text-navy-900 font-semibold rounded-lg hover:bg-teal-500 text-sm transition-colors">
            <Plus className="w-4 h-4" />
            Add User
          </button>
        </div>
      </div>

      {/* Role summary */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-5">
        {ROLES.map(role => {
          const count = users.filter(u => u.role === role).length
          return (
            <div key={role} className="bg-navy-700 border border-navy-600 rounded-xl px-4 py-3">
              <div className={`text-xl font-bold ${ROLE_COLORS[role]?.split(' ')[1] || 'text-white'}`}>{count}</div>
              <div className="text-xs text-gray-500 mt-0.5">{role}</div>
            </div>
          )
        })}
      </div>

      <div className="bg-navy-700 border border-navy-600 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-navy-800 border-b border-navy-600">
            <tr>
              {['User','Role','Department','VLAN Zones','Data Centres','Last Login','Status'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-600/40">
            {loading ? (
              <tr><td colSpan={7} className="py-10 text-center"><div className="flex justify-center"><div className="w-6 h-6 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" /></div></td></tr>
            ) : users.map(u => (
              <tr key={u._id} className="hover:bg-navy-600/30 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-navy-600 flex items-center justify-center text-teal-400 font-bold text-xs">
                      {u.firstName?.[0]}{u.lastName?.[0]}
                    </div>
                    <div>
                      <div className="font-medium text-white">{u.firstName} {u.lastName}</div>
                      <div className="text-xs text-gray-500">{u.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 text-xs rounded-full ${ROLE_COLORS[u.role] || 'bg-gray-500/15 text-gray-400'}`}>{u.role}</span>
                </td>
                <td className="px-4 py-3 text-xs text-gray-300">{u.department || '—'}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {u.vlanZones?.length ? u.vlanZones.map(v => (
                      <span key={v} className="px-1.5 py-0.5 bg-navy-600 text-gray-400 text-xs rounded">VLAN {v}</span>
                    )) : <span className="text-xs text-gray-600">All</span>}
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-gray-400">
                  {u.dataCentres?.length ? u.dataCentres.map(d => d.split(' – ')[0]).join(', ') : 'All'}
                </td>
                <td className="px-4 py-3 text-xs text-gray-400">
                  {u.lastLogin ? new Date(u.lastLogin).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'2-digit'}) : 'Never'}
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => toggleActive(u)}
                    className={`px-2.5 py-1 text-xs rounded-full transition-colors ${u.isActive ? 'bg-green-500/15 text-green-400 hover:bg-green-500/25' : 'bg-gray-500/15 text-gray-400 hover:bg-gray-500/25'}`}>
                    {u.isActive ? 'Active' : 'Inactive'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && <UserModal onClose={() => setShowModal(false)} onSaved={() => { setShowModal(false); fetchUsers() }} />}
    </div>
  )
}

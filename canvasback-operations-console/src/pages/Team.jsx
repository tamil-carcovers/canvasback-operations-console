import { useState } from 'react'
import { Plus, Pencil, X } from 'lucide-react'
import DataTable from '../components/ui/DataTable'
import Badge from '../components/ui/Badge'
import { teamMembers } from '../data/mockData'

const DEPARTMENTS = ['Digitizer/CAD (Cut)', 'Webbing (Web)', 'Sewer']
const STATUSES = ['Active', 'On Leave', 'Inactive']

function MemberModal({ member, title, onClose, onSave }) {
  const [form, setForm] = useState({ ...member })
  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }))

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-semibold text-gray-900">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Name</label>
            <input
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Full name"
              value={form.name}
              onChange={set('name')}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Role</label>
            <select
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              value={form.department}
              onChange={set('department')}
            >
              {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
            <input
              type="email"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="email@canvasback.com"
              value={form.email}
              onChange={set('email')}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Status</label>
            <select
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              value={form.status}
              onChange={set('status')}
            >
              {STATUSES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => form.name && onSave(form)}
            className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            {title === 'Add Member' ? 'Add member' : 'Save changes'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Team() {
  const [members, setMembers] = useState(teamMembers)
  const [editingMember, setEditingMember] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)

  const columns = [
    {
      key: 'name',
      header: 'Name',
      sortable: true,
      filterable: true,
      minWidth: 200,
      render: (v, row) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xs font-bold shrink-0">
            {row.initials || v.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">{v}</p>
            <p className="text-xs text-gray-400">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'department',
      header: 'Role',
      sortable: true,
      filterable: true,
      minWidth: 180,
      render: v => (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
          {v}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      filterable: true,
      minWidth: 110,
      render: v => <Badge status={v} />,
    },
    {
      key: 'ordersThisWeek',
      header: 'Orders This Week',
      sortable: true,
      filterable: false,
      minWidth: 140,
      render: v => (
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-900">{v}</span>
          <div className="flex-1 max-w-[60px] h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full" style={{ width: `${Math.min(100, (v / 25) * 100)}%` }} />
          </div>
        </div>
      ),
    },
    {
      key: '_actions',
      header: '',
      sortable: false,
      filterable: false,
      minWidth: 80,
      render: (_, row) => (
        <button
          onClick={() => setEditingMember(row)}
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-colors"
        >
          <Pencil className="w-3.5 h-3.5" />
          Edit
        </button>
      ),
    },
  ]

  const handleSave = (updated) => {
    setMembers(prev => prev.map(m => m.id === updated.id ? updated : m))
    setEditingMember(null)
  }

  const handleAdd = (form) => {
    setMembers(prev => [...prev, { ...form, id: Date.now(), ordersThisWeek: 0 }])
    setShowAddModal(false)
  }

  return (
    <div className="max-w-7xl mx-auto space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Team</h1>
          <p className="text-sm text-gray-500 mt-0.5">{members.length} members</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add member
        </button>
      </div>

      <DataTable
        columns={columns}
        data={members}
        defaultPageSize={20}
        searchPlaceholder="Search team members..."
      />

      {editingMember && (
        <MemberModal
          member={editingMember}
          title="Edit Member"
          onClose={() => setEditingMember(null)}
          onSave={handleSave}
        />
      )}

      {showAddModal && (
        <MemberModal
          member={{ name: '', initials: '', role: '', department: DEPARTMENTS[0], email: '', status: 'Active', ordersThisWeek: 0 }}
          title="Add Member"
          onClose={() => setShowAddModal(false)}
          onSave={handleAdd}
        />
      )}
    </div>
  )
}

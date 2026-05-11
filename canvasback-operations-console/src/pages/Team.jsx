import DataTable from '../components/ui/DataTable'
import Badge from '../components/ui/Badge'
import { teamMembers } from '../data/mockData'

const columns = [
  {
    key: 'name',
    header: 'Name',
    sortable: true,
    filterable: true,
    minWidth: 160,
    render: (v, row) => (
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xs font-bold shrink-0">
          {v.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900">{v}</p>
          <p className="text-xs text-gray-400">{row.email}</p>
        </div>
      </div>
    ),
  },
  {
    key: 'role',
    header: 'Role',
    sortable: true,
    filterable: true,
    minWidth: 150,
    render: v => <span className="text-sm text-gray-700">{v}</span>,
  },
  {
    key: 'department',
    header: 'Department',
    sortable: true,
    filterable: true,
    minWidth: 130,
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
          <div
            className="h-full bg-blue-500 rounded-full"
            style={{ width: `${Math.min(100, (v / 25) * 100)}%` }}
          />
        </div>
      </div>
    ),
  },
]

export default function Team() {
  return (
    <div className="max-w-7xl mx-auto">
      <DataTable columns={columns} data={teamMembers} defaultPageSize={20} />
    </div>
  )
}

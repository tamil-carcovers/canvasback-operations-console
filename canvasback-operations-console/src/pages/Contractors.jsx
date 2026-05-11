import DataTable from '../components/ui/DataTable'
import Badge from '../components/ui/Badge'
import { contractors } from '../data/mockData'

const columns = [
  {
    key: 'name',
    header: 'Company',
    sortable: true,
    filterable: true,
    minWidth: 200,
    render: v => <span className="text-sm font-semibold text-gray-900">{v}</span>,
  },
  {
    key: 'contact',
    header: 'Contact',
    sortable: true,
    filterable: true,
    minWidth: 150,
    render: v => <span className="text-sm text-gray-700">{v}</span>,
  },
  {
    key: 'type',
    header: 'Type',
    sortable: true,
    filterable: true,
    minWidth: 140,
    render: v => (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">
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
    key: 'currentJobs',
    header: 'Current Jobs',
    sortable: true,
    filterable: false,
    minWidth: 120,
    render: v => (
      <span className={`text-sm font-semibold ${v > 0 ? 'text-blue-600' : 'text-gray-400'}`}>
        {v}
      </span>
    ),
  },
  {
    key: 'location',
    header: 'Location',
    sortable: true,
    filterable: true,
    minWidth: 160,
    render: v => <span className="text-sm text-gray-600">{v}</span>,
  },
]

export default function Contractors() {
  return (
    <div className="max-w-7xl mx-auto">
      <DataTable columns={columns} data={contractors} defaultPageSize={20} />
    </div>
  )
}

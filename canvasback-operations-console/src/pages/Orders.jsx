import { Download, Plus } from 'lucide-react'
import DataTable from '../components/ui/DataTable'
import Badge from '../components/ui/Badge'
import { orders } from '../data/mockData'

const columns = [
  {
    key: 'id',
    header: 'ORDER ID',
    sortable: true,
    filterable: true,
    minWidth: 150,
    render: (value) => (
      <span className="font-semibold text-blue-600 text-sm cursor-pointer hover:underline">{value}</span>
    ),
  },
  {
    key: 'websiteSku',
    header: 'SKU',
    sortable: true,
    filterable: true,
    minWidth: 110,
    render: (value) => (
      <span className="text-sm font-mono text-gray-700">{value}</span>
    ),
  },
  {
    key: 'status',
    header: 'STATUS',
    sortable: true,
    filterable: true,
    minWidth: 160,
    render: (value) => <Badge status={value} />,
  },
  {
    key: 'customer',
    header: 'ASSIGNED',
    sortable: true,
    filterable: true,
    minWidth: 160,
    render: (value) => (
      <span className="text-sm text-gray-700">{value}</span>
    ),
  },
  {
    key: 'type',
    header: 'TYPE',
    sortable: true,
    filterable: true,
    minWidth: 110,
    render: (value) => (
      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
        value === 'Contract'
          ? 'bg-blue-50 text-blue-600 border border-blue-200'
          : 'bg-gray-100 text-gray-600'
      }`}>
        {value}
      </span>
    ),
  },
  {
    key: 'dueDate',
    header: 'DUE',
    sortable: true,
    filterable: true,
    minWidth: 90,
    render: (value) => (
      <span className="text-sm text-gray-700">{value}</span>
    ),
  },
]

export default function Orders() {
  const handleExport = () => {
    const headers = columns.map(c => c.header).join(',')
    const rows = orders.map(row =>
      columns.map(c => `"${row[c.key] ?? ''}"`).join(',')
    )
    const csv = [headers, ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'orders.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-7xl mx-auto space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Orders</h1>
          <p className="text-sm text-gray-500 mt-0.5">{orders.length} of {orders.length} orders</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExport}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
            <Plus className="w-4 h-4" />
            New order
          </button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={orders}
        defaultPageSize={20}
        searchPlaceholder="Search orders, SKU, customer..."
      />
    </div>
  )
}

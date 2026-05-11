import DataTable from '../components/ui/DataTable'
import Badge from '../components/ui/Badge'
import { orders } from '../data/mockData'

const columns = [
  {
    key: 'id',
    header: 'Order #',
    sortable: true,
    filterable: true,
    minWidth: 130,
    render: (value) => (
      <span className="font-semibold text-gray-900 text-sm">{value}</span>
    ),
  },
  {
    key: 'orderDate',
    header: 'Order Date',
    sortable: true,
    filterable: true,
    minWidth: 120,
    render: (value) => (
      <span className="text-sm text-gray-500">{value}</span>
    ),
  },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    filterable: true,
    minWidth: 160,
    render: (value) => <Badge status={value} />,
  },
  {
    key: 'customer',
    header: 'Customer',
    sortable: true,
    filterable: true,
    minWidth: 160,
    render: (value) => (
      <span className="text-sm text-gray-700">{value}</span>
    ),
  },
  {
    key: 'websiteSku',
    header: 'Website SKU',
    sortable: true,
    filterable: true,
    minWidth: 120,
    render: (value) => (
      <span className="text-sm font-mono text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded">{value}</span>
    ),
  },
  {
    key: 'vehicleYmm',
    header: 'Vehicle YMM',
    sortable: true,
    filterable: true,
    minWidth: 260,
    render: (value) => (
      <span className="text-sm text-gray-700">{value}</span>
    ),
  },
]

export default function Orders() {
  return (
    <div className="max-w-7xl mx-auto">
      <DataTable columns={columns} data={orders} defaultPageSize={20} />
    </div>
  )
}

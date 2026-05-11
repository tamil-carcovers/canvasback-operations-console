import DataTable from '../components/ui/DataTable'
import Badge from '../components/ui/Badge'
import { shippingOrders } from '../data/mockData'

const columns = [
  {
    key: 'id',
    header: 'Order #',
    sortable: true,
    filterable: true,
    minWidth: 130,
    render: v => <span className="font-semibold text-gray-900 text-sm">{v}</span>,
  },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    filterable: true,
    minWidth: 150,
    render: v => <Badge status={v} />,
  },
  {
    key: 'customer',
    header: 'Customer',
    sortable: true,
    filterable: true,
    minWidth: 160,
    render: v => <span className="text-sm text-gray-700">{v}</span>,
  },
  {
    key: 'vehicleYmm',
    header: 'Vehicle',
    sortable: true,
    filterable: true,
    minWidth: 240,
    render: v => <span className="text-sm text-gray-700">{v}</span>,
  },
  {
    key: 'carrier',
    header: 'Carrier',
    sortable: true,
    filterable: true,
    minWidth: 100,
    render: v => v ? <span className="text-sm font-medium text-gray-700">{v}</span> : <span className="text-sm text-gray-400">—</span>,
  },
  {
    key: 'trackingNumber',
    header: 'Tracking #',
    sortable: false,
    filterable: true,
    minWidth: 180,
    render: v => v
      ? <span className="text-xs font-mono text-blue-600">{v}</span>
      : <span className="text-sm text-gray-400">—</span>,
  },
  {
    key: 'orderDate',
    header: 'Order Date',
    sortable: true,
    filterable: true,
    minWidth: 120,
    render: v => <span className="text-sm text-gray-500">{v}</span>,
  },
]

export default function Shipping() {
  return (
    <div className="max-w-7xl mx-auto">
      <DataTable columns={columns} data={shippingOrders} defaultPageSize={20} />
    </div>
  )
}

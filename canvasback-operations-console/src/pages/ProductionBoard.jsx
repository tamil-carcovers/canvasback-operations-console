import DataTable from '../components/ui/DataTable'
import Badge from '../components/ui/Badge'
import { orders } from '../data/mockData'

const productionOrders = orders.filter(o =>
  ['Needs Dimensions', 'In Production', 'Ready to Ship', 'Delayed'].includes(o.status)
)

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
    minWidth: 160,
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
    key: 'websiteSku',
    header: 'SKU',
    sortable: true,
    filterable: true,
    minWidth: 110,
    render: v => (
      <span className="text-sm font-mono text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded">{v}</span>
    ),
  },
  {
    key: 'vehicleYmm',
    header: 'Vehicle',
    sortable: true,
    filterable: true,
    minWidth: 260,
    render: v => <span className="text-sm text-gray-700">{v}</span>,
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

export default function ProductionBoard() {
  return (
    <div className="max-w-7xl mx-auto space-y-4">
      <div className="flex flex-wrap gap-3">
        {['Needs Dimensions', 'In Production', 'Ready to Ship', 'Delayed'].map(status => {
          const count = productionOrders.filter(o => o.status === status).length
          return (
            <div key={status} className="bg-white rounded-xl border border-gray-200 px-4 py-3 flex items-center gap-3 shadow-sm">
              <Badge status={status} />
              <span className="text-lg font-bold text-gray-900">{count}</span>
            </div>
          )
        })}
      </div>
      <DataTable columns={columns} data={productionOrders} defaultPageSize={20} />
    </div>
  )
}

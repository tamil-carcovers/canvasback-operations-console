import DataTable from '../components/ui/DataTable'
import Badge from '../components/ui/Badge'
import { productionFloor } from '../data/mockData'

const columns = [
  {
    key: 'station',
    header: 'Workstation',
    sortable: true,
    filterable: true,
    minWidth: 180,
    render: (v, row) => (
      <div>
        <p className="text-sm font-semibold text-gray-900">{v}</p>
        <p className="text-xs text-gray-400">{row.id}</p>
      </div>
    ),
  },
  {
    key: 'operator',
    header: 'Operator',
    sortable: true,
    filterable: true,
    minWidth: 160,
    render: (v) => (
      <div className="flex items-center gap-2">
        {v !== 'Unassigned' ? (
          <>
            <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xs font-bold shrink-0">
              {v.split(' ').map(n => n[0]).join('')}
            </div>
            <span className="text-sm text-gray-700">{v}</span>
          </>
        ) : (
          <span className="text-sm text-gray-400 italic">Unassigned</span>
        )}
      </div>
    ),
  },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    filterable: true,
    minWidth: 120,
    render: v => <Badge status={v} />,
  },
  {
    key: 'currentOrder',
    header: 'Current Order',
    sortable: true,
    filterable: true,
    minWidth: 140,
    render: v => v
      ? <span className="text-sm font-mono font-semibold text-blue-600">{v}</span>
      : <span className="text-sm text-gray-400">—</span>,
  },
  {
    key: 'throughputToday',
    header: 'Throughput Today',
    sortable: true,
    filterable: false,
    minWidth: 150,
    render: v => (
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-gray-900 w-4">{v}</span>
        <div className="flex-1 max-w-[80px] h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full"
            style={{ width: `${Math.min(100, (v / 10) * 100)}%` }}
          />
        </div>
      </div>
    ),
  },
]

export default function ProductionFloor() {
  return (
    <div className="max-w-7xl mx-auto space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white rounded-xl border border-gray-200 px-4 py-3 shadow-sm">
          <p className="text-xs text-gray-500 font-medium">Total Stations</p>
          <p className="text-2xl font-bold text-gray-900 mt-0.5">{productionFloor.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 px-4 py-3 shadow-sm">
          <p className="text-xs text-gray-500 font-medium">In Use</p>
          <p className="text-2xl font-bold text-blue-600 mt-0.5">
            {productionFloor.filter(s => s.status === 'In Use').length}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 px-4 py-3 shadow-sm">
          <p className="text-xs text-gray-500 font-medium">Available</p>
          <p className="text-2xl font-bold text-green-600 mt-0.5">
            {productionFloor.filter(s => s.status === 'Available').length}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 px-4 py-3 shadow-sm">
          <p className="text-xs text-gray-500 font-medium">Total Units Today</p>
          <p className="text-2xl font-bold text-gray-900 mt-0.5">
            {productionFloor.reduce((sum, s) => sum + s.throughputToday, 0)}
          </p>
        </div>
      </div>
      <DataTable columns={columns} data={productionFloor} defaultPageSize={20} />
    </div>
  )
}

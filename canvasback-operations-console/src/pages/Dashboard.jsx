import { Link } from 'react-router-dom'
import { Package2, Cog, PackageCheck, AlertTriangle, ArrowUpRight } from 'lucide-react'
import StatCard from '../components/ui/StatCard'
import Badge from '../components/ui/Badge'
import { dashboardStats, recentOrders } from '../data/mockData'

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">

      {/* Page header action */}
      <div className="flex items-center justify-between">
        <div />
        <Link
          to="/orders"
          className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          View all orders
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Orders"
          value={dashboardStats.totalOrders}
          subtext={`+4 this week`}
          icon={Package2}
          iconBg="bg-blue-50"
          iconColor="text-blue-500"
        />
        <StatCard
          label="In Production"
          value={dashboardStats.inProduction}
          subtext="On pace"
          icon={Cog}
          iconBg="bg-amber-50"
          iconColor="text-amber-500"
        />
        <StatCard
          label="Ready to Ship"
          value={dashboardStats.readyToShip}
          subtext="Pickup today"
          icon={PackageCheck}
          iconBg="bg-green-50"
          iconColor="text-green-500"
        />
        <StatCard
          label="Delayed"
          value={dashboardStats.delayed}
          subtext="Needs attention"
          icon={AlertTriangle}
          iconBg="bg-red-50"
          iconColor="text-red-500"
        />
      </div>

      {/* Recent orders */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-gray-900">Recent orders</h2>
          <Link
            to="/orders"
            className="text-xs text-blue-600 font-medium hover:underline"
          >
            See all
          </Link>
        </div>

        {/* Header row */}
        <div className="hidden sm:grid grid-cols-[1fr_auto_auto_auto] gap-4 px-5 py-2.5 bg-gray-50 border-b border-gray-100 text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
          <span>Order</span>
          <span className="w-24 text-center">Due date</span>
          <span className="w-36 text-center">Customer</span>
          <span className="w-32 text-right">Status</span>
        </div>

        <ul>
          {recentOrders.map((order, i) => (
            <li
              key={order.id}
              className={`flex flex-col sm:grid sm:grid-cols-[1fr_auto_auto_auto] sm:items-center gap-1 sm:gap-4 px-5 py-3.5 ${
                i < recentOrders.length - 1 ? 'border-b border-gray-100' : ''
              } hover:bg-gray-50 transition-colors`}
            >
              <div>
                <p className="text-sm font-semibold text-gray-900">{order.id}</p>
                <p className="text-xs text-gray-400 mt-0.5">{order.customer} · {order.websiteSku}</p>
              </div>
              <span className="text-xs text-gray-500 sm:w-24 sm:text-center">{order.orderDate}</span>
              <span className="text-sm text-gray-700 sm:w-36 sm:text-center hidden sm:block truncate">{order.customer}</span>
              <div className="sm:w-32 sm:flex sm:justify-end">
                <Badge status={order.status} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

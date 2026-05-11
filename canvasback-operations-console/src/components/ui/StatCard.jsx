import { TrendingUp } from 'lucide-react'

export default function StatCard({ label, value, subtext, icon: Icon, iconBg = 'bg-blue-50', iconColor = 'text-blue-500' }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col gap-3 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{label}</p>
          <p className="text-3xl font-semibold text-gray-900 mt-1">{value}</p>
        </div>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg}`}>
          {Icon && <Icon className={`w-5 h-5 ${iconColor}`} />}
        </div>
      </div>
      {subtext && (
        <p className="text-xs text-gray-500 flex items-center gap-1">
          <TrendingUp className="w-3 h-3 text-emerald-500" />
          {subtext}
        </p>
      )}
    </div>
  )
}

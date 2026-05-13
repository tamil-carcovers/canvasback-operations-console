import { Bell, Menu, PanelLeft } from 'lucide-react'
import { useLocation } from 'react-router-dom'

const PAGE_TITLES = {
  '/': 'Dashboard',
  '/orders': 'Orders',
  '/production-board': 'Production Board',
  '/shipping': 'Shipping',
  '/team': 'Team',
  '/contractors': 'Contractors',
  '/production-floor': 'Production Floor',
}

const PAGE_SUBTITLES = {
  '/': "What's moving through the floor today.",
  '/orders': 'All customer orders and their current status.',
  '/production-board': 'Track every order through the production pipeline.',
  '/shipping': 'Manage outbound shipments and carriers.',
  '/team': 'Internal staff and their current assignments.',
  '/contractors': 'External production partners.',
  '/production-floor': 'Live view of all workstations.',
}

export default function Header({ onMenuOpen, onToggle }) {
  const location = useLocation()
  const title = PAGE_TITLES[location.pathname] ?? 'Canvasback'
  const subtitle = PAGE_SUBTITLES[location.pathname]

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center px-4 gap-3 shrink-0">
      {/* Mobile hamburger */}
      <button
        onClick={onMenuOpen}
        className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Desktop sidebar toggle */}
      <button
        onClick={onToggle}
        className="hidden lg:flex p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
        aria-label="Toggle sidebar"
      >
        <PanelLeft className="w-5 h-5" />
      </button>

      {/* Page title */}
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2 flex-wrap">
          <h1 className="text-base font-semibold text-gray-900 truncate">{title}</h1>
          {subtitle && (
            <span className="text-xs text-gray-400 truncate hidden sm:inline">{subtitle}</span>
          )}
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2 shrink-0">
        <button className="relative p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 border-2 border-white" />
        </button>

        <div className="flex items-center gap-2.5 pl-2 border-l border-gray-200">
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-semibold select-none">
            J
          </div>
          <span className="text-sm font-medium text-gray-700 hidden sm:inline">Jordan</span>
        </div>
      </div>
    </header>
  )
}

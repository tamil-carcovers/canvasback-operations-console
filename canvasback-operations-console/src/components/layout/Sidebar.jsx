import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Package, KanbanSquare, Truck,
  Users, Wrench, Factory, ChevronLeft, ChevronRight,
  Tent, X,
} from 'lucide-react'

const NAV = [
  {
    section: 'Workflow',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
      { icon: Package, label: 'Orders', path: '/orders' },
      { icon: KanbanSquare, label: 'Production Board', path: '/production-board' },
      { icon: Truck, label: 'Shipping', path: '/shipping' },
    ],
  },
  {
    section: 'People',
    items: [
      { icon: Users, label: 'Team', path: '/team' },
      { icon: Wrench, label: 'Contractors', path: '/contractors' },
    ],
  },
  {
    section: 'Floor',
    items: [
      { icon: Factory, label: 'Production Floor', path: '/production-floor' },
    ],
  },
]

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
  const location = useLocation()

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors group relative ${
      isActive
        ? 'bg-blue-50 text-blue-700'
        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
    }`

  return (
    <>
      {/* Mobile overlay backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-40 flex flex-col bg-white border-r border-gray-200
          transition-all duration-200 ease-in-out
          lg:static lg:z-auto lg:translate-x-0
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${collapsed ? 'lg:w-16' : 'lg:w-60'}
          w-60
        `}
      >
        {/* Logo */}
        <div className={`flex items-center h-14 px-4 border-b border-gray-200 shrink-0 ${collapsed ? 'lg:justify-center lg:px-0' : 'gap-3'}`}>
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
            <Tent className="w-4 h-4 text-white" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-gray-900 leading-tight truncate">Canvasback</p>
              <p className="text-[10px] text-gray-500 leading-tight truncate">Operations Console</p>
            </div>
          )}
          {/* Mobile close */}
          <button
            onClick={onMobileClose}
            className="ml-auto text-gray-400 hover:text-gray-600 lg:hidden"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-4">
          {NAV.map(({ section, items }) => (
            <div key={section}>
              {!collapsed && (
                <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 px-3 mb-1">
                  {section}
                </p>
              )}
              <ul className="space-y-0.5">
                {items.map(({ icon: Icon, label, path }) => {
                  const isActive =
                    path === '/'
                      ? location.pathname === '/'
                      : location.pathname.startsWith(path)
                  return (
                    <li key={path}>
                      <NavLink
                        to={path}
                        end={path === '/'}
                        className={navLinkClass({ isActive })}
                        onClick={onMobileClose}
                        title={collapsed ? label : undefined}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-700'}`} />
                        {!collapsed && <span className="truncate">{label}</span>}
                        {/* Tooltip when collapsed on desktop */}
                        {collapsed && (
                          <span className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                            {label}
                          </span>
                        )}
                      </NavLink>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Collapse toggle — desktop only */}
        <div className="hidden lg:flex border-t border-gray-200 p-2 justify-end">
          <button
            onClick={onToggle}
            className="p-2 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>
      </aside>
    </>
  )
}

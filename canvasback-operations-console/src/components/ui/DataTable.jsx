import { useState, useMemo, useRef, useEffect } from 'react'
import {
  Search, ChevronUp, ChevronDown, ChevronsUpDown,
  Filter, Columns, ChevronLeft, ChevronRight,
  ChevronsLeft, ChevronsRight, X,
} from 'lucide-react'

function SortIcon({ columnKey, sortConfig }) {
  if (sortConfig.key !== columnKey) return <ChevronsUpDown className="w-3.5 h-3.5 text-gray-400" />
  return sortConfig.direction === 'asc'
    ? <ChevronUp className="w-3.5 h-3.5 text-blue-600" />
    : <ChevronDown className="w-3.5 h-3.5 text-blue-600" />
}

export default function DataTable({
  columns,
  data,
  defaultPageSize = 20,
  emptyMessage = 'No results found.',
}) {
  const [quickFilter, setQuickFilter] = useState('')
  const [columnFilters, setColumnFilters] = useState({})
  const [showColumnFilters, setShowColumnFilters] = useState(false)
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null })
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(defaultPageSize)
  const [visibleColumns, setVisibleColumns] = useState(
    () => Object.fromEntries(columns.map(c => [c.key, true]))
  )
  const [showColumnPicker, setShowColumnPicker] = useState(false)
  const columnPickerRef = useRef(null)

  // Close column picker on outside click
  useEffect(() => {
    function handleClick(e) {
      if (columnPickerRef.current && !columnPickerRef.current.contains(e.target)) {
        setShowColumnPicker(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  // Reset page when filters change
  useEffect(() => { setCurrentPage(1) }, [quickFilter, columnFilters, pageSize])

  const filteredData = useMemo(() => {
    let result = [...data]

    if (quickFilter.trim()) {
      const q = quickFilter.toLowerCase()
      result = result.filter(row =>
        columns.some(col => String(row[col.key] ?? '').toLowerCase().includes(q))
      )
    }

    Object.entries(columnFilters).forEach(([key, value]) => {
      if (value?.trim()) {
        const v = value.toLowerCase()
        result = result.filter(row => String(row[key] ?? '').toLowerCase().includes(v))
      }
    })

    return result
  }, [data, quickFilter, columnFilters, columns])

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData
    return [...filteredData].sort((a, b) => {
      const aVal = String(a[sortConfig.key] ?? '')
      const bVal = String(b[sortConfig.key] ?? '')
      const cmp = aVal.localeCompare(bVal, undefined, { numeric: true, sensitivity: 'base' })
      return sortConfig.direction === 'asc' ? cmp : -cmp
    })
  }, [filteredData, sortConfig])

  const totalRows = sortedData.length
  const totalPages = Math.max(1, Math.ceil(totalRows / pageSize))
  const safeCurrentPage = Math.min(currentPage, totalPages)
  const paginatedData = sortedData.slice((safeCurrentPage - 1) * pageSize, safeCurrentPage * pageSize)

  const handleSort = (key) => {
    setSortConfig(prev => {
      if (prev.key === key) {
        if (prev.direction === 'asc') return { key, direction: 'desc' }
        if (prev.direction === 'desc') return { key: null, direction: null }
      }
      return { key, direction: 'asc' }
    })
  }

  const setColumnFilter = (key, value) => {
    setColumnFilters(prev => ({ ...prev, [key]: value }))
  }

  const clearAllFilters = () => {
    setQuickFilter('')
    setColumnFilters({})
  }

  const activeColumns = columns.filter(c => visibleColumns[c.key] !== false)
  const hasActiveFilters = quickFilter.trim() || Object.values(columnFilters).some(v => v?.trim())
  const fromRow = totalRows === 0 ? 0 : (safeCurrentPage - 1) * pageSize + 1
  const toRow = Math.min(safeCurrentPage * pageSize, totalRows)

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">

      {/* ── Toolbar ── */}
      <div className="px-4 py-3 border-b border-gray-200 flex flex-wrap items-center gap-2">
        {/* Quick filter */}
        <div className="relative flex-1 min-w-[180px] max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
          <input
            type="text"
            placeholder="Quick filter..."
            value={quickFilter}
            onChange={e => setQuickFilter(e.target.value)}
            className="w-full pl-9 pr-8 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          />
          {quickFilter && (
            <button
              onClick={() => setQuickFilter('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {/* Clear filters */}
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
            >
              <X className="w-3 h-3" /> Clear filters
            </button>
          )}

          {/* Column filters toggle */}
          <button
            onClick={() => setShowColumnFilters(v => !v)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium border rounded-lg transition-colors ${
              showColumnFilters
                ? 'bg-blue-50 border-blue-300 text-blue-700'
                : 'border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Filter className="w-4 h-4" />
            <span className="hidden sm:inline">Filters</span>
            {Object.values(columnFilters).filter(v => v?.trim()).length > 0 && (
              <span className="w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center">
                {Object.values(columnFilters).filter(v => v?.trim()).length}
              </span>
            )}
          </button>

          {/* Column visibility picker */}
          <div className="relative" ref={columnPickerRef}>
            <button
              onClick={() => setShowColumnPicker(v => !v)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium border rounded-lg transition-colors ${
                showColumnPicker
                  ? 'bg-blue-50 border-blue-300 text-blue-700'
                  : 'border-gray-300 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Columns className="w-4 h-4" />
              <span className="hidden sm:inline">Columns</span>
            </button>

            {showColumnPicker && (
              <div className="absolute right-0 top-full mt-1.5 bg-white border border-gray-200 rounded-xl shadow-lg z-30 p-2 min-w-[180px]">
                <p className="text-xs font-semibold text-gray-500 px-2 pb-1.5 uppercase tracking-wide">Toggle Columns</p>
                {columns.map(col => (
                  <label
                    key={col.key}
                    className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={visibleColumns[col.key] !== false}
                      onChange={e =>
                        setVisibleColumns(prev => ({ ...prev, [col.key]: e.target.checked }))
                      }
                      className="rounded accent-blue-600"
                    />
                    <span className="text-sm text-gray-700">{col.header}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Table ── */}
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              {activeColumns.map((col, i) => (
                <th
                  key={col.key}
                  style={col.width ? { width: col.width, minWidth: col.minWidth } : { minWidth: col.minWidth }}
                  className={`px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap select-none ${
                    i < activeColumns.length - 1 ? 'border-r border-gray-200' : ''
                  } ${col.sortable ? 'cursor-pointer hover:bg-gray-100 transition-colors' : ''}`}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  <div className="flex items-center gap-1.5">
                    {col.header}
                    {col.sortable && <SortIcon columnKey={col.key} sortConfig={sortConfig} />}
                    {col.filterable && columnFilters[col.key]?.trim() && (
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block ml-0.5" />
                    )}
                  </div>
                </th>
              ))}
            </tr>

            {/* Per-column filter row */}
            {showColumnFilters && (
              <tr className="bg-white border-b border-gray-200">
                {activeColumns.map((col, i) => (
                  <td
                    key={col.key}
                    className={`px-2 py-2 ${i < activeColumns.length - 1 ? 'border-r border-gray-200' : ''}`}
                  >
                    {col.filterable ? (
                      <div className="relative">
                        <input
                          type="text"
                          placeholder={`Filter...`}
                          value={columnFilters[col.key] || ''}
                          onChange={e => setColumnFilter(col.key, e.target.value)}
                          className="w-full px-2.5 py-1 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {columnFilters[col.key] && (
                          <button
                            onClick={() => setColumnFilter(col.key, '')}
                            className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="h-6" />
                    )}
                  </td>
                ))}
              </tr>
            )}
          </thead>

          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td
                  colSpan={activeColumns.length}
                  className="px-4 py-16 text-center text-sm text-gray-400"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginatedData.map((row, i) => (
                <tr
                  key={row.id ?? i}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  {activeColumns.map((col, ci) => (
                    <td
                      key={col.key}
                      className={`px-4 py-3 text-gray-700 ${ci < activeColumns.length - 1 ? 'border-r border-gray-100' : ''}`}
                    >
                      {col.render ? col.render(row[col.key], row) : (
                        <span className="text-sm">{row[col.key] ?? '—'}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ── Pagination ── */}
      <div className="px-4 py-3 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3 bg-white">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="text-xs text-gray-500">Page Size:</span>
          <select
            value={pageSize}
            onChange={e => setPageSize(Number(e.target.value))}
            className="border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            {[10, 20, 50, 100].map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1 text-sm text-gray-600">
          <span className="text-xs text-gray-500 mr-2 whitespace-nowrap">
            {fromRow}–{toRow} of {totalRows}
          </span>
          <button
            onClick={() => setCurrentPage(1)}
            disabled={safeCurrentPage === 1}
            className="p-1.5 rounded-md hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            title="First page"
          >
            <ChevronsLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentPage(p => p - 1)}
            disabled={safeCurrentPage === 1}
            className="p-1.5 rounded-md hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            title="Previous page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="px-2 py-1 text-xs text-gray-600 whitespace-nowrap">
            Page {safeCurrentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(p => p + 1)}
            disabled={safeCurrentPage >= totalPages}
            className="p-1.5 rounded-md hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            title="Next page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentPage(totalPages)}
            disabled={safeCurrentPage >= totalPages}
            className="p-1.5 rounded-md hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            title="Last page"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

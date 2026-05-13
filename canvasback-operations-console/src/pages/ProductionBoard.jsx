import { useState } from 'react'
import { AlertCircle, Calendar, GripVertical } from 'lucide-react'
import { orders } from '../data/mockData'

const COLUMNS = [
  { id: 'New',           label: 'New',            dot: 'bg-slate-400',   dropBg: 'bg-slate-50',   ring: 'ring-slate-300'   },
  { id: 'Ready for Cut', label: 'Ready for Cut',  dot: 'bg-amber-400',   dropBg: 'bg-amber-50',   ring: 'ring-amber-300'   },
  { id: 'Cut Completed', label: 'Cut Completed',  dot: 'bg-sky-500',     dropBg: 'bg-sky-50',     ring: 'ring-sky-300'     },
  { id: 'Sewing',        label: 'Sewing',         dot: 'bg-violet-500',  dropBg: 'bg-violet-50',  ring: 'ring-violet-300'  },
  { id: 'QA',            label: 'QA',             dot: 'bg-orange-500',  dropBg: 'bg-orange-50',  ring: 'ring-orange-300'  },
  { id: 'Ready to Ship', label: 'Ready to Ship',  dot: 'bg-emerald-500', dropBg: 'bg-emerald-50', ring: 'ring-emerald-300' },
]

const TODAY = new Date('2026-05-12')

function isLate(dueDate) {
  if (!dueDate) return false
  return new Date(`${dueDate} 2026`) < TODAY
}

function getInitials(name) {
  return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase()
}

const AVATAR_COLORS = [
  'bg-blue-500', 'bg-violet-500', 'bg-amber-500', 'bg-emerald-500',
  'bg-rose-500', 'bg-cyan-600', 'bg-orange-500', 'bg-pink-500',
]

function avatarColor(name) {
  let h = 0
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) & 0xff
  return AVATAR_COLORS[h % AVATAR_COLORS.length]
}

function OrderCard({ order, onDragStart, onDragEnd, isBeingDragged }) {
  const late = isLate(order.dueDate)

  return (
    <div
      draggable
      onDragStart={e => onDragStart(e, order.id)}
      onDragEnd={onDragEnd}
      className={`
        bg-white rounded-xl border p-3.5 select-none
        cursor-grab active:cursor-grabbing
        transition-all duration-150
        ${isBeingDragged
          ? 'opacity-40 shadow-xl scale-105 border-blue-300'
          : 'border-gray-200 shadow-sm hover:shadow-md hover:border-blue-200 hover:-translate-y-0.5'
        }
      `}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <GripVertical className="w-3.5 h-3.5 text-gray-300 shrink-0" />
          <span className="text-[13px] font-bold text-gray-900 truncate">{order.id}</span>
        </div>
        <span className={`shrink-0 text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
          order.type === 'Inhouse'
            ? 'bg-blue-50 text-blue-600'
            : 'bg-purple-50 text-purple-600'
        }`}>
          {order.type}
        </span>
      </div>

      <div className="text-[11px] font-mono font-medium text-gray-400 mb-1 pl-5">{order.websiteSku}</div>

      <div className="text-xs text-gray-600 mb-3 pl-5 line-clamp-2 leading-relaxed">
        {order.vehicleYmm}
      </div>

      <div className="flex items-center justify-between gap-2 pl-5">
        <div className="flex items-center gap-1.5 min-w-0">
          <div className={`w-5 h-5 rounded-full ${avatarColor(order.customer)} flex items-center justify-center shrink-0`}>
            <span className="text-white text-[9px] font-bold leading-none">{getInitials(order.customer)}</span>
          </div>
          <span className="text-xs text-gray-500 truncate">{order.customer.split(' ')[0]}</span>
        </div>

        <div className={`flex items-center gap-1 shrink-0 ${late ? 'text-red-500' : 'text-gray-400'}`}>
          {late
            ? <AlertCircle className="w-3 h-3" />
            : <Calendar className="w-3 h-3" />
          }
          <span className="text-[11px]">{order.dueDate}</span>
          {late && (
            <span className="text-[9px] font-bold bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full">
              Late
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

function KanbanColumn({ col, cards, onDragStart, onDragEnd, onDragOver, onDragLeave, onDrop, isDragOver, draggingId }) {
  return (
    <div className="flex flex-col w-[260px] shrink-0">
      <div className="flex items-center gap-2 mb-3 px-1">
        <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${col.dot}`} />
        <span className="text-[13px] font-semibold text-gray-800 flex-1 truncate">{col.label}</span>
        <span className="min-w-[22px] text-center text-xs font-bold text-gray-500 bg-gray-100 rounded-full px-2 py-0.5">
          {cards.length}
        </span>
      </div>

      <div
        onDragOver={e => onDragOver(e, col.id)}
        onDragLeave={onDragLeave}
        onDrop={e => onDrop(e, col.id)}
        className={`
          flex-1 rounded-2xl p-2 min-h-[520px] space-y-2.5
          transition-all duration-150
          ${isDragOver
            ? `${col.dropBg} ring-2 ring-dashed ${col.ring}`
            : 'bg-gray-50 ring-2 ring-transparent'
          }
        `}
      >
        {cards.map(order => (
          <OrderCard
            key={order.id}
            order={order}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            isBeingDragged={draggingId === order.id}
          />
        ))}
        {cards.length === 0 && (
          <div className={`h-24 flex items-center justify-center rounded-xl border-2 border-dashed transition-colors ${
            isDragOver ? 'border-blue-300 bg-blue-50/50' : 'border-gray-200'
          }`}>
            <span className="text-xs text-gray-300 font-medium">Drop here</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default function ProductionBoard() {
  const initial = orders.filter(o => COLUMNS.some(c => c.id === o.status))
  const [boardOrders, setBoardOrders] = useState(initial)
  const [draggingId, setDraggingId] = useState(null)
  const [dragOverCol, setDragOverCol] = useState(null)

  const grouped = Object.fromEntries(
    COLUMNS.map(col => [col.id, boardOrders.filter(o => o.status === col.id)])
  )
  const lateCount = boardOrders.filter(o => isLate(o.dueDate)).length

  function handleDragStart(e, id) {
    setDraggingId(id)
    e.dataTransfer.effectAllowed = 'move'
  }

  function handleDragEnd() {
    setDraggingId(null)
    setDragOverCol(null)
  }

  function handleDragOver(e, colId) {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (dragOverCol !== colId) setDragOverCol(colId)
  }

  function handleDragLeave(e) {
    if (!e.currentTarget.contains(e.relatedTarget)) setDragOverCol(null)
  }

  function handleDrop(e, colId) {
    e.preventDefault()
    if (draggingId) {
      setBoardOrders(prev => prev.map(o => o.id === draggingId ? { ...o, status: colId } : o))
    }
    setDraggingId(null)
    setDragOverCol(null)
  }

  return (
    <div className="-mx-4 sm:-mx-6 -mt-4 sm:-mt-6">
      {/* Stats bar */}
      <div className="flex items-center gap-4 px-6 py-3 bg-white border-b border-gray-100">
        <div className="flex items-center gap-5">
          {COLUMNS.map(col => {
            const count = grouped[col.id].length
            return (
              <div key={col.id} className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${col.dot}`} />
                <span className="text-xs text-gray-500 hidden md:inline">{col.label}</span>
                <span className="text-xs font-bold text-gray-700">{count}</span>
              </div>
            )
          })}
        </div>
        <div className="ml-auto flex items-center gap-3 shrink-0">
          <span className="text-xs text-gray-400">
            <span className="font-semibold text-gray-700">{boardOrders.length}</span> orders in production
          </span>
          {lateCount > 0 && (
            <span className="flex items-center gap-1 text-xs font-semibold text-red-600 bg-red-50 border border-red-100 px-2.5 py-1 rounded-full">
              <AlertCircle className="w-3 h-3" />
              {lateCount} overdue
            </span>
          )}
        </div>
      </div>

      {/* Kanban board */}
      <div className="overflow-x-auto pb-6">
        <div className="flex gap-4 px-6 pt-5 w-max">
          {COLUMNS.map(col => (
            <KanbanColumn
              key={col.id}
              col={col}
              cards={grouped[col.id]}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              isDragOver={dragOverCol === col.id}
              draggingId={draggingId}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

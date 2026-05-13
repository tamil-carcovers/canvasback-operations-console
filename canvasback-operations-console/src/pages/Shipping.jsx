import { useState } from 'react'
import { Truck } from 'lucide-react'
import { orders } from '../data/mockData'

const initialPending = orders.filter(o => o.status === 'Ready to Ship')

export default function Shipping() {
  const [shippedIds, setShippedIds] = useState(new Set())
  const [selected, setSelected] = useState(new Set())

  const pending = initialPending.filter(o => !shippedIds.has(o.id))

  const toggleAll = () => {
    setSelected(pending.length > 0 && selected.size === pending.length
      ? new Set()
      : new Set(pending.map(o => o.id))
    )
  }

  const toggleRow = (id) => {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const markShipped = (id) => {
    setShippedIds(prev => new Set([...prev, id]))
    setSelected(prev => {
      const next = new Set(prev)
      next.delete(id)
      return next
    })
  }

  const allChecked = pending.length > 0 && selected.size === pending.length
  const someChecked = selected.size > 0 && selected.size < pending.length

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Shipping</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          {pending.length} order{pending.length !== 1 ? 's' : ''} pending shipment
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-white">
              <th className="w-12 px-4 py-3 text-left">
                <input
                  type="checkbox"
                  checked={allChecked}
                  ref={el => { if (el) el.indeterminate = someChecked }}
                  onChange={toggleAll}
                  className="w-4 h-4 rounded border-gray-300 accent-blue-600 cursor-pointer"
                />
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Order</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Customer</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">SKU</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">QTY</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Due</th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {pending.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-16 text-center text-sm text-gray-400">
                  All orders have been shipped
                </td>
              </tr>
            ) : (
              pending.map(order => (
                <tr
                  key={order.id}
                  className={`transition-colors hover:bg-gray-50 ${selected.has(order.id) ? 'bg-blue-50/50' : ''}`}
                >
                  <td className="w-12 px-4 py-4">
                    <input
                      type="checkbox"
                      checked={selected.has(order.id)}
                      onChange={() => toggleRow(order.id)}
                      className="w-4 h-4 rounded border-gray-300 accent-blue-600 cursor-pointer"
                    />
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm font-semibold text-gray-900">{order.id}</span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm text-gray-700">{order.customer}</span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm font-mono text-gray-600">{order.websiteSku}</span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm text-gray-700">{order.qty ?? 1}</span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm text-gray-500">{order.dueDate}</span>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <button
                      onClick={() => markShipped(order.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs font-medium rounded-lg transition-colors"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      Mark shipped
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

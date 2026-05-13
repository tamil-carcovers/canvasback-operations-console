import { useState } from 'react'
import { Phone, Package, RotateCcw, Plus } from 'lucide-react'
import Badge from '../components/ui/Badge'
import { contractors as initialContractors } from '../data/mockData'

export default function Contractors() {
  const [contractors, setContractors] = useState(initialContractors)

  const handlePickedUp = (id) => {
    setContractors(prev =>
      prev.map(c => c.id === id ? { ...c, status: 'Picked Up' } : c)
    )
  }

  const handleReturned = (id) => {
    setContractors(prev =>
      prev.map(c => c.id === id ? { ...c, status: 'Returned' } : c)
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Contractors</h1>
          <p className="text-sm text-gray-500 mt-0.5">{contractors.length} contractors</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
          <Plus className="w-4 h-4" />
          Add contractor
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {contractors.map(contractor => (
          <div key={contractor.id} className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col gap-4 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-base font-semibold text-gray-900">{contractor.name}</p>
                <p className="text-sm text-gray-500">{contractor.company}</p>
              </div>
              <Badge status={contractor.status} />
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Phone className="w-4 h-4 text-gray-400 shrink-0" />
              {contractor.phone}
            </div>

            <div className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded-lg text-sm">
              <span className="text-gray-500">Active orders</span>
              <span className="font-bold text-gray-900">{contractor.activeOrders}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handlePickedUp(contractor.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-sm text-gray-700 font-medium transition-colors"
              >
                <Package className="w-3.5 h-3.5 text-gray-500" />
                Picked up
              </button>
              <button
                onClick={() => handleReturned(contractor.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-sm text-gray-700 font-medium transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-gray-500" />
                Returned
              </button>
              <button className="ml-auto inline-flex items-center px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors">
                Assign order
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

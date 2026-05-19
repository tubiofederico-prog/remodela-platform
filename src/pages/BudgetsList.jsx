import { useNavigate } from 'react-router-dom'
import { DollarSign, Eye } from 'lucide-react'
import Badge from '../components/Badge'
import { mockBudgets } from '../data/mockData'

export default function BudgetsList() {
  const navigate = useNavigate()
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Presupuestos</h2>
        <p className="text-sm text-gray-600 mt-1">{mockBudgets.length} presupuestos en total</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-50 rounded-lg">
              <DollarSign size={24} className="text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-gray-600">Total Presupuestado</p>
              <p className="text-2xl font-bold text-gray-900">
                ${mockBudgets.reduce((sum, b) => sum + b.total, 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-50 rounded-lg">
              <DollarSign size={24} className="text-green-600" />
            </div>
            <div>
              <p className="text-xs text-gray-600">Presupuestos Aceptados</p>
              <p className="text-2xl font-bold text-gray-900">
                ${mockBudgets
                  .filter(b => b.status === 'aceptado')
                  .reduce((sum, b) => sum + b.total, 0)
                  .toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-orange-50 rounded-lg">
              <DollarSign size={24} className="text-orange-600" />
            </div>
            <div>
              <p className="text-xs text-gray-600">Presupuestos Pendientes</p>
              <p className="text-2xl font-bold text-gray-900">
                ${mockBudgets
                  .filter(b => b.status !== 'aceptado')
                  .reduce((sum, b) => sum + b.total, 0)
                  .toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Budgets Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left font-semibold text-gray-700">Proyecto</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700">Cliente</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700">Monto</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700">Estado</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700">Fecha</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockBudgets.map(budget => (
                <tr key={budget.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900 line-clamp-1">{budget.projectName}</p>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{budget.clientName}</td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-gray-900">
                      ${budget.total.toLocaleString()} {budget.currency}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <Badge status={budget.status} />
                  </td>
                  <td className="px-6 py-4 text-gray-600">{budget.createdAt}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => navigate(`/budgets/${budget.id}`)}
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-xs"
                    >
                      <Eye size={16} />
                      Ver
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

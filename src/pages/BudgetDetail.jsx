import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Download, Send, Eye } from 'lucide-react'
import Badge from '../components/Badge'
import { mockBudgets } from '../data/mockData'

export default function BudgetDetail() {
  const navigate = useNavigate()
  const { id } = useParams()
  const budget = mockBudgets.find(b => b.id === parseInt(id))

  if (!budget) {
    return (
      <div className="p-6">
        <button
          onClick={() => navigate('/budgets')}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft size={18} />
          Volver a Presupuestos
        </button>
        <div className="card p-6 text-center">
          <p className="text-gray-600">Presupuesto no encontrado</p>
        </div>
      </div>
    )
  }

  const subtotal = budget.items.reduce((sum, item) => sum + item.total, 0)
  const tax = subtotal * 0.16
  const total = subtotal + tax

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <button
        onClick={() => navigate('/budgets')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4"
      >
        <ArrowLeft size={18} />
        Volver a Presupuestos
      </button>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card p-8">
            {/* Header */}
            <div className="flex items-start justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">PRESUPUESTO</h2>
                <p className="text-gray-600 mt-1">ID: #{budget.id}</p>
              </div>
              <Badge status={budget.status} />
            </div>

            {/* Project Info */}
            <div className="grid grid-cols-2 gap-8 mb-8 pb-8 border-b border-gray-200">
              <div>
                <p className="text-xs font-semibold text-gray-600 uppercase">Proyecto</p>
                <p className="text-gray-900 font-semibold mt-1">{budget.projectName}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-600 uppercase">Cliente</p>
                <p className="text-gray-900 font-semibold mt-1">{budget.clientName}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-600 uppercase">Fecha de Creación</p>
                <p className="text-gray-900 font-semibold mt-1">{budget.createdAt}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-600 uppercase">Moneda</p>
                <p className="text-gray-900 font-semibold mt-1">{budget.currency}</p>
              </div>
            </div>

            {/* Items Table */}
            <div className="mb-8">
              <h3 className="font-semibold text-gray-900 mb-4">Detalles del Presupuesto</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b-2 border-gray-900 bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Concepto</th>
                      <th className="px-4 py-3 text-right font-semibold text-gray-900">Cantidad</th>
                      <th className="px-4 py-3 text-right font-semibold text-gray-900">Unidad</th>
                      <th className="px-4 py-3 text-right font-semibold text-gray-900">Precio Unit.</th>
                      <th className="px-4 py-3 text-right font-semibold text-gray-900">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {budget.items.map((item, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-3 text-gray-900">{item.concept}</td>
                        <td className="px-4 py-3 text-right text-gray-600">{item.quantity}</td>
                        <td className="px-4 py-3 text-right text-gray-600">{item.unit}</td>
                        <td className="px-4 py-3 text-right text-gray-600">
                          ${item.unitPrice.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-gray-900">
                          ${item.total.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Totals */}
            <div className="flex justify-end mb-8">
              <div className="w-80">
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold text-gray-900">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">IVA (16%)</span>
                  <span className="font-semibold text-gray-900">${Math.round(tax).toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-3 bg-blue-50 px-4 rounded-lg mt-4">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="font-bold text-lg text-blue-600">
                    ${budget.currency} {total.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>

            {/* Terms */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-xs font-semibold text-gray-700 uppercase mb-2">Condiciones</p>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>• Validez del presupuesto: 30 días calendario</li>
                <li>• Pago inicial: 30% para iniciar obra</li>
                <li>• Pago intermedio: 40% con avance del 50%</li>
                <li>• Pago final: 30% con finalización y validación</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Client View Button */}
          <button
            onClick={() => navigate(`/budgets/${budget.id}/client-view`)}
            className="w-full btn-secondary flex items-center justify-center gap-2"
          >
            <Eye size={18} />
            Ver como Cliente
          </button>

          {/* Actions */}
          <div className="card p-6 space-y-3">
            <h3 className="font-semibold text-gray-900 mb-4">Acciones</h3>
            <button className="w-full btn-primary flex items-center justify-center gap-2">
              <Send size={18} />
              Enviar Cliente
            </button>
            <button className="w-full btn-secondary flex items-center justify-center gap-2">
              <Download size={18} />
              Descargar PDF
            </button>
          </div>

          {/* Info */}
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Información</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-600">Estado</p>
                <p className="font-semibold text-gray-900 mt-1">
                  {budget.status === 'aceptado' ? 'Aceptado' :
                   budget.status === 'enviado' ? 'Enviado' :
                   'En Proceso'}
                </p>
              </div>
              <div>
                <p className="text-gray-600">Total</p>
                <p className="font-bold text-lg text-blue-600 mt-1">
                  ${budget.total.toLocaleString()} {budget.currency}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

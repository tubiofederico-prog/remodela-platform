import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Download, MessageSquare, Edit } from 'lucide-react'
import { mockBudgets, mockProjects } from '../data/mockData'

export default function BudgetClientView() {
  const { id } = useParams()
  const [showModificationForm, setShowModificationForm] = useState(false)
  const budget = mockBudgets.find(b => b.id === parseInt(id))
  const project = mockProjects.find(p => p.id === budget.projectId)

  if (!budget || !project) return null

  const subtotal = budget.items.reduce((sum, item) => sum + item.total, 0)
  const tax = subtotal * 0.16
  const total = subtotal + tax

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-6 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900">Mi Presupuesto</h1>
            <p className="text-gray-600 mt-2">Proyecto: {project.name}</p>
            <p className="text-sm text-gray-500 mt-1">Referencia: #{budget.id}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-6 py-12 space-y-8">
        {/* Project Overview */}
        <div className="card p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Resumen del Proyecto</h2>

          {project.initialPhotos.length > 0 && (
            <img
              src={project.initialPhotos[0]}
              alt={project.name}
              className="w-full h-64 object-cover rounded-lg mb-6"
            />
          )}

          <div className="grid grid-cols-2 gap-6">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600">Tipo de Proyecto</p>
              <p className="text-lg font-bold text-gray-900 mt-1 capitalize">{project.type}</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600">Ambientes</p>
              <p className="text-lg font-bold text-gray-900 mt-1">{project.environments}</p>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg col-span-2">
              <p className="text-sm text-gray-600">Descripción del Trabajo</p>
              <p className="text-gray-700 mt-2">
                Remodelación completa de {project.environments}. Incluye remuestra, instalaciones y acabados finales con materialidades premium.
              </p>
            </div>
          </div>
        </div>

        {/* Budget Details */}
        <div className="card p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Detalle del Presupuesto</h2>

          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead className="border-b-2 border-gray-900 bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Concepto</th>
                  <th className="px-4 py-3 text-right font-semibold text-gray-900">Cantidad</th>
                  <th className="px-4 py-3 text-right font-semibold text-gray-900">Precio Unit.</th>
                  <th className="px-4 py-3 text-right font-semibold text-gray-900">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {budget.items.map((item, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-3 text-gray-900 font-medium">{item.concept}</td>
                    <td className="px-4 py-3 text-right text-gray-600">{item.quantity} {item.unit}</td>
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

          {/* Total */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-lg border-2 border-blue-200">
            <div className="flex justify-between items-center mb-3">
              <span className="text-gray-700">Subtotal</span>
              <span className="text-gray-900 font-semibold">${subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-blue-200">
              <span className="text-gray-700">IVA (16%)</span>
              <span className="text-gray-900 font-semibold">${Math.round(tax).toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-gray-900">TOTAL A PAGAR</span>
              <span className="text-3xl font-bold text-blue-600">
                ${total.toLocaleString('en-US', { maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </div>

        {/* Conditions */}
        <div className="card p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Condiciones Principales</h2>
          <div className="space-y-3 text-sm text-gray-700">
            <div className="flex gap-3">
              <span className="text-blue-600 font-bold">✓</span>
              <p><span className="font-semibold">Validez:</span> Este presupuesto tiene validez de 30 días</p>
            </div>
            <div className="flex gap-3">
              <span className="text-blue-600 font-bold">✓</span>
              <p><span className="font-semibold">Inicio:</span> Proyecto inicia 5 días después de la aceptación</p>
            </div>
            <div className="flex gap-3">
              <span className="text-blue-600 font-bold">✓</span>
              <p><span className="font-semibold">Duración:</span> Aproximadamente 30-45 días según envergadura</p>
            </div>
            <div className="flex gap-3">
              <span className="text-blue-600 font-bold">✓</span>
              <p><span className="font-semibold">Forma de pago:</span> 30% inicial, 40% en obra, 30% al finalizar</p>
            </div>
          </div>
        </div>

        {/* Client Actions */}
        <div className="card p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">¿Qué deseas hacer?</h2>

          <div className="space-y-4">
            <button className="w-full py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-lg hover:shadow-lg transition-all text-lg">
              ✓ ACEPTAR PRESUPUESTO
            </button>

            <button
              onClick={() => setShowModificationForm(true)}
              className="w-full py-4 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
            >
              <Edit size={20} />
              Solicitar Modificación
            </button>

            <button className="w-full py-4 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
              <Download size={20} />
              Descargar PDF
            </button>

            <button className="w-full py-4 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
              <MessageSquare size={20} />
              Contactar al Equipo
            </button>
          </div>
        </div>

        {/* Modification Form */}
        {showModificationForm && (
          <div className="card p-8 bg-orange-50 border-2 border-orange-200">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Solicitar Modificación</h2>
            <textarea
              placeholder="Describe qué cambios solicitarías al presupuesto..."
              className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent mb-4"
              rows="4"
            />
            <div className="flex gap-3">
              <button className="flex-1 py-2 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600">
                Enviar Solicitud
              </button>
              <button
                onClick={() => setShowModificationForm(false)}
                className="flex-1 py-2 bg-white text-gray-900 font-semibold rounded-lg border border-gray-300 hover:bg-gray-50"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center text-sm text-gray-600 pb-8">
          <p>¿Tienes preguntas? Contáctanos en +58 412 123 4567 o soporte@remodela.com</p>
        </div>
      </div>
    </div>
  )
}

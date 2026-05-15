import { useState } from 'react'
import { Search, Plus, Filter } from 'lucide-react'
import Badge from '../components/Badge'
import { mockLeads } from '../data/mockData'

export default function LeadsList({ onNavigate }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const statuses = [
    { id: 'all', label: 'Todos' },
    { id: 'nuevo', label: 'Nuevo' },
    { id: 'contactado', label: 'Contactado' },
    { id: 'cita_agendada', label: 'Cita Agendada' },
    { id: 'visita_realizada', label: 'Visita Realizada' },
    { id: 'presupuesto_enviado', label: 'Presupuesto Enviado' },
    { id: 'aceptado', label: 'Aceptado' }
  ]

  const filteredLeads = mockLeads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.phone.includes(searchTerm)
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestión de Leads</h2>
          <p className="text-sm text-gray-600 mt-1">{filteredLeads.length} leads encontrados</p>
        </div>
        <button
          onClick={() => onNavigate('lead-detail', { leadId: null })}
          className="btn-primary flex items-center gap-2 w-fit"
        >
          <Plus size={18} />
          Nuevo Lead
        </button>
      </div>

      {/* Filters */}
      <div className="card p-4 space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={18} className="text-gray-600" />
          <h3 className="font-semibold text-gray-900">Filtros</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Buscar</label>
            <div className="relative">
              <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
              <input
                type="text"
                placeholder="Nombre, email, teléfono..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Estado</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {statuses.map(status => (
                <option key={status.id} value={status.id}>{status.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Leads Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left font-semibold text-gray-700">Cliente</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700">Contacto</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700">Ciudad</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700">Tipo</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700">Origen</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700">Estado</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700">Gestor</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredLeads.map(lead => (
                <tr key={lead.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">{lead.name}</p>
                    <p className="text-xs text-gray-500">{lead.franchise}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-600">{lead.email}</p>
                    <p className="text-xs text-gray-500">{lead.phone}</p>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{lead.city}</td>
                  <td className="px-6 py-4 text-gray-600">
                    <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                      {lead.type === 'vivienda' ? 'Vivienda' :
                       lead.type === 'oficina' ? 'Oficina' :
                       lead.type === 'local_comercial' ? 'Local Comercial' :
                       'Apartamento'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{lead.origin}</td>
                  <td className="px-6 py-4">
                    <Badge status={lead.status} />
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-xs">{lead.commercialManager}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => onNavigate('lead-detail', { leadId: lead.id })}
                      className="text-blue-600 hover:text-blue-700 font-medium text-xs"
                    >
                      Ver →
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

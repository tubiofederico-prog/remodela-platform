import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Plus, Filter } from 'lucide-react'
import Badge from '../components/Badge'
import { mockLeads } from '../data/mockData'

export default function LeadsList() {
  const navigate = useNavigate()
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
          <h2 className="text-3xl font-bold text-slate-900">Gestión de Leads</h2>
          <p className="text-slate-600 mt-1">{filteredLeads.length} leads encontrados de {mockLeads.length} totales</p>
        </div>
        <button
          onClick={() => navigate('/leads/new')}
          className="btn-primary flex items-center gap-2 w-fit shadow-lg"
        >
          <Plus size={18} />
          Nuevo Lead
        </button>
      </div>

      {/* Filters Card */}
      <div className="card-elevated p-6 space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-2 bg-sky-50 rounded-lg">
            <Filter size={18} className="text-sky-600" />
          </div>
          <h3 className="font-semibold text-slate-900">Filtros Avanzados</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Buscar Cliente</label>
            <div className="relative">
              <Search size={18} className="absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                placeholder="Nombre, email, teléfono..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Estado del Lead</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field"
            >
              {statuses.map(status => (
                <option key={status.id} value={status.id}>{status.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Leads Table */}
      <div className="card-elevated overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/50">
              <tr>
                <th className="px-6 py-4 text-left font-semibold text-slate-700">Cliente</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-700">Contacto</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-700">Ciudad</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-700">Tipo</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-700">Origen</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-700">Estado</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-700">Gestor</th>
                <th className="px-6 py-4 text-center font-semibold text-slate-700">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredLeads.map(lead => (
                <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-slate-900">{lead.name}</p>
                    <p className="text-xs text-slate-500 mt-1">{lead.franchise}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-slate-600">{lead.email}</p>
                    <p className="text-xs text-slate-500">{lead.phone}</p>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{lead.city}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-sky-50 text-sky-700 rounded-full text-xs font-semibold border border-sky-200">
                      {lead.type === 'vivienda' ? 'Vivienda' :
                       lead.type === 'oficina' ? 'Oficina' :
                       lead.type === 'local_comercial' ? 'Local Comercial' :
                       'Apartamento'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{lead.origin}</td>
                  <td className="px-6 py-4">
                    <Badge status={lead.status} />
                  </td>
                  <td className="px-6 py-4 text-slate-600 text-xs font-medium">{lead.commercialManager}</td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => navigate(`/leads/${lead.id}`)}
                      className="text-sky-600 hover:text-sky-700 hover:bg-sky-50 font-semibold text-xs px-3 py-1 rounded transition-colors"
                    >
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

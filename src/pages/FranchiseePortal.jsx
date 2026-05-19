import { useNavigate } from 'react-router-dom'
import { Calendar, FileText, Users, TrendingUp, AlertCircle } from 'lucide-react'
import Badge from '../components/Badge'
import { mockLeads, mockAppointments, mockProjects } from '../data/mockData'

export default function FranchiseePortal() {
  const navigate = useNavigate()
  // Filter for specific franchise
  const franchiseLeads = mockLeads.filter(l => l.franchise === 'REMODELA Caracas')
  const franchiseAppointments = mockAppointments.filter(a => a.commercialManager === 'María González')
  const franchiseProjects = mockProjects.filter(p => p.franchise === 'REMODELA Caracas')

  const stats = {
    leadsAssigned: franchiseLeads.length,
    pendingAppointments: franchiseAppointments.filter(a => a.status === 'confirmada').length,
    activeProjects: franchiseProjects.filter(p => p.status === 'en_ejecucion').length,
    conversionRate: franchiseLeads.length > 0 ? Math.round((franchiseProjects.length / franchiseLeads.length) * 100) : 0
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Panel del Franquiciado</h2>
        <p className="text-sm text-gray-600 mt-1">REMODELA Caracas - Operación de María González</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-600 uppercase font-semibold">Leads Asignados</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.leadsAssigned}</p>
            </div>
            <Users size={32} className="text-blue-600 opacity-20" />
          </div>
        </div>

        <div className="card p-6 border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-600 uppercase font-semibold">Citas Pendientes</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.pendingAppointments}</p>
            </div>
            <Calendar size={32} className="text-orange-600 opacity-20" />
          </div>
        </div>

        <div className="card p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-600 uppercase font-semibold">Proyectos Activos</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.activeProjects}</p>
            </div>
            <FileText size={32} className="text-green-600 opacity-20" />
          </div>
        </div>

        <div className="card p-6 border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-600 uppercase font-semibold">Tasa de Conversión</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.conversionRate}%</p>
            </div>
            <TrendingUp size={32} className="text-purple-600 opacity-20" />
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leads */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Leads Asignados</h3>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Ver todos →</button>
            </div>

            <div className="divide-y divide-gray-200">
              {franchiseLeads.map(lead => (
                <div key={lead.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900">{lead.name}</h4>
                      <p className="text-xs text-gray-600 mt-1">{lead.email} • {lead.phone}</p>
                    </div>
                    <Badge status={lead.status} />
                  </div>
                  <p className="text-xs text-gray-600 mt-2">
                    {lead.type === 'vivienda' ? 'Vivienda' :
                     lead.type === 'oficina' ? 'Oficina' :
                     'Local Comercial'} • {lead.city} • Origen: {lead.origin}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
            <div className="space-y-3">
              <button
                onClick={() => navigate('/appointments')}
                className="w-full py-2 px-4 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium text-sm"
              >
                Ver Citas del Día
              </button>
              <button
                onClick={() => navigate('/leads')}
                className="w-full py-2 px-4 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors font-medium text-sm"
              >
                Gestionar Leads
              </button>
              <button
                onClick={() => navigate('/projects')}
                className="w-full py-2 px-4 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 transition-colors font-medium text-sm"
              >
                Mis Proyectos
              </button>
            </div>
          </div>

          {/* Performance Alert */}
          <div className="card p-6 border-l-4 border-yellow-500 bg-yellow-50">
            <div className="flex items-start gap-3">
              <AlertCircle size={20} className="text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-yellow-900 mb-2">Meta de Conversión</h4>
                <p className="text-sm text-yellow-800 mb-3">
                  Tu tasa de conversión es {stats.conversionRate}%. Meta: 25%
                </p>
                <div className="w-full h-2 bg-yellow-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-600"
                    style={{ width: `${Math.min(stats.conversionRate, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Appointments */}
      <div className="card">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Próximas Citas</h3>
        </div>

        <div className="divide-y divide-gray-200">
          {franchiseAppointments.slice(0, 3).map(apt => (
            <div key={apt.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-gray-900">{apt.clientName}</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    <Calendar size={16} className="inline mr-1" />
                    {apt.date} • {apt.time}
                  </p>
                </div>
                <Badge status={apt.status} />
              </div>
              <p className="text-sm text-gray-600 mb-3">
                <span className="font-semibold">{apt.type === 'showroom' ? 'Showroom' : 'En Inmueble'}:</span> {apt.location}
              </p>
              <p className="text-xs text-gray-600 bg-gray-50 p-2 rounded">{apt.notes}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Active Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {franchiseProjects.filter(p => p.status === 'en_ejecucion').map(project => (
          <div key={project.id} className="card p-6">
            <h4 className="font-semibold text-gray-900 mb-3">{project.name}</h4>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-600">Cliente</p>
                <p className="font-semibold text-gray-900">{project.clientName}</p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">Avance</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                  <span className="font-bold text-gray-900">{project.progress}%</span>
                </div>
              </div>
              <div>
                <p className="text-gray-600">Presupuesto</p>
                <p className="font-bold text-lg text-blue-600">${project.budget}</p>
              </div>
            </div>
            <button className="w-full mt-4 py-2 px-4 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium text-sm">
              Ver Detalles
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

import { Users, TrendingUp, Calendar, FileText, CheckCircle, Hammer, AlertCircle } from 'lucide-react'
import StatCard from '../components/StatCard'
import ConversionChart from '../components/ConversionChart'
import Badge from '../components/Badge'
import { mockLeads, mockProjects, mockBudgets, mockAppointments } from '../data/mockData'

export default function Dashboard({ onNavigate }) {
  const stats = {
    totalLeads: mockLeads.length,
    activeOpportunities: mockLeads.filter(l => ['contactado', 'cita_agendada', 'visita_realizada'].includes(l.status)).length,
    scheduledAppointments: mockAppointments.filter(a => a.status === 'confirmada').length,
    sentBudgets: mockBudgets.length,
    acceptedBudgets: mockBudgets.filter(b => b.status === 'aceptado').length,
    runningProjects: mockProjects.filter(p => p.status === 'en_ejecucion').length,
    completedProjects: mockProjects.filter(p => p.status === 'finalizado').length
  }

  const alerts = [
    { id: 1, message: 'REMODELA Caracas: Bajo desempeño en conversión', level: 'warning', franchise: 'REMODELA Caracas' },
    { id: 2, message: 'Presupuesto pendiente de respuesta hace 5 días', level: 'info', franchise: 'REMODELA Valencia' },
    { id: 3, message: 'Franquiciado fuera del proceso: Lead sin cita agendada', level: 'danger', franchise: 'REMODELA Maracaibo' }
  ]

  const recentLeads = mockLeads.slice(0, 5).map(lead => ({
    ...lead,
    statusLabel: lead.status
  }))

  return (
    <div className="p-6 space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Users}
          label="Leads Totales"
          value={stats.totalLeads}
          subtext="Este mes"
          color="blue"
        />
        <StatCard
          icon={TrendingUp}
          label="Oportunidades Activas"
          value={stats.activeOpportunities}
          subtext={`${Math.round(stats.activeOpportunities/stats.totalLeads*100)}% de conversión`}
          color="purple"
        />
        <StatCard
          icon={Calendar}
          label="Citas Confirmadas"
          value={stats.scheduledAppointments}
          subtext="Esta semana"
          color="orange"
        />
        <StatCard
          icon={FileText}
          label="Presupuestos Enviados"
          value={stats.sentBudgets}
          subtext={`${stats.acceptedBudgets} aceptados`}
          color="green"
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          icon={CheckCircle}
          label="Presupuestos Aceptados"
          value={stats.acceptedBudgets}
          color="green"
        />
        <StatCard
          icon={Hammer}
          label="Proyectos en Ejecución"
          value={stats.runningProjects}
          color="blue"
        />
        <StatCard
          icon={TrendingUp}
          label="Proyectos Finalizados"
          value={stats.completedProjects}
          color="green"
        />
      </div>

      {/* Alerts and Conversion Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Alerts */}
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle size={20} className="text-orange-500" />
            <h3 className="text-lg font-semibold text-gray-900">Alertas del Sistema</h3>
          </div>
          <div className="space-y-3">
            {alerts.map(alert => (
              <div key={alert.id} className={`p-3 rounded-lg border-l-4 ${
                alert.level === 'danger' ? 'bg-red-50 border-red-500' :
                alert.level === 'warning' ? 'bg-yellow-50 border-yellow-500' :
                'bg-blue-50 border-blue-500'
              }`}>
                <p className="text-xs font-semibold text-gray-600 mb-1">{alert.franchise}</p>
                <p className="text-sm text-gray-700">{alert.message}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Conversion Chart */}
        <div className="lg:col-span-2">
          <ConversionChart />
        </div>
      </div>

      {/* Recent Leads */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Últimos Leads</h3>
          <button
            onClick={() => onNavigate('leads')}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Ver todos →
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Cliente</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Ciudad</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Origen</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Estado</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Fecha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentLeads.map(lead => (
                <tr key={lead.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => onNavigate('lead-detail', { leadId: lead.id })}>
                  <td className="px-4 py-3 font-medium text-gray-900">{lead.name}</td>
                  <td className="px-4 py-3 text-gray-600">{lead.city}</td>
                  <td className="px-4 py-3 text-gray-600">{lead.origin}</td>
                  <td className="px-4 py-3">
                    <Badge status={lead.status} />
                  </td>
                  <td className="px-4 py-3 text-gray-600">{lead.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

import { useNavigate } from 'react-router-dom'
import { Users, TrendingUp, Calendar, FileText, CheckCircle, Hammer, AlertCircle, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import StatCard from '../components/StatCard'
import ConversionChart from '../components/ConversionChart'
import Badge from '../components/Badge'
import { mockLeads, mockProjects, mockBudgets, mockAppointments } from '../data/mockData'

export default function Dashboard() {
  const navigate = useNavigate()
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

  const conversionRate = Math.round(stats.activeOpportunities/stats.totalLeads*100)
  const acceptanceRate = stats.sentBudgets > 0 ? Math.round(stats.acceptedBudgets/stats.sentBudgets*100) : 0

  return (
    <div className="p-6 space-y-8">
      {/* Welcome Section */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Bienvenido de vuelta</h2>
          <p className="text-slate-600 mt-1">Aquí está tu resumen de hoy</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-600">Última actualización</p>
          <p className="text-xs text-slate-500">Hace 2 minutos</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Users}
          label="Leads Totales"
          value={stats.totalLeads}
          subtext="Este mes"
          color="blue"
          trend={12}
        />
        <StatCard
          icon={TrendingUp}
          label="Oportunidades Activas"
          value={stats.activeOpportunities}
          subtext={`${conversionRate}% tasa de conversión`}
          color="purple"
          trend={8}
        />
        <StatCard
          icon={Calendar}
          label="Citas Confirmadas"
          value={stats.scheduledAppointments}
          subtext="Esta semana"
          color="orange"
          trend={-3}
        />
        <StatCard
          icon={FileText}
          label="Presupuestos"
          value={stats.sentBudgets}
          subtext={`${acceptanceRate}% tasa de aceptación`}
          color="green"
          trend={15}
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
          label="En Ejecución"
          value={stats.runningProjects}
          color="blue"
        />
        <StatCard
          icon={TrendingUp}
          label="Finalizados"
          value={stats.completedProjects}
          color="green"
        />
      </div>

      {/* Alerts and Conversion Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Alerts */}
        <div className="card-elevated p-6">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-red-50 rounded-lg">
              <AlertCircle size={20} className="text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">Alertas Críticas</h3>
          </div>
          <div className="space-y-3">
            {alerts.map(alert => (
              <div key={alert.id} className={`p-3 rounded-lg border-l-4 backdrop-blur-sm transition-all ${
                alert.level === 'danger' ? 'bg-red-50/80 border-red-500 hover:bg-red-100/80' :
                alert.level === 'warning' ? 'bg-amber-50/80 border-amber-500 hover:bg-amber-100/80' :
                'bg-sky-50/80 border-sky-500 hover:bg-sky-100/80'
              }`}>
                <p className="text-xs font-bold text-slate-900 mb-1">{alert.franchise}</p>
                <p className="text-sm text-slate-700">{alert.message}</p>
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
      <div className="card-elevated">
        <div className="p-6 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Últimos Leads</h3>
          <button
            onClick={() => navigate('/leads')}
            className="text-sm text-sky-600 hover:text-sky-700 font-semibold flex items-center gap-1 group"
          >
            Ver todos
            <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/50">
              <tr>
                <th className="px-6 py-4 text-left font-semibold text-slate-700">Cliente</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-700">Contacto</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-700">Ciudad</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-700">Origen</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-700">Estado</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-700">Fecha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {recentLeads.map(lead => (
                <tr key={lead.id} className="hover:bg-slate-50/50 cursor-pointer transition-colors" onClick={() => navigate(`/leads/${lead.id}`)}>
                  <td className="px-6 py-4 font-medium text-slate-900">{lead.name}</td>
                  <td className="px-6 py-4 text-slate-600 text-xs">{lead.email}</td>
                  <td className="px-6 py-4 text-slate-600">{lead.city}</td>
                  <td className="px-6 py-4 text-slate-600">{lead.origin}</td>
                  <td className="px-6 py-4">
                    <Badge status={lead.status} />
                  </td>
                  <td className="px-6 py-4 text-slate-600">{lead.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

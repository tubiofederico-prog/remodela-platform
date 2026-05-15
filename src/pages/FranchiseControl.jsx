import { AlertCircle, TrendingUp } from 'lucide-react'
import Badge from '../components/Badge'
import { mockFranchises } from '../data/mockData'

export default function FranchiseControl({ onNavigate }) {
  const getPerformanceColor = (performance) => {
    if (performance < 50) return 'bg-red-50 border-red-200'
    if (performance < 75) return 'bg-yellow-50 border-yellow-200'
    return 'bg-green-50 border-green-200'
  }

  const getPerformanceBadgeColor = (performance) => {
    if (performance < 50) return 'text-red-700'
    if (performance < 75) return 'text-yellow-700'
    return 'text-green-700'
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Control de Franquicias</h2>
        <p className="text-sm text-gray-600 mt-1">Monitor de desempeño y cumplimiento del proceso comercial</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <p className="text-xs text-gray-600 uppercase font-semibold">Franquicias Activas</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{mockFranchises.length}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-gray-600 uppercase font-semibold">Desempeño Promedio</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {Math.round(mockFranchises.reduce((sum, f) => sum + f.performance, 0) / mockFranchises.length)}%
          </p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-gray-600 uppercase font-semibold">Alertas Activas</p>
          <p className="text-3xl font-bold text-orange-600 mt-2">
            {mockFranchises.reduce((sum, f) => sum + f.alerts, 0)}
          </p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-gray-600 uppercase font-semibold">Presupuestos Aceptados</p>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {mockFranchises.reduce((sum, f) => sum + f.budgetsAccepted, 0)}
          </p>
        </div>
      </div>

      {/* Franchises Grid */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Estado de Franquicias</h3>
        {mockFranchises.map(franchise => (
          <div key={franchise.id} className={`card p-6 border-2 cursor-pointer hover:shadow-lg transition-shadow ${getPerformanceColor(franchise.performance)}`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Main Info */}
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{franchise.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{franchise.owner}</p>
                  </div>
                  {franchise.alerts > 0 && (
                    <div className="flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-semibold">
                      <AlertCircle size={14} />
                      {franchise.alerts}
                    </div>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-3">
                  <span className="font-semibold">Ciudad:</span> {franchise.city}
                </p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-white rounded-lg">
                  <p className="text-xs text-gray-600">Leads Recibidos</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{franchise.leadsReceived}</p>
                </div>
                <div className="p-3 bg-white rounded-lg">
                  <p className="text-xs text-gray-600">Proyectos Creados</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{franchise.projectsCreated}</p>
                </div>
                <div className="p-3 bg-white rounded-lg">
                  <p className="text-xs text-gray-600">Presupuestos Enviados</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{franchise.budgetsSent}</p>
                </div>
                <div className="p-3 bg-white rounded-lg">
                  <p className="text-xs text-gray-600">Aceptados</p>
                  <p className="text-2xl font-bold text-green-600 mt-1">{franchise.budgetsAccepted}</p>
                </div>
              </div>

              {/* Performance */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs font-semibold text-gray-600 uppercase">Cumplimiento</p>
                    <p className={`text-3xl font-bold mt-1 ${getPerformanceBadgeColor(franchise.performance)}`}>
                      {franchise.performance}%
                    </p>
                  </div>
                  <TrendingUp
                    size={32}
                    className={
                      franchise.performance >= 85 ? 'text-green-600' :
                      franchise.performance >= 70 ? 'text-yellow-600' :
                      'text-red-600'
                    }
                  />
                </div>

                {/* Performance Bar */}
                <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${
                      franchise.performance >= 85 ? 'bg-green-500' :
                      franchise.performance >= 70 ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}
                    style={{ width: `${franchise.performance}%` }}
                  />
                </div>

                <p className="text-xs text-gray-600 mt-2">
                  Última actividad: {franchise.lastActivity}
                </p>
              </div>
            </div>

            {/* Alerts */}
            {franchise.alerts > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                  <AlertCircle size={18} className="text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-red-800">Operación fuera del flujo detectada</p>
                    <p className="text-xs text-red-700 mt-1">
                      {franchise.alerts === 1
                        ? 'Se detectó 1 lead sin cita agendada tras 5 días'
                        : `Se detectaron ${franchise.alerts} irregularidades en el proceso comercial`}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Risk Summary */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumen de Riesgos</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 border border-red-200 bg-red-50 rounded-lg">
            <span className="text-sm font-medium text-gray-900">Franquicias con bajo desempeño (&lt;70%)</span>
            <span className="text-lg font-bold text-red-600">
              {mockFranchises.filter(f => f.performance < 70).length}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 border border-yellow-200 bg-yellow-50 rounded-lg">
            <span className="text-sm font-medium text-gray-900">Franquicias con alertas activas</span>
            <span className="text-lg font-bold text-yellow-600">
              {mockFranchises.filter(f => f.alerts > 0).length}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 border border-green-200 bg-green-50 rounded-lg">
            <span className="text-sm font-medium text-gray-900">Franquicias cumpliendo proceso</span>
            <span className="text-lg font-bold text-green-600">
              {mockFranchises.filter(f => f.performance >= 85 && f.alerts === 0).length}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

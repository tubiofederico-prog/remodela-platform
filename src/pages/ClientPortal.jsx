import { useNavigate } from 'react-router-dom'
import { Eye, Download, MessageSquare, CheckCircle } from 'lucide-react'
import Badge from '../components/Badge'
import { mockProjects, mockBudgets } from '../data/mockData'

export default function ClientPortal() {
  const navigate = useNavigate()
  const clientProjects = mockProjects

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Portal del Cliente</h2>
        <p className="text-sm text-gray-600 mt-1">Gestiona tus proyectos de remodelación</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card p-4 bg-blue-50 border-blue-200">
          <p className="text-sm text-gray-600">Proyectos Activos</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">{clientProjects.length}</p>
        </div>
        <div className="card p-4 bg-green-50 border-green-200">
          <p className="text-sm text-gray-600">Presupuestos Aceptados</p>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {mockBudgets.filter(b => b.status === 'aceptado').length}
          </p>
        </div>
        <div className="card p-4 bg-orange-50 border-orange-200">
          <p className="text-sm text-gray-600">En Ejecución</p>
          <p className="text-3xl font-bold text-orange-600 mt-2">
            {clientProjects.filter(p => p.status === 'en_ejecucion').length}
          </p>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Mis Proyectos</h3>
        {clientProjects.map(project => (
          <div key={project.id} className="card p-6 hover:shadow-lg transition-shadow">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              {/* Project Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">Cliente: {project.clientName}</p>
                  </div>
                  <Badge status={project.status} />
                </div>

                <p className="text-sm text-gray-600 mt-3">
                  <span className="font-semibold">Presupuesto:</span> ${project.budget.toLocaleString()}
                </p>

                {/* Progress Bar */}
                {project.progress > 0 && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-gray-600">Avance</span>
                      <span className="text-sm font-bold text-gray-900">{project.progress}%</span>
                    </div>
                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${
                          project.progress < 33 ? 'bg-red-500' :
                          project.progress < 66 ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-2 flex-wrap md:flex-col md:gap-2 md:min-w-max">
                <button
                  onClick={() => navigate(`/projects/${project.id}`)}
                  className="flex-1 md:flex-none px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium text-sm flex items-center justify-center gap-2"
                >
                  <Eye size={16} />
                  Ver Detalles
                </button>
                <button className="flex-1 md:flex-none px-4 py-2 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm flex items-center justify-center gap-2">
                  <Download size={16} />
                  Documentos
                </button>
                <button className="flex-1 md:flex-none px-4 py-2 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm flex items-center justify-center gap-2">
                  <MessageSquare size={16} />
                  Contactar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Help Section */}
      <div className="card p-6 bg-blue-50 border-blue-200">
        <h3 className="font-semibold text-gray-900 mb-3">¿Necesitas Ayuda?</h3>
        <p className="text-sm text-gray-700 mb-4">
          Nuestro equipo está disponible para responder cualquier pregunta sobre tu proyecto.
        </p>
        <div className="flex gap-3 flex-wrap">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-sm">
            Llamar al Equipo
          </button>
          <button className="px-4 py-2 bg-white text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 font-medium text-sm">
            Enviar Mensaje
          </button>
        </div>
      </div>
    </div>
  )
}

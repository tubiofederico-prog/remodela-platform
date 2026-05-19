import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, TrendingUp } from 'lucide-react'
import Badge from '../components/Badge'
import { mockProjects } from '../data/mockData'

export default function ProjectsList() {
  const navigate = useNavigate()
  const [statusFilter, setStatusFilter] = useState('all')

  const statuses = [
    { id: 'all', label: 'Todos' },
    { id: 'relevamiento_inicial', label: 'Relevamiento Inicial' },
    { id: 'diseno_conceptual', label: 'Diseño Conceptual' },
    { id: 'presupuesto_aceptado', label: 'Presupuesto Aceptado' },
    { id: 'en_ejecucion', label: 'En Ejecución' },
    { id: 'finalizado', label: 'Finalizado' }
  ]

  const filteredProjects = statusFilter === 'all'
    ? mockProjects
    : mockProjects.filter(p => p.status === statusFilter)

  const getProgressColor = (progress) => {
    if (progress < 33) return 'bg-red-500'
    if (progress < 66) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Proyectos</h2>
          <p className="text-sm text-gray-600 mt-1">{filteredProjects.length} proyectos</p>
        </div>
        <button
          onClick={() => navigate('/projects/new')}
          className="btn-primary flex items-center gap-2 w-fit"
        >
          <Plus size={18} />
          Nuevo Proyecto
        </button>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          {statuses.map(status => (
            <option key={status.id} value={status.id}>{status.label}</option>
          ))}
        </select>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map(project => (
          <div key={project.id} className="card p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate(`/projects/${project.id}`)}>
            {/* Header */}
            <div className="mb-4">
              <h3 className="font-semibold text-gray-900 line-clamp-2">{project.name}</h3>
              <p className="text-xs text-gray-600 mt-1">{project.clientName}</p>
            </div>

            {/* Image */}
            {project.initialPhotos.length > 0 && (
              <img
                src={project.initialPhotos[0]}
                alt={project.name}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
            )}

            {/* Status and Type */}
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge status={project.status} />
              <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">
                {project.type === 'cocina' ? 'Cocina' :
                 project.type === 'baño' ? 'Baño' :
                 project.type === 'oficina' ? 'Oficina' :
                 'Comercial'}
              </span>
            </div>

            {/* Budget */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-gray-600">Presupuesto</span>
              <span className="font-bold text-gray-900">${project.budget.toLocaleString()}</span>
            </div>

            <hr className="my-4" />

            {/* Progress */}
            {project.progress > 0 && (
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-gray-600 flex items-center gap-1">
                    <TrendingUp size={14} />
                    Avance
                  </span>
                  <span className="text-sm font-bold text-gray-900">{project.progress}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getProgressColor(project.progress)} transition-all`}
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Details */}
            <div className="text-xs text-gray-600 space-y-1">
              <p><span className="font-semibold">Franquicia:</span> {project.franchise}</p>
              <p><span className="font-semibold">Ambientes:</span> {project.environments}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

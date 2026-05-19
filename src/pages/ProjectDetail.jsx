import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Calendar, DollarSign, Users, MapPin, Image as ImageIcon, FileText, MessageSquare } from 'lucide-react'
import Badge from '../components/Badge'
import { mockProjects, mockProgressUpdates, mockModifications } from '../data/mockData'

export default function ProjectDetail() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState('general')
  const project = mockProjects.find(p => p.id === parseInt(id))

  if (!project) {
    return (
      <div className="p-6">
        <button
          onClick={() => navigate('/projects')}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft size={18} />
          Volver a Proyectos
        </button>
        <div className="card p-6 text-center">
          <p className="text-gray-600">Proyecto no encontrado</p>
        </div>
      </div>
    )
  }

  const relatedUpdates = mockProgressUpdates.filter(u => u.projectId === project.id)
  const relatedModifications = mockModifications.filter(m => m.projectId === project.id)

  const getProgressColor = (progress) => {
    if (progress < 33) return 'bg-red-500'
    if (progress < 66) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <button
        onClick={() => navigate('/projects')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4"
      >
        <ArrowLeft size={18} />
        Volver a Proyectos
      </button>

      {/* Main Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card p-6 mb-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">{project.name}</h2>
                <p className="text-gray-600 mt-1">{project.clientName}</p>
              </div>
              <Badge status={project.status} />
            </div>

            {/* Images */}
            {project.initialPhotos.length > 0 && (
              <div className="grid grid-cols-2 gap-4 mb-6">
                {project.initialPhotos.map((photo, idx) => (
                  <img
                    key={idx}
                    src={photo}
                    alt={`Foto ${idx + 1}`}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                ))}
              </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-xs text-gray-600">Presupuesto</p>
                <p className="text-lg font-bold text-gray-900 mt-1">${project.budget}</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-xs text-gray-600">Avance</p>
                <p className="text-lg font-bold text-gray-900 mt-1">{project.progress}%</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <p className="text-xs text-gray-600">Tipo</p>
                <p className="text-lg font-bold text-gray-900 mt-1 capitalize">{project.type}</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-xs text-gray-600">Ambientes</p>
                <p className="text-sm font-bold text-gray-900 mt-1">{project.environments.split(',').length}</p>
              </div>
            </div>

            {/* Progress Bar */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-gray-900">Progreso del Proyecto</span>
                <span className="text-sm font-bold text-gray-900">{project.progress}%</span>
              </div>
              <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${getProgressColor(project.progress)} transition-all`}
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="card">
            <div className="flex border-b border-gray-200">
              {[
                { id: 'general', label: 'General' },
                { id: 'progress', label: 'Avances' },
                { id: 'modifications', label: 'Modificaciones' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 px-6 py-4 font-medium text-sm transition-colors border-b-2 ${
                    activeTab === tab.id
                      ? 'text-blue-600 border-blue-600'
                      : 'text-gray-600 border-transparent hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-6">
              {activeTab === 'general' && (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-gray-600 uppercase">Detalles del Proyecto</p>
                    <div className="grid grid-cols-2 gap-4 mt-3">
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600">Franquicia</p>
                        <p className="font-semibold text-gray-900">{project.franchise}</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600">Ambientes</p>
                        <p className="font-semibold text-gray-900">{project.environments}</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600">Inicio</p>
                        <p className="font-semibold text-gray-900">{project.startDate || 'No iniciado'}</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600">Fin Estimado</p>
                        <p className="font-semibold text-gray-900">{project.estimatedEnd || 'N/A'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'progress' && (
                <div className="space-y-4">
                  {relatedUpdates.length > 0 ? (
                    relatedUpdates.map(update => (
                      <div key={update.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-semibold text-gray-900">{update.stage}</h4>
                          {update.completed && (
                            <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded">
                              Completado
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{update.notes}</p>
                        {update.photos.length > 0 && (
                          <img
                            src={update.photos[0]}
                            alt={update.stage}
                            className="w-full h-32 object-cover rounded-lg"
                          />
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-600">Sin actualizaciones de progreso</p>
                  )}
                </div>
              )}

              {activeTab === 'modifications' && (
                <div className="space-y-4">
                  {relatedModifications.length > 0 ? (
                    relatedModifications.map(mod => (
                      <div key={mod.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-semibold text-gray-900">{mod.description}</h4>
                          <Badge status={mod.status} />
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600">Impacto en Costo</p>
                            <p className="font-bold text-gray-900">${mod.costImpact}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Impacto en Plazo</p>
                            <p className="font-bold text-gray-900">+{mod.timeImpact} días</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Solicitado por</p>
                            <p className="font-bold text-gray-900">{mod.createdBy}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-600">Sin modificaciones solicitadas</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Info */}
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Información Rápida</h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-gray-600">Cliente</p>
                <p className="font-semibold text-gray-900">{project.clientName}</p>
              </div>
              <div>
                <p className="text-gray-600">Franquicia</p>
                <p className="font-semibold text-gray-900">{project.franchise}</p>
              </div>
              <div>
                <p className="text-gray-600">Presupuesto Total</p>
                <p className="font-bold text-lg text-blue-600">${project.budget}</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="card p-6 space-y-3">
            <button className="w-full btn-primary justify-center">Ver Presupuesto</button>
            <button className="w-full btn-secondary justify-center">Solicitar Validación</button>
            <button className="w-full btn-secondary justify-center">Cargar Foto</button>
          </div>
        </div>
      </div>
    </div>
  )
}

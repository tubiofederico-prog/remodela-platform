import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Phone, Mail, MapPin, Calendar, FileText } from 'lucide-react'
import Badge from '../components/Badge'
import { mockLeads, mockAppointments, mockProjects } from '../data/mockData'

export default function LeadDetail() {
  const navigate = useNavigate()
  const { id } = useParams()
  const lead = mockLeads.find(l => l.id === parseInt(id))

  if (!lead) {
    return (
      <div className="p-6">
        <button
          onClick={() => navigate('/leads')}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft size={18} />
          Volver a Leads
        </button>
        <div className="card p-6 text-center">
          <p className="text-gray-600">Lead no encontrado</p>
        </div>
      </div>
    )
  }

  const relatedAppointments = mockAppointments.filter(a => a.leadId === lead.id)
  const relatedProjects = mockProjects.filter(p => p.leadId === lead.id)

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <button
        onClick={() => navigate('/leads')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4"
      >
        <ArrowLeft size={18} />
        Volver a Leads
      </button>

      {/* Main Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">{lead.name}</h2>
                <p className="text-gray-600 mt-1">{lead.franchise}</p>
              </div>
              <Badge status={lead.status} />
            </div>

            {/* Contact Information */}
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-blue-600" />
                <a href={`tel:${lead.phone}`} className="text-gray-900 hover:text-blue-600">
                  {lead.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-blue-600" />
                <a href={`mailto:${lead.email}`} className="text-gray-900 hover:text-blue-600">
                  {lead.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-blue-600" />
                <span className="text-gray-900">{lead.city}</span>
              </div>
            </div>

            <hr className="my-6" />

            {/* Details */}
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-xs font-semibold text-gray-600 uppercase">Tipo de Proyecto</p>
                <p className="text-gray-900 font-medium mt-1">
                  {lead.type === 'vivienda' ? 'Vivienda' :
                   lead.type === 'oficina' ? 'Oficina' :
                   lead.type === 'local_comercial' ? 'Local Comercial' :
                   'Apartamento Completo'}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-600 uppercase">Origen del Lead</p>
                <p className="text-gray-900 font-medium mt-1">{lead.origin}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-600 uppercase">Gestor Comercial</p>
                <p className="text-gray-900 font-medium mt-1">{lead.commercialManager}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-600 uppercase">Fecha Registro</p>
                <p className="text-gray-900 font-medium mt-1">{lead.createdAt}</p>
              </div>
            </div>

            <hr className="my-6" />

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <button className="btn-primary">Crear Oportunidad</button>
              <button className="btn-secondary">Agendar Visita</button>
              <button className="btn-secondary">Cargar Documentos</button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Related Appointments */}
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Calendar size={18} />
              Citas Asociadas
            </h3>
            {relatedAppointments.length > 0 ? (
              <div className="space-y-3">
                {relatedAppointments.map(apt => (
                  <div key={apt.id} className="p-3 bg-blue-50 rounded-lg">
                    <p className="font-medium text-gray-900 text-sm">{apt.date}</p>
                    <p className="text-xs text-gray-600">{apt.time}</p>
                    <Badge status={apt.status} className="mt-2" />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-600">Sin citas agendadas</p>
            )}
          </div>

          {/* Related Projects */}
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FileText size={18} />
              Proyectos Asociados
            </h3>
            {relatedProjects.length > 0 ? (
              <div className="space-y-3">
                {relatedProjects.map(proj => (
                  <div key={proj.id} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer" onClick={() => onNavigate('project-detail', { projectId: proj.id })}>
                    <p className="font-medium text-gray-900 text-sm">{proj.name}</p>
                    <Badge status={proj.status} className="mt-2" />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-600">Sin proyectos creados</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

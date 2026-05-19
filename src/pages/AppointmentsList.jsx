import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, Clock, MapPin, CheckCircle, X, ExternalLink } from 'lucide-react'
import Badge from '../components/Badge'
import { mockAppointments } from '../data/mockData'

export default function AppointmentsList() {
  const navigate = useNavigate()
  const [selectedDate, setSelectedDate] = useState('all')
  const [completedAppointments, setCompletedAppointments] = useState(new Set())

  const appointmentsByStatus = {
    pendiente: mockAppointments.filter(a => a.status === 'pendiente'),
    confirmada: mockAppointments.filter(a => a.status === 'confirmada'),
    realizada: mockAppointments.filter(a => a.status === 'realizada'),
    cancelada: mockAppointments.filter(a => a.status === 'cancelada')
  }

  const AppointmentCard = ({ appointment }) => {
    const isCompleted = completedAppointments.has(appointment.id)

    const handleCompleteAppointment = () => {
      setCompletedAppointments(prev => {
        const newSet = new Set(prev)
        newSet.add(appointment.id)
        return newSet
      })
    }

    return (
      <div className={`card p-4 hover:shadow-md transition-all ${isCompleted ? 'opacity-75 bg-green-50' : ''}`}>
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900">{appointment.clientName}</h4>
            <p className="text-xs text-gray-600 mt-1">{appointment.commercialManager}</p>
          </div>
          <Badge status={isCompleted ? 'realizada' : appointment.status} />
        </div>

        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-blue-600" />
            <span>{appointment.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-blue-600" />
            <span>{appointment.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-blue-600" />
            <span>{appointment.location}</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-600 mb-3">{appointment.notes}</p>
          <div className="flex gap-2">
            <button
              onClick={() => navigate(`/leads/${appointment.leadId}`)}
              className="flex-1 px-3 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-xs font-medium flex items-center justify-center gap-2"
            >
              <ExternalLink size={14} />
              Ver Lead
            </button>
            {!isCompleted && (
              <button
                onClick={handleCompleteAppointment}
                className="flex-1 px-3 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors text-xs font-medium flex items-center justify-center gap-2"
              >
                <CheckCircle size={16} />
                Completar
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Agenda de Citas</h2>
        <p className="text-sm text-gray-600 mt-1">{mockAppointments.length} citas en total</p>
      </div>

      {/* Status Tabs */}
      <div className="card overflow-hidden">
        <div className="flex border-b border-gray-200">
          {[
            { key: 'confirmada', label: 'Confirmadas', count: appointmentsByStatus.confirmada.length },
            { key: 'pendiente', label: 'Pendientes', count: appointmentsByStatus.pendiente.length },
            { key: 'realizada', label: 'Realizadas', count: appointmentsByStatus.realizada.length },
            { key: 'cancelada', label: 'Canceladas', count: appointmentsByStatus.cancelada.length }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setSelectedDate(tab.key)}
              className={`flex-1 px-6 py-4 font-medium text-sm transition-colors border-b-2 ${
                selectedDate === tab.key
                  ? 'text-blue-600 border-blue-600'
                  : 'text-gray-600 border-transparent hover:text-gray-900'
              }`}
            >
              {tab.label}
              <span className="ml-2 text-xs bg-gray-100 px-2 py-1 rounded-full">
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Appointments Grid */}
      {selectedDate === 'all' && (
        <div className="space-y-6">
          {['confirmada', 'pendiente', 'realizada', 'cancelada'].map(status => (
            appointmentsByStatus[status].length > 0 && (
              <div key={status}>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {status === 'confirmada' ? 'Confirmadas' :
                   status === 'pendiente' ? 'Pendientes' :
                   status === 'realizada' ? 'Realizadas' :
                   'Canceladas'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {appointmentsByStatus[status].map(apt => (
                    <AppointmentCard key={apt.id} appointment={apt} />
                  ))}
                </div>
              </div>
            )
          ))}
        </div>
      )}

      {selectedDate !== 'all' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {appointmentsByStatus[selectedDate].map(apt => (
            <AppointmentCard key={apt.id} appointment={apt} />
          ))}
        </div>
      )}
    </div>
  )
}

import { getStatusColor, getStatusLabel } from '../data/mockData'

export default function Badge({ status, className = '' }) {
  const color = getStatusColor(status)
  const label = getStatusLabel(status)

  return (
    <span className={`badge ${color} ${className}`}>
      {label}
    </span>
  )
}

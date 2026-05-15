export default function StatCard({ icon: Icon, label, value, subtext, color = 'blue', trend }) {
  const colorSchemes = {
    blue: {
      bg: 'bg-sky-50/80',
      icon: 'bg-gradient-to-br from-sky-400 to-blue-600 text-white',
      border: 'border-sky-200',
      text: 'text-sky-600',
      trend: 'text-emerald-600'
    },
    green: {
      bg: 'bg-emerald-50/80',
      icon: 'bg-gradient-to-br from-emerald-400 to-green-600 text-white',
      border: 'border-emerald-200',
      text: 'text-emerald-600',
      trend: 'text-emerald-600'
    },
    orange: {
      bg: 'bg-amber-50/80',
      icon: 'bg-gradient-to-br from-amber-400 to-orange-600 text-white',
      border: 'border-amber-200',
      text: 'text-amber-600',
      trend: 'text-emerald-600'
    },
    purple: {
      bg: 'bg-purple-50/80',
      icon: 'bg-gradient-to-br from-purple-400 to-purple-600 text-white',
      border: 'border-purple-200',
      text: 'text-purple-600',
      trend: 'text-emerald-600'
    },
    red: {
      bg: 'bg-red-50/80',
      icon: 'bg-gradient-to-br from-red-400 to-red-600 text-white',
      border: 'border-red-200',
      text: 'text-red-600',
      trend: 'text-red-600'
    }
  }

  const scheme = colorSchemes[color]

  return (
    <div className={`card p-6 border ${scheme.border} ${scheme.bg} hover:shadow-lg transition-all duration-300 group`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-600">{label}</p>
          <div className="flex items-baseline gap-2 mt-2">
            <p className="text-4xl font-bold text-slate-900">{value}</p>
            {trend && (
              <span className={`text-sm font-semibold ${trend > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
              </span>
            )}
          </div>
          {subtext && <p className="text-xs text-slate-500 mt-2">{subtext}</p>}
        </div>
        <div className={`p-3 rounded-xl ${scheme.icon} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  )
}

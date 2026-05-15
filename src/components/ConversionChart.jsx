export default function ConversionChart() {
  const stages = [
    { name: 'Leads', count: 50, percentage: 100, color: 'from-sky-400 to-blue-600' },
    { name: 'Contactados', count: 45, percentage: 90, color: 'from-sky-400 to-blue-500' },
    { name: 'Citas', count: 35, percentage: 70, color: 'from-amber-400 to-orange-500' },
    { name: 'Proyectos', count: 15, percentage: 30, color: 'from-orange-400 to-orange-600' },
    { name: 'Presupuestos', count: 8, percentage: 16, color: 'from-purple-400 to-purple-600' },
    { name: 'Aceptados', count: 6, percentage: 12, color: 'from-emerald-400 to-green-600' }
  ]

  const maxCount = Math.max(...stages.map(s => s.count))

  return (
    <div className="card-elevated p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-slate-900">Embudo de Conversión</h3>
        <p className="text-xs text-slate-500 mt-1">Tasa de conversión por etapa comercial</p>
      </div>
      <div className="space-y-6">
        {stages.map((stage, idx) => {
          const conversionFromPrevious = idx === 0 ? 100 : Math.round((stage.percentage / stages[idx - 1].percentage) * 100)
          return (
            <div key={stage.name}>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-sm font-semibold text-slate-900">{stage.name}</span>
                  <span className="text-xs text-slate-500 ml-2">({stage.count})</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-slate-900">{stage.percentage}%</span>
                  <span className="text-xs text-slate-500">→ {conversionFromPrevious}%</span>
                </div>
              </div>
              <div className="h-10 bg-slate-100 rounded-lg overflow-hidden shadow-inner">
                <div
                  className={`h-full flex items-center justify-end pr-3 text-xs font-bold text-white bg-gradient-to-r ${stage.color} transition-all duration-500 hover:shadow-lg`}
                  style={{ width: `${(stage.count / maxCount) * 100}%` }}
                >
                  {stage.percentage > 15 && `${stage.percentage}%`}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Summary Stats */}
      <div className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-3 gap-4">
        <div className="text-center">
          <p className="text-xs text-slate-600">Tasa Total</p>
          <p className="text-lg font-bold text-slate-900 mt-1">12%</p>
        </div>
        <div className="text-center border-l border-r border-slate-200">
          <p className="text-xs text-slate-600">Mejor Etapa</p>
          <p className="text-lg font-bold text-slate-900 mt-1">90%</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-600">Clientes Finales</p>
          <p className="text-lg font-bold text-emerald-600 mt-1">6</p>
        </div>
      </div>
    </div>
  )
}

export default function ConversionChart() {
  const stages = [
    { name: 'Leads', count: 50, percentage: 100 },
    { name: 'Contactados', count: 45, percentage: 90 },
    { name: 'Citas', count: 35, percentage: 70 },
    { name: 'Proyectos', count: 15, percentage: 30 },
    { name: 'Presupuestos', count: 8, percentage: 16 },
    { name: 'Aceptados', count: 6, percentage: 12 }
  ]

  const maxCount = Math.max(...stages.map(s => s.count))

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Embudo de Conversión</h3>
      <div className="space-y-4">
        {stages.map((stage, idx) => (
          <div key={stage.name}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">{stage.name}</span>
              <span className="text-sm font-semibold text-gray-900">{stage.count}</span>
            </div>
            <div className="h-8 bg-gray-100 rounded-lg overflow-hidden">
              <div
                className={`h-full flex items-center justify-center text-xs font-semibold text-white transition-all ${
                  idx === 0 ? 'bg-blue-500' :
                  idx === 1 ? 'bg-blue-500' :
                  idx === 2 ? 'bg-yellow-500' :
                  idx === 3 ? 'bg-orange-500' :
                  idx === 4 ? 'bg-purple-500' :
                  'bg-green-500'
                }`}
                style={{ width: `${(stage.count / maxCount) * 100}%` }}
              >
                {stage.percentage}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

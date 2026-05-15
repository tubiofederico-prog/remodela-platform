import { BarChart3, Users, Calendar, Hammer, DollarSign, Building2, Settings, FileText, X } from 'lucide-react'

export default function Sidebar({ currentPage, onNavigate, mobileMenuOpen, setMobileMenuOpen }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3, section: 'principal' },
    { id: 'leads', label: 'Leads', icon: Users, section: 'comercial' },
    { id: 'appointments', label: 'Citas', icon: Calendar, section: 'comercial' },
    { id: 'projects', label: 'Proyectos', icon: Hammer, section: 'proyectos' },
    { id: 'budgets', label: 'Presupuestos', icon: DollarSign, section: 'proyectos' },
    { id: 'clients', label: 'Clientes', icon: Users, section: 'cliente' },
    { id: 'franchise-control', label: 'Franquicias', icon: Building2, section: 'control' },
    { id: 'franchisee-portal', label: 'Panel Franquiciado', icon: Settings, section: 'control' },
  ]

  const sectionLabels = {
    principal: 'PRINCIPAL',
    comercial: 'GESTIÓN COMERCIAL',
    proyectos: 'PROYECTOS',
    cliente: 'CLIENTE',
    control: 'CONTROL'
  }

  const groupedItems = {}
  menuItems.forEach(item => {
    if (!groupedItems[item.section]) {
      groupedItems[item.section] = []
    }
    groupedItems[item.section].push(item)
  })

  const handleNavigate = (id) => {
    onNavigate(id)
    setMobileMenuOpen(false)
  }

  return (
    <>
      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:relative w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white h-screen flex flex-col z-40 transition-transform lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-blue-400">REMODELA</h2>
              <p className="text-xs text-gray-400 mt-1">Plataforma de Franquicia</p>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden text-gray-300 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-6">
          {Object.entries(groupedItems).map(([section, items]) => (
            <div key={section}>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-4 mb-3">
                {sectionLabels[section]}
              </h3>
              <div className="space-y-1">
                {items.map(item => {
                  const Icon = item.icon
                  const isActive = currentPage === item.id
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavigate(item.id)}
                      className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-300 hover:text-white hover:bg-gray-700'
                      }`}
                    >
                      <Icon size={18} />
                      <span className="text-sm font-medium">{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-gray-700 p-4 text-center">
          <p className="text-xs text-gray-400">v1.0.0</p>
          <p className="text-xs text-gray-500 mt-1">© 2024 REMODELA</p>
        </div>
      </aside>
    </>
  )
}

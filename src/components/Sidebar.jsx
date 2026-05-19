import { useNavigate, useLocation } from 'react-router-dom'
import { BarChart3, Users, Calendar, Hammer, DollarSign, Building2, Settings, X, ChevronRight } from 'lucide-react'

export default function Sidebar({ mobileMenuOpen, setMobileMenuOpen }) {
  const navigate = useNavigate()
  const location = useLocation()

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: BarChart3, section: 'principal' },
    { path: '/leads', label: 'Leads CRM', icon: Users, section: 'comercial' },
    { path: '/appointments', label: 'Citas', icon: Calendar, section: 'comercial' },
    { path: '/projects', label: 'Proyectos', icon: Hammer, section: 'proyectos' },
    { path: '/budgets', label: 'Presupuestos', icon: DollarSign, section: 'proyectos' },
    { path: '/clients', label: 'Clientes', icon: Users, section: 'cliente' },
    { path: '/franchise-control', label: 'Control Franquicias', icon: Building2, section: 'control' },
    { path: '/franchisee-portal', label: 'Panel Franquiciado', icon: Settings, section: 'control' },
  ]

  const sectionLabels = {
    principal: 'INICIO',
    comercial: 'COMERCIAL',
    proyectos: 'PROYECTOS',
    cliente: 'CLIENTE',
    control: 'ADMINISTRACIÓN',
  }

  const groupedItems = {}
  menuItems.forEach((item) => {
    if (!groupedItems[item.section]) {
      groupedItems[item.section] = []
    }
    groupedItems[item.section].push(item)
  })

  const handleNavigate = (path) => {
    navigate(path)
    setMobileMenuOpen(false)
  }

  return (
    <>
      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:relative w-72 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white h-screen flex flex-col z-40 transition-all duration-300 lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 bg-gradient-to-br from-sky-400 to-blue-600 rounded-lg flex items-center justify-center font-bold text-sm">
                  R
                </div>
                <h2 className="text-xl font-bold">REMODELA</h2>
              </div>
              <p className="text-xs text-slate-400 ml-10">v1.0.0</p>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden text-slate-300 hover:text-white transition-colors p-1 hover:bg-slate-800 rounded"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-6">
          {Object.entries(groupedItems).map(([section, items]) => (
            <div key={section}>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-4 mb-3 flex items-center gap-2">
                <div className="w-1 h-3 bg-gradient-to-b from-sky-400 to-blue-600 rounded-full"></div>
                {sectionLabels[section]}
              </h3>
              <div className="space-y-1.5">
                {items.map((item) => {
                  const Icon = item.icon
                  const isActive = location.pathname === item.path
                  return (
                    <button
                      key={item.path}
                      onClick={() => handleNavigate(item.path)}
                      className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg transition-all duration-300 group ${
                        isActive
                          ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-blue-500/30'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={18} className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'} />
                        <span className="text-sm font-medium">{item.label}</span>
                      </div>
                      {isActive && <ChevronRight size={16} className="text-white" />}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-slate-800 p-4 bg-gradient-to-t from-slate-950">
          <div className="bg-slate-800/50 rounded-lg p-4 text-center">
            <p className="text-xs text-slate-400 mb-2">¿Necesitas Ayuda?</p>
            <button className="w-full py-2 px-3 bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-lg text-xs font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
              Soporte 24/7
            </button>
            <p className="text-xs text-slate-500 mt-3">© 2024 REMODELA</p>
          </div>
        </div>
      </aside>
    </>
  )
}

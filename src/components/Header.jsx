import { useLocation } from 'react-router-dom'
import { Menu, User, LogOut, Bell, Settings, ChevronDown } from 'lucide-react'
import { useState } from 'react'

export default function Header({ setMobileMenuOpen }) {
  const location = useLocation()
  const [showUserMenu, setShowUserMenu] = useState(false)

  const pageTitles = {
    '/': 'Dashboard',
    '/leads': 'Gestión de Leads',
    '/appointments': 'Agenda de Citas',
    '/projects': 'Proyectos',
    '/budgets': 'Presupuestos',
    '/clients': 'Portal del Cliente',
    '/franchise-control': 'Control de Franquicias',
    '/franchisee-portal': 'Panel del Franquiciado',
  }

  const getPageTitle = () => {
    return pageTitles[location.pathname] || 'REMODELA'
  }

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-soft">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <button
            className="lg:hidden text-slate-600 hover:text-slate-900 transition-colors"
            onClick={() => setMobileMenuOpen(prev => !prev)}
          >
            <Menu size={24} />
          </button>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            {getPageTitle()}
          </h1>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-6">
          {/* Notifications */}
          <button className="relative text-slate-600 hover:text-slate-900 transition-colors p-2 hover:bg-slate-100 rounded-lg">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Settings */}
          <button className="text-slate-600 hover:text-slate-900 transition-colors p-2 hover:bg-slate-100 rounded-lg">
            <Settings size={20} />
          </button>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors group"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-sky-400 to-blue-600 rounded-lg flex items-center justify-center">
                <User size={18} className="text-white" />
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-sm font-semibold text-slate-900">Admin User</p>
                <p className="text-xs text-slate-500">Administrador</p>
              </div>
              <ChevronDown size={16} className="text-slate-400 group-hover:text-slate-600 transition-colors" />
            </button>

            {/* Dropdown Menu */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg border border-slate-200 shadow-lg z-50">
                <button className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 border-b border-slate-200">
                  <User size={16} />
                  Mi Perfil
                </button>
                <button className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 border-b border-slate-200">
                  <Settings size={16} />
                  Configuración
                </button>
                <button className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                  <LogOut size={16} />
                  Cerrar Sesión
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

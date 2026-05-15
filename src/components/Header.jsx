import { Menu, User, LogOut } from 'lucide-react'

export default function Header({ currentPage, setMobileMenuOpen }) {
  const pageTitle = {
    dashboard: 'Dashboard',
    leads: 'Gestión de Leads',
    appointments: 'Agenda de Citas',
    projects: 'Proyectos',
    budgets: 'Presupuestos',
    clients: 'Portal del Cliente',
    'franchise-control': 'Control de Franquicias',
    'franchisee-portal': 'Panel del Franquiciado'
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <button
            className="lg:hidden text-gray-600 hover:text-gray-900"
            onClick={() => setMobileMenuOpen(prev => !prev)}
          >
            <Menu size={24} />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">
            {pageTitle[currentPage] || 'REMODELA'}
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-gray-600">
            <User size={20} />
            <span className="text-sm font-medium">Admin User</span>
          </div>
          <button className="text-gray-600 hover:text-gray-900">
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  )
}

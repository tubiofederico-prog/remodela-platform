import { useState } from 'react'
import Dashboard from './pages/Dashboard'
import LeadsList from './pages/LeadsList'
import LeadDetail from './pages/LeadDetail'
import AppointmentsList from './pages/AppointmentsList'
import ProjectsList from './pages/ProjectsList'
import ProjectDetail from './pages/ProjectDetail'
import BudgetsList from './pages/BudgetsList'
import BudgetDetail from './pages/BudgetDetail'
import ClientPortal from './pages/ClientPortal'
import FranchiseControl from './pages/FranchiseControl'
import FranchiseePortal from './pages/FranchiseePortal'
import BudgetClientView from './pages/BudgetClientView'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [selectedLeadId, setSelectedLeadId] = useState(null)
  const [selectedProjectId, setSelectedProjectId] = useState(null)
  const [selectedBudgetId, setSelectedBudgetId] = useState(null)
  const [selectedFranchiseId, setSelectedFranchiseId] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleNavigate = (page, params = {}) => {
    setCurrentPage(page)
    if (params.leadId) setSelectedLeadId(params.leadId)
    if (params.projectId) setSelectedProjectId(params.projectId)
    if (params.budgetId) setSelectedBudgetId(params.budgetId)
    if (params.franchiseId) setSelectedFranchiseId(params.franchiseId)
    setMobileMenuOpen(false)
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />
      case 'leads':
        return <LeadsList onNavigate={handleNavigate} />
      case 'lead-detail':
        return <LeadDetail leadId={selectedLeadId} onNavigate={handleNavigate} />
      case 'appointments':
        return <AppointmentsList onNavigate={handleNavigate} />
      case 'projects':
        return <ProjectsList onNavigate={handleNavigate} />
      case 'project-detail':
        return <ProjectDetail projectId={selectedProjectId} onNavigate={handleNavigate} />
      case 'budgets':
        return <BudgetsList onNavigate={handleNavigate} />
      case 'budget-detail':
        return <BudgetDetail budgetId={selectedBudgetId} onNavigate={handleNavigate} />
      case 'clients':
        return <ClientPortal onNavigate={handleNavigate} />
      case 'franchise-control':
        return <FranchiseControl onNavigate={handleNavigate} />
      case 'franchisee-portal':
        return <FranchiseePortal onNavigate={handleNavigate} />
      case 'budget-client-view':
        return <BudgetClientView budgetId={selectedBudgetId} onNavigate={handleNavigate} />
      default:
        return <Dashboard onNavigate={handleNavigate} />
    }
  }

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          currentPage={currentPage}
          setMobileMenuOpen={setMobileMenuOpen}
        />
        <main className="flex-1 overflow-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  )
}

import { useNavigate } from 'react-router-dom'

export function useNavigation() {
  const navigate = useNavigate()

  const navigateToLeadDetail = (leadId) => {
    navigate(`/leads/${leadId}`)
  }

  const navigateToProjectDetail = (projectId) => {
    navigate(`/projects/${projectId}`)
  }

  const navigateToBudgetDetail = (budgetId) => {
    navigate(`/budgets/${budgetId}`)
  }

  const navigateToBudgetClientView = (budgetId) => {
    navigate(`/budgets/${budgetId}/client-view`)
  }

  const navigateToDashboard = () => {
    navigate('/')
  }

  const navigateToLeads = () => {
    navigate('/leads')
  }

  const navigateToProjects = () => {
    navigate('/projects')
  }

  const navigateToBudgets = () => {
    navigate('/budgets')
  }

  const navigateToAppointments = () => {
    navigate('/appointments')
  }

  const navigateToClients = () => {
    navigate('/clients')
  }

  const navigateToFranchiseControl = () => {
    navigate('/franchise-control')
  }

  const navigateToFranchiseePortal = () => {
    navigate('/franchisee-portal')
  }

  return {
    navigate,
    navigateToLeadDetail,
    navigateToProjectDetail,
    navigateToBudgetDetail,
    navigateToBudgetClientView,
    navigateToDashboard,
    navigateToLeads,
    navigateToProjects,
    navigateToBudgets,
    navigateToAppointments,
    navigateToClients,
    navigateToFranchiseControl,
    navigateToFranchiseePortal,
  }
}

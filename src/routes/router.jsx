import { createBrowserRouter } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout'
import Dashboard from '../pages/Dashboard'
import LeadsList from '../pages/LeadsList'
import LeadDetail from '../pages/LeadDetail'
import AppointmentsList from '../pages/AppointmentsList'
import ProjectsList from '../pages/ProjectsList'
import ProjectDetail from '../pages/ProjectDetail'
import BudgetsList from '../pages/BudgetsList'
import BudgetDetail from '../pages/BudgetDetail'
import ClientPortal from '../pages/ClientPortal'
import FranchiseControl from '../pages/FranchiseControl'
import FranchiseePortal from '../pages/FranchiseePortal'
import BudgetClientView from '../pages/BudgetClientView'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'leads',
        element: <LeadsList />,
      },
      {
        path: 'leads/:id',
        element: <LeadDetail />,
      },
      {
        path: 'appointments',
        element: <AppointmentsList />,
      },
      {
        path: 'projects',
        element: <ProjectsList />,
      },
      {
        path: 'projects/:id',
        element: <ProjectDetail />,
      },
      {
        path: 'budgets',
        element: <BudgetsList />,
      },
      {
        path: 'budgets/:id',
        element: <BudgetDetail />,
      },
      {
        path: 'budgets/:id/client-view',
        element: <BudgetClientView />,
      },
      {
        path: 'clients',
        element: <ClientPortal />,
      },
      {
        path: 'franchise-control',
        element: <FranchiseControl />,
      },
      {
        path: 'franchisee-portal',
        element: <FranchiseePortal />,
      },
    ],
  },
])

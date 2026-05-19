export const APP_CONFIG = {
  name: import.meta.env.VITE_APP_NAME || 'REMODELA',
  version: import.meta.env.VITE_APP_VERSION || '1.0.0',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001',
  apiTimeout: parseInt(import.meta.env.VITE_API_TIMEOUT || '30000'),
}

export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/',
  LEADS: '/leads',
  LEAD_DETAIL: '/leads/:id',
  APPOINTMENTS: '/appointments',
  PROJECTS: '/projects',
  PROJECT_DETAIL: '/projects/:id',
  BUDGETS: '/budgets',
  BUDGET_DETAIL: '/budgets/:id',
  BUDGET_CLIENT_VIEW: '/budgets/:id/client-view',
  CLIENTS: '/clients',
  FRANCHISE_CONTROL: '/franchise-control',
  FRANCHISEE_PORTAL: '/franchisee-portal',
}

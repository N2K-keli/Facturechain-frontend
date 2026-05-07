import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import { LoginPage } from '@/pages/auth/LoginPage'
import { RegisterPage } from '@/pages/auth/RegisterPage'
import { MainLayout } from '@/components/layout/MainLayout'
import { OperatorLayout } from '@/components/layout/OperatorLayout'
import { DashboardPage } from '@/pages/dashboard/DashboardPage'
import { UsageMonitoringPage } from '@/pages/consommation/UsageMonitoringPage'
import { BillingPage } from '@/pages/factures/BillingPage'
import { SubmitComplaintPage } from '@/pages/reclamations/SubmitComplaintPage'
import { MyComplaintsPage } from '@/pages/reclamations/MyComplaintsPage'
import { OperatorDashboardPage } from '@/pages/operator/OperatorDashboardPage'
import { CustomerOverviewPage } from '@/pages/operator/CustomerOverviewPage'
import { ComplaintInboxPage } from '@/pages/operator/ComplaintInboxPage'
import { DisputeResolutionPage } from '@/pages/operator/DisputeResolutionPage'
import { MeterDataPage } from '@/pages/operator/MeterDataPage'
import { BlockchainVerificationPage } from '@/pages/operator/BlockchainVerificationPage'
import { ReportsPage } from '@/pages/operator/ReportsPage'
import { ProtectedRoute } from './ProtectedRoute'

const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  {
    path: '/',
    element: (
      <ProtectedRoute allowedRoles={['ABONNE']}>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'usage', element: <UsageMonitoringPage /> },
      { path: 'billing', element: <BillingPage /> },
      { path: 'submit-complaint', element: <SubmitComplaintPage /> },
      { path: 'my-complaints', element: <MyComplaintsPage /> },
    ],
  },
  {
    path: '/operator',
    element: (
      <ProtectedRoute allowedRoles={['OPERATEUR']}>
        <OperatorLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <OperatorDashboardPage /> },
      { path: 'customers', element: <CustomerOverviewPage /> },
      { path: 'complaints', element: <ComplaintInboxPage /> },
      { path: 'disputes', element: <DisputeResolutionPage /> },
      { path: 'meters', element: <MeterDataPage /> },
      { path: 'blockchain', element: <BlockchainVerificationPage /> },
      { path: 'reports', element: <ReportsPage /> },
    ],
  },
  { path: '*', element: <Navigate to="/login" replace /> },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
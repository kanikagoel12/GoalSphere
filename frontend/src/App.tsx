import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/context/AuthContext'
import { AppLayout } from '@/components/layout/AppLayout'
import { LoginPage } from '@/pages/LoginPage'
import { EmployeeDashboard } from '@/pages/employee/EmployeeDashboard'
import { EmployeeGoals } from '@/pages/employee/EmployeeGoals'
import { EmployeeCheckins } from '@/pages/employee/EmployeeCheckins'
import { ManagerDashboard } from '@/pages/manager/ManagerDashboard'
import { ManagerApprovals } from '@/pages/manager/ManagerApprovals'
import { ManagerCheckins } from '@/pages/manager/ManagerCheckins'
import { AdminDashboard } from '@/pages/admin/AdminDashboard'
import { AdminUnlock } from '@/pages/admin/AdminUnlock'
import { AdminTracking } from '@/pages/admin/AdminTracking'

function ProtectedRoute({ children, role }: { children: React.ReactNode; role?: string }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  if (!user) return <Navigate to="/login" replace />
  if (role && user.role !== role) return <Navigate to={`/${user.role.toLowerCase()}`} replace />
  return <>{children}</>
}

function AppRoutes() {
  const { user } = useAuth()
  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to={`/${user.role.toLowerCase()}`} /> : <LoginPage />} />
      <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route path="/employee" element={<ProtectedRoute role="EMPLOYEE"><EmployeeDashboard /></ProtectedRoute>} />
        <Route path="/employee/goals" element={<ProtectedRoute role="EMPLOYEE"><EmployeeGoals /></ProtectedRoute>} />
        <Route path="/employee/checkins" element={<ProtectedRoute role="EMPLOYEE"><EmployeeCheckins /></ProtectedRoute>} />
        <Route path="/manager" element={<ProtectedRoute role="MANAGER"><ManagerDashboard /></ProtectedRoute>} />
        <Route path="/manager/approvals" element={<ProtectedRoute role="MANAGER"><ManagerApprovals /></ProtectedRoute>} />
        <Route path="/manager/checkins" element={<ProtectedRoute role="MANAGER"><ManagerCheckins /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute role="ADMIN"><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/unlock" element={<ProtectedRoute role="ADMIN"><AdminUnlock /></ProtectedRoute>} />
        <Route path="/admin/tracking" element={<ProtectedRoute role="ADMIN"><AdminTracking /></ProtectedRoute>} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}


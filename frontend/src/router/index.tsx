import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import AppLayout from '@/components/layout/AppLayout'
import LoginPage from '@/pages/auth/LoginPage'
import RegisterPage from '@/pages/auth/RegisterPage'
import ForgotPasswordPage from '@/pages/auth/ForgotPasswordPage'
import DashboardPage from '@/pages/dashboard/DashboardPage'
import StudentsPage from '@/pages/students/StudentsPage'
import StudentDetailPage from '@/pages/students/StudentDetailPage'
import CoursesPage from '@/pages/courses/CoursesPage'
import EnrollmentPage from '@/pages/enrollment/EnrollmentPage'
import AttendancePage from '@/pages/attendance/AttendancePage'
import GradesPage from '@/pages/grades/GradesPage'
import AnalyticsPage from '@/pages/analytics/AnalyticsPage'
import ReportsPage from '@/pages/reports/ReportsPage'

function RequireAuth({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore(s => s.isAuthenticated)
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <>{children}</>
}

function RequireRole({ children, roles }: { children: React.ReactNode; roles: string[] }) {
  const user = useAuthStore(s => s.user)
  const hasRequiredRole = user?.roles?.some(r => roles.includes(r))
  if (!hasRequiredRole) return <Navigate to="/dashboard" replace />
  return <>{children}</>
}

export default function AppRouter() {
  const isAuthenticated = useAuthStore(s => s.isAuthenticated)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={
          isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />
        } />
        <Route path="/register" element={
          isAuthenticated ? <Navigate to="/dashboard" replace /> : <RegisterPage />
        } />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        <Route path="/" element={
          <RequireAuth>
            <AppLayout />
          </RequireAuth>
        }>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="students" element={
            <RequireRole roles={['ROLE_ADMIN', 'ROLE_TEACHER']}>
              <StudentsPage />
            </RequireRole>
          } />
          <Route path="students/:id" element={
            <RequireRole roles={['ROLE_ADMIN', 'ROLE_TEACHER']}>
              <StudentDetailPage />
            </RequireRole>
          } />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="enrollment" element={
            <RequireRole roles={['ROLE_ADMIN', 'ROLE_TEACHER']}>
              <EnrollmentPage />
            </RequireRole>
          } />
          <Route path="attendance" element={
            <RequireRole roles={['ROLE_ADMIN', 'ROLE_TEACHER']}>
              <AttendancePage />
            </RequireRole>
          } />
          <Route path="grades" element={
            <RequireRole roles={['ROLE_ADMIN', 'ROLE_TEACHER']}>
              <GradesPage />
            </RequireRole>
          } />
          <Route path="analytics" element={
            <RequireRole roles={['ROLE_ADMIN', 'ROLE_TEACHER']}>
              <AnalyticsPage />
            </RequireRole>
          } />
          <Route path="reports" element={
            <RequireRole roles={['ROLE_ADMIN']}>
              <ReportsPage />
            </RequireRole>
          } />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

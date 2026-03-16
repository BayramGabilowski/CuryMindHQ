import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import Landing from '@/pages/Landing'
import Dashboard from '@/pages/Dashboard'
import Tasks from '@/pages/Tasks'
import Habits from '@/pages/Habits'
import Calendar from '@/pages/Calendar'
import Jobs from '@/pages/Jobs'
import Analytics from '@/pages/Analytics'
import Layout from '@/components/layout/Layout'

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const token = useAuthStore((s) => s.token)
  return token ? <>{children}</> : <Navigate to="/" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route
        path="/app"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="tasks" element={<Tasks />} />
        <Route path="habits" element={<Habits />} />
        <Route path="calendar" element={<Calendar />} />
        <Route path="jobs" element={<Jobs />} />
        <Route path="analytics" element={<Analytics />} />
      </Route>
    </Routes>
  )
}


import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import AuthPage from './pages/AuthPage.jsx'
import Dashboard from './pages/Dashboard.jsx'
import CalendarPage from './pages/CalendarPage.jsx'
import MainLayout from './layouts/MainLayout.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* AUTHENTICATION */}
        <Route element={<AuthPage />}>
          <Route path="/login" element={null} />
          <Route path="/signup" element={null} />
        </Route>

        {/* MAIN APPLICATION */}
        <Route element={<MainLayout />}>
          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/calendar"
            element={<CalendarPage />}
          />
        </Route>

        {/* DEFAULT ROUTE - LOGIN FIRST */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* UNKNOWN ROUTES */}
        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  )
}

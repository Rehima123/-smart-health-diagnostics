import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { LanguageProvider } from './context/LanguageContext'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import Layout from './components/Layout'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Patients from './pages/Patients'
import Workers from './pages/Workers'
import MapView from './pages/MapView'
import Reports from './pages/Reports'
import DiagnosisTool from './pages/DiagnosisTool'
import Alerts from './pages/Alerts'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'

function Guard({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

function ThemedApp() {
  const th = useTheme()
  return (
    <div style={{ background: th.bg, minHeight: '100vh' }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Guard><Layout /></Guard>}>
            <Route path="dashboard"  element={<Dashboard />} />
            <Route path="patients"   element={<Patients />} />
            <Route path="workers"    element={<Workers />} />
            <Route path="diagnosis"  element={<DiagnosisTool />} />
            <Route path="analytics"  element={<Analytics />} />
            <Route path="alerts"     element={<Alerts />} />
            <Route path="map"        element={<MapView />} />
            <Route path="reports"    element={<Reports />} />
            <Route path="settings"   element={<Settings />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <ThemedApp />
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}

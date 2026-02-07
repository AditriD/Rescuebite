// rescuebite/src/App.tsx
//first commit

import { Routes, Route, Navigate } from 'react-router-dom'
import { useContext } from 'react'
import { AuthProvider, AuthContext } from './context/AuthContext'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import RestaurantDashboard from './pages/restaurant/Dashboard'
import NgDashboard from './pages/ngo/Dashboard'
import DonorDashboard from './pages/donor/Dashboard'
import AdminDashboard from './pages/admin/Dashboard'
import MapView from './components/MapView'
import StatsCard from './components/StatsCard'
import DonationCard from './components/DonationCard'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useContext(AuthContext)
  return user ? <>{children}</> : <Navigate to="/login" />
}

function AppContent() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/restaurant/dashboard" element={
          <ProtectedRoute>
            <RestaurantDashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/ngo/dashboard" element={
          <ProtectedRoute>
            <NgDashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/donor/dashboard" element={
          <ProtectedRoute>
            <DonorDashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/admin/dashboard" element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/map" element={<MapView />} />
        <Route path="/stats" element={<StatsCard />} />
        <Route path="/donations" element={<DonationCard />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

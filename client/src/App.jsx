import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AdminLogin from './pages/auth/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import LawyerDashboard from './pages/lawyer/LawyerDashboard';
import CitizenDashboard from './pages/citizen/CitizenDashboard';

/**
 * Root application router for LexAI.
 */
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          <Route
            path="/admin"
            element={<ProtectedRoute allowedRoles={['admin']} />}
          >
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
          </Route>

          <Route
            path="/lawyer"
            element={
              <ProtectedRoute allowedRoles={['lawyer']} requireApproved />
            }
          >
            <Route path="dashboard" element={<LawyerDashboard />} />
            <Route path="*" element={<Navigate to="/lawyer/dashboard" replace />} />
          </Route>

          {/* Protected Citizen Portal routes */}
          <Route element={<ProtectedRoute allowedRoles={['citizen']} />}>
            <Route path="/citizen/dashboard" element={<CitizenDashboard defaultTab="dashboard" />} />
            <Route path="/citizen/assistant" element={<CitizenDashboard defaultTab="assistant" />} />
            <Route path="/citizen/rights" element={<CitizenDashboard defaultTab="rights" />} />
            <Route path="/citizen/complaints" element={<CitizenDashboard defaultTab="complaints" />} />
            <Route path="/citizen/documents" element={<CitizenDashboard defaultTab="documents" />} />
            <Route path="/citizen/history" element={<CitizenDashboard defaultTab="history" />} />
            <Route path="/citizen/profile" element={<CitizenDashboard defaultTab="profile" />} />
            <Route path="/citizen/settings" element={<CitizenDashboard defaultTab="settings" />} />
          </Route>

          {/* Fallback unknown routes to the landing page */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

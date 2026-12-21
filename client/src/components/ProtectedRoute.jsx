import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/authContext';

const DASHBOARD_HOME = {
  lawyer: '/lawyer/dashboard',
  citizen: '/citizen/dashboard',
  admin: '/admin/dashboard',
};

/**
 * Route guard checking authentication and allowed role(s).
 * - Unauthenticated visitors redirect to /login
 * - Authenticated users with a different role redirect to their own dashboard
 */
export default function ProtectedRoute({ allowedRoles, children }) {
  const { isAuthenticated, role } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    const fallback = DASHBOARD_HOME[role] || '/';
    return <Navigate to={fallback} replace />;
  }

  return children || <Outlet />;
}


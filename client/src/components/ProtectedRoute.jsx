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
  const { isAuthenticated, role, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-navy-950 text-slate-200 flex items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-slate-300">
          <span className="w-4 h-4 rounded-full border-2 border-accent border-t-transparent animate-spin" />
          Loading your workspace...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    const fallback = DASHBOARD_HOME[role] || '/';
    return <Navigate to={fallback} replace />;
  }

  return children || <Outlet />;
}


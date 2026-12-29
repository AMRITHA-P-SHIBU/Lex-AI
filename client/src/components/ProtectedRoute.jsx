import { Navigate, Outlet, useLocation } from 'react-router-dom';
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
export default function ProtectedRoute({ allowedRoles, children, requireApproved = false }) {
  const { isAuthenticated, role, user, loading } = useAuth();
  const location = useLocation();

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
    return <Navigate to={allowedRoles?.includes('admin') ? '/admin/login' : '/login'} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    const fallback = DASHBOARD_HOME[role] || '/';
    return <Navigate to={fallback} replace />;
  }

  if (
    requireApproved &&
    user?.status !== 'approved' &&
    location.pathname !== '/lawyer/dashboard'
  ) {
    return <Navigate to="/lawyer/dashboard" replace />;
  }

  return children || <Outlet />;
}


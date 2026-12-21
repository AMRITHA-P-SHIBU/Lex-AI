import { createContext, useContext } from 'react';

// Shared React context object (kept in a separate file for Vite Fast Refresh)
export const AuthContext = createContext(null);

/**
 * Convenience hook for reading auth state, role, language, and actions.
 */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider.');
  }
  return ctx;
}


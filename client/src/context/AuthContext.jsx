import { useCallback, useEffect, useState } from 'react';
import { AuthContext } from './authContext';
import api, {
  getApiError,
  TOKEN_STORAGE_KEY,
  USER_STORAGE_KEY,
} from '../services/api';

const LANG_STORAGE_KEY = 'lexai_language_v1';
const SUPPORTED_LANGUAGES = ['English', 'Malayalam'];

function sanitizeLanguage(language) {
  return SUPPORTED_LANGUAGES.includes(language) ? language : 'English';
}

function saveIdentity(token, user) {
  localStorage.setItem(TOKEN_STORAGE_KEY, token);
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
}

function clearIdentity() {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
  localStorage.removeItem(USER_STORAGE_KEY);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY));
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(TOKEN_STORAGE_KEY)));
  const [language, setLanguageState] = useState(() => {
    try {
      return sanitizeLanguage(localStorage.getItem(LANG_STORAGE_KEY));
    } catch {
      return 'English';
    }
  });

  const applyUser = useCallback((nextUser) => {
    setUser(nextUser);
    if (nextUser?.language) setLanguageState(sanitizeLanguage(nextUser.language));
  }, []);

  useEffect(() => {
    let active = true;
    const handleUnauthorized = () => {
      setToken(null);
      setUser(null);
      setLoading(false);
    };
    window.addEventListener('lexai:unauthorized', handleUnauthorized);

    if (token) {
      api
        .get('/auth/me')
        .then(({ data }) => {
          if (!active) return;
          applyUser(data.user);
          localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
        })
        .catch((error) => {
          if (error.response?.status !== 401) {
            console.error('Failed to restore the saved session:', error);
            clearIdentity();
            setToken(null);
            setUser(null);
          }
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }

    return () => {
      active = false;
      window.removeEventListener('lexai:unauthorized', handleUnauthorized);
    };
  }, [applyUser, token]);

  const setLanguage = useCallback((nextLanguage) => {
    const next = sanitizeLanguage(nextLanguage);
    setLanguageState(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      console.error('Could not save preferred language.');
    }
    setUser((previous) =>
      previous ? { ...previous, language: next, preferredLanguage: next } : previous
    );
  }, []);

  const saveLogin = (data) => {
    saveIdentity(data.token, data.user);
    setToken(data.token);
    applyUser(data.user);
    return { user: data.user, role: data.user.role, error: null };
  };

  const login = async (email, password, role) => {
    try {
      const { data } = await api.post('/auth/login', { email, password, role });
      return saveLogin(data);
    } catch (error) {
      return { error: getApiError(error, 'Unable to sign in.') };
    }
  };

  const adminLogin = async (email, password) => {
    try {
      const { data } = await api.post('/auth/admin/login', { email, password });
      return saveLogin(data);
    } catch (error) {
      return { error: getApiError(error, 'Invalid admin credentials') };
    }
  };

  const register = async (payload) => {
    const body = {
      role: payload.role,
      name: payload.name || payload.fullName,
      email: payload.email,
      phone: payload.phone,
      password: payload.password,
      language: payload.language || payload.preferredLanguage,
      ...(payload.role === 'lawyer'
        ? {
            barCouncilNumber:
              payload.barCouncilNumber || payload.barEnrollmentNumber,
            stateBarCouncil: payload.stateBarCouncil,
            practiceAreas: payload.practiceAreas,
            yearsOfExperience: Number(payload.yearsOfExperience),
          }
        : {}),
    };
    try {
      const { data } = await api.post('/auth/register', body);
      return { user: data.user, message: data.message, error: null };
    } catch (error) {
      return { error: getApiError(error, 'Could not create your account.') };
    }
  };

  const refreshProfile = async () => {
    if (!token) return null;
    try {
      const { data } = await api.get('/auth/me');
      applyUser(data.user);
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
      return data.user;
    } catch (error) {
      if (error.response?.status !== 401) {
        console.error('Failed to refresh the account profile:', error);
      }
      return null;
    }
  };

  const logout = useCallback(() => {
    clearIdentity();
    setToken(null);
    setUser(null);
  }, []);

  const value = {
    token,
    user,
    role: user?.role || null,
    isAuthenticated: Boolean(token && user),
    loading,
    language,
    setLanguage,
    login,
    adminLogin,
    register,
    registerAccount: register,
    refreshProfile,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

import { useEffect, useState } from 'react';
import { AuthContext } from './authContext';

const AUTH_STORAGE_KEY = 'lexai_auth_v1';
const LANG_STORAGE_KEY = 'lexai_language_v1';
const REGISTERED_LAWYER_KEY = 'lexai_registered_lawyer_v1';
const SUPPORTED_LANGUAGES = ['English', 'Malayalam'];

const DEFAULT_NAMES = {
  lawyer: 'Adv. Arjun Menon',
  citizen: 'Ananya Sharma',
  admin: 'System Administrator',
};

/**
 * Provides mock authentication, role persistence, lawyer verification state,
 * and preferred language state backed by localStorage.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return SUPPORTED_LANGUAGES.includes(saved) ? saved : 'English';
    } catch {
      return 'English';
    }
  });

  // Persist user session in localStorage
  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors in restricted browser modes
    }
  }, [user]);

  const setLanguage = (nextLang) => {
    const validLang = SUPPORTED_LANGUAGES.includes(nextLang) ? nextLang : 'English';
    setLanguageState(validLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, validLang);
    } catch {
      // Ignore storage errors
    }
  };

  /**
   * Mock login accepting any valid email or phone number + password for lawyer, citizen, or admin.
   * Restores pending verification flag if this lawyer recently registered.
   */
  const login = ({ email, phone, identifier, role, name, verified }) => {
    const normalizedRole = role || 'citizen';
    const rawIdentifier = (identifier || email || phone || '').trim();
    const isEmail = rawIdentifier.includes('@');
    const resolvedEmail = isEmail ? rawIdentifier : email || '';
    const resolvedPhone = !isEmail ? rawIdentifier : phone || '';
    const normalizedPhoneDigits = resolvedPhone.replace(/\D/g, '');

    let resolvedName = name || DEFAULT_NAMES[normalizedRole] || 'LexAI User';
    let isVerified =
      typeof verified === 'boolean' ? verified : normalizedRole !== 'lawyer';

    // Check if the user just registered as a lawyer so their pending banner shows
    if (normalizedRole === 'lawyer') {
      try {
        const regRaw = localStorage.getItem(REGISTERED_LAWYER_KEY);
        if (regRaw) {
          const reg = JSON.parse(regRaw);
          const regPhoneDigits = (reg.phone || '').replace(/\D/g, '');
          const matchesEmail =
            resolvedEmail &&
            reg.email?.toLowerCase() === resolvedEmail.toLowerCase();
          const matchesPhone =
            normalizedPhoneDigits &&
            regPhoneDigits &&
            regPhoneDigits === normalizedPhoneDigits;

          if (!rawIdentifier || matchesEmail || matchesPhone) {
            resolvedName = reg.fullName || resolvedName;
            isVerified = Boolean(reg.verified);
          }
        }
      } catch {
        // Ignore parse errors
      }
    }

    const nextUser = {
      id: `usr_${Date.now()}`,
      name: resolvedName,
      email: resolvedEmail || (resolvedPhone ? '' : `${normalizedRole}@lexai.demo`),
      ...(resolvedPhone ? { phone: resolvedPhone } : {}),
      role: normalizedRole,
      verified: isVerified,
    };

    setUser(nextUser);
    return nextUser;
  };

  /**
   * Stores mock registration details so a newly registered lawyer starts
   * with pending verification until simulated approval.
   */
  const registerAccount = (payload) => {
    if (payload.preferredLanguage) {
      setLanguage(payload.preferredLanguage);
    }

    if (payload.role === 'lawyer') {
      try {
        localStorage.setItem(
          REGISTERED_LAWYER_KEY,
          JSON.stringify({
            fullName: payload.fullName,
            email: payload.email,
            phone: payload.phone,
            barEnrollmentNumber: payload.barEnrollmentNumber,
            verified: false,
          })
        );
      } catch {
        // Ignore storage errors
      }
    }
  };

  /**
   * Demo helper to mark a pending lawyer account as verified by admin.
   */
  const simulateApproval = () => {
    setUser((prev) => (prev ? { ...prev, verified: true } : prev));
    try {
      const regRaw = localStorage.getItem(REGISTERED_LAWYER_KEY);
      if (regRaw) {
        const reg = JSON.parse(regRaw);
        localStorage.setItem(
          REGISTERED_LAWYER_KEY,
          JSON.stringify({ ...reg, verified: true })
        );
      }
    } catch {
      // Ignore storage errors
    }
  };

  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    role: user?.role || null,
    isAuthenticated: Boolean(user),
    language,
    setLanguage,
    login,
    registerAccount,
    simulateApproval,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}


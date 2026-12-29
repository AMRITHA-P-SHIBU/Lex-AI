import { useCallback, useEffect, useState } from 'react';
import { AuthContext } from './authContext';
import { supabase } from '../lib/supabase';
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

function normalizePhone(rawPhone) {
  return String(rawPhone || '').trim().replace(/[\s()-]/g, '');
}

function saveAdminIdentity(token, user) {
  localStorage.setItem(TOKEN_STORAGE_KEY, token);
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
}

function clearAdminIdentity() {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
  localStorage.removeItem(USER_STORAGE_KEY);
}

/**
 * Fetches authoritative user profile from Supabase Postgres and merges
 * any admin verification decision recorded on the backend server.
 */
async function fetchUserProfile(authUser) {
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select(
      'id, role, full_name, email, phone, preferred_language, city_state, avatar_url, is_verified, created_at'
    )
    .eq('id', authUser.id)
    .maybeSingle();

  if (profileError) {
    throw profileError;
  }

  // Fallback to auth metadata if trigger row is not available yet
  const meta = authUser.user_metadata || {};
  const role = profile?.role || meta.role || 'citizen';

  let lawyerProfile = null;
  if (role === 'lawyer') {
    const { data: lp, error: lpError } = await supabase
      .from('lawyer_profiles')
      .select(
        'bar_enrollment_number, state_bar_council, practice_areas, years_of_experience, verification_status, verification_notes, verified_at'
      )
      .eq('user_id', authUser.id)
      .maybeSingle();

    if (!lpError && lp) {
      lawyerProfile = {
        barCouncilNumber: lp.bar_enrollment_number,
        barEnrollmentNumber: lp.bar_enrollment_number,
        stateBarCouncil: lp.state_bar_council,
        practiceAreas: lp.practice_areas,
        yearsOfExperience: lp.years_of_experience,
        verificationStatus: lp.verification_status,
        verificationNote: lp.verification_notes || '',
        verificationNotes: lp.verification_notes || '',
        verifiedAt: lp.verified_at,
      };
    } else if (meta.bar_enrollment_number) {
      lawyerProfile = {
        barCouncilNumber: meta.bar_enrollment_number,
        barEnrollmentNumber: meta.bar_enrollment_number,
        stateBarCouncil: meta.state_bar_council || '',
        practiceAreas: meta.practice_areas || '',
        yearsOfExperience: Number(meta.years_of_experience) || 0,
        verificationStatus: 'pending',
        verificationNote: '',
        verificationNotes: '',
        verifiedAt: null,
      };
    }
  }

  let status =
    role === 'lawyer'
      ? lawyerProfile?.verificationStatus || (profile?.is_verified ? 'approved' : 'pending')
      : 'active';

  // Sync latest lawyer verification status from Admin Dashboard backend if running
  if (role === 'lawyer') {
    try {
      const { data: serverStatus } = await api.get(`/auth/user-status/${authUser.id}`);
      if (serverStatus?.status) {
        status = serverStatus.status;
        if (lawyerProfile) {
          lawyerProfile = {
            ...lawyerProfile,
            verificationStatus: serverStatus.status,
            verificationNote:
              serverStatus.verificationNote || lawyerProfile.verificationNote,
            verificationNotes:
              serverStatus.verificationNote || lawyerProfile.verificationNotes,
          };
        }
      }
    } catch {
      // Backend server optional when checking Supabase profile directly
    }
  }

  if (!profile && !meta.role) {
    return null;
  }

  return {
    id: profile?.id || authUser.id,
    name: profile?.full_name || meta.full_name || authUser.email || 'LexAI User',
    fullName: profile?.full_name || meta.full_name || authUser.email || 'LexAI User',
    email: profile?.email || authUser.email || '',
    phone: profile?.phone || meta.phone || authUser.phone || '',
    role,
    status,
    verified: role === 'lawyer' ? status === 'approved' : Boolean(profile?.is_verified ?? true),
    preferredLanguage: sanitizeLanguage(
      profile?.preferred_language || meta.preferred_language
    ),
    language: sanitizeLanguage(
      profile?.preferred_language || meta.preferred_language
    ),
    cityState: profile?.city_state || meta.city_state || '',
    avatarUrl: profile?.avatar_url || '',
    createdAt: profile?.created_at || authUser.created_at,
    lawyerProfile,
  };
}

/**
 * Provides Supabase Auth (with email confirmation) for Citizens & Lawyers,
 * Express JWT authentication for Admin Dashboard, and language state.
 */
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguageState] = useState(() => {
    try {
      return sanitizeLanguage(localStorage.getItem(LANG_STORAGE_KEY));
    } catch {
      return 'English';
    }
  });

  const persistLocalLanguage = useCallback((nextLang) => {
    const valid = sanitizeLanguage(nextLang);
    setLanguageState(valid);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, valid);
    } catch {
      // Ignore storage errors
    }
    return valid;
  }, []);

  const applyUser = useCallback(
    (nextUser) => {
      setUser(nextUser);
      if (nextUser?.preferredLanguage || nextUser?.language) {
        persistLocalLanguage(nextUser.preferredLanguage || nextUser.language);
      }
    },
    [persistLocalLanguage]
  );

  // Restore either Admin JWT session OR Supabase Auth session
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
        .catch(() => {
          if (!active) return;
          clearAdminIdentity();
          setToken(null);
          setUser(null);
        })
        .finally(() => {
          if (active) setLoading(false);
        });

      return () => {
        active = false;
        window.removeEventListener('lexai:unauthorized', handleUnauthorized);
      };
    }

    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error || !data?.session) {
        setSession(null);
        setUser(null);
        setLoading(false);
        return;
      }
      setSession(data.session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      if (!nextSession) {
        setUser(null);
        setLoading(false);
      }
    });

    return () => {
      active = false;
      window.removeEventListener('lexai:unauthorized', handleUnauthorized);
      subscription.unsubscribe();
    };
  }, [applyUser, token]);

  // Load Supabase user profile whenever a Supabase session becomes active
  useEffect(() => {
    let active = true;
    const authUser = session?.user;

    if (token || !authUser) {
      return () => {
        active = false;
      };
    }

    fetchUserProfile(authUser)
      .then((profile) => {
        if (!active) return;
        applyUser(profile);
      })
      .catch((err) => {
        console.error('Failed to load user profile:', err);
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [session?.user, token, applyUser]);

  const setLanguage = useCallback(
    async (nextLanguage) => {
      const validLang = persistLocalLanguage(nextLanguage);
      if (user?.id && user?.role !== 'admin') {
        const { error } = await supabase
          .from('profiles')
          .update({ preferred_language: validLang })
          .eq('id', user.id);

        if (!error) {
          setUser((previous) =>
            previous
              ? { ...previous, language: validLang, preferredLanguage: validLang }
              : previous
          );
        }
      }
    },
    [persistLocalLanguage, user]
  );

  /**
   * Signs in Citizens and Lawyers via Supabase Auth (requires confirmed email).
   * Supports both (email, password, role) and ({ identifier, email, phone, password }).
   */
  const login = async (emailOrOptions, passwordArg) => {
    const isObj = typeof emailOrOptions === 'object' && emailOrOptions !== null;
    const rawIdentifier = isObj
      ? (emailOrOptions.identifier || emailOrOptions.email || emailOrOptions.phone || '').trim()
      : String(emailOrOptions || '').trim();
    const password = isObj ? emailOrOptions.password : passwordArg;

    const isEmail = rawIdentifier.includes('@');
    const credentials = isEmail
      ? { email: rawIdentifier.toLowerCase(), password }
      : { phone: normalizePhone(rawIdentifier), password };

    // Clear any stale admin JWT before signing in as a Supabase user
    clearAdminIdentity();
    setToken(null);

    const { data, error } = await supabase.auth.signInWithPassword(credentials);

    if (error) {
      const msg = error.message || 'Invalid email or password.';
      if (/email not confirmed/i.test(msg)) {
        return {
          error:
            'Please verify your email address using the confirmation link we sent to your inbox before logging in.',
          emailNotConfirmed: true,
        };
      }
      if (!isEmail && /phone|provider|disabled|unsupported/i.test(msg)) {
        return {
          error:
            'Phone login is not enabled in Supabase Auth. Please sign in with your email address.',
        };
      }
      return { error: msg };
    }

    let profile;
    try {
      profile = await fetchUserProfile(data.user);
    } catch {
      return { error: 'Signed in, but could not load your user profile.' };
    }

    if (!profile) {
      await supabase.auth.signOut();
      return { error: 'No account profile was found for this user.' };
    }

    // Best-effort sync to server so Admin Dashboard stays up to date
    api
      .post('/auth/sync-user', {
        id: profile.id,
        role: profile.role,
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        language: profile.language,
        ...(profile.role === 'lawyer' && profile.lawyerProfile
          ? {
              barCouncilNumber: profile.lawyerProfile.barCouncilNumber,
              stateBarCouncil: profile.lawyerProfile.stateBarCouncil,
              practiceAreas: profile.lawyerProfile.practiceAreas,
              yearsOfExperience: profile.lawyerProfile.yearsOfExperience,
            }
          : {}),
      })
      .catch(() => {});

    setSession(data.session);
    applyUser(profile);

    return { user: profile, role: profile.role, error: null };
  };

  /**
   * Signs in the Administrator via the Express backend (/api/auth/admin/login).
   */
  const adminLogin = async (email, password) => {
    try {
      await supabase.auth.signOut();
      setSession(null);
      const { data } = await api.post('/auth/admin/login', { email, password });
      saveAdminIdentity(data.token, data.user);
      setToken(data.token);
      applyUser(data.user);
      return { user: data.user, role: data.user.role, error: null };
    } catch (error) {
      return { error: getApiError(error, 'Invalid admin credentials') };
    }
  };

  /**
   * Registers a Citizen or Lawyer via Supabase Auth so a real email
   * confirmation link is sent, and syncs the record for Admin review.
   */
  const register = async (payload) => {
    const safeRole = payload.role === 'lawyer' ? 'lawyer' : 'citizen';
    const safeLang = sanitizeLanguage(payload.language || payload.preferredLanguage);
    const cleanName = String(payload.name || payload.fullName || '').trim();
    const cleanEmail = String(payload.email || '').trim().toLowerCase();
    const cleanPhone = String(payload.phone || '').trim();

    const metadata = {
      role: safeRole,
      full_name: cleanName,
      phone: cleanPhone,
      preferred_language: safeLang,
      ...(safeRole === 'lawyer'
        ? {
            bar_enrollment_number: String(
              payload.barCouncilNumber || payload.barEnrollmentNumber || ''
            ).trim(),
            state_bar_council: String(payload.stateBarCouncil || '').trim(),
            practice_areas: String(payload.practiceAreas || '').trim(),
            years_of_experience: String(payload.yearsOfExperience ?? ''),
          }
        : {
            city_state: payload.cityState || '',
          }),
    };

    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password: payload.password,
      options: {
        data: metadata,
        emailRedirectTo: `${window.location.origin}/login`,
      },
    });

    if (error) {
      let friendly = error.message || 'Could not create your account.';
      if (/database error saving new user/i.test(friendly)) {
        friendly =
          'Could not save account details. The phone number or Bar Council enrollment number may already be registered.';
      }
      return { error: friendly };
    }

    // Supabase returns empty identities array when email already exists and confirmation is on
    if (
      data?.user &&
      Array.isArray(data.user.identities) &&
      data.user.identities.length === 0
    ) {
      return {
        error:
          'An account with this email already exists. Please check your inbox for a confirmation email or sign in.',
      };
    }

    persistLocalLanguage(safeLang);

    // Sync non-sensitive registration record to backend for Admin verification list
    if (data?.user?.id) {
      api
        .post('/auth/sync-user', {
          id: data.user.id,
          role: safeRole,
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          language: safeLang,
          ...(safeRole === 'lawyer'
            ? {
                barCouncilNumber: metadata.bar_enrollment_number,
                stateBarCouncil: metadata.state_bar_council,
                practiceAreas: metadata.practice_areas,
                yearsOfExperience: Number(metadata.years_of_experience),
              }
            : {}),
        })
        .catch(() => {});
    }

    // When email confirmation is enabled in Supabase, session is null until verified
    const needsEmailConfirmation = Boolean(data?.user && !data?.session);

    if (data?.session && data?.user) {
      try {
        const profile = await fetchUserProfile(data.user);
        setSession(data.session);
        applyUser(profile);
      } catch {
        // Profile will load via auth state listener
      }
    }

    return {
      user: data?.user || null,
      session: data?.session || null,
      needsEmailConfirmation,
      error: null,
    };
  };

  /**
   * Re-sends the Supabase signup verification email.
   */
  const resendConfirmationEmail = async (email) => {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail) return { error: 'Please enter your email address first.' };
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email: cleanEmail,
      options: { emailRedirectTo: `${window.location.origin}/login` },
    });
    if (error) {
      return { error: error.message || 'Could not resend confirmation email.' };
    }
    return { error: null };
  };

  const refreshProfile = async () => {
    if (token) {
      try {
        const { data } = await api.get('/auth/me');
        applyUser(data.user);
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
        return data.user;
      } catch {
        return null;
      }
    }
    if (!session?.user) return null;
    const profile = await fetchUserProfile(session.user);
    applyUser(profile);
    return profile;
  };

  const logout = useCallback(async () => {
    clearAdminIdentity();
    setToken(null);
    setSession(null);
    setUser(null);
    try {
      await supabase.auth.signOut();
    } catch {
      // Ignore signOut error
    }
  }, []);

  const value = {
    token,
    session,
    user,
    role: user?.role || null,
    isAuthenticated: Boolean((token || session?.user) && user),
    loading,
    language,
    setLanguage,
    login,
    adminLogin,
    register,
    registerAccount: register,
    resendConfirmationEmail,
    refreshProfile,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

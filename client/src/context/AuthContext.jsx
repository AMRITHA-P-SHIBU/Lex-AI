import { useCallback, useEffect, useState } from 'react';
import { AuthContext } from './authContext';
import { supabase } from '../lib/supabase';

const LANG_STORAGE_KEY = 'lexai_language_v1';
const SUPPORTED_LANGUAGES = ['English', 'Malayalam'];

function sanitizeLanguage(lang) {
  return SUPPORTED_LANGUAGES.includes(lang) ? lang : 'English';
}

function normalizePhone(rawPhone) {
  return rawPhone.trim().replace(/[\s()-]/g, '');
}

/**
 * Fetches authoritative user profile (and lawyer verification details if applicable)
 * from Postgres instead of trusting user-editable JWT metadata.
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

  if (!profile) {
    return null;
  }

  let lawyerProfile = null;
  if (profile.role === 'lawyer') {
    const { data: lp, error: lpError } = await supabase
      .from('lawyer_profiles')
      .select(
        'bar_enrollment_number, state_bar_council, practice_areas, years_of_experience, verification_status, verification_notes, verified_at'
      )
      .eq('user_id', authUser.id)
      .maybeSingle();

    if (!lpError && lp) {
      lawyerProfile = {
        barEnrollmentNumber: lp.bar_enrollment_number,
        stateBarCouncil: lp.state_bar_council,
        practiceAreas: lp.practice_areas,
        yearsOfExperience: lp.years_of_experience,
        verificationStatus: lp.verification_status,
        verificationNotes: lp.verification_notes,
        verifiedAt: lp.verified_at,
      };
    }
  }

  return {
    id: profile.id,
    name: profile.full_name,
    fullName: profile.full_name,
    email: profile.email || authUser.email || '',
    phone: profile.phone || authUser.phone || '',
    role: profile.role,
    verified: Boolean(profile.is_verified),
    preferredLanguage: sanitizeLanguage(profile.preferred_language),
    cityState: profile.city_state || '',
    avatarUrl: profile.avatar_url || '',
    createdAt: profile.created_at,
    lawyerProfile,
  };
}

/**
 * Provides real Supabase authentication, authoritative role/profile loading
 * for lawyers, citizens, and admins, and preferred language state.
 */
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return sanitizeLanguage(saved);
    } catch {
      return 'English';
    }
  });

  const persistLocalLanguage = useCallback((nextLang) => {
    const validLang = sanitizeLanguage(nextLang);
    setLanguageState(validLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, validLang);
    } catch {
      // Ignore storage errors in restricted browser modes
    }
    return validLang;
  }, []);

  // Track Supabase auth session changes cleanly
  useEffect(() => {
    let active = true;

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
      subscription.unsubscribe();
    };
  }, []);

  // Load authoritative profile from public.profiles whenever the session user changes
  useEffect(() => {
    let active = true;
    const authUser = session?.user;

    if (!authUser) {
      return () => {
        active = false;
      };
    }

    fetchUserProfile(authUser)
      .then((profile) => {
        if (!active) return;
        setUser(profile);
        if (profile?.preferredLanguage) {
          persistLocalLanguage(profile.preferredLanguage);
        }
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
  }, [session?.user, persistLocalLanguage]);

  const setLanguage = async (nextLang) => {
    const validLang = persistLocalLanguage(nextLang);
    if (user?.id) {
      const { error } = await supabase
        .from('profiles')
        .update({ preferred_language: validLang })
        .eq('id', user.id);

      if (!error) {
        setUser((prev) =>
          prev ? { ...prev, preferredLanguage: validLang } : prev
        );
      }
    }
  };

  /**
   * Signs in with email or phone number + password via Supabase Auth.
   * Authoritative role is always read from public.profiles.
   */
  const login = async ({ identifier, email, phone, password, expectedRole }) => {
    const rawIdentifier = (identifier || email || phone || '').trim();
    const isEmail = rawIdentifier.includes('@');

    const credentials = isEmail
      ? { email: rawIdentifier.toLowerCase(), password }
      : { phone: normalizePhone(rawIdentifier), password };

    const { data, error } = await supabase.auth.signInWithPassword(credentials);

    if (error) {
      const msg = error.message || 'Invalid credentials.';
      if (!isEmail && /phone|provider|disabled|unsupported/i.test(msg)) {
        return {
          error:
            'Phone login is not enabled yet in Supabase Auth. Please sign in with your email address or enable the Phone provider in Supabase Dashboard.',
        };
      }
      if (/email not confirmed/i.test(msg)) {
        return {
          error:
            'Please verify your email address using the confirmation link we sent before logging in.',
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
      return {
        error: 'No account profile was found for this user. Please contact support.',
      };
    }

    if (expectedRole === 'admin' && profile.role !== 'admin') {
      await supabase.auth.signOut();
      return {
        error: 'This account does not have administrator access.',
      };
    }

    setSession(data.session);
    setUser(profile);
    persistLocalLanguage(profile.preferredLanguage);

    return { user: profile, role: profile.role, error: null };
  };

  /**
   * Registers a new citizen or lawyer account via Supabase Auth.
   * The database trigger creates the matching public.profiles (and
   * public.lawyer_profiles) rows and blocks self-assigning 'admin'.
   */
  const registerAccount = async (payload) => {
    const safeRole = payload.role === 'lawyer' ? 'lawyer' : 'citizen';
    const safeLang = sanitizeLanguage(payload.preferredLanguage);

    const metadata = {
      role: safeRole,
      full_name: payload.fullName.trim(),
      phone: payload.phone.trim(),
      preferred_language: safeLang,
      ...(safeRole === 'lawyer'
        ? {
            bar_enrollment_number: payload.barEnrollmentNumber.trim(),
            state_bar_council: payload.stateBarCouncil.trim(),
            practice_areas: payload.practiceAreas.trim(),
            years_of_experience: String(payload.yearsOfExperience),
          }
        : {
            city_state: payload.cityState || '',
          }),
    };

    const { data, error } = await supabase.auth.signUp({
      email: payload.email.trim().toLowerCase(),
      password: payload.password,
      options: {
        data: metadata,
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

    persistLocalLanguage(safeLang);

    // When Supabase email confirmation is enabled, session is null until verified
    const needsEmailConfirmation = Boolean(data?.user && !data?.session);

    if (data?.session && data?.user) {
      try {
        const profile = await fetchUserProfile(data.user);
        setSession(data.session);
        setUser(profile);
      } catch {
        // Triggered profile will load on next auth state refresh
      }
    }

    return {
      user: data?.user || null,
      session: data?.session || null,
      needsEmailConfirmation,
      error: null,
    };
  };

  const refreshProfile = async () => {
    if (!session?.user) return null;
    const profile = await fetchUserProfile(session.user);
    setUser(profile);
    return profile;
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setUser(null);
  };

  const value = {
    session,
    user,
    role: user?.role || null,
    isAuthenticated: Boolean(session?.user && user),
    loading,
    language,
    setLanguage,
    login,
    registerAccount,
    refreshProfile,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

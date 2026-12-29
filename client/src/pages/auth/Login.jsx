import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Eye,
  EyeOff,
  MailCheck,
  Scale,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useAuth } from '../../context/authContext';

const DASHBOARD_BY_ROLE = {
  admin: '/admin/dashboard',
  lawyer: '/lawyer/dashboard',
  citizen: '/citizen/dashboard',
};

/**
 * Login page with matching dark navy split layout, email confirmation banner,
 * resend confirmation action, and Supabase-backed authentication.
 */
export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login, resendConfirmationEmail, isAuthenticated, user } = useAuth();

  const registeredEmail = location.state?.registeredEmail || '';
  const registeredRole = location.state?.registeredRole || '';
  const needsEmailConfirmation = Boolean(
    location.state?.needsEmailConfirmation
  );

  const [role, setRole] = useState(
    registeredRole === 'lawyer' || registeredRole === 'citizen'
      ? registeredRole
      : 'citizen'
  );
  const [identifier, setIdentifier] = useState(registeredEmail);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [emailNotConfirmed, setEmailNotConfirmed] = useState(false);
  const [resendStatus, setResendStatus] = useState('');
  const [resending, setResending] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [forgotNotice, setForgotNotice] = useState(false);

  // Redirect automatically if user arrives from email confirmation link with active session
  useEffect(() => {
    if (isAuthenticated && user?.role && DASHBOARD_BY_ROLE[user.role]) {
      navigate(DASHBOARD_BY_ROLE[user.role], { replace: true });
    }
  }, [isAuthenticated, user?.role, navigate]);

  const validate = () => {
    const nextErrors = {};
    const trimmed = identifier.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    const digitsOnly = trimmed.replace(/\D/g, '');
    const isValidPhone =
      /^[+\d\s()-]{7,18}$/.test(trimmed) && digitsOnly.length >= 7;

    if (!trimmed) {
      nextErrors.identifier = 'Email address or phone number is required.';
    } else if (!isValidEmail && !isValidPhone) {
      nextErrors.identifier = 'Please enter a valid email address or phone number.';
    }

    if (!password) {
      nextErrors.password = 'Password is required.';
    }

    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setEmailNotConfirmed(false);
    setResendStatus('');

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    const result = await login({
      identifier: identifier.trim(),
      password,
    });
    setIsSubmitting(false);

    if (result?.error) {
      setSubmitError(result.error);
      setEmailNotConfirmed(Boolean(result.emailNotConfirmed));
      return;
    }

    navigate(DASHBOARD_BY_ROLE[result.role] || '/', { replace: true });
  };

  const handleResendConfirmation = async () => {
    const targetEmail = (identifier || registeredEmail).trim();
    setResendStatus('');
    if (!targetEmail || !targetEmail.includes('@')) {
      setResendStatus('Enter your email address above to resend the link.');
      return;
    }

    setResending(true);
    const result = await resendConfirmationEmail(targetEmail);
    setResending(false);

    if (result?.error) {
      setResendStatus(result.error);
    } else {
      setResendStatus(`Confirmation email re-sent to ${targetEmail}.`);
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 grid grid-cols-1 lg:grid-cols-12">
      {/* Left branding panel */}
      <aside className="lg:col-span-5 relative overflow-hidden bg-gradient-to-br from-navy-900 via-primary/40 to-navy-950 border-b lg:border-b-0 lg:border-r border-white/10 p-8 sm:p-12 flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-accent/15 blur-[120px]"
        />

        <div className="relative z-10 space-y-8">
          <div className="flex items-center justify-between">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/40 flex items-center justify-center text-accent shadow-[0_0_20px_rgba(201,162,39,0.2)]">
                <Scale className="w-5 h-5" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                <span className="text-white">Lex</span>
                <span className="text-accent">AI</span>
              </span>
            </Link>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-accent transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Home
            </Link>
          </div>

          <div className="space-y-4 pt-6">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-accent/10 text-accent border border-accent/30">
              Welcome Back
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              Sign In to Your{' '}
              <span className="text-accent">LexAI Workspace</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
              Access your encrypted legal transcripts, cited statutory research,
              drafted documents, and multilingual legal guidance.
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-10 pt-6 border-t border-white/10 flex items-center gap-2.5 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
          <span>End-to-end encrypted transcripts &amp; verified counsel portal.</span>
        </div>
      </aside>

      {/* Right login form panel */}
      <main className="lg:col-span-7 relative overflow-hidden flex items-center justify-center p-6 sm:p-10 lg:p-14">
        {/* Subtle homepage-matched grid & aurora glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -right-24 w-[420px] h-[420px] rounded-full bg-primary/35 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.045] hero-grid-mask"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="relative z-10 w-full max-w-md">
          <div className="glass-card rounded-3xl p-7 sm:p-9 shadow-2xl">
            <div className="mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Login</h2>
              <p className="mt-1.5 text-sm text-slate-400">
                Enter your credentials to access your account.
              </p>
            </div>

            {registeredEmail && (
              <div className="mb-5 rounded-xl bg-emerald-500/12 border border-emerald-400/35 p-3.5 text-xs text-emerald-200 space-y-2">
                <div className="flex items-start gap-2.5">
                  {needsEmailConfirmation ? (
                    <MailCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  )}
                  <span>
                    Account created for <strong>{registeredEmail}</strong>.{' '}
                    {needsEmailConfirmation
                      ? 'Please check your inbox to confirm your email address, then sign in below.'
                      : 'Sign in below to open your dashboard.'}
                  </span>
                </div>
                {needsEmailConfirmation && (
                  <button
                    type="button"
                    disabled={resending}
                    onClick={handleResendConfirmation}
                    className="ml-6 text-accent hover:text-accent-light font-semibold underline cursor-pointer disabled:opacity-60"
                  >
                    {resending ? 'Sending...' : 'Resend confirmation email'}
                  </button>
                )}
              </div>
            )}

            {/* Role toggle: Lawyer / Citizen */}
            <div className="mb-6">
              <span className="block text-xs font-medium text-slate-400 mb-2">
                Sign in as
              </span>
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-navy-900/90 border border-white/10">
                <button
                  type="button"
                  onClick={() => setRole('lawyer')}
                  className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    role === 'lawyer'
                      ? 'bg-accent text-navy-950 shadow'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                  Lawyer
                </button>
                <button
                  type="button"
                  onClick={() => setRole('citizen')}
                  className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    role === 'citizen'
                      ? 'bg-accent text-navy-950 shadow'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <User className="w-4 h-4" />
                  Citizen
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="login-identifier"
                  className="block text-sm font-medium text-slate-200 mb-1.5"
                >
                  Email Address or Phone
                </label>
                <input
                  id="login-identifier"
                  type="text"
                  autoComplete="username"
                  value={identifier}
                  onChange={(e) => {
                    setIdentifier(e.target.value);
                    if (errors.identifier)
                      setErrors((prev) => ({ ...prev, identifier: '' }));
                  }}
                  placeholder="you@example.com or +91 98765 43210"
                  className="w-full px-4 py-3 rounded-xl bg-navy-900/90 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                />
                {errors.identifier && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {errors.identifier}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="login-password"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setForgotNotice((prev) => !prev)}
                    className="text-xs font-medium text-accent hover:text-accent-light cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password)
                        setErrors((prev) => ({ ...prev, password: '' }));
                    }}
                    placeholder="Enter your password"
                    className="w-full px-4 py-3 pr-11 rounded-xl bg-navy-900/90 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.password}</p>
                )}
              </div>

              {forgotNotice && (
                <div className="rounded-xl bg-accent/10 border border-accent/30 p-3 text-xs text-amber-100">
                  Contact your administrator to reset your account password.
                </div>
              )}

              {submitError && (
                <div className="rounded-xl bg-rose-500/12 border border-rose-400/35 p-3.5 text-xs sm:text-sm text-rose-200 space-y-2">
                  <p>{submitError}</p>
                  {emailNotConfirmed && (
                    <button
                      type="button"
                      disabled={resending}
                      onClick={handleResendConfirmation}
                      className="text-accent hover:text-accent-light font-semibold underline cursor-pointer disabled:opacity-60"
                    >
                      {resending ? 'Sending...' : 'Resend confirmation email'}
                    </button>
                  )}
                </div>
              )}

              {resendStatus && (
                <div className="rounded-xl bg-accent/10 border border-accent/30 p-3 text-xs text-amber-100">
                  {resendStatus}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-shine w-full py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-accent text-navy-950 hover:bg-accent-light disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_0_24px_rgba(201,162,39,0.3)] hover:shadow-[0_0_32px_rgba(201,162,39,0.5)] transition-all cursor-pointer"
              >
                {isSubmitting ? 'Signing in...' : 'Login'}
              </button>

              <p className="text-center text-sm text-slate-400">
                Don&apos;t have an account?{' '}
                <Link
                  to="/register"
                  className="text-accent hover:text-accent-light font-semibold"
                >
                  Register
                </Link>
              </p>

              <div className="pt-3 border-t border-white/10 text-center">
                <Link
                  to="/admin/login"
                  className="text-[11px] text-slate-500 hover:text-accent transition-colors"
                >
                  Admin login
                </Link>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}

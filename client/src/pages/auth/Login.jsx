import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Eye,
  EyeOff,
  Scale,
  ShieldCheck,
  User,
} from 'lucide-react';

/**
 * Login page with matching dark navy split layout, optional Lawyer/Citizen
 * toggle, password visibility control, and front-end validation.
 */
export default function Login() {
  const [role, setRole] = useState('citizen');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [forgotNotice, setForgotNotice] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }

    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      role,
      email: email.trim(),
      passwordLength: password.length,
    };
    console.log('LexAI Login submission:', payload);
    setLoginSuccess(true);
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
      <main className="lg:col-span-7 flex items-center justify-center p-6 sm:p-10 lg:p-14">
        <div className="w-full max-w-md">
          <div className="glass-card rounded-3xl p-7 sm:p-9 shadow-2xl">
            {loginSuccess ? (
              <div className="py-6 text-center space-y-5">
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-white">Signed In (Demo)</h2>
                <p className="text-sm text-slate-300">
                  Logged in as <span className="text-white font-medium">{email}</span>{' '}
                  (<span className="text-accent capitalize font-semibold">{role}</span>).
                  Dashboard routes will connect once the backend is added.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                  <Link
                    to="/"
                    className="px-6 py-3 rounded-xl text-sm font-semibold bg-accent text-navy-950 hover:bg-accent-light transition-all"
                  >
                    Return to Landing Page
                  </Link>
                  <button
                    type="button"
                    onClick={() => setLoginSuccess(false)}
                    className="px-6 py-3 rounded-xl text-sm font-semibold border border-white/20 text-white hover:border-accent/50 transition-all cursor-pointer"
                  >
                    Back to Form
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">Login</h2>
                  <p className="mt-1.5 text-sm text-slate-400">
                    Enter your credentials to access your account.
                  </p>
                </div>

                {/* Small optional role toggle */}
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
                      htmlFor="login-email"
                      className="block text-sm font-medium text-slate-200 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-navy-900/90 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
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
                      Password recovery will be enabled once the backend auth service
                      is connected. For now, enter any valid email and an 8+ character
                      password to test the flow.
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-accent text-navy-950 hover:bg-accent-light shadow-[0_0_24px_rgba(201,162,39,0.3)] hover:shadow-[0_0_32px_rgba(201,162,39,0.5)] transition-all cursor-pointer"
                  >
                    Login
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
                </form>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}


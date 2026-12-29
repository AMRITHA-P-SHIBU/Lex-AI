import { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Scale, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/authContext';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { adminLogin } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    const result = await adminLogin(email.trim(), password);
    setSubmitting(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    navigate('/admin/dashboard', { replace: true });
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex items-center justify-center p-5 relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 -right-20 w-96 h-96 rounded-full bg-accent/12 blur-[130px]" />
      <div className="relative z-10 w-full max-w-md">
        <div className="flex items-center justify-between mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/40 flex items-center justify-center text-accent">
              <Scale className="w-5 h-5" />
            </span>
            <span className="text-2xl font-bold"><span className="text-white">Lex</span><span className="text-accent">AI</span></span>
          </Link>
          <Link to="/login" className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-accent">
            <ArrowLeft className="w-3.5 h-3.5" /> User login
          </Link>
        </div>
        <div className="glass-card rounded-3xl p-7 sm:p-9 shadow-2xl">
          <div className="mb-7">
            <div className="w-12 h-12 rounded-2xl bg-accent/15 border border-accent/35 text-accent flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-white">Administrator login</h1>
            <p className="mt-1.5 text-sm text-slate-400">Sign in to review lawyer registrations.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="admin-email" className="block text-sm font-medium text-slate-200 mb-1.5">Email address</label>
              <input id="admin-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} className="w-full px-4 py-3 rounded-xl bg-navy-900/90 border border-white/15 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent" />
            </div>
            <div>
              <label htmlFor="admin-password" className="block text-sm font-medium text-slate-200 mb-1.5">Password</label>
              <div className="relative">
                <input id="admin-password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className="w-full px-4 py-3 pr-12 rounded-xl bg-navy-900/90 border border-white/15 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent" />
                <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            {error && <div role="alert" className="rounded-xl bg-rose-500/12 border border-rose-400/35 p-3.5 text-sm text-rose-200">{error}</div>}
            <button type="submit" disabled={submitting} className="btn-shine w-full py-3.5 rounded-xl text-sm font-semibold bg-accent text-navy-950 hover:bg-accent-light disabled:opacity-60">
              {submitting ? 'Signing in...' : 'Sign in securely'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

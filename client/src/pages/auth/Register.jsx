import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  Scale,
  ShieldCheck,
  User,
} from 'lucide-react';

const LANGUAGES = ['English', 'Malayalam', 'Hindi', 'Tamil'];

const INITIAL_FORM = {
  role: 'citizen', // Default selectable role ('lawyer' | 'citizen'); admin is never selectable
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  preferredLanguage: 'English',
  // Citizen optional field
  cityState: '',
  // Lawyer verification fields
  barEnrollmentNumber: '',
  stateBarCouncil: '',
  practiceAreas: '',
  yearsOfExperience: '',
  agreeTerms: false,
};

/**
 * Registration page with split dark-navy layout and role-specific fields
 * for Lawyers and Citizens.
 */
export default function Register() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submittedUser, setSubmittedUser] = useState(null);

  const handleRoleSelect = (role) => {
    setFormData((prev) => ({ ...prev, role }));
    // Clear role-specific errors when switching roles
    setErrors((prev) => ({
      ...prev,
      barEnrollmentNumber: '',
      stateBarCouncil: '',
      practiceAreas: '',
      yearsOfExperience: '',
    }));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone number is required.';
    } else if (!/^[+\d\s()-]{7,18}$/.test(formData.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }

    if (!formData.password) {
      nextErrors.password = 'Password is required.';
    } else if (formData.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters long.';
    }

    if (!formData.confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password.';
    } else if (formData.password !== formData.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!formData.preferredLanguage) {
      nextErrors.preferredLanguage = 'Please select a preferred language.';
    }

    // Extra validation when registering as a Lawyer
    if (formData.role === 'lawyer') {
      if (!formData.barEnrollmentNumber.trim()) {
        nextErrors.barEnrollmentNumber =
          'Bar Council enrollment number is required.';
      }
      if (!formData.stateBarCouncil.trim()) {
        nextErrors.stateBarCouncil = 'State Bar Council is required.';
      }
      if (!formData.practiceAreas.trim()) {
        nextErrors.practiceAreas = 'Please list at least one practice area.';
      }
      if (formData.yearsOfExperience === '') {
        nextErrors.yearsOfExperience = 'Years of experience is required.';
      } else if (
        Number(formData.yearsOfExperience) < 0 ||
        Number(formData.yearsOfExperience) > 70
      ) {
        nextErrors.yearsOfExperience = 'Enter a valid number of years (0–70).';
      }
    }

    if (!formData.agreeTerms) {
      nextErrors.agreeTerms =
        'You must agree to the Terms and Privacy Policy to continue.';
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

    // Build payload cleanly based on chosen role
    const payload = {
      role: formData.role,
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      preferredLanguage: formData.preferredLanguage,
      ...(formData.role === 'lawyer'
        ? {
            barEnrollmentNumber: formData.barEnrollmentNumber.trim(),
            stateBarCouncil: formData.stateBarCouncil.trim(),
            practiceAreas: formData.practiceAreas.trim(),
            yearsOfExperience: Number(formData.yearsOfExperience),
          }
        : {
            cityState: formData.cityState.trim() || null,
          }),
    };

    console.log('LexAI Register submission:', payload);
    setSubmittedUser(payload);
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

          <div className="space-y-4 pt-4">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-accent/10 text-accent border border-accent/30">
              Create Your Account
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              Join the Future of{' '}
              <span className="text-accent">Legal Intelligence</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
              Select your role to unlock tailored workflows — whether you need
              professional transcription and research or clear guidance on your rights.
            </p>
          </div>

          <div className="space-y-4 pt-2">
            <div className="glass-card rounded-2xl p-4 flex items-start gap-3.5">
              <Briefcase className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-white">For Lawyers</h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  Speaker-labeled transcripts, RAG legal research with citations, and
                  encrypted case management.
                </p>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-4 flex items-start gap-3.5">
              <User className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-white">For Citizens</h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  Plain-language explanations, guided complaint drafting, and support
                  in 4 languages.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-10 pt-6 border-t border-white/10 flex items-center gap-2.5 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
          <span>Audio is never stored. Transcripts and profiles stay encrypted.</span>
        </div>
      </aside>

      {/* Right form panel */}
      <main className="lg:col-span-7 flex items-center justify-center p-6 sm:p-10 lg:p-14">
        <div className="w-full max-w-xl">
          {submittedUser ? (
            <div className="glass-card-gold rounded-3xl p-8 sm:p-10 text-center space-y-5">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-white">
                Registration Submitted!
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Welcome, <span className="text-white font-semibold">{submittedUser.fullName}</span>.
                Your <span className="text-accent font-semibold capitalize">{submittedUser.role}</span>{' '}
                account data has been recorded in this demo preview (logged to browser console).
              </p>

              {submittedUser.role === 'lawyer' && (
                <div className="rounded-xl bg-accent/10 border border-accent/35 p-4 text-xs sm:text-sm text-amber-100">
                  Your lawyer credentials ({submittedUser.barEnrollmentNumber}) will be
                  reviewed and verified by an administrator before full dashboard access is granted.
                </div>
              )}

              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <Link
                  to="/login"
                  className="px-6 py-3 rounded-xl text-sm font-semibold bg-accent text-navy-950 hover:bg-accent-light transition-all"
                >
                  Go to Login
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedUser(null);
                    setFormData(INITIAL_FORM);
                  }}
                  className="px-6 py-3 rounded-xl text-sm font-semibold border border-white/20 text-white hover:border-accent/50 transition-all cursor-pointer"
                >
                  Register Another Account
                </button>
              </div>
            </div>
          ) : (
            <div className="glass-card rounded-3xl p-6 sm:p-9 shadow-2xl">
              <div className="mb-7">
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Create Account
                </h2>
                <p className="mt-1.5 text-sm text-slate-400">
                  Choose your role first, then complete your details below.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* 1. Role Selector Cards (FIRST element in form) */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3">
                    Select Your Role
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Lawyer Role Card */}
                    <button
                      type="button"
                      onClick={() => handleRoleSelect('lawyer')}
                      aria-pressed={formData.role === 'lawyer'}
                      className={`text-left rounded-2xl p-4 border transition-all cursor-pointer flex items-start gap-3.5 ${
                        formData.role === 'lawyer'
                          ? 'border-accent bg-accent/12 shadow-[0_0_24px_rgba(201,162,39,0.22)]'
                          : 'border-white/15 bg-navy-900/60 hover:border-white/30'
                      }`}
                    >
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                          formData.role === 'lawyer'
                            ? 'bg-accent text-navy-950'
                            : 'bg-white/5 text-slate-300'
                        }`}
                      >
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-white text-sm sm:text-base">
                          I&apos;m a Lawyer
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          Advocates &amp; legal professionals
                        </p>
                      </div>
                    </button>

                    {/* Citizen Role Card */}
                    <button
                      type="button"
                      onClick={() => handleRoleSelect('citizen')}
                      aria-pressed={formData.role === 'citizen'}
                      className={`text-left rounded-2xl p-4 border transition-all cursor-pointer flex items-start gap-3.5 ${
                        formData.role === 'citizen'
                          ? 'border-accent bg-accent/12 shadow-[0_0_24px_rgba(201,162,39,0.22)]'
                          : 'border-white/15 bg-navy-900/60 hover:border-white/30'
                      }`}
                    >
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                          formData.role === 'citizen'
                            ? 'bg-accent text-navy-950'
                            : 'bg-white/5 text-slate-300'
                        }`}
                      >
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-white text-sm sm:text-base">
                          I&apos;m a Citizen
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          Everyday legal guidance &amp; rights
                        </p>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Lawyer verification notice */}
                {formData.role === 'lawyer' && (
                  <div className="rounded-xl bg-accent/10 border border-accent/35 p-3.5 flex items-start gap-3 text-xs sm:text-sm text-amber-100">
                    <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <p>
                      Your account will be reviewed and verified by an administrator
                      before you get full access.
                    </p>
                  </div>
                )}

                {/* 2. Common Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="reg-fullName"
                      className="block text-sm font-medium text-slate-200 mb-1.5"
                    >
                      Full Name <span className="text-accent">*</span>
                    </label>
                    <input
                      id="reg-fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder={
                        formData.role === 'lawyer' ? 'Adv. Arjun Menon' : 'Ananya Sharma'
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-navy-900/90 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="reg-email"
                      className="block text-sm font-medium text-slate-200 mb-1.5"
                    >
                      Email <span className="text-accent">*</span>
                    </label>
                    <input
                      id="reg-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-navy-900/90 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="reg-phone"
                      className="block text-sm font-medium text-slate-200 mb-1.5"
                    >
                      Phone <span className="text-accent">*</span>
                    </label>
                    <input
                      id="reg-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-xl bg-navy-900/90 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="reg-password"
                      className="block text-sm font-medium text-slate-200 mb-1.5"
                    >
                      Password <span className="text-accent">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="reg-password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Min. 8 characters"
                        className="w-full px-4 py-2.5 pr-11 rounded-xl bg-navy-900/90 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="mt-1 text-xs text-rose-400">{errors.password}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="reg-confirmPassword"
                      className="block text-sm font-medium text-slate-200 mb-1.5"
                    >
                      Confirm Password <span className="text-accent">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="reg-confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Re-enter password"
                        className="w-full px-4 py-2.5 pr-11 rounded-xl bg-navy-900/90 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={
                          showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <p className="mt-1 text-xs text-rose-400">
                        {errors.confirmPassword}
                      </p>
                    )}
                  </div>

                  <div className={formData.role === 'citizen' ? '' : 'sm:col-span-2'}>
                    <label
                      htmlFor="reg-language"
                      className="block text-sm font-medium text-slate-200 mb-1.5"
                    >
                      Preferred Language <span className="text-accent">*</span>
                    </label>
                    <select
                      id="reg-language"
                      name="preferredLanguage"
                      value={formData.preferredLanguage}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-navy-900 border border-white/15 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                    >
                      {LANGUAGES.map((lang) => (
                        <option key={lang} value={lang}>
                          {lang}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Citizen-specific optional field */}
                  {formData.role === 'citizen' && (
                    <div>
                      <label
                        htmlFor="reg-cityState"
                        className="block text-sm font-medium text-slate-200 mb-1.5"
                      >
                        City / State <span className="text-slate-500">(Optional)</span>
                      </label>
                      <input
                        id="reg-cityState"
                        name="cityState"
                        type="text"
                        value={formData.cityState}
                        onChange={handleChange}
                        placeholder="Kochi, Kerala"
                        className="w-full px-4 py-2.5 rounded-xl bg-navy-900/90 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                      />
                    </div>
                  )}
                </div>

                {/* 3. Lawyer-only credential fields */}
                {formData.role === 'lawyer' && (
                  <div className="pt-4 border-t border-white/10 space-y-4">
                    <h3 className="text-sm font-semibold text-accent uppercase tracking-wider">
                      Bar Council Verification Details
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="reg-barNumber"
                          className="block text-sm font-medium text-slate-200 mb-1.5"
                        >
                          Bar Council Enrollment Number{' '}
                          <span className="text-accent">*</span>
                        </label>
                        <input
                          id="reg-barNumber"
                          name="barEnrollmentNumber"
                          type="text"
                          value={formData.barEnrollmentNumber}
                          onChange={handleChange}
                          placeholder="K/1234/2018"
                          className="w-full px-4 py-2.5 rounded-xl bg-navy-900/90 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                        />
                        {errors.barEnrollmentNumber && (
                          <p className="mt-1 text-xs text-rose-400">
                            {errors.barEnrollmentNumber}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="reg-stateBar"
                          className="block text-sm font-medium text-slate-200 mb-1.5"
                        >
                          State Bar Council <span className="text-accent">*</span>
                        </label>
                        <input
                          id="reg-stateBar"
                          name="stateBarCouncil"
                          type="text"
                          value={formData.stateBarCouncil}
                          onChange={handleChange}
                          placeholder="Bar Council of Kerala"
                          className="w-full px-4 py-2.5 rounded-xl bg-navy-900/90 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                        />
                        {errors.stateBarCouncil && (
                          <p className="mt-1 text-xs text-rose-400">
                            {errors.stateBarCouncil}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="reg-practiceAreas"
                          className="block text-sm font-medium text-slate-200 mb-1.5"
                        >
                          Practice Area(s) <span className="text-accent">*</span>
                        </label>
                        <input
                          id="reg-practiceAreas"
                          name="practiceAreas"
                          type="text"
                          value={formData.practiceAreas}
                          onChange={handleChange}
                          placeholder="Civil, Family, Consumer Law"
                          className="w-full px-4 py-2.5 rounded-xl bg-navy-900/90 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                        />
                        {errors.practiceAreas && (
                          <p className="mt-1 text-xs text-rose-400">
                            {errors.practiceAreas}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="reg-experience"
                          className="block text-sm font-medium text-slate-200 mb-1.5"
                        >
                          Years of Experience <span className="text-accent">*</span>
                        </label>
                        <input
                          id="reg-experience"
                          name="yearsOfExperience"
                          type="number"
                          min="0"
                          max="70"
                          value={formData.yearsOfExperience}
                          onChange={handleChange}
                          placeholder="5"
                          className="w-full px-4 py-2.5 rounded-xl bg-navy-900/90 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                        />
                        {errors.yearsOfExperience && (
                          <p className="mt-1 text-xs text-rose-400">
                            {errors.yearsOfExperience}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. Terms & Privacy checkbox */}
                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleChange}
                      className="mt-1 w-4 h-4 rounded border-white/25 bg-navy-900 text-accent focus:ring-accent accent-[#c9a227]"
                    />
                    <span className="text-xs sm:text-sm text-slate-300">
                      I agree to the{' '}
                      <span className="text-accent font-medium">
                        Terms and Privacy Policy
                      </span>
                    </span>
                  </label>
                  {errors.agreeTerms && (
                    <p className="mt-1 text-xs text-rose-400">{errors.agreeTerms}</p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-accent text-navy-950 hover:bg-accent-light shadow-[0_0_24px_rgba(201,162,39,0.3)] hover:shadow-[0_0_32px_rgba(201,162,39,0.5)] transition-all cursor-pointer"
                >
                  Create {formData.role === 'lawyer' ? 'Lawyer' : 'Citizen'} Account
                </button>

                <p className="text-center text-sm text-slate-400">
                  Already have an account?{' '}
                  <Link
                    to="/login"
                    className="text-accent hover:text-accent-light font-semibold"
                  >
                    Login
                  </Link>
                </p>
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}


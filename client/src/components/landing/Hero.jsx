import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * Hero section (#home) with headline, tagline, primary CTAs,
 * and a bespoke SVG courthouse + scales-of-justice visual backdrop.
 */
export default function Hero() {
  const scrollToFeatures = () => {
    const el = document.getElementById('features');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950"
    >
      {/* Ambient radial gold & navy lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[520px] rounded-full bg-accent/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[520px] h-[420px] rounded-full bg-primary/40 blur-[130px]"
      />

      {/* Subtle architectural grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left column: Headline, tagline & CTAs */}
          <div className="lg:col-span-7 space-y-7 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-semibold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Built for Lawyers &amp; Citizens
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Your AI{' '}
              <span className="bg-gradient-to-r from-accent-light via-accent to-amber-300 bg-clip-text text-transparent">
                Legal Assistant
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
              Transcribe. Research. Draft. Get Legal Clarity. Together.
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={scrollToFeatures}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white border border-white/20 bg-white/5 hover:bg-white/10 hover:border-accent/50 transition-all cursor-pointer"
              >
                Explore Features
                <ArrowDownRight className="w-4 h-4 text-accent" />
              </button>

              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-accent text-navy-950 hover:bg-accent-light shadow-[0_0_28px_rgba(201,162,39,0.35)] hover:shadow-[0_0_36px_rgba(201,162,39,0.55)] transition-all"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Trust highlights */}
            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-accent" />
                Zero audio retention &amp; encrypted transcripts
              </span>
              <span className="hidden sm:inline text-slate-600">|</span>
              <span>Grounded in statutes &amp; case law citations</span>
            </div>
          </div>

          {/* Right column: Bespoke Scales of Justice & Courthouse glass card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md glass-card-gold rounded-3xl p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
              {/* Soft inner halo */}
              <div
                aria-hidden="true"
                className="absolute inset-x-10 top-8 h-48 rounded-full bg-accent/15 blur-3xl pointer-events-none"
              />

              {/* Custom SVG: Courthouse Pediment & Scales of Justice */}
              <svg
                viewBox="0 0 360 320"
                className="relative w-full h-auto drop-shadow-[0_10px_25px_rgba(201,162,39,0.18)]"
                role="img"
                aria-label="Scales of Justice and Courthouse illustration"
              >
                <defs>
                  <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f3d778" />
                    <stop offset="50%" stopColor="#c9a227" />
                    <stop offset="100%" stopColor="#8c6b10" />
                  </linearGradient>
                  <linearGradient id="pillarGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#355a8a" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#0a1628" stopOpacity="0.2" />
                  </linearGradient>
                </defs>

                {/* Subtle courthouse background silhouette */}
                <g opacity="0.55">
                  <polygon
                    points="40,105 180,35 320,105"
                    fill="none"
                    stroke="url(#goldGrad)"
                    strokeWidth="1.5"
                    strokeOpacity="0.45"
                  />
                  <line
                    x1="34"
                    y1="112"
                    x2="326"
                    y2="112"
                    stroke="#c9a227"
                    strokeOpacity="0.3"
                    strokeWidth="2"
                  />
                  {/* Four neoclassical columns */}
                  <rect x="65" y="118" width="18" height="145" rx="3" fill="url(#pillarGrad)" />
                  <rect x="115" y="118" width="18" height="145" rx="3" fill="url(#pillarGrad)" />
                  <rect x="227" y="118" width="18" height="145" rx="3" fill="url(#pillarGrad)" />
                  <rect x="277" y="118" width="18" height="145" rx="3" fill="url(#pillarGrad)" />
                  {/* Steps */}
                  <rect x="38" y="266" width="284" height="8" rx="2" fill="#1e3a5f" fillOpacity="0.55" />
                  <rect x="24" y="278" width="312" height="10" rx="2" fill="#1e3a5f" fillOpacity="0.4" />
                </g>

                {/* Central Scales of Justice */}
                <g>
                  {/* Base */}
                  <path
                    d="M136 270 H224 L214 256 H146 Z"
                    fill="url(#goldGrad)"
                  />
                  <rect x="175" y="92" width="10" height="165" rx="5" fill="url(#goldGrad)" />
                  <circle cx="180" cy="84" r="10" fill="url(#goldGrad)" />

                  {/* Balance beam */}
                  <path
                    d="M84 114 Q180 96 276 114"
                    fill="none"
                    stroke="url(#goldGrad)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <circle cx="84" cy="114" r="5" fill="#f3d778" />
                  <circle cx="276" cy="114" r="5" fill="#f3d778" />

                  {/* Left scale chains & pan */}
                  <line x1="84" y1="117" x2="54" y2="188" stroke="#e0bd4c" strokeWidth="1.75" opacity="0.85" />
                  <line x1="84" y1="117" x2="114" y2="188" stroke="#e0bd4c" strokeWidth="1.75" opacity="0.85" />
                  <path
                    d="M46 188 Q84 218 122 188 Z"
                    fill="url(#goldGrad)"
                    opacity="0.95"
                  />

                  {/* Right scale chains & pan */}
                  <line x1="276" y1="117" x2="246" y2="188" stroke="#e0bd4c" strokeWidth="1.75" opacity="0.85" />
                  <line x1="276" y1="117" x2="306" y2="188" stroke="#e0bd4c" strokeWidth="1.75" opacity="0.85" />
                  <path
                    d="M238 188 Q276 218 314 188 Z"
                    fill="url(#goldGrad)"
                    opacity="0.95"
                  />
                </g>

                {/* Subtle AI circuit nodes */}
                <g fill="#f3d778" opacity="0.75">
                  <circle cx="180" cy="54" r="3" />
                  <circle cx="132" cy="70" r="2.2" />
                  <circle cx="228" cy="70" r="2.2" />
                </g>
              </svg>

              {/* Floating glass status bar inside hero card */}
              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                <div>
                  <p className="font-semibold text-white">LexAI Dual Workspace</p>
                  <p className="text-slate-400">Counsel Tools &amp; Citizen Guidance</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-accent/15 text-accent font-medium border border-accent/30">
                  4 Languages
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


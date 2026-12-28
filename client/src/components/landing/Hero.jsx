import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDownRight,
  ArrowRight,
  BookOpen,
  FileText,
  Gavel,
  Scale,
  Shield,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import HeroShowcase from './HeroShowcase';

const TYPING_PHRASES = [
  'Transcribe consultations',
  'Research with citations',
  'Draft legal documents',
  'Understand your rights',
];

// Deterministic floating gold dust particles (CSS animated)
const GOLD_PARTICLES = [
  { left: '6%', bottom: '12%', size: 3, dur: '9s', delay: '0s', drift: '14px', opacity: 0.6 },
  { left: '12%', bottom: '28%', size: 2, dur: '11s', delay: '1.5s', drift: '-12px', opacity: 0.45 },
  { left: '18%', bottom: '8%', size: 4, dur: '13s', delay: '3s', drift: '18px', opacity: 0.55 },
  { left: '24%', bottom: '45%', size: 2, dur: '8s', delay: '0.8s', drift: '-16px', opacity: 0.4 },
  { left: '31%', bottom: '18%', size: 3, dur: '10s', delay: '2.2s', drift: '12px', opacity: 0.6 },
  { left: '37%', bottom: '62%', size: 2, dur: '12s', delay: '4s', drift: '20px', opacity: 0.35 },
  { left: '43%', bottom: '14%', size: 3, dur: '9.5s', delay: '1.1s', drift: '-14px', opacity: 0.5 },
  { left: '49%', bottom: '36%', size: 2, dur: '14s', delay: '2.8s', drift: '16px', opacity: 0.4 },
  { left: '54%', bottom: '10%', size: 4, dur: '11.5s', delay: '0.4s', drift: '-18px', opacity: 0.55 },
  { left: '60%', bottom: '52%', size: 2, dur: '8.5s', delay: '3.5s', drift: '10px', opacity: 0.45 },
  { left: '66%', bottom: '22%', size: 3, dur: '10.5s', delay: '1.8s', drift: '-12px', opacity: 0.6 },
  { left: '72%', bottom: '68%', size: 2, dur: '12.5s', delay: '0.2s', drift: '14px', opacity: 0.4 },
  { left: '78%', bottom: '16%', size: 3, dur: '9.2s', delay: '2.5s', drift: '-16px', opacity: 0.55 },
  { left: '84%', bottom: '40%', size: 2, dur: '13.5s', delay: '1.2s', drift: '18px', opacity: 0.45 },
  { left: '89%', bottom: '12%', size: 4, dur: '10.2s', delay: '3.9s', drift: '-10px', opacity: 0.5 },
  { left: '94%', bottom: '34%', size: 2, dur: '8.8s', delay: '0.6s', drift: '12px', opacity: 0.45 },
  { left: '15%', bottom: '72%', size: 3, dur: '11.2s', delay: '4.5s', drift: '-14px', opacity: 0.4 },
  { left: '46%', bottom: '76%', size: 2, dur: '9.8s', delay: '2.1s', drift: '16px', opacity: 0.45 },
  { left: '69%', bottom: '82%', size: 3, dur: '12.8s', delay: '1.4s', drift: '-12px', opacity: 0.4 },
  { left: '91%', bottom: '66%', size: 2, dur: '10.8s', delay: '3.2s', drift: '14px', opacity: 0.45 },
];

// Faint drifting legal icons in the background (5%–9% opacity)
const AMBIENT_ICONS = [
  { Icon: Scale, top: '14%', left: '5%', size: 54, dur: '16s', delay: '0s' },
  { Icon: Gavel, top: '68%', left: '8%', size: 48, dur: '18s', delay: '2s' },
  { Icon: FileText, top: '18%', left: '46%', size: 44, dur: '15s', delay: '1s' },
  { Icon: Shield, top: '76%', left: '52%', size: 50, dur: '19s', delay: '3s' },
  { Icon: BookOpen, top: '15%', left: '88%', size: 52, dur: '17s', delay: '1.5s' },
];

/**
 * Hero section (#home) with animated aurora background, floating gold dust,
 * rotating typewriter phrase, count-up stats, and the 3D-layered HeroShowcase.
 */
export default function Hero() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(TYPING_PHRASES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  // Count-up stats state
  const [langCount, setLangCount] = useState(0);
  const [privacyCount, setPrivacyCount] = useState(0);
  const [sourceCount, setSourceCount] = useState(0);

  // Typewriter cycling effect for the rotating sub-headline
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const currentPhrase = TYPING_PHRASES[phraseIndex];
    let timeout;

    if (!isDeleting && charCount < currentPhrase.length) {
      timeout = setTimeout(() => setCharCount((c) => c + 1), 45);
    } else if (!isDeleting && charCount === currentPhrase.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && charCount > 0) {
      timeout = setTimeout(() => setCharCount((c) => c - 1), 24);
    } else {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
      }, 220);
    }

    return () => clearTimeout(timeout);
  }, [charCount, isDeleting, phraseIndex]);

  // Smooth count-up animation for hero stats on mount
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      const id = requestAnimationFrame(() => {
        setLangCount(2);
        setPrivacyCount(100);
        setSourceCount(100);
      });
      return () => cancelAnimationFrame(id);
    }

    const duration = 1200;
    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      // Ease-out cubic curve
      const eased = 1 - Math.pow(1 - progress, 3);
      setLangCount(Math.round(eased * 2));
      setPrivacyCount(Math.round(eased * 100));
      setSourceCount(Math.round(eased * 100));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handleMouseMove = (e) => {
    // Only apply subtle parallax on medium/large screens
    if (window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x, y });
  };

  const scrollToFeatures = () => {
    const el = document.getElementById('features');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const typedText = TYPING_PHRASES[phraseIndex].slice(0, charCount);

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative min-h-screen flex items-center pt-26 pb-18 overflow-hidden bg-navy-950"
    >
      {/* 1. Animated aurora blobs (navy, deep blue, hint of gold) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 -left-24 w-[620px] h-[520px] rounded-full bg-primary/55 blur-[140px] animate-aurora-a"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-[-120px] w-[580px] h-[500px] rounded-full bg-sky-700/20 blur-[145px] animate-aurora-b"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/3 w-[520px] h-[380px] rounded-full bg-accent/12 blur-[140px] animate-aurora-a"
      />

      {/* 2. Architectural grid with radial edge fade mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] hero-grid-mask"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* 3. Floating gold dust particles (CSS only) */}
      <div aria-hidden="true" className="hidden sm:block pointer-events-none absolute inset-0 overflow-hidden">
        {GOLD_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            style={{
              left: p.left,
              bottom: p.bottom,
              width: `${p.size}px`,
              height: `${p.size}px`,
              '--dust-dur': p.dur,
              '--dust-delay': p.delay,
              '--dust-drift': p.drift,
              '--dust-opacity': p.opacity,
            }}
            className="absolute rounded-full bg-accent-light animate-dust shadow-[0_0_8px_rgba(201,162,39,0.75)]"
          />
        ))}
      </div>

      {/* 4. Faint background floating legal icons (5–9% opacity) */}
      <div aria-hidden="true" className="hidden md:block pointer-events-none absolute inset-0 overflow-hidden">
        {AMBIENT_ICONS.map(({ Icon, top, left, size, dur, delay }, idx) => (
          <div
            key={idx}
            style={{
              top,
              left,
              '--drift-dur': dur,
              '--drift-delay': delay,
            }}
            className="absolute text-white/[0.07] animate-drift-icon"
          >
            <Icon style={{ width: size, height: size }} strokeWidth={1.3} />
          </div>
        ))}
      </div>

      {/* Main foreground content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left column: Staggered animated headline, typing line, CTAs, and stats */}
          <div className="lg:col-span-6 space-y-6">
            <div
              style={{ animationDelay: '0ms' }}
              className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/35 text-accent text-xs font-semibold tracking-wider uppercase shadow-[0_0_20px_rgba(201,162,39,0.12)]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Built for Lawyers &amp; Citizens
            </div>

            <h1
              style={{ animationDelay: '100ms' }}
              className="animate-fade-in-up text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.08]"
            >
              Your AI{' '}
              <span className="bg-gradient-to-r from-accent-light via-amber-200 to-accent bg-clip-text text-transparent animate-gold-shimmer">
                Legal Assistant
              </span>
            </h1>

            {/* Typing/rotating capability line */}
            <div
              style={{ animationDelay: '180ms' }}
              className="animate-fade-in-up min-h-[28px] flex items-center text-base sm:text-lg font-medium text-accent-light"
            >
              <span>{typedText}</span>
              <span
                aria-hidden="true"
                className="inline-block w-0.5 h-5 ml-1 bg-accent animate-cursor"
              />
            </div>

            <p
              style={{ animationDelay: '260ms' }}
              className="animate-fade-in-up text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed"
            >
              Transcribe. Research. Draft. Get Legal Clarity. Together.
            </p>

            {/* Primary CTA Buttons with hover shine sweep & border glow */}
            <div
              style={{ animationDelay: '340ms' }}
              className="animate-fade-in-up flex flex-wrap items-center gap-4 pt-1"
            >
              <button
                type="button"
                onClick={scrollToFeatures}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white border border-white/20 bg-white/5 hover:bg-white/10 hover:border-accent/60 hover:shadow-[0_0_24px_rgba(201,162,39,0.22)] transition-all cursor-pointer"
              >
                Explore Features
                <ArrowDownRight className="w-4 h-4 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <Link
                to="/register"
                className="btn-shine group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-accent text-navy-950 hover:bg-accent-light shadow-[0_0_28px_rgba(201,162,39,0.38)] hover:shadow-[0_0_40px_rgba(201,162,39,0.62)] transition-all"
              >
                Get Started
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Count-up stats row */}
            <div
              style={{ animationDelay: '430ms' }}
              className="animate-fade-in-up pt-3 grid grid-cols-3 gap-4 max-w-lg border-t border-white/10"
            >
              <div className="pt-3">
                <p className="text-xl sm:text-2xl font-bold text-white">
                  {langCount}{' '}
                  <span className="text-accent text-base font-semibold">Languages</span>
                </p>
                <p className="text-[11px] sm:text-xs text-slate-400">
                  English &amp; Malayalam
                </p>
              </div>

              <div className="pt-3">
                <p className="text-xl sm:text-2xl font-bold text-white">
                  {privacyCount}%{' '}
                  <span className="text-accent text-base font-semibold">Privacy</span>
                </p>
                <p className="text-[11px] sm:text-xs text-slate-400">
                  Audio Privacy
                </p>
              </div>

              <div className="pt-3">
                <p className="text-xl sm:text-2xl font-bold text-white">
                  {sourceCount}%{' '}
                  <span className="text-accent text-base font-semibold">Cited</span>
                </p>
                <p className="text-[11px] sm:text-xs text-slate-400">
                  Source-backed Answers
                </p>
              </div>
            </div>

            {/* Trust line */}
            <div
              style={{ animationDelay: '520ms' }}
              className="animate-fade-in-up flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-accent" />
                Zero audio retention &amp; encrypted transcripts
              </span>
              <span className="hidden sm:inline text-slate-600">|</span>
              <span>Grounded in statutes &amp; case law citations</span>
            </div>
          </div>

          {/* Right column: Floating Glassmorphism UI Showcase */}
          <div
            style={{ animationDelay: '220ms' }}
            className="lg:col-span-6 animate-fade-in-up"
          >
            <HeroShowcase parallax={parallax} />
          </div>
        </div>
      </div>

      {/* Soft curved bottom glow transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
      />
    </section>
  );
}

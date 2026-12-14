import {
  BookOpen,
  Calendar,
  FileScan,
  Gavel,
  Scale,
  Shield,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const WAVE_BAR_DELAYS = [
  '0ms',
  '120ms',
  '240ms',
  '90ms',
  '300ms',
  '160ms',
  '60ms',
];

/**
 * Reusable Live Transcript mini-UI card.
 */
function LiveTranscriptCard({ className = '', style = {} }) {
  return (
    <div
      style={style}
      className={`glass-card rounded-2xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.55)] border border-white/15 ${className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" />
          </span>
          <span className="text-[11px] font-bold tracking-wider uppercase text-white">
            Live Transcript
          </span>
          <span className="text-[10px] text-rose-300 font-medium">Recording</span>
        </div>

        {/* CSS animated audio waveform */}
        <div className="flex items-center gap-0.5 h-4" aria-hidden="true">
          {WAVE_BAR_DELAYS.map((delay, idx) => (
            <span
              key={idx}
              style={{ animationDelay: delay }}
              className="w-0.5 h-3.5 rounded-full bg-accent animate-wave"
            />
          ))}
        </div>
      </div>

      <div className="space-y-2.5 text-xs">
        <div className="rounded-xl bg-navy-900/80 border border-white/10 p-2.5">
          <div className="flex items-center justify-between text-[10px] mb-1">
            <span className="font-semibold text-accent">Lawyer</span>
            <span className="text-slate-400 font-mono">00:12</span>
          </div>
          <p className="text-slate-200 leading-snug">
            Did you receive a formal written eviction notice?
          </p>
        </div>

        <div className="rounded-xl bg-navy-900/80 border border-white/10 p-2.5">
          <div className="flex items-center justify-between text-[10px] mb-1">
            <span className="font-semibold text-sky-400">Client</span>
            <span className="text-slate-400 font-mono">00:18</span>
          </div>
          <p className="text-slate-200 leading-snug">
            Only a short message two days ago without any reason.
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Reusable Legal Answer mini-UI card with AI badge & statutory citation chip.
 */
function LegalAnswerCard({ className = '', style = {} }) {
  return (
    <div
      style={style}
      className={`glass-card-gold rounded-2xl p-4 shadow-[0_22px_55px_rgba(0,0,0,0.6)] ${className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="text-[11px] font-bold tracking-wider uppercase text-accent">
          Legal Answer
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-accent/15 text-accent-light border border-accent/35">
          <Sparkles className="w-2.5 h-2.5" />
          AI-generated
        </span>
      </div>

      <div className="rounded-xl bg-white/10 border border-white/10 px-3 py-2 text-xs text-white font-medium mb-2.5">
        &ldquo;What are my rights as a tenant?&rdquo;
      </div>

      <p className="text-[11px] text-slate-200 leading-relaxed mb-3">
        Tenants are protected against arbitrary eviction and retain the right to
        proper statutory notice and fair dispute resolution.
      </p>

      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-navy-950/80 border border-accent/30 text-[10px] text-amber-100">
        <BookOpen className="w-3 h-3 text-accent shrink-0" />
        <span>Source: Consumer Protection Act, Sec. 2</span>
      </div>
    </div>
  );
}

/**
 * Floating cluster of 5 layered glassmorphism product UI cards.
 * Uses CSS float animations on all cards and subtle mouse parallax on desktop.
 */
export default function HeroShowcase({ parallax = { x: 0, y: 0 } }) {
  // Helper to combine mouse parallax offset with card-specific depth multiplier
  const parallaxStyle = (factor, duration, delay, rotation) => ({
    transform: `translate3d(${parallax.x * factor}px, ${parallax.y * factor}px, 0)`,
    transition: 'transform 0.25s ease-out',
    '--float-dur': duration,
    '--float-delay': delay,
    '--card-rot': rotation,
  });

  return (
    <div className="relative w-full">
      {/* Mobile view: clean simplified stack of 2 cards without parallax */}
      <div className="md:hidden space-y-4 max-w-md mx-auto">
        <LiveTranscriptCard />
        <LegalAnswerCard />
        <div className="glass-card rounded-full px-4 py-2.5 inline-flex items-center gap-2 text-xs font-medium text-slate-200 border border-accent/30">
          <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
          <span>Privacy First: audio never stored</span>
        </div>
      </div>

      {/* Desktop / Tablet view: 5 overlapping floating glass cards + orbit ring */}
      <div className="hidden md:block relative h-[520px] w-full max-w-[540px] mx-auto select-none">
        {/* Soft gold + blue ambient radial glows behind the cluster */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-accent/20 blur-[95px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/3 w-[280px] h-[280px] rounded-full bg-sky-500/15 blur-[90px]"
        />

        {/* Rotating dashed orbit ring with 3 orbiting legal icons */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[410px] h-[410px] rounded-full border border-dashed border-accent/25 animate-orbit"
        >
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-navy-900/90 border border-accent/40 flex items-center justify-center text-accent shadow-lg animate-orbit-counter">
            <Scale className="w-4 h-4" />
          </div>
          <div className="absolute bottom-8 left-4 w-8 h-8 rounded-full bg-navy-900/90 border border-sky-400/40 flex items-center justify-center text-sky-300 shadow-lg animate-orbit-counter">
            <Gavel className="w-4 h-4" />
          </div>
          <div className="absolute bottom-8 right-4 w-8 h-8 rounded-full bg-navy-900/90 border border-accent/40 flex items-center justify-center text-accent shadow-lg animate-orbit-counter">
            <Shield className="w-4 h-4" />
          </div>
        </div>

        {/* e) Floating Privacy First badge (top-right) */}
        <div
          style={parallaxStyle(18, '6.2s', '0.6s', '2deg')}
          className="absolute top-2 right-2 z-40"
        >
          <div className="animate-float-card glass-card rounded-full px-4 py-2 border border-accent/40 shadow-[0_12px_30px_rgba(0,0,0,0.5)] flex items-center gap-2 text-xs font-semibold text-white">
            <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
            <span>Privacy First: audio never stored</span>
          </div>
        </div>

        {/* a) Live Transcript card (top-left) */}
        <div
          style={parallaxStyle(-12, '7.4s', '0s', '-1.5deg')}
          className="absolute top-6 left-0 w-[290px] z-20"
        >
          <LiveTranscriptCard className="animate-float-card" />
        </div>

        {/* b) Legal Answer card (center-right) */}
        <div
          style={parallaxStyle(15, '8.6s', '0.9s', '1.4deg')}
          className="absolute top-28 right-0 w-[295px] z-30"
        >
          <LegalAnswerCard className="animate-float-card" />
        </div>

        {/* c) Case Summary card (bottom-left) */}
        <div
          style={parallaxStyle(-10, '9.4s', '1.5s', '1deg')}
          className="absolute bottom-10 left-2 w-[265px] z-30"
        >
          <div className="animate-float-card glass-card rounded-2xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.55)] border border-white/15">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="text-[11px] font-bold tracking-wider uppercase text-white">
                Case Summary
              </span>
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-sky-500/15 text-sky-300 border border-sky-400/30">
                  Civil
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                  Verified
                </span>
              </div>
            </div>

            <div className="space-y-1.5 text-[11px] text-slate-300">
              <p>
                <span className="text-slate-400">Parties:</span>{' '}
                <span className="text-white font-medium">Meera K. vs. Apex Homes</span>
              </p>
              <p>
                <span className="text-slate-400">Key Fact:</span> Security deposit
                withheld beyond 30-day lease clause.
              </p>
              <div className="pt-1 flex items-center gap-1.5 text-accent font-medium">
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                <span>Next Hearing: 14 May 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* d) Document OCR card (bottom-right) */}
        <div
          style={parallaxStyle(11, '6.8s', '0.4s', '-1.8deg')}
          className="absolute bottom-2 right-4 w-[240px] z-20"
        >
          <div className="animate-float-card glass-card rounded-2xl p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.55)] border border-white/15">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-1.5">
                <FileScan className="w-3.5 h-3.5 text-accent" />
                <span className="text-[11px] font-bold tracking-wider uppercase text-white">
                  Document OCR
                </span>
              </div>
              <span className="text-[10px] font-medium text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded-full">
                Scanning
              </span>
            </div>

            {/* Mini document preview with animated gold scan line */}
            <div className="relative overflow-hidden rounded-xl bg-navy-950/90 border border-white/10 p-3 space-y-2">
              <div className="h-2 w-3/4 rounded bg-slate-600/60" />
              <div className="h-2 w-full rounded bg-slate-700/60" />
              <div className="h-2 w-5/6 rounded bg-slate-700/60" />
              <div className="h-2 w-2/3 rounded bg-slate-700/60" />
              <div className="h-2 w-4/5 rounded bg-slate-600/50" />

              {/* Moving gold scanner laser */}
              <div
                aria-hidden="true"
                className="animate-ocr-scan absolute left-0 right-0 top-1.5 h-0.5 bg-gradient-to-r from-transparent via-accent-light to-transparent shadow-[0_0_12px_rgba(201,162,39,0.95)]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


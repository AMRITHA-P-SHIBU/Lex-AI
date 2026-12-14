import gavelImg from '../../assets/gavel.png';

// Tiny gold sparkles/dust specks drifting upward around the scene
const SCENE_SPARKLES = [
  { left: '12%', bottom: '28%', size: 3, dur: '6.8s', delay: '0s', drift: '10px' },
  { left: '22%', bottom: '48%', size: 2.5, dur: '8.2s', delay: '1.1s', drift: '-8px' },
  { left: '34%', bottom: '36%', size: 3.5, dur: '7.4s', delay: '2.3s', drift: '12px' },
  { left: '48%', bottom: '56%', size: 2, dur: '9.1s', delay: '0.6s', drift: '-10px' },
  { left: '60%', bottom: '32%', size: 3, dur: '6.5s', delay: '1.8s', drift: '8px' },
  { left: '74%', bottom: '46%', size: 2.5, dur: '8.6s', delay: '2.9s', drift: '-12px' },
  { left: '86%', bottom: '34%', size: 3, dur: '7.9s', delay: '0.9s', drift: '9px' },
  { left: '28%', bottom: '68%', size: 2, dur: '8.9s', delay: '3.2s', drift: '7px' },
  { left: '68%', bottom: '66%', size: 2.5, dur: '7.2s', delay: '1.4s', drift: '-9px' },
  { left: '44%', bottom: '24%', size: 3, dur: '6.9s', delay: '2.6s', drift: '11px' },
];

/**
 * Shared gavel visual with ambient floor shadow, gold reflection,
 * expanding impact ring pulse, and 5s float/press animation.
 */
function GavelVisual({ isMobile = false }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Expanding gold shockwave ring synced to the 5s gavel press pulse */}
      <div
        aria-hidden="true"
        className={`animate-impact-ring pointer-events-none absolute bottom-2 left-[52%] -translate-x-1/2 rounded-[100%] border-2 border-accent-light/85 shadow-[0_0_24px_rgba(201,162,39,0.65)] ${
          isMobile ? 'w-36 h-9' : 'w-52 h-12'
        }`}
      />

      {/* Elliptical dark shadow & faint gold reflection on the "floor" */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-[52%] -translate-x-1/2 rounded-[100%] bg-black/75 blur-md ${
          isMobile ? 'w-52 h-7' : 'w-72 h-9'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-1 left-[52%] -translate-x-1/2 rounded-[100%] bg-accent/25 blur-lg ${
          isMobile ? 'w-36 h-5' : 'w-56 h-6'
        }`}
      />

      {/* Transparent gavel.png: fills container cleanly without cropping */}
      <img
        src={gavelImg}
        alt="LexAI wooden gavel, sound block, and floating legal documents"
        className="animate-gavel-combined relative z-10 w-full h-full object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.7)]"
      />
    </div>
  );
}

/**
 * Hero right-side showcase featuring the scaled gavel.png visual,
 * ambient gold/blue radial glows, rotating orbit ring, sparkles,
 * and subtle desktop mouse parallax.
 */
export default function HeroShowcase({ parallax = { x: 0, y: 0 } }) {
  return (
    <div className="relative w-full">
      {/* Mobile layout: full-width below hero text, centered, no parallax */}
      <div className="md:hidden relative w-full max-w-[440px] h-[340px] sm:h-[390px] mx-auto flex items-center justify-center select-none">
        <div
          aria-hidden="true"
          className="animate-impact-glow pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[260px] rounded-full bg-accent/20 blur-[85px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[290px] h-[290px] rounded-full border border-dashed border-accent/25 animate-orbit"
        />

        <div className="animate-fade-in-up relative z-10 w-full h-[90%]">
          <GavelVisual isMobile />
        </div>
      </div>

      {/* Desktop layout: fills 90–100% column width & ~80–90% hero visual height */}
      <div className="hidden md:flex relative w-full max-w-[600px] h-[460px] lg:h-[550px] mx-auto items-center justify-center select-none">
        {/* Soft gold radial glow (brightens on 5s impact) + faint blue glow */}
        <div
          aria-hidden="true"
          className="animate-impact-glow pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[390px] rounded-full bg-accent/20 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[38%] left-[42%] -translate-x-1/2 -translate-y-1/2 w-[320px] h-[280px] rounded-full bg-sky-500/12 blur-[100px]"
        />

        {/* Thin slowly rotating dashed orbit ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] lg:w-[490px] h-[460px] lg:h-[490px] rounded-full border border-dashed border-accent/25 animate-orbit"
        />

        {/* Small gold sparkles drifting upward around the scene */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {SCENE_SPARKLES.map((s, idx) => (
            <span
              key={idx}
              style={{
                left: s.left,
                bottom: s.bottom,
                width: `${s.size}px`,
                height: `${s.size}px`,
                '--dust-dur': s.dur,
                '--dust-delay': s.delay,
                '--dust-drift': s.drift,
                '--dust-opacity': 0.78,
              }}
              className="absolute rounded-full bg-accent-light animate-dust shadow-[0_0_8px_rgba(201,162,39,0.85)]"
            />
          ))}
        </div>

        {/* Main gavel.png with subtle mouse parallax and entrance animation */}
        <div
          style={{
            transform: `translate3d(${parallax.x * 12}px, ${parallax.y * 12}px, 0)`,
            transition: 'transform 0.25s ease-out',
          }}
          className="relative z-10 w-[95%] h-[88%]"
        >
          <div
            style={{ animationDelay: '100ms' }}
            className="animate-fade-in-up w-full h-full"
          >
            <GavelVisual />
          </div>
        </div>
      </div>
    </div>
  );
}

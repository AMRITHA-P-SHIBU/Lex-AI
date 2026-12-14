/**
 * Glassmorphism card with gradient border glow on hover
 * and a rotating/scaling gold-tinted icon circle.
 */
export default function FeatureCard({
  icon: Icon,
  title,
  description,
  badge,
  floatIcon = false,
}) {
  return (
    <div className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-white/15 via-white/5 to-transparent hover:from-accent/65 hover:via-accent/25 hover:to-primary/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_42px_rgba(201,162,39,0.16)] h-full">
      <div className="rounded-[15px] bg-navy-900/85 backdrop-blur-xl p-6 flex flex-col h-full">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div
            className={`w-12 h-12 rounded-full bg-accent/15 border border-accent/35 flex items-center justify-center text-accent shadow-[0_0_20px_rgba(201,162,39,0.12)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-accent/25 ${
              floatIcon ? 'animate-float-gentle' : ''
            }`}
          >
            {Icon && <Icon className="w-5 h-5" />}
          </div>
          {badge && (
            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/5 text-slate-300 border border-white/10 group-hover:border-accent/30 group-hover:text-accent-light transition-colors">
              {badge}
            </span>
          )}
        </div>

        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-accent-light transition-colors">
          {title}
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed flex-1">
          {description}
        </p>
      </div>
    </div>
  );
}

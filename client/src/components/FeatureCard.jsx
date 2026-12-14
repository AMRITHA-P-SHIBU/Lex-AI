/**
 * Glassmorphism card used for platform features and highlights.
 */
export default function FeatureCard({ icon: Icon, title, description, badge }) {
  return (
    <div className="glass-card group rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_12px_36px_rgba(201,162,39,0.12)] flex flex-col h-full">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="w-12 h-12 rounded-xl bg-accent/12 border border-accent/25 flex items-center justify-center text-accent transition-transform duration-300 group-hover:scale-105 group-hover:bg-accent/20">
          {Icon && <Icon className="w-6 h-6" />}
        </div>
        {badge && (
          <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/5 text-slate-300 border border-white/10">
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
  );
}


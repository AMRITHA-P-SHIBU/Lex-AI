import { Sparkles } from 'lucide-react';
import GlassCard from './GlassCard';

/**
 * Empty / "Coming Next" state panel featuring a gently floating icon illustration.
 */
export default function EmptyState({
  icon: Icon = Sparkles,
  badge,
  title = 'Nothing here yet',
  description = 'This module is ready for upcoming workflow features.',
  action,
  className = '',
}) {
  return (
    <GlassCard
      hoverable={false}
      className={`text-center py-14 px-6 flex flex-col items-center justify-center max-w-2xl mx-auto ${className}`}
    >
      {/* Floating icon illustration */}
      <div className="animate-float-gentle relative mb-5">
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-2xl bg-accent/25 blur-xl"
        />
        <div className="relative w-16 h-16 rounded-2xl bg-accent/15 border border-accent/40 flex items-center justify-center text-accent shadow-[0_0_24px_rgba(201,162,39,0.2)]">
          <Icon className="w-8 h-8" />
        </div>
      </div>

      {badge && (
        <span className="mb-3 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest bg-accent/12 text-accent border border-accent/30">
          {badge}
        </span>
      )}

      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-300 max-w-md leading-relaxed">
        {description}
      </p>

      {action && <div className="mt-6">{action}</div>}
    </GlassCard>
  );
}


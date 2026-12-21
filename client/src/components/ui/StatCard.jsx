import { useEffect, useState } from 'react';
import GlassCard from './GlassCard';

/**
 * Dashboard KPI card with numeric count-up animation and gently floating icon.
 */
export default function StatCard({
  icon: Icon,
  label,
  value = 0,
  prefix = '',
  suffix = '',
  trend,
  trendPositive = true,
  subtitle,
}) {
  const numericTarget = typeof value === 'number' ? value : Number(value) || 0;
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      const id = requestAnimationFrame(() => setDisplayValue(numericTarget));
      return () => cancelAnimationFrame(id);
    }

    const duration = 900;
    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * numericTarget));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [numericTarget]);

  return (
    <GlassCard className="flex flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {label}
          </p>
          <p className="mt-2 text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {prefix}
            {displayValue.toLocaleString()}
            {suffix}
          </p>
        </div>

        {Icon && (
          <div className="animate-float-gentle w-11 h-11 rounded-xl bg-accent/15 border border-accent/35 flex items-center justify-center text-accent shrink-0 shadow-[0_0_18px_rgba(201,162,39,0.16)]">
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      {(trend || subtitle) && (
        <div className="flex items-center justify-between gap-2 text-xs pt-2 border-t border-white/10">
          {trend && (
            <span
              className={`font-semibold ${
                trendPositive ? 'text-emerald-400' : 'text-amber-300'
              }`}
            >
              {trend}
            </span>
          )}
          {subtitle && <span className="text-slate-400">{subtitle}</span>}
        </div>
      )}
    </GlassCard>
  );
}


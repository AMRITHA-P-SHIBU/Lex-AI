const STATUS_STYLES = {
  queued: 'bg-slate-500/15 text-slate-300 border-slate-400/30',
  processing: 'bg-sky-500/15 text-sky-300 border-sky-400/35',
  completed: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35',
  failed: 'bg-rose-500/15 text-rose-300 border-rose-400/35',
  generated: 'bg-accent/15 text-accent-light border-accent/40',
  'under review': 'bg-amber-500/15 text-amber-300 border-amber-400/35',
  approved: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35',
  pending: 'bg-amber-500/15 text-amber-300 border-amber-400/35',
  active: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35',
  closed: 'bg-slate-600/20 text-slate-400 border-slate-500/30',
};

const DOT_STYLES = {
  queued: 'bg-slate-400',
  processing: 'bg-sky-400 animate-pulse',
  completed: 'bg-emerald-400',
  failed: 'bg-rose-400',
  generated: 'bg-accent',
  'under review': 'bg-amber-400',
  approved: 'bg-emerald-400',
  pending: 'bg-amber-400',
  active: 'bg-emerald-400',
  closed: 'bg-slate-500',
};

/**
 * Semantic status pill supporting workflow, approval, and case lifecycle states.
 */
export default function StatusBadge({ status = 'pending', className = '' }) {
  const key = String(status).toLowerCase().trim();
  const badgeClasses = STATUS_STYLES[key] || STATUS_STYLES.pending;
  const dotClasses = DOT_STYLES[key] || DOT_STYLES.pending;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize border ${badgeClasses} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotClasses}`} />
      {status}
    </span>
  );
}


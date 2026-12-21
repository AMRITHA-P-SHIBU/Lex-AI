import { Sparkles } from 'lucide-react';

/**
 * Mandatory REQ-47 badge labeling AI-generated outputs across the platform.
 */
export default function AIBadge({ label = 'AI-generated', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-accent/15 text-accent-light border border-accent/40 shadow-[0_0_14px_rgba(201,162,39,0.16)] ${className}`}
    >
      <Sparkles className="w-3 h-3 text-accent" />
      {label}
    </span>
  );
}


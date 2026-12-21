import { AlertTriangle } from 'lucide-react';

/**
 * Reusable legal disclaimer banner for AI outputs and assistant workspaces.
 */
export default function DisclaimerNote({
  message = 'All AI-generated content is informational and not a substitute for professional legal advice.',
  className = '',
}) {
  return (
    <div
      role="note"
      className={`rounded-2xl bg-accent/10 border border-accent/35 px-4 py-3.5 flex items-start sm:items-center gap-3 text-xs sm:text-sm text-amber-100 ${className}`}
    >
      <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center text-accent shrink-0">
        <AlertTriangle className="w-4 h-4" />
      </div>
      <p className="leading-relaxed">
        <span className="font-semibold text-accent mr-1.5">Notice:</span>
        {message}
      </p>
    </div>
  );
}


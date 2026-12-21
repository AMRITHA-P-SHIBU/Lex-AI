import {
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
  XCircle,
} from 'lucide-react';

const VARIANT_CONFIG = {
  success: {
    icon: CheckCircle2,
    classes: 'border-emerald-400/40 bg-emerald-950/90 text-emerald-100',
    iconClass: 'text-emerald-400',
  },
  info: {
    icon: Info,
    classes: 'border-accent/40 bg-navy-900/95 text-slate-100',
    iconClass: 'text-accent',
  },
  warning: {
    icon: AlertTriangle,
    classes: 'border-amber-400/40 bg-amber-950/90 text-amber-100',
    iconClass: 'text-amber-400',
  },
  error: {
    icon: XCircle,
    classes: 'border-rose-400/40 bg-rose-950/90 text-rose-100',
    iconClass: 'text-rose-400',
  },
};

/**
 * Single floating toast notification banner.
 */
export function Toast({
  title,
  message,
  variant = 'info',
  onClose,
}) {
  const config = VARIANT_CONFIG[variant] || VARIANT_CONFIG.info;
  const Icon = config.icon;

  return (
    <div
      role="status"
      className={`animate-toast-in backdrop-blur-xl border rounded-2xl px-4 py-3 shadow-2xl flex items-start gap-3 min-w-[260px] max-w-sm ${config.classes}`}
    >
      <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${config.iconClass}`} />
      <div className="flex-1 min-w-0">
        {title && <p className="text-sm font-semibold">{title}</p>}
        {message && (
          <p className="text-xs opacity-85 mt-0.5 leading-snug">{message}</p>
        )}
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="p-1 rounded-lg opacity-70 hover:opacity-100 hover:bg-white/10 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

/**
 * Fixed bottom-right stack rendering active toast notifications.
 */
export default function ToastContainer({ toasts = [], onDismiss }) {
  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5">
      {toasts.map((t) => (
        <Toast
          key={t.id}
          title={t.title}
          message={t.message}
          variant={t.variant}
          onClose={() => onDismiss?.(t.id)}
        />
      ))}
    </div>
  );
}


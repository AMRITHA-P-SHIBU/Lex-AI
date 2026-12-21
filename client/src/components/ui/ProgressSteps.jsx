import { Check } from 'lucide-react';

/**
 * Multi-step progress indicator for workflows (transcription, OCR, complaints).
 * @param {{
 *   steps: Array<{ label: string, description?: string }>,
 *   currentStep: number
 * }} props
 */
export default function ProgressSteps({ steps = [], currentStep = 0 }) {
  return (
    <ol className="grid grid-cols-1 sm:grid-cols-4 gap-4">
      {steps.map((step, idx) => {
        const isDone = idx < currentStep;
        const isCurrent = idx === currentStep;

        return (
          <li
            key={step.label}
            className={`rounded-2xl p-3.5 border transition-all flex items-center gap-3 ${
              isCurrent
                ? 'border-accent bg-accent/12 shadow-[0_0_18px_rgba(201,162,39,0.16)]'
                : isDone
                  ? 'border-emerald-400/35 bg-emerald-500/10'
                  : 'border-white/10 bg-navy-900/60 opacity-70'
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                isDone
                  ? 'bg-emerald-400 text-navy-950'
                  : isCurrent
                    ? 'bg-accent text-navy-950'
                    : 'bg-white/10 text-slate-300'
              }`}
            >
              {isDone ? <Check className="w-4 h-4" /> : idx + 1}
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-semibold text-white truncate">
                {step.label}
              </p>
              {step.description && (
                <p className="text-[11px] text-slate-400 truncate">
                  {step.description}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}


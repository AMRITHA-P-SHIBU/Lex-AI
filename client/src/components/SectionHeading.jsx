/**
 * Reusable section title block with optional eyebrow badge and subtitle.
 */
export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = 'center',
}) {
  const alignment = align === 'left' ? 'text-left' : 'text-center mx-auto';

  return (
    <div className={`max-w-2xl mb-12 md:mb-16 ${alignment}`}>
      {badge && (
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-accent/10 text-accent border border-accent/25 mb-4">
          {badge}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}


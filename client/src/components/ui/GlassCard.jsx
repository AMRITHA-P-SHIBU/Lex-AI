/**
 * Reusable glassmorphism container with optional hover lift + gold glow
 * and gold-accent variant for AI panels or highlighted sections.
 */
export default function GlassCard({
  children,
  className = '',
  hoverable = true,
  gold = false,
  padding = 'p-6',
}) {
  return (
    <div
      className={`${gold ? 'glass-card-gold' : 'glass-card'} rounded-2xl ${padding} ${
        hoverable ? 'dash-card-hover' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}


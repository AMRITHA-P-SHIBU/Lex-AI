import useInView from '../hooks/useInView';

/**
 * Lightweight scroll-reveal wrapper using useInView.
 * Animates children into view once when they enter the viewport.
 */
export default function Reveal({ children, className = '', delay = 0 }) {
  const [ref, isVisible] = useInView({ threshold: 0.12, triggerOnce: true });

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${isVisible ? 'reveal-visible' : 'reveal-hidden'} ${className}`}
    >
      {children}
    </div>
  );
}

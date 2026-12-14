import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Scale, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'Features', id: 'features' },
  { label: 'How It Works', id: 'how-it-works' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

/**
 * Sticky navigation bar with:
 * - Top gold scroll progress indicator
 * - Transparent-to-blurred dark navy background transition
 * - Active section highlighting & animated gold hover underlines
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      // Compute page scroll progress (0 to 1)
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;
      setScrollProgress(progress);

      // Track active landing section while scrolling on '/'
      if (location.pathname === '/') {
        const offset = 150;
        let current = 'home';
        for (const item of NAV_LINKS) {
          const el = document.getElementById(item.id);
          if (el) {
            const top = el.getBoundingClientRect().top;
            if (top <= offset) {
              current = item.id;
            }
          }
        }
        setActiveSection(current);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Smooth scroll on the landing page, or navigate to landing page hash from auth pages
  const handleAnchorClick = (sectionId) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-navy-950/85 backdrop-blur-lg border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Thin gold scroll progress bar at the very top */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2.5px] bg-white/5 overflow-hidden"
      >
        <div
          style={{ transform: `scaleX(${scrollProgress})` }}
          className="h-full w-full origin-left bg-gradient-to-r from-accent-dark via-accent-light to-accent transition-transform duration-75"
        />
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Logo: "Lex" in white + "AI" in gold */}
        <Link
          to="/"
          onClick={() => handleAnchorClick('home')}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-9 h-9 rounded-lg bg-accent/15 border border-accent/40 flex items-center justify-center text-accent shadow-[0_0_16px_rgba(201,162,39,0.2)] group-hover:bg-accent/25 transition-colors">
            <Scale className="w-5 h-5" />
          </div>
          <span className="text-2xl font-bold tracking-tight">
            <span className="text-white">Lex</span>
            <span className="text-accent">AI</span>
          </span>
        </Link>

        {/* Desktop navigation links with animated gold underline & active state */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => {
            const isActive =
              location.pathname === '/' && activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleAnchorClick(item.id)}
                  className={`relative py-1 text-sm font-medium transition-colors cursor-pointer group ${
                    isActive ? 'text-accent' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-accent-light to-accent origin-left transition-transform duration-300 ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        {/* Desktop auth action buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/login"
            className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-100 border border-white/20 hover:border-accent/60 hover:text-accent hover:shadow-[0_0_16px_rgba(201,162,39,0.2)] transition-all"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="btn-shine px-5 py-2 rounded-xl text-sm font-semibold bg-accent text-navy-950 hover:bg-accent-light shadow-[0_0_20px_rgba(201,162,39,0.3)] hover:shadow-[0_0_28px_rgba(201,162,39,0.5)] transition-all"
          >
            Register
          </Link>
        </div>

        {/* Mobile hamburger button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden p-2 rounded-lg text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile slide-down drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-navy-950/95 backdrop-blur-xl px-4 py-5 space-y-4">
          <ul className="space-y-2">
            {NAV_LINKS.map((item) => {
              const isActive =
                location.pathname === '/' && activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleAnchorClick(item.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-accent/12 text-accent border border-accent/30'
                        : 'text-slate-200 hover:bg-white/5 hover:text-accent'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-3">
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="text-center px-4 py-2.5 rounded-xl text-sm font-semibold text-white border border-white/20 hover:border-accent/60 transition-colors"
            >
              Login
            </Link>
            <Link
              to="/register"
              onClick={() => setMobileOpen(false)}
              className="text-center px-4 py-2.5 rounded-xl text-sm font-semibold bg-accent text-navy-950 hover:bg-accent-light transition-colors"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

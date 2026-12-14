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
 * Sticky navigation bar.
 * Starts transparent at the top of the page and shifts to blurred dark navy on scroll.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

        {/* Desktop navigation links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => handleAnchorClick(item.id)}
                className="text-sm font-medium text-slate-300 hover:text-accent transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop auth action buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/login"
            className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-100 border border-white/20 hover:border-accent/60 hover:text-accent transition-all"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-5 py-2 rounded-xl text-sm font-semibold bg-accent text-navy-950 hover:bg-accent-light shadow-[0_0_20px_rgba(201,162,39,0.3)] hover:shadow-[0_0_26px_rgba(201,162,39,0.5)] transition-all"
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
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleAnchorClick(item.id)}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-accent transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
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


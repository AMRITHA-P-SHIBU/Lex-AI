import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bell,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Gavel,
  Globe,
  LogOut,
  Menu,
  Scale,
  Search,
  Shield,
  UserCircle,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/authContext';

const LANGUAGES = ['English', 'Malayalam', 'Hindi', 'Tamil'];

const MOCK_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Transcription completed',
    detail: 'Speaker labels ready for Client Intake #104.',
    time: '4m ago',
    status: 'completed',
  },
  {
    id: 'n2',
    title: 'OCR extraction processing',
    detail: 'Scanning Lease_Agreement_2026.pdf (Page 3 of 5).',
    time: '18m ago',
    status: 'processing',
  },
  {
    id: 'n3',
    title: 'Verification status update',
    detail: 'Bar Council credential queue synced with Admin.',
    time: '2h ago',
    status: 'approved',
  },
];

// Subtle floating dust specks behind dashboard content
const DASH_DUST = [
  { left: '10%', bottom: '18%', size: 2.5, dur: '12s', delay: '0s', drift: '10px' },
  { left: '28%', bottom: '62%', size: 2, dur: '14s', delay: '2s', drift: '-12px' },
  { left: '52%', bottom: '24%', size: 3, dur: '11s', delay: '1s', drift: '8px' },
  { left: '72%', bottom: '70%', size: 2, dur: '15s', delay: '3s', drift: '-10px' },
  { left: '88%', bottom: '30%', size: 2.5, dur: '13s', delay: '1.5s', drift: '12px' },
  { left: '42%', bottom: '80%', size: 2, dur: '16s', delay: '4s', drift: '-8px' },
];

// Low-opacity corner legal icons drifting gently behind the workspace
const CORNER_ICONS = [
  { Icon: Scale, pos: 'top-10 right-10', size: 64, dur: '18s', delay: '0s' },
  { Icon: Gavel, pos: 'bottom-20 right-12', size: 56, dur: '20s', delay: '2s' },
  { Icon: FileText, pos: 'bottom-24 left-8', size: 52, dur: '17s', delay: '1s' },
  { Icon: Shield, pos: 'top-14 left-10', size: 54, dur: '19s', delay: '3s' },
  { Icon: BookOpen, pos: 'top-1/2 right-6', size: 48, dur: '21s', delay: '1.5s' },
];

/**
 * Shared dashboard shell used by Lawyer, Citizen, and Admin portals.
 */
export default function DashboardLayout({
  title = 'Dashboard',
  menuItems = [],
  children,
}) {
  const { user, role, language, setLanguage, logout } = useAuth();
  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // Close topbar dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  const profilePath =
    role === 'lawyer'
      ? '/lawyer/profile'
      : role === 'citizen'
        ? '/citizen/profile'
        : '/admin/dashboard';

  const initials = (user?.name || 'LX')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex">
      {/* Mobile drawer backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Left Sidebar (collapsible on desktop, slide-over drawer on mobile) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen flex flex-col bg-navy-900/95 backdrop-blur-xl border-r border-white/10 transition-all duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${collapsed ? 'w-64 lg:w-20' : 'w-64'}`}
      >
        {/* Sidebar Brand + Collapse Button */}
        <div className="h-16 px-4 border-b border-white/10 flex items-center justify-between gap-2 shrink-0">
          <Link to="/" className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-accent/15 border border-accent/40 flex items-center justify-center text-accent shrink-0 shadow-[0_0_14px_rgba(201,162,39,0.2)]">
              <Scale className="w-5 h-5" />
            </div>
            {!collapsed && (
              <span className="text-xl font-bold tracking-tight truncate">
                <span className="text-white">Lex</span>
                <span className="text-accent">AI</span>
              </span>
            )}
          </Link>

          {/* Desktop collapse button */}
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden lg:inline-flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>

          {/* Mobile close button */}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation drawer"
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role badge strip */}
        {!collapsed && (
          <div className="px-4 pt-4 pb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-accent/12 text-accent border border-accent/30">
              {role} Portal
            </span>
          </div>
        )}

        {/* Role-specific navigation menu */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    collapsed ? 'lg:justify-center' : ''
                  } ${
                    isActive
                      ? 'bg-accent/15 text-accent border border-accent/35 shadow-[0_0_16px_rgba(201,162,39,0.14)]'
                      : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom User Card */}
        <div className="p-3 border-t border-white/10 shrink-0">
          <div
            className={`glass-card rounded-2xl p-3 flex items-center gap-3 ${
              collapsed ? 'lg:justify-center' : ''
            }`}
          >
            <div className="w-9 h-9 rounded-xl bg-accent/20 border border-accent/40 flex items-center justify-center text-accent font-bold text-xs shrink-0">
              {initials}
            </div>

            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white truncate">
                  {user?.name || 'LexAI User'}
                </p>
                <p className="text-[11px] text-slate-400 truncate">
                  {user?.email || ''}
                </p>
              </div>
            )}

            {!collapsed && (
              <button
                type="button"
                onClick={handleLogout}
                title="Logout"
                aria-label="Logout"
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-300 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 bg-navy-950/80 backdrop-blur-xl border-b border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <h2 className="text-base sm:text-lg font-bold text-white truncate">
              {title}
            </h2>
          </div>

          {/* Global search + Language switcher + Notifications + Avatar menu */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Global Search */}
            <div className="hidden md:block relative w-56 lg:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cases, docs, laws..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-navy-900/90 border border-white/15 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              />
            </div>

            {/* Language Switcher stored in AuthContext */}
            <div className="relative flex items-center">
              <Globe className="w-3.5 h-3.5 text-accent absolute left-2.5 pointer-events-none" />
              <select
                aria-label="Select preferred language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="pl-7 pr-3 py-1.5 rounded-xl bg-navy-900/90 border border-white/15 text-xs font-medium text-slate-200 focus:outline-none focus:border-accent cursor-pointer"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>

            {/* Notifications Bell Dropdown */}
            <div ref={notifRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((p) => !p);
                  setProfileOpen(false);
                }}
                aria-label="Open notifications"
                className="relative p-2 rounded-xl bg-navy-900/80 border border-white/15 text-slate-200 hover:border-accent/50 hover:text-accent transition-colors cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 glass-card bg-navy-900/95 border border-accent/30 rounded-2xl shadow-2xl overflow-hidden animate-toast-in">
                  <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-white">
                      Notifications
                    </span>
                    <span className="text-[11px] text-accent font-medium">
                      {MOCK_NOTIFICATIONS.length} updates
                    </span>
                  </div>
                  <ul className="divide-y divide-white/10">
                    {MOCK_NOTIFICATIONS.map((item) => (
                      <li
                        key={item.id}
                        className="px-4 py-3 hover:bg-white/[0.03] transition-colors flex items-start gap-3"
                      >
                        {item.status === 'processing' ? (
                          <Clock className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-white">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                            {item.detail}
                          </p>
                          <p className="text-[10px] text-slate-500 mt-1">
                            {item.time}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* User Avatar Menu */}
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((p) => !p);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-xl bg-navy-900/80 border border-white/15 hover:border-accent/50 transition-colors cursor-pointer"
              >
                <div className="w-7 h-7 rounded-lg bg-accent/20 text-accent text-xs font-bold flex items-center justify-center">
                  {initials}
                </div>
                <span className="hidden sm:inline text-xs font-medium text-slate-200 max-w-[110px] truncate">
                  {user?.name || 'User'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-52 glass-card bg-navy-900/95 border border-accent/30 rounded-2xl shadow-2xl overflow-hidden py-1.5 animate-toast-in">
                  <div className="px-4 py-2 border-b border-white/10">
                    <p className="text-xs font-semibold text-white truncate">
                      {user?.name}
                    </p>
                    <p className="text-[11px] text-accent capitalize">{role}</p>
                  </div>

                  <Link
                    to={profilePath}
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-200 hover:bg-white/5 hover:text-accent transition-colors"
                  >
                    <UserCircle className="w-4 h-4" />
                    Profile
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs text-rose-300 hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Workspace Canvas with subtle ambient aurora, dust & corner icons */}
        <main className="relative flex-1 overflow-hidden">
          {/* Drifting aurora blobs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-20 w-[460px] h-[400px] rounded-full bg-primary/35 blur-[140px] animate-aurora-a"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[360px] rounded-full bg-accent/8 blur-[140px] animate-aurora-b"
          />

          {/* Faint radial-masked grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.035] hero-grid-mask"
            style={{
              backgroundImage:
                'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
              backgroundSize: '56px 56px',
            }}
          />

          {/* Faint gold dust particles (hidden on small screens for performance) */}
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-0 overflow-hidden"
          >
            {DASH_DUST.map((d, idx) => (
              <span
                key={idx}
                style={{
                  left: d.left,
                  bottom: d.bottom,
                  width: `${d.size}px`,
                  height: `${d.size}px`,
                  '--dust-dur': d.dur,
                  '--dust-delay': d.delay,
                  '--dust-drift': d.drift,
                  '--dust-opacity': 0.35,
                }}
                className="absolute rounded-full bg-accent-light animate-dust"
              />
            ))}
          </div>

          {/* Low-opacity corner legal icons behind content */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute inset-0 overflow-hidden"
          >
            {CORNER_ICONS.map(({ Icon, pos, size, dur, delay }, idx) => (
              <div
                key={idx}
                style={{ '--drift-dur': dur, '--drift-delay': delay }}
                className={`absolute ${pos} text-white/[0.04] animate-float-slow-icon`}
              >
                <Icon style={{ width: size, height: size }} strokeWidth={1.2} />
              </div>
            ))}
          </div>

          {/* Page content */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
            {children}
          </div>
        </main>

        {/* Persistent REQ-48 slim legal disclaimer footer strip */}
        <footer className="relative z-10 border-t border-white/10 bg-navy-950/90 px-4 sm:px-6 py-2.5 text-center text-[11px] sm:text-xs text-slate-400">
          AI-generated content is informational and not a substitute for legal advice.
        </footer>
      </div>
    </div>
  );
}


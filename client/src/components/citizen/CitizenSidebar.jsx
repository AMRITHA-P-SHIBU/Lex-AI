import {
  ClipboardCheck,
  FolderOpen,
  History,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Scale,
  Settings,
  ShieldCheck,
  UserCircle,
  X,
} from 'lucide-react';

const CITIZEN_NAV_ITEMS = [
  { id: 'dashboard', label: { English: 'Dashboard', Malayalam: 'ഡാഷ്‌ബോർഡ്' }, icon: LayoutDashboard },
  { id: 'assistant', label: { English: 'AI Legal Assistant', Malayalam: 'AI നിയമ സഹായി' }, icon: MessageSquare },
  { id: 'rights', label: { English: 'Rights & Information', Malayalam: 'അവകാശങ്ങളും വിവരങ്ങളും' }, icon: ShieldCheck },
  { id: 'complaints', label: { English: 'Complaints', Malayalam: 'പരാതികൾ' }, icon: ClipboardCheck },
  { id: 'documents', label: { English: 'My Documents', Malayalam: 'എന്റെ രേഖകൾ' }, icon: FolderOpen },
  { id: 'history', label: { English: 'My Chat History', Malayalam: 'ചാറ്റ് ചരിത്രം' }, icon: History },
  { id: 'profile', label: { English: 'Profile', Malayalam: 'പ്രൊഫൈൽ' }, icon: UserCircle },
  { id: 'settings', label: { English: 'Settings', Malayalam: 'ക്രമീകരണങ്ങൾ' }, icon: Settings },
];

/**
 * Persistent left dark-navy navigation sidebar inspired by the citizen reference
 * layout, listing all LexAI citizen services and ending with "Justice for All".
 */
export default function CitizenSidebar({
  activeTab,
  onSelectTab,
  onLogout,
  language = 'English',
  mobileOpen = false,
  onCloseMobile,
  counts = {},
}) {
  const langKey = language === 'Malayalam' ? 'Malayalam' : 'English';

  const handleSelect = (id) => {
    onSelectTab(id);
    if (onCloseMobile) onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-navy-900/95 border-r border-white/10 text-slate-100 select-none">
      {/* Top Brand Logo */}
      <div className="px-6 pt-7 pb-6 flex items-center justify-between border-b border-white/8">
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/45 flex items-center justify-center text-accent shadow-[0_0_20px_rgba(201,162,39,0.25)] group-hover:bg-accent/25 transition-colors">
            <Scale className="w-5 h-5" />
          </div>
          <span className="text-2xl font-bold tracking-tight">
            <span className="text-white">Lex</span>
            <span className="text-accent">AI</span>
          </span>
        </button>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* All Citizen Services Navigation */}
      <nav className="flex-1 overflow-y-auto px-3.5 py-5 space-y-1.5">
        {CITIZEN_NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          const badge = counts[id];
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleSelect(id)}
              className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                isActive
                  ? 'bg-accent text-navy-950 font-semibold shadow-[0_0_22px_rgba(201,162,39,0.32)]'
                  : 'text-slate-300 hover:bg-white/8 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3 truncate">
                <Icon
                  className={`w-4.5 h-4.5 shrink-0 ${
                    isActive ? 'text-navy-950' : 'text-accent/85'
                  }`}
                />
                <span className="truncate">{label[langKey]}</span>
              </span>
              {badge > 0 && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                    isActive
                      ? 'bg-navy-950/20 text-navy-950'
                      : 'bg-accent/15 text-accent border border-accent/30'
                  }`}
                >
                  {badge}
                </span>
              )}
            </button>
          );
        })}

        {/* Logout item matching reference sidebar */}
        <div className="pt-3 mt-3 border-t border-white/10">
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-300 hover:bg-rose-500/12 hover:text-rose-200 transition-colors cursor-pointer"
          >
            <LogOut className="w-4.5 h-4.5 shrink-0" />
            <span>{langKey === 'Malayalam' ? 'ലോഗൗട്ട്' : 'Logout'}</span>
          </button>
        </div>
      </nav>

      {/* Bottom Justice for All Emblem (inspired by reference image) */}
      <div className="px-6 py-6 border-t border-white/8 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 w-40 h-20 rounded-full bg-accent/15 blur-2xl"
        />
        <div className="relative z-10 flex flex-col items-center text-center gap-1.5">
          <div className="w-11 h-11 rounded-2xl bg-accent/12 border border-accent/35 flex items-center justify-center text-accent shadow-[0_0_20px_rgba(201,162,39,0.18)]">
            <Scale className="w-6 h-6" />
          </div>
          <p className="text-xs font-semibold tracking-wider uppercase text-accent/95">
            {langKey === 'Malayalam' ? 'എല്ലാവർക്കും നീതി' : 'Justice for All'}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent left sidebar */}
      <aside className="hidden lg:block w-68 xl:w-72 shrink-0 h-screen sticky top-0">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            onClick={onCloseMobile}
            aria-hidden="true"
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}

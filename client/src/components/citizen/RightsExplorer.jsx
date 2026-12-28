import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Plus,
  Search,
} from 'lucide-react';
import gavelImg from '../../assets/gavel.png';
import { RIGHTS_CATEGORIES } from '../../data/citizenKnowledge';

/**
 * Reference-inspired Legal Rights & Information browser styled in LexAI's
 * consistent dark navy & gold palette. Every category maps straight into the chatbot.
 */
export default function RightsExplorer({
  selectedCategoryId = 'consumer',
  onSelectCategory,
  onAskInChatbot,
  onStartComplaint,
  language = 'English',
}) {
  const [search, setSearch] = useState('');
  const langKey = language === 'Malayalam' ? 'Malayalam' : 'English';

  const filteredCategories = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return RIGHTS_CATEGORIES;
    return RIGHTS_CATEGORIES.filter(
      (cat) =>
        cat.label.English.toLowerCase().includes(q) ||
        cat.label.Malayalam.toLowerCase().includes(q) ||
        cat.points.English.some((p) => p.toLowerCase().includes(q)) ||
        cat.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [search]);

  const activeCategory =
    RIGHTS_CATEGORIES.find((c) => c.id === selectedCategoryId) ||
    filteredCategories[0] ||
    RIGHTS_CATEGORIES[0];

  return (
    <div className="space-y-6">
      {/* Top Banner matching reference layout with gavel artwork */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-navy-900 via-primary/55 to-navy-800 border border-white/10 p-6 sm:p-8 flex items-center justify-between gap-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-16 w-64 h-64 rounded-full bg-accent/18 blur-[90px]"
        />
        <div className="relative z-10 flex items-center gap-4 sm:gap-5">
          <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-accent/15 border border-accent/40 flex items-center justify-center text-accent shrink-0 shadow-[0_0_24px_rgba(201,162,39,0.2)]">
            <BookOpen className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              {langKey === 'Malayalam'
                ? 'നിയമാവകാശങ്ങളും വിവരങ്ങളും'
                : 'Legal Rights & Information'}
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              {langKey === 'Malayalam'
                ? 'നിങ്ങളുടെ അവകാശങ്ങൾ അറിയുക. സുരക്ഷിതരായിരിക്കുക.'
                : 'Know your rights. Stay informed. Map any issue straight into chat.'}
            </p>
          </div>
        </div>

        <img
          src={gavelImg}
          alt="LexAI legal gavel"
          className="hidden md:block w-36 h-24 object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)] shrink-0 relative z-10"
        />
      </div>

      {/* Search Bar */}
      <div className="relative max-w-2xl">
        <Search className="w-4.5 h-4.5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={
            langKey === 'Malayalam'
              ? 'നിങ്ങളുടെ അവകാശങ്ങൾ തിരയുക...'
              : 'Search for your legal rights...'
          }
          className="w-full pl-11 pr-4 py-3 rounded-2xl bg-navy-900/90 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
        />
      </div>

      {/* 2-Column Category Browser + Active Rights Detail */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Left: Browse by Category */}
        <div className="xl:col-span-5 glass-card rounded-3xl p-5 space-y-3">
          <h3 className="text-sm font-semibold text-white px-2">
            {langKey === 'Malayalam' ? 'വിഭാഗം തിരഞ്ഞെടുക്കുക' : 'Browse by Category'}
          </h3>
          <div className="space-y-1.5">
            {filteredCategories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = activeCategory.id === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-left text-sm font-medium transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-accent/15 border-accent/50 text-accent shadow-[0_0_20px_rgba(201,162,39,0.16)]'
                      : 'bg-navy-950/40 border-transparent text-slate-300 hover:bg-white/6 hover:text-white'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-accent text-navy-950' : 'bg-white/5 text-slate-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="truncate">{cat.label[langKey]}</span>
                </button>
              );
            })}
            {filteredCategories.length === 0 && (
              <p className="text-xs text-slate-400 px-3 py-4">
                {langKey === 'Malayalam'
                  ? 'പൊരുത്തപ്പെടുന്ന വിഭാഗം കണ്ടെത്താനായില്ല.'
                  : 'No matching rights category found. Ask LexAI directly in chat!'}
              </p>
            )}
          </div>
        </div>

        {/* Right: Selected Category Card */}
        <div className="xl:col-span-7 glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-widest bg-accent/10 text-accent border border-accent/30 mb-2">
                {langKey === 'Malayalam' ? 'പൗരാവകാശ സംഗ്രഹം' : 'Rights Summary'}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {activeCategory.title[langKey]}
              </h3>
              <p className="text-sm text-slate-300 mt-1.5">
                {activeCategory.intro[langKey]}
              </p>
            </div>

            <ul className="space-y-3">
              {activeCategory.points[langKey].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-slate-100">
                  <CheckCircle2 className="w-4.5 h-4.5 text-accent shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 pt-2">
              {activeCategory.sources.map((src) => (
                <span
                  key={src}
                  className="px-2.5 py-1 rounded-lg bg-navy-950/75 border border-white/10 text-[11px] text-slate-300"
                >
                  {src}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onAskInChatbot(activeCategory)}
              className="btn-shine inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-accent text-navy-950 hover:bg-accent-light shadow-[0_0_20px_rgba(201,162,39,0.3)] transition-all cursor-pointer"
            >
              {langKey === 'Malayalam' ? 'ചാറ്റ്ബോട്ടിൽ ചോദിക്കുക' : 'Learn More in Chat'}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onStartComplaint(activeCategory.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-white/6 border border-white/15 hover:border-accent/50 hover:text-accent transition-all cursor-pointer"
            >
              {langKey === 'Malayalam' ? 'പരാതി തയ്യാറാക്കുക' : 'Draft Complaint'}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Need Legal Help Banner (matching reference image) */}
      <button
        type="button"
        onClick={() => onAskInChatbot(activeCategory)}
        className="w-full text-left glass-card-gold rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 hover:border-accent/60 transition-all cursor-pointer group"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent shrink-0">
            <Lightbulb className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">
              {langKey === 'Malayalam' ? 'നിയമ സഹായം ആവശ്യമുണ്ടോ?' : 'Need legal help?'}
            </p>
            <p className="text-xs text-slate-300">
              {langKey === 'Malayalam'
                ? 'LexAI ചാറ്റ്ബോട്ടിനോട് ചോദിക്കുക അല്ലെങ്കിൽ ഉടൻ പരാതി തയ്യാറാക്കുക.'
                : 'Ask LexAI directly in chat or draft a formal complaint step by step.'}
            </p>
          </div>
        </div>
        <div className="w-9 h-9 rounded-full border border-accent/45 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-navy-950 transition-colors shrink-0">
          <Plus className="w-5 h-5" />
        </div>
      </button>
    </div>
  );
}

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ClipboardCheck,
  Copy,
  Download,
  FileText,
  FolderOpen,
  Globe,
  History,
  Menu,
  MessageSquare,
  Plus,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import gavelImg from '../../assets/gavel.png';
import CitizenChatbot from '../../components/citizen/CitizenChatbot';
import CitizenSidebar from '../../components/citizen/CitizenSidebar';
import RightsExplorer from '../../components/citizen/RightsExplorer';
import { useAuth } from '../../context/authContext';
import {
  COMPLAINT_TEMPLATES,
  RIGHTS_CATEGORIES,
  SERVICE_LABELS,
  generateComplaintDraft,
  getWelcomeMessage,
  mapMessageToService,
} from '../../data/citizenKnowledge';
import { supabase } from '../../lib/supabase';

function formatTime(dateInput) {
  const date = dateInput ? new Date(dateInput) : new Date();
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'LA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function CitizenDashboard({ defaultTab = 'dashboard' }) {
  const { user, language, setLanguage, refreshProfile, logout } = useAuth();
  const navigate = useNavigate();

  const langKey = language === 'Malayalam' ? 'Malayalam' : 'English';
  const firstName = useMemo(
    () => (user?.name || 'Citizen').trim().split(/\s+/)[0],
    [user?.name]
  );

  const [activeTab, setActiveTab] = useState(defaultTab);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('consumer');
  const [toast, setToast] = useState(null);

  const handleSelectTab = useCallback(
    (tabId) => {
      setActiveTab(tabId);
      navigate(`/citizen/${tabId}`, { replace: true });
    },
    [navigate]
  );

  // Supabase-backed chats & messages
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [historySearch, setHistorySearch] = useState('');

  // Supabase-backed documents (saved complaint drafts)
  const [documents, setDocuments] = useState([]);
  const [selectedDocId, setSelectedDocId] = useState(null);

  // Guided complaint form state
  const [complaintForm, setComplaintForm] = useState({
    category: 'consumer',
    respondent: '',
    incidentDate: '',
    details: '',
    relief: '',
  });
  const [draftPreview, setDraftPreview] = useState('');
  const [savingDoc, setSavingDoc] = useState(false);

  // Profile editor state (seeded from loaded authenticated user)
  const [profileForm, setProfileForm] = useState(() => ({
    fullName: user?.fullName || user?.name || '',
    phone: user?.phone || '',
    cityState: user?.cityState || '',
  }));
  const [savingProfile, setSavingProfile] = useState(false);

  const notify = useCallback((message, tone = 'success') => {
    setToast({ message, tone });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3200);
  }, []);

  const userId = user?.id;

  // Load chats and documents from Supabase for this citizen
  useEffect(() => {
    if (!userId) return;
    let active = true;

    Promise.all([
      supabase
        .from('citizen_chats')
        .select('id, title, active_service, category, language, created_at, updated_at')
        .eq('user_id', userId)
        .order('updated_at', { ascending: false }),
      supabase
        .from('citizen_documents')
        .select('id, title, doc_type, category, content, language, status, created_at')
        .eq('user_id', userId)
        .order('created_at', { ascending: false }),
    ]).then(([chatRes, docRes]) => {
      if (!active) return;
      if (chatRes.data) setChats(chatRes.data);
      if (docRes.data) {
        setDocuments(docRes.data);
        setSelectedDocId((prev) => prev || docRes.data[0]?.id || null);
      }
    });

    return () => {
      active = false;
    };
  }, [userId]);

  // Always show a fresh bilingual welcome message when no thread messages exist yet
  const displayedMessages = useMemo(() => {
    if (messages.length > 0) return messages;
    return [
      {
        id: 'welcome-init',
        ...getWelcomeMessage(language, firstName),
        timestamp: formatTime(),
      },
    ];
  }, [messages, language, firstName]);

  const startNewChat = (service = 'assistant') => {
    setActiveChatId(null);
    setMessages([]);
    handleSelectTab(service === 'dashboard' ? 'dashboard' : 'assistant');
  };

  const openChatThread = async (chat) => {
    setActiveChatId(chat.id);
    const { data: msgRows, error } = await supabase
      .from('citizen_messages')
      .select('id, sender, content, mapped_service, mapped_category, sources, actions, created_at')
      .eq('chat_id', chat.id)
      .order('created_at', { ascending: true });

    if (error) {
      notify('Could not load chat messages.', 'error');
      return;
    }

    setMessages(
      (msgRows || []).map((m) => ({
        id: m.id,
        sender: m.sender,
        content: m.content,
        mappedService: m.mapped_service,
        mappedCategory: m.mapped_category,
        sources: Array.isArray(m.sources) ? m.sources : [],
        actions: Array.isArray(m.actions) ? m.actions : [],
        timestamp: formatTime(m.created_at),
      }))
    );
    setActiveTab('assistant');
  };

  const deleteChatThread = async (chatId) => {
    const { error } = await supabase
      .from('citizen_chats')
      .delete()
      .eq('id', chatId);

    if (error) {
      notify('Could not delete conversation.', 'error');
      return;
    }

    setChats((prev) => prev.filter((c) => c.id !== chatId));
    if (activeChatId === chatId) {
      startNewChat('history');
      setActiveTab('history');
    }
    notify(langKey === 'Malayalam' ? 'ചാറ്റ് നീക്കം ചെയ്തു.' : 'Conversation deleted.');
  };

  const sendMessage = async (text, options = {}) => {
    if (!text.trim() || !user?.id) return;
    const trimmed = text.trim();
    const targetService = options.switchToTab || (activeTab === 'complaints' ? 'complaints' : 'assistant');

    if (options.switchToTab) {
      setActiveTab(options.switchToTab);
    }

    const userMsgLocal = {
      id: `u-${Date.now()}`,
      sender: 'user',
      content: trimmed,
      timestamp: formatTime(),
    };

    setMessages((prev) => {
      const seed =
        prev.length === 0
          ? [
              {
                id: 'welcome-init',
                ...getWelcomeMessage(language, firstName),
                timestamp: formatTime(),
              },
            ]
          : prev;
      return [...seed, userMsgLocal];
    });
    setIsTyping(true);

    // Compute mapped service response
    const aiReply = mapMessageToService(trimmed, targetService, language);
    if (aiReply.mappedCategory) {
      setSelectedCategory(aiReply.mappedCategory);
    }

    // Create chat row if this is the first message
    let chatId = activeChatId;
    if (!chatId) {
      const title = trimmed.length > 52 ? `${trimmed.slice(0, 52)}...` : trimmed;
      const { data: createdChat } = await supabase
        .from('citizen_chats')
        .insert({
          user_id: user.id,
          title,
          active_service: aiReply.mappedService === 'complaints' ? 'complaints' : aiReply.mappedService === 'rights' ? 'rights' : 'assistant',
          category: aiReply.mappedCategory,
          language,
        })
        .select('id, title, active_service, category, language, created_at, updated_at')
        .single();

      if (createdChat) {
        chatId = createdChat.id;
        setActiveChatId(createdChat.id);
        setChats((prev) => [createdChat, ...prev]);
      }
    } else {
      await supabase
        .from('citizen_chats')
        .update({
          active_service: aiReply.mappedService === 'complaints' ? 'complaints' : aiReply.mappedService === 'rights' ? 'rights' : 'assistant',
          category: aiReply.mappedCategory || undefined,
          updated_at: new Date().toISOString(),
        })
        .eq('id', chatId);
    }

    // Persist user message
    if (chatId) {
      await supabase.from('citizen_messages').insert({
        chat_id: chatId,
        user_id: user.id,
        sender: 'user',
        content: trimmed,
      });
    }

    // Natural short typing delay for smooth chatbot feel
    await new Promise((resolve) => setTimeout(resolve, 420));

    const aiMsgLocal = {
      id: `a-${Date.now()}`,
      ...aiReply,
      timestamp: formatTime(),
    };

    setMessages((prev) => [...prev, aiMsgLocal]);
    setIsTyping(false);

    if (chatId) {
      await supabase.from('citizen_messages').insert({
        chat_id: chatId,
        user_id: user.id,
        sender: 'ai',
        content: aiReply.content,
        mapped_service: aiReply.mappedService,
        mapped_category: aiReply.mappedCategory,
        sources: aiReply.sources || [],
        actions: aiReply.actions || [],
      });
    }
  };

  const handleChatbotAction = (action) => {
    if (!action) return;
    if (action.type === 'open_rights') {
      setSelectedCategory(action.payload || 'consumer');
      setActiveTab('rights');
    } else if (action.type === 'open_complaint') {
      setComplaintForm((prev) => ({
        ...prev,
        category: action.payload || selectedCategory || 'consumer',
      }));
      setActiveTab('complaints');
    } else if (action.type === 'ask' && action.payload) {
      sendMessage(action.payload, { switchToTab: 'assistant' });
    }
  };

  const handleAskCategoryInChatbot = (cat) => {
    setSelectedCategory(cat.id);
    sendMessage(cat.samplePrompt[langKey], { switchToTab: 'assistant' });
  };

  const handleStartComplaintFromCategory = (categoryId) => {
    setComplaintForm((prev) => ({ ...prev, category: categoryId }));
    setDraftPreview('');
    setActiveTab('complaints');
  };

  const handleGenerateDraft = (e) => {
    e.preventDefault();
    const generated = generateComplaintDraft({
      ...complaintForm,
      userName: user?.fullName || user?.name,
      userPhone: user?.phone,
      cityState: user?.cityState,
      language,
    });
    setDraftPreview(generated);
    notify(
      langKey === 'Malayalam'
        ? 'പരാതി കരട് തയ്യാറായി!'
        : 'Formal complaint draft generated!'
    );
  };

  const handleSaveDocument = async () => {
    if (!draftPreview || !user?.id) return;
    setSavingDoc(true);
    const catObj =
      RIGHTS_CATEGORIES.find((c) => c.id === complaintForm.category) ||
      RIGHTS_CATEGORIES[0];
    const title = `${catObj.title[langKey]} — ${
      complaintForm.respondent.trim() || 'Draft Complaint'
    }`;

    const { data, error } = await supabase
      .from('citizen_documents')
      .insert({
        user_id: user.id,
        chat_id: activeChatId,
        title,
        doc_type: 'complaint',
        category: complaintForm.category,
        content: draftPreview,
        language,
        status: 'draft',
      })
      .select('id, title, doc_type, category, content, language, status, created_at')
      .single();

    setSavingDoc(false);

    if (error) {
      notify('Could not save document. Please try again.', 'error');
      return;
    }

    setDocuments((prev) => [data, ...prev]);
    setSelectedDocId(data.id);
    notify(
      langKey === 'Malayalam'
        ? 'പരാതി "എന്റെ രേഖകൾ" വിഭാഗത്തിൽ സേവ് ചെയ്തു.'
        : 'Saved to My Documents!'
    );
  };

  const handleCopyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      notify(langKey === 'Malayalam' ? 'കോപ്പി ചെയ്തു!' : 'Copied to clipboard!');
    } catch {
      notify('Could not copy text.', 'error');
    }
  };

  const handleDownloadText = (title, content) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '_') || 'lexai_draft'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteDocument = async (docId) => {
    const { error } = await supabase
      .from('citizen_documents')
      .delete()
      .eq('id', docId);
    if (error) {
      notify('Could not delete document.', 'error');
      return;
    }
    setDocuments((prev) => prev.filter((d) => d.id !== docId));
    setSelectedDocId((prev) => (prev === docId ? null : prev));
    notify(langKey === 'Malayalam' ? 'രേഖ നീക്കം ചെയ്തു.' : 'Document deleted.');
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!user?.id) return;
    setSavingProfile(true);
    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: profileForm.fullName.trim() || user.name,
        phone: profileForm.phone.trim() || null,
        city_state: profileForm.cityState.trim() || null,
      })
      .eq('id', user.id);

    setSavingProfile(false);

    if (error) {
      notify(error.message || 'Could not update profile.', 'error');
      return;
    }

    await refreshProfile();
    notify(
      langKey === 'Malayalam' ? 'പ്രൊഫൈൽ അപ്ഡേറ്റ് ചെയ്തു!' : 'Profile updated!'
    );
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const filteredChats = useMemo(() => {
    const q = historySearch.trim().toLowerCase();
    if (!q) return chats;
    return chats.filter((c) => c.title.toLowerCase().includes(q));
  }, [chats, historySearch]);

  const activeDocument =
    documents.find((d) => d.id === selectedDocId) || documents[0] || null;

  const quickServiceCards = [
    {
      id: 'assistant',
      icon: MessageSquare,
      title: SERVICE_LABELS.assistant[langKey],
      desc:
        langKey === 'Malayalam'
          ? 'ഏത് സംശയവും ചോദിക്കുക; ശരിയായ സേവനം ലഭിക്കും'
          : 'Ask freely and auto-map to the right legal workflow',
    },
    {
      id: 'rights',
      icon: ShieldCheck,
      title: SERVICE_LABELS.rights[langKey],
      desc:
        langKey === 'Malayalam'
          ? '6 പ്രധാന പൗരാവകാശ വിഭാഗങ്ങൾ ലളിതമായി അറിയാം'
          : 'Browse 6 everyday legal rights categories',
    },
    {
      id: 'complaints',
      icon: ClipboardCheck,
      title: SERVICE_LABELS.complaints[langKey],
      desc:
        langKey === 'Malayalam'
          ? 'ഘട്ടം ഘട്ടമായി ഔദ്യോഗിക പരാതി തയ്യാറാക്കുക'
          : 'Generate a formal complaint draft ready to file',
    },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex">
      {/* Persistent Left Dark-Navy Sidebar with all Citizen Services */}
      <CitizenSidebar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onLogout={handleLogout}
        language={language}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        counts={{
          history: chats.length,
          documents: documents.length,
        }}
      />

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col relative overflow-x-hidden">
        {/* Subtle homepage-matched background aurora & grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -top-32 right-0 w-[480px] h-[480px] rounded-full bg-primary/25 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 opacity-[0.035] hero-grid-mask"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Top Bar matching reference greeting + language switcher */}
        <header className="sticky top-0 z-30 h-18 px-4 sm:px-8 bg-navy-950/85 backdrop-blur-lg border-b border-white/8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:text-accent cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold text-white truncate">
                {SERVICE_LABELS[activeTab]?.[langKey] || 'Citizen Dashboard'}
              </h1>
              <p className="hidden sm:block text-[11px] text-slate-400">
                {langKey === 'Malayalam'
                  ? 'എല്ലാ സേവനങ്ങളും LexAI ചാറ്റ്ബോട്ടുമായി ബന്ധിപ്പിച്ചിരിക്കുന്നു'
                  : 'All services seamlessly connected through LexAI Chatbot'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            {/* Bilingual Toggle: English / Malayalam */}
            <div className="hidden sm:flex items-center p-0.5 rounded-xl bg-navy-900 border border-white/12">
              {['English', 'Malayalam'].map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    language === lang
                      ? 'bg-accent text-navy-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {lang === 'Malayalam' ? 'മലയാളം' : 'EN'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => startNewChat('assistant')}
              className="btn-shine hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-accent text-navy-950 hover:bg-accent-light shadow-[0_0_16px_rgba(201,162,39,0.28)] transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              {langKey === 'Malayalam' ? 'പുതിയ ചാറ്റ്' : 'New Chat'}
            </button>

            {/* Reference Greeting + Avatar Initials */}
            <div className="flex items-center gap-2.5 pl-2 border-l border-white/10">
              <span className="hidden md:inline text-sm font-medium text-slate-200">
                {langKey === 'Malayalam' ? `നമസ്കാരം, ${firstName}!` : `Hello, ${firstName}!`}
              </span>
              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className="w-9 h-9 rounded-full bg-accent/20 border border-accent/45 text-accent text-xs font-bold flex items-center justify-center hover:bg-accent hover:text-navy-950 transition-colors cursor-pointer"
              >
                {getInitials(user?.name)}
              </button>
            </div>
          </div>
        </header>

        {/* Active Service Body */}
        <main className="relative z-10 flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto space-y-6">
          {/* 1. DASHBOARD OVERVIEW + CENTRAL CHATBOT */}
          {activeTab === 'dashboard' && (
            <>
              {/* Hero Welcome Banner inspired by reference */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-navy-900 via-primary/50 to-navy-800 border border-white/10 p-6 sm:p-7 flex items-center justify-between gap-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 right-10 w-64 h-64 rounded-full bg-accent/18 blur-[90px]"
                />
                <div className="relative z-10 space-y-2 max-w-xl">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest bg-accent/12 text-accent border border-accent/35">
                    <Sparkles className="w-3.5 h-3.5" />
                    {langKey === 'Malayalam' ? 'പൗര പോർട്ടൽ' : 'Citizen Legal Hub'}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {langKey === 'Malayalam'
                      ? `നമസ്കാരം, ${firstName}! ഇന്ന് എന്താണ് സഹായം വേണ്ടത്?`
                      : `Welcome back, ${firstName}! How can LexAI help?`}
                  </h2>
                  <p className="text-sm text-slate-300">
                    {langKey === 'Malayalam'
                      ? 'താഴെയുള്ള ചാറ്റ്ബോട്ടിൽ നിങ്ങളുടെ പ്രശ്നം എഴുതുകയോ ഇടത് വശത്തെ സേവനം തിരഞ്ഞെടുക്കുകയോ ചെയ്യൂ.'
                      : 'Start typing below — our chatbot maps your issue directly to Rights & Information, Complaints, or Legal Guidance.'}
                  </p>
                </div>

                <img
                  src={gavelImg}
                  alt="LexAI legal gavel"
                  className="hidden md:block w-40 h-28 object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.7)] shrink-0 relative z-10"
                />
              </div>

              {/* 3 Quick Service Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {quickServiceCards.map(({ id, icon: Icon, title, desc }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    className="dash-card-hover glass-card rounded-2xl p-5 text-left flex items-start justify-between gap-3 cursor-pointer group"
                  >
                    <div className="space-y-2">
                      <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/35 flex items-center justify-center text-accent">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm font-semibold text-white">{title}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-accent group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                  </button>
                ))}
              </div>

              {/* Central Interactive Chatbot directly on Dashboard */}
              <CitizenChatbot
                messages={displayedMessages}
                onSendMessage={sendMessage}
                onAction={handleChatbotAction}
                isTyping={isTyping}
                language={language}
                activeService="dashboard"
                compact
              />
            </>
          )}

          {/* 2. FOCUSED AI LEGAL ASSISTANT CHATBOT */}
          {activeTab === 'assistant' && (
            <CitizenChatbot
              messages={displayedMessages}
              onSendMessage={sendMessage}
              onAction={handleChatbotAction}
              isTyping={isTyping}
              language={language}
              activeService="assistant"
            />
          )}

          {/* 3. RIGHTS & INFORMATION (MATCHING REFERENCE IMAGE) */}
          {activeTab === 'rights' && (
            <RightsExplorer
              selectedCategoryId={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onAskInChatbot={handleAskCategoryInChatbot}
              onStartComplaint={handleStartComplaintFromCategory}
              language={language}
            />
          )}

          {/* 4. COMPLAINT GENERATOR */}
          {activeTab === 'complaints' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              <form
                onSubmit={handleGenerateDraft}
                className="xl:col-span-6 glass-card rounded-3xl p-6 space-y-4"
              >
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-widest bg-accent/12 text-accent border border-accent/30 mb-2">
                    {langKey === 'Malayalam' ? 'പരാതി തയ്യാറാക്കൽ' : 'Guided Drafter'}
                  </span>
                  <h2 className="text-xl font-bold text-white">
                    {langKey === 'Malayalam'
                      ? 'ഔദ്യോഗിക പരാതി തയ്യാറാക്കുക'
                      : 'Draft a Formal Complaint'}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {langKey === 'Malayalam'
                      ? 'വിശദാംശങ്ങൾ നൽകുക; ഉടൻ തയ്യാറാക്കിയ പരാതി കരട് ലഭിക്കും.'
                      : 'Fill the key details below to generate a structured complaint ready to save or download.'}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    {langKey === 'Malayalam' ? 'പരാതിയുടെ വിഭാഗം' : 'Complaint Category'}
                  </label>
                  <select
                    value={complaintForm.category}
                    onChange={(e) =>
                      setComplaintForm((p) => ({ ...p, category: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-900 border border-white/15 text-sm text-white focus:outline-none focus:border-accent"
                  >
                    {COMPLAINT_TEMPLATES.map((tpl) => (
                      <option key={tpl.id} value={tpl.id}>
                        {tpl.label[langKey]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      {langKey === 'Malayalam'
                        ? 'എതിർകക്ഷി / സ്ഥാപനം'
                        : 'Against (Company / Person)'}
                    </label>
                    <input
                      type="text"
                      value={complaintForm.respondent}
                      onChange={(e) =>
                        setComplaintForm((p) => ({ ...p, respondent: e.target.value }))
                      }
                      placeholder={langKey === 'Malayalam' ? 'സ്ഥാപനത്തിന്റെ പേര്' : 'e.g. XYZ Electronics'}
                      className="w-full px-4 py-2.5 rounded-xl bg-navy-900/90 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      {langKey === 'Malayalam' ? 'സംഭവ തീയതി' : 'Incident Date'}
                    </label>
                    <input
                      type="date"
                      value={complaintForm.incidentDate}
                      onChange={(e) =>
                        setComplaintForm((p) => ({ ...p, incidentDate: e.target.value }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-navy-900/90 border border-white/15 text-sm text-white focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    {langKey === 'Malayalam' ? 'സംഭവവിവരണം' : 'What happened?'}
                  </label>
                  <textarea
                    rows={4}
                    value={complaintForm.details}
                    onChange={(e) =>
                      setComplaintForm((p) => ({ ...p, details: e.target.value }))
                    }
                    placeholder={
                      langKey === 'Malayalam'
                        ? 'തീയതി, ബിൽ നമ്പർ, പ്രധാന വിവരങ്ങൾ എന്നിവ ഇവിടെ എഴുതുക...'
                        : 'Include invoice/order numbers, amounts, and brief sequence of events...'
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-900/90 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    {langKey === 'Malayalam' ? 'ആവശ്യപ്പെടുന്ന പരിഹാരം' : 'Relief / Resolution Requested'}
                  </label>
                  <input
                    type="text"
                    value={complaintForm.relief}
                    onChange={(e) =>
                      setComplaintForm((p) => ({ ...p, relief: e.target.value }))
                    }
                    placeholder={
                      langKey === 'Malayalam'
                        ? 'ഉദാ: മുഴുവൻ റീഫണ്ട് / നഷ്ടപരിഹാരം'
                        : 'e.g. Full refund of Rs. 15,000'
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-900/90 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent"
                  />
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    className="btn-shine flex-1 py-3 rounded-xl text-sm font-semibold bg-accent text-navy-950 hover:bg-accent-light shadow-[0_0_20px_rgba(201,162,39,0.28)] cursor-pointer"
                  >
                    {langKey === 'Malayalam' ? 'പരാതി തയ്യാറാക്കുക' : 'Generate Complaint Draft'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      sendMessage(
                        complaintForm.details.trim() ||
                          `Help me file a ${complaintForm.category} complaint against ${complaintForm.respondent || 'the responsible party'}.`,
                        { switchToTab: 'assistant' }
                      )
                    }
                    className="px-4 py-3 rounded-xl text-sm font-semibold text-white bg-white/6 border border-white/15 hover:border-accent/50 hover:text-accent cursor-pointer"
                  >
                    {langKey === 'Malayalam' ? 'ചാറ്റിൽ ചോദിക്കുക' : 'Ask in Chat'}
                  </button>
                </div>
              </form>

              <div className="xl:col-span-6 glass-card rounded-3xl p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <FileText className="w-4.5 h-4.5 text-accent" />
                      {langKey === 'Malayalam' ? 'പരാതി കരട്' : 'Draft Preview'}
                    </h3>
                    {draftPreview && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyText(draftPreview)}
                          className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-accent cursor-pointer"
                          title="Copy"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDownloadText('lexai_complaint', draftPreview)}
                          className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-accent cursor-pointer"
                          title="Download"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  {draftPreview ? (
                    <pre className="w-full min-h-[340px] max-h-[420px] overflow-y-auto whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed text-slate-100 bg-navy-950/80 border border-white/10 rounded-2xl p-4">
                      {draftPreview}
                    </pre>
                  ) : (
                    <div className="min-h-[340px] rounded-2xl border border-dashed border-white/15 bg-navy-950/40 flex flex-col items-center justify-center text-center p-6 gap-2.5">
                      <ClipboardCheck className="w-8 h-8 text-accent/70" />
                      <p className="text-sm font-medium text-slate-200">
                        {langKey === 'Malayalam'
                          ? 'നിങ്ങളുടെ കരട് ഇവിടെ കാണാം'
                          : 'Your generated complaint draft will appear here'}
                      </p>
                      <p className="text-xs text-slate-400 max-w-xs">
                        {langKey === 'Malayalam'
                          ? 'ഇടത് വശത്തെ ഫോം പൂരിപ്പിച്ച് "പരാതി തയ്യാറാക്കുക" ക്ലിക്ക് ചെയ്യൂ.'
                          : 'Complete the form on the left and click Generate Complaint Draft.'}
                      </p>
                    </div>
                  )}
                </div>

                {draftPreview && (
                  <button
                    type="button"
                    disabled={savingDoc}
                    onClick={handleSaveDocument}
                    className="btn-shine w-full py-3 rounded-xl text-sm font-semibold bg-accent text-navy-950 hover:bg-accent-light disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    {savingDoc
                      ? 'Saving...'
                      : langKey === 'Malayalam'
                        ? '"എന്റെ രേഖകൾ" വിഭാഗത്തിൽ സേവ് ചെയ്യുക'
                        : 'Save to My Documents'}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* 5. MY DOCUMENTS */}
          {activeTab === 'documents' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              <div className="xl:col-span-5 glass-card rounded-3xl p-5 space-y-3">
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <FolderOpen className="w-4.5 h-4.5 text-accent" />
                    {langKey === 'Malayalam' ? 'സേവ് ചെയ്ത രേഖകൾ' : 'Saved Drafts'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('complaints')}
                    className="text-xs font-semibold text-accent hover:text-accent-light cursor-pointer"
                  >
                    + {langKey === 'Malayalam' ? 'പുതിയത്' : 'New Draft'}
                  </button>
                </div>

                {documents.length === 0 ? (
                  <p className="text-xs text-slate-400 px-2 py-8 text-center">
                    {langKey === 'Malayalam'
                      ? 'ഇതുവരെ രേഖകളൊന്നും സേവ് ചെയ്തിട്ടില്ല.'
                      : 'No saved documents yet. Draft a complaint to store it here.'}
                  </p>
                ) : (
                  <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
                    {documents.map((doc) => {
                      const isActive = activeDocument?.id === doc.id;
                      return (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => setSelectedDocId(doc.id)}
                          className={`w-full text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                            isActive
                              ? 'bg-accent/15 border-accent/50'
                              : 'bg-navy-950/50 border-white/8 hover:border-white/20'
                          }`}
                        >
                          <p className="text-sm font-semibold text-white truncate">
                            {doc.title}
                          </p>
                          <p className="text-[11px] text-slate-400 mt-1">
                            {new Date(doc.created_at).toLocaleDateString()} · {doc.language}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="xl:col-span-7 glass-card rounded-3xl p-6 space-y-4">
                {activeDocument ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-lg font-bold text-white">
                        {activeDocument.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyText(activeDocument.content)}
                          className="p-2 rounded-lg bg-white/6 border border-white/12 text-slate-200 hover:text-accent cursor-pointer"
                          title="Copy"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleDownloadText(activeDocument.title, activeDocument.content)
                          }
                          className="p-2 rounded-lg bg-white/6 border border-white/12 text-slate-200 hover:text-accent cursor-pointer"
                          title="Download"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteDocument(activeDocument.id)}
                          className="p-2 rounded-lg bg-rose-500/12 border border-rose-400/30 text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-100 bg-navy-950/80 border border-white/10 rounded-2xl p-5 max-h-[520px] overflow-y-auto">
                      {activeDocument.content}
                    </pre>
                  </>
                ) : (
                  <div className="py-20 text-center space-y-3">
                    <FolderOpen className="w-10 h-10 text-accent/60 mx-auto" />
                    <p className="text-sm text-slate-300">
                      {langKey === 'Malayalam'
                        ? 'കാണാനായി ഒരു രേഖ തിരഞ്ഞെടുക്കുക.'
                        : 'Select a saved document on the left or draft a new complaint.'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 6. MY CHAT HISTORY */}
          {activeTab === 'history' && (
            <div className="glass-card rounded-3xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <History className="w-5 h-5 text-accent" />
                    {langKey === 'Malayalam' ? 'എന്റെ ചാറ്റ് ചരിത്രം' : 'My Chat History'}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {langKey === 'Malayalam'
                      ? 'മുൻകാല സംഭാഷണങ്ങൾ തുറന്ന് തുടർന്നും ചാറ്റ് ചെയ്യാം.'
                      : 'Saved securely in Supabase. Click any thread to continue in the chatbot.'}
                  </p>
                </div>
                <input
                  type="text"
                  value={historySearch}
                  onChange={(e) => setHistorySearch(e.target.value)}
                  placeholder={langKey === 'Malayalam' ? 'ചാറ്റുകൾ തിരയുക...' : 'Search conversations...'}
                  className="px-4 py-2 rounded-xl bg-navy-900 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent"
                />
              </div>

              {filteredChats.length === 0 ? (
                <div className="py-14 text-center space-y-3">
                  <MessageSquare className="w-9 h-9 text-accent/60 mx-auto" />
                  <p className="text-sm text-slate-300">
                    {langKey === 'Malayalam'
                      ? 'ഇതുവരെ ചാറ്റ് ചരിത്രമില്ല.'
                      : 'No saved conversations yet.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => startNewChat('assistant')}
                    className="btn-shine px-5 py-2.5 rounded-xl text-sm font-semibold bg-accent text-navy-950 cursor-pointer"
                  >
                    {langKey === 'Malayalam' ? 'ആദ്യ ചാറ്റ് തുടങ്ങുക' : 'Start Your First Chat'}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredChats.map((chat) => (
                    <div
                      key={chat.id}
                      className="rounded-2xl bg-navy-950/60 border border-white/10 p-4 flex items-start justify-between gap-3 hover:border-accent/40 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => openChatThread(chat)}
                        className="flex-1 text-left cursor-pointer min-w-0"
                      >
                        <p className="text-sm font-semibold text-white truncate">
                          {chat.title}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 mt-2">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-accent/15 text-accent border border-accent/30">
                            {SERVICE_LABELS[chat.active_service]?.[langKey] || 'AI Assistant'}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            {new Date(chat.updated_at).toLocaleDateString()} · {chat.language}
                          </span>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteChatThread(chat.id)}
                        aria-label="Delete chat"
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-300 hover:bg-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 7. PROFILE */}
          {activeTab === 'profile' && (
            <form
              onSubmit={handleSaveProfile}
              className="glass-card rounded-3xl p-6 sm:p-8 max-w-2xl space-y-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-accent/20 border border-accent/45 text-accent text-xl font-bold flex items-center justify-center">
                  {getInitials(user?.name)}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">{user?.name}</h2>
                  <p className="text-xs text-slate-400">{user?.email}</p>
                  <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                    Citizen Account
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={profileForm.fullName}
                    onChange={(e) =>
                      setProfileForm((p) => ({ ...p, fullName: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-900 border border-white/15 text-sm text-white focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={profileForm.phone}
                    onChange={(e) =>
                      setProfileForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-900 border border-white/15 text-sm text-white focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    City / State
                  </label>
                  <input
                    type="text"
                    value={profileForm.cityState}
                    onChange={(e) =>
                      setProfileForm((p) => ({ ...p, cityState: e.target.value }))
                    }
                    placeholder="Kochi, Kerala"
                    className="w-full px-4 py-2.5 rounded-xl bg-navy-900 border border-white/15 text-sm text-white focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingProfile}
                className="btn-shine px-6 py-3 rounded-xl text-sm font-semibold bg-accent text-navy-950 hover:bg-accent-light disabled:opacity-60 cursor-pointer"
              >
                {savingProfile ? 'Saving...' : 'Save Profile Changes'}
              </button>
            </form>
          )}

          {/* 8. SETTINGS */}
          {activeTab === 'settings' && (
            <div className="glass-card rounded-3xl p-6 sm:p-8 max-w-2xl space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Globe className="w-5 h-5 text-accent" />
                  {langKey === 'Malayalam' ? 'ഭാഷാ ക്രമീകരണങ്ങൾ' : 'Language & Preferences'}
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  {langKey === 'Malayalam'
                    ? 'LexAI ഇംഗ്ലീഷും മലയാളവും പിന്തുണയ്ക്കുന്നു.'
                    : 'Choose your preferred language for the interface, chatbot, and drafted complaints.'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {['English', 'Malayalam'].map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => {
                      setLanguage(lang);
                      notify(
                        lang === 'Malayalam'
                          ? 'ഭാഷ മലയാളമാക്കി മാറ്റി.'
                          : 'Language switched to English.'
                      );
                    }}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                      language === lang
                        ? 'bg-accent/15 border-accent text-accent'
                        : 'bg-navy-950/50 border-white/12 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <p className="font-semibold text-sm">
                      {lang === 'Malayalam' ? 'Malayalam (മലയാളം)' : 'English'}
                    </p>
                    <p className="text-[11px] opacity-80 mt-0.5">
                      {lang === 'Malayalam'
                        ? 'ചാറ്റ്ബോട്ടും പരാതികളും മലയാളത്തിൽ'
                        : 'Chatbot & complaint drafts in English'}
                    </p>
                  </button>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10 text-xs text-slate-400 space-y-1.5">
                <p className="font-semibold text-slate-200">Privacy &amp; Data Protection</p>
                <p>
                  Your conversations and complaint drafts are protected by Supabase
                  Row Level Security so only your account can read or modify them.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Subtle Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl text-xs sm:text-sm font-medium border shadow-2xl animate-toast-in ${
            toast.tone === 'error'
              ? 'bg-rose-950/95 border-rose-400/50 text-rose-100'
              : 'bg-navy-900/95 border-accent/50 text-amber-100'
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}

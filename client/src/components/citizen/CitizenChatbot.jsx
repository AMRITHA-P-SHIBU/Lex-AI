import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  Compass,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import DisclaimerNote from '../ui/DisclaimerNote';
import { RIGHTS_CATEGORIES, SERVICE_LABELS } from '../../data/citizenKnowledge';

/**
 * Central Citizen Chatbot that maps user messages to LexAI services
 * (AI Legal Assistant, Rights & Information, Complaint Generator) with
 * clickable action chips, statutory citations, and bilingual support.
 */
export default function CitizenChatbot({
  messages = [],
  onSendMessage,
  onAction,
  isTyping = false,
  language = 'English',
  activeService = 'assistant',
  compact = false,
  placeholder,
}) {
  const [input, setInput] = useState('');
  const endRef = useRef(null);
  const langKey = language === 'Malayalam' ? 'Malayalam' : 'English';

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, isTyping]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;
    setInput('');
    onSendMessage(trimmed);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const quickPrompts =
    langKey === 'Malayalam'
      ? [
          'കടയുടമ റീഫണ്ട് നൽകുന്നില്ല',
          'രണ്ട് മാസത്തെ ശമ്പളം ലഭിച്ചില്ല',
          'യു.പി.ഐ തട്ടിപ്പ് പരാതി',
          'സെക്യൂരിറ്റി ഡെപ്പോസിറ്റ് തിരികെ ലഭിക്കുന്നില്ല',
        ]
      : [
          'Defective product refund refused',
          'Unpaid salary & no notice',
          'UPI / online scam report',
          'Landlord keeping my deposit',
        ];

  return (
    <div
      className={`glass-card rounded-3xl flex flex-col overflow-hidden border border-white/10 shadow-2xl ${
        compact ? 'min-h-[440px] max-h-[580px]' : 'h-[calc(100vh-148px)] min-h-[520px]'
      }`}
    >
      {/* Chatbot Header */}
      <div className="px-5 py-3.5 bg-navy-900/80 border-b border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-accent/15 border border-accent/40 flex items-center justify-center text-accent shadow-[0_0_16px_rgba(201,162,39,0.2)]">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              LexAI Chatbot
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                {langKey === 'Malayalam' ? 'സജീവം' : 'Live'}
              </span>
            </h3>
            <p className="text-[11px] text-slate-400">
              {langKey === 'Malayalam'
                ? 'നിങ്ങളുടെ സന്ദേശം ശരിയായ സേവനത്തിലേക്ക് ഓട്ടോമാറ്റിക്കായി മാപ്പ് ചെയ്യുന്നു'
                : 'Auto-maps your question to the right LexAI service'}
            </p>
          </div>
        </div>

        <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-[11px] font-medium text-accent">
          <Compass className="w-3.5 h-3.5" />
          {SERVICE_LABELS[activeService]?.[langKey] || SERVICE_LABELS.assistant[langKey]}
        </span>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-5">
        {messages.map((msg, idx) => {
          const isUser = msg.sender === 'user';
          const catObj = msg.mappedCategory
            ? RIGHTS_CATEGORIES.find((c) => c.id === msg.mappedCategory)
            : null;
          const mappedLabel = msg.mappedService
            ? `${SERVICE_LABELS[msg.mappedService]?.[langKey] || SERVICE_LABELS.assistant[langKey]}${
                catObj ? ` · ${catObj.label[langKey]}` : ''
              }`
            : null;

          return (
            <div
              key={msg.id || idx}
              className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                  isUser
                    ? 'bg-primary/75 border-white/20 text-white'
                    : 'bg-accent/15 border-accent/40 text-accent'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[85%] rounded-2xl p-4 space-y-3 ${
                  isUser
                    ? 'bg-primary/65 border border-white/15 text-white'
                    : 'glass-card-gold text-slate-100'
                }`}
              >
                {!isUser && mappedLabel && (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent/15 border border-accent/35 text-[10px] font-semibold uppercase tracking-wider text-accent">
                      <Compass className="w-3 h-3" />
                      {langKey === 'Malayalam' ? 'മാപ്പ് ചെയ്ത സേവനം:' : 'Mapped Service:'}{' '}
                      {mappedLabel}
                    </span>
                    {msg.timestamp && (
                      <span className="text-[10px] text-slate-400">{msg.timestamp}</span>
                    )}
                  </div>
                )}

                <div className="text-sm leading-relaxed whitespace-pre-line">
                  {msg.content
                    .split(/(\*\*.*?\*\*)/g)
                    .map((part, i) =>
                      part.startsWith('**') && part.endsWith('**') ? (
                        <strong key={i} className="text-white font-semibold">
                          {part.slice(2, -2)}
                        </strong>
                      ) : (
                        <span key={i}>{part}</span>
                      )
                    )}
                </div>

                {/* Citations */}
                {Array.isArray(msg.sources) && msg.sources.length > 0 && (
                  <div className="pt-2 border-t border-white/10 flex flex-wrap gap-2">
                    {msg.sources.map((src) => (
                      <span
                        key={src}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-navy-950/80 border border-accent/30 text-[11px] text-amber-100"
                      >
                        <BookOpen className="w-3 h-3 text-accent shrink-0" />
                        {src}
                      </span>
                    ))}
                  </div>
                )}

                {/* Action chips to jump directly into mapped services */}
                {!isUser && Array.isArray(msg.actions) && msg.actions.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {msg.actions.map((action) => (
                      <button
                        key={action.label}
                        type="button"
                        onClick={() => onAction?.(action)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-accent/15 text-accent-light border border-accent/40 hover:bg-accent hover:text-navy-950 transition-all cursor-pointer"
                      >
                        {action.label}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    ))}
                  </div>
                )}

                {isUser && msg.timestamp && (
                  <p className="text-[10px] text-slate-300/70 text-right">
                    {msg.timestamp}
                  </p>
                )}
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-accent/15 border border-accent/40 flex items-center justify-center text-accent shrink-0">
              <Sparkles className="w-4 h-4 animate-pulse" />
            </div>
            <div className="glass-card-gold rounded-2xl px-4 py-3 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-accent animate-bounce [animation-delay:0ms]" />
              <span className="w-2 h-2 rounded-full bg-accent animate-bounce [animation-delay:150ms]" />
              <span className="w-2 h-2 rounded-full bg-accent animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Quick Prompts + Composer */}
      <div className="px-4 sm:px-5 pt-3 pb-4 bg-navy-900/85 border-t border-white/10 space-y-3">
        <div className="flex flex-wrap gap-2">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => onSendMessage(prompt)}
              disabled={isTyping}
              className="px-3 py-1 rounded-full text-[11px] font-medium text-slate-200 bg-white/5 border border-white/12 hover:border-accent/50 hover:text-accent transition-colors cursor-pointer disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-end gap-2.5">
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              placeholder ||
              (langKey === 'Malayalam'
                ? 'നിങ്ങളുടെ നിയമപരമായ ചോദ്യം ഇവിടെ ടൈപ്പ് ചെയ്യുക...'
                : 'Describe your legal question or issue — LexAI will map the right service...')
            }
            className="flex-1 resize-none px-4 py-3 rounded-xl bg-navy-950/90 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent max-h-32"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            aria-label="Send message"
            className="btn-shine h-11.5 px-5 rounded-xl bg-accent text-navy-950 font-semibold hover:bg-accent-light disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(201,162,39,0.3)] transition-all flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline text-sm">
              {langKey === 'Malayalam' ? 'അയയ്ക്കുക' : 'Send'}
            </span>
          </button>
        </form>

        <DisclaimerNote
          className="!py-2 !px-3 !text-[11px] !rounded-xl"
          message={
            langKey === 'Malayalam'
              ? 'AI നൽകുന്ന വിവരങ്ങൾ നിയമപരമായ അറിവിനായി മാത്രമുള്ളതാണ്; ഔദ്യോഗിക അഭിഭാഷക ഉപദേശത്തിന് പകരമല്ല.'
              : 'AI guidance is informational only and does not replace advice from a qualified advocate.'
          }
        />
      </div>
    </div>
  );
}

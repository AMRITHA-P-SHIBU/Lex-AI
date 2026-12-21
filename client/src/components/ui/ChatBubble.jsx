import { BookOpen, Bot, User } from 'lucide-react';
import AIBadge from './AIBadge';

/**
 * Chat message bubble for AI Assistant and Legal Research conversations.
 */
export default function ChatBubble({
  sender = 'ai',
  message,
  timestamp,
  sources = [],
  showAIBadge = true,
}) {
  const isUser = sender === 'user';

  return (
    <div className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar icon */}
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
          isUser
            ? 'bg-primary/70 border-white/20 text-white'
            : 'bg-accent/15 border-accent/40 text-accent'
        }`}
      >
        {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
      </div>

      {/* Bubble body */}
      <div
        className={`max-w-[82%] rounded-2xl p-4 space-y-2.5 ${
          isUser
            ? 'bg-primary/65 border border-white/15 text-white'
            : 'glass-card-gold text-slate-100'
        }`}
      >
        {!isUser && showAIBadge && (
          <div className="flex items-center justify-between gap-2">
            <AIBadge />
            {timestamp && (
              <span className="text-[11px] text-slate-400">{timestamp}</span>
            )}
          </div>
        )}

        <p className="text-sm leading-relaxed whitespace-pre-line">{message}</p>

        {sources.length > 0 && (
          <div className="pt-2 border-t border-white/10 flex flex-wrap gap-2">
            {sources.map((src) => (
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

        {isUser && timestamp && (
          <p className="text-[10px] text-slate-300/70 text-right">{timestamp}</p>
        )}
      </div>
    </div>
  );
}


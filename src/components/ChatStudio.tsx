import { useEffect, useRef, useState, type FormEvent } from 'react';
import { History, Loader2, Moon, Plus, Send, Sun, Trash2, X } from 'lucide-react';
import { QUICK_QUESTIONS } from '../data/foodCatalog';
import type { ChatMessage, ChatSessionRecord } from '../types/food';
import { ChatBubble } from './ChatBubble';

interface ChatStudioProps {
  messages: ChatMessage[];
  sessions: ChatSessionRecord[];
  activeSessionId: string;
  isLoading: boolean;
  isDark: boolean;
  inputRef: React.RefObject<HTMLInputElement | null>;
  onSendMessage: (text: string) => void;
  onClearChat: () => void;
  onNewChat: () => void;
  onSelectSession: (sessionId: string) => void;
  onDeleteSession: (sessionId: string) => void;
  onRetryLast: () => void;
  onToggleTheme: () => void;
}

export function ChatStudio({
  messages,
  sessions,
  activeSessionId,
  isLoading,
  isDark,
  inputRef,
  onSendMessage,
  onClearChat,
  onNewChat,
  onSelectSession,
  onDeleteSession,
  onRetryLast,
  onToggleTheme,
}: ChatStudioProps) {
  const [input, setInput] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = messagesContainerRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    setInput('');
    onSendMessage(trimmed);
  };

  const formatSessionDate = (ts: number) => {
    try {
      return new Intl.DateTimeFormat(undefined, {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }).format(new Date(ts));
    } catch {
      return '';
    }
  };

  return (
    <section id="chat" className="py-14 sm:py-20 bg-white dark:bg-[#140F12]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#C2315E] dark:text-[#F48FB1]">
              Interactive Assistant
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1F171B] dark:text-[#FDF7F9]">
              Chat with FoodieBot
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5E4A53] dark:text-[#CBB6C0]">
            Ask for recipes, ingredient swaps, South or North Indian classics, healthy bowls, or cooking tips.
          </p>
        </div>

        {/* Main Chat Container */}
        <div className="relative overflow-hidden rounded-3xl border border-[#F8BBD0] dark:border-[#3D2531] bg-gradient-to-b from-[#FFF6F9] via-[#FFF9FB] to-[#FCE4EC]/40 dark:from-[#1E1419] dark:via-[#1B1217] dark:to-[#22161D] shadow-[0_24px_60px_-28px_rgba(231,84,128,0.28)]">
          {/* Chat Studio Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F8BBD0]/75 dark:border-[#3D2531] bg-white/95 dark:bg-[#22171D]/95 px-4 sm:px-6 py-3.5">
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FCE4EC] dark:bg-[#3A202D] border border-[#F8BBD0] dark:border-[#492A38] text-xl select-none"
                aria-hidden="true"
              >
                🍓
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#1F171B] dark:text-[#FDF7F9] leading-tight">
                  FoodieBot
                </h3>
                <p className="text-xs text-[#6E5862] dark:text-[#C5AEBA]">
                  Smart Food Assistant · Ask. Cook. Enjoy!
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to Pink and White theme' : 'Switch to Dark theme'}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#F8BBD0] dark:border-[#462937] bg-white dark:bg-[#2A1D24] px-3 py-2 text-xs font-medium text-[#4A3840] dark:text-[#F3DCE5] hover:border-[#E75480] transition-colors cursor-pointer min-h-[40px] whitespace-nowrap"
              >
                {isDark ? (
                  <Sun className="h-3.5 w-3.5 text-[#F48FB1]" aria-hidden="true" />
                ) : (
                  <Moon className="h-3.5 w-3.5 text-[#E75480]" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowHistory((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors cursor-pointer min-h-[40px] whitespace-nowrap ${
                  showHistory
                    ? 'border-[#E75480] bg-[#FCE4EC] dark:bg-[#3A202D] text-[#B92D58] dark:text-[#F8BBD0]'
                    : 'border-[#F8BBD0] dark:border-[#462937] bg-white dark:bg-[#2A1D24] text-[#4A3840] dark:text-[#F3DCE5] hover:border-[#E75480]'
                }`}
              >
                <History className="h-3.5 w-3.5" aria-hidden="true" />
                <span>History ({sessions.length})</span>
              </button>

              <button
                type="button"
                onClick={onNewChat}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#F8BBD0] dark:border-[#462937] bg-white dark:bg-[#2A1D24] px-3 py-2 text-xs font-medium text-[#4A3840] dark:text-[#F3DCE5] hover:border-[#E75480] transition-colors cursor-pointer min-h-[40px] whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>New Chat</span>
              </button>

              <button
                type="button"
                onClick={onClearChat}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#F8BBD0] dark:border-[#462937] bg-white dark:bg-[#2A1D24] px-3 py-2 text-xs font-medium text-[#B92D58] dark:text-[#F48FB1] hover:bg-[#FFF0F5] dark:hover:bg-[#37212C] transition-colors cursor-pointer min-h-[40px] whitespace-nowrap"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear Chat</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row min-h-[520px] max-h-[680px]">
            {/* Collapsible Chat History Panel */}
            {showHistory && (
              <aside className="w-full lg:w-72 shrink-0 border-b lg:border-b-0 lg:border-r border-[#F8BBD0]/75 dark:border-[#3D2531] bg-white/85 dark:bg-[#1D1318]/95 p-4 overflow-y-auto max-h-64 lg:max-h-none chat-scroll">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-semibold text-[#C2315E] dark:text-[#F48FB1]">
                    Saved Conversations
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowHistory(false)}
                    aria-label="Close chat history"
                    className="rounded-lg p-1 text-[#6E5862] hover:text-[#E75480] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {sessions.length === 0 ? (
                  <p className="text-xs text-[#6E5862] dark:text-[#C5AEBA] py-4">
                    Your recent recipe chats will appear here automatically.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {sessions.map((session) => {
                      const isActive = session.id === activeSessionId;
                      return (
                        <li
                          key={session.id}
                          className={`group flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 transition-colors ${
                            isActive
                              ? 'border-[#E75480] bg-[#FFF0F5] dark:bg-[#321D27]'
                              : 'border-[#F8BBD0]/60 dark:border-[#3A232E] bg-white dark:bg-[#241A21] hover:border-[#F48FB1]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              onSelectSession(session.id);
                              setShowHistory(false);
                            }}
                            className="flex-1 text-left min-w-0 cursor-pointer"
                          >
                            <p className="truncate text-xs font-semibold text-[#1F171B] dark:text-[#FDF7F9]">
                              {session.title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#6E5862] dark:text-[#C5AEBA] tabular-nums">
                              {formatSessionDate(session.updatedAt)} · {session.messages.length} msgs
                            </p>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteSession(session.id)}
                            aria-label={`Delete conversation ${session.title}`}
                            className="rounded-lg p-1.5 text-[#8B727D] hover:text-[#C2315E] dark:hover:text-[#F48FB1] cursor-pointer shrink-0"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </aside>
            )}

            {/* Main Chat Messages + Input */}
            <div className="flex flex-1 flex-col min-w-0">
              {/* Quick Question Buttons */}
              <div className="border-b border-[#F8BBD0]/60 dark:border-[#3A232E] bg-white/60 dark:bg-[#20161B]/60 px-4 sm:px-6 py-3">
                <div className="flex items-center gap-2 overflow-x-auto pb-0.5 chat-scroll">
                  <span className="text-xs font-medium text-[#6E5862] dark:text-[#C5AEBA] whitespace-nowrap shrink-0 mr-1">
                    Quick questions:
                  </span>
                  {QUICK_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      disabled={isLoading}
                      onClick={() => onSendMessage(q)}
                      className="rounded-xl border border-[#F8BBD0] dark:border-[#492A38] bg-white dark:bg-[#281B22] px-3.5 py-1.5 text-xs font-medium text-[#B92D58] dark:text-[#F8BBD0] hover:bg-gradient-to-r hover:from-[#E75480] hover:to-[#C83765] hover:text-white hover:border-transparent transition-all cursor-pointer whitespace-nowrap shrink-0 min-h-[36px] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrollable Messages Area */}
              <div
                ref={messagesContainerRef}
                className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-5 chat-scroll"
              >
                {messages.map((msg, idx) => (
                  <ChatBubble
                    key={msg.id}
                    message={msg}
                    onFollowUpClick={(q) => {
                      if (!isLoading) onSendMessage(q);
                    }}
                    onRetry={
                      msg.error && idx === messages.length - 1 ? onRetryLast : undefined
                    }
                  />
                ))}

                {/* Typing Indicator */}
                {isLoading && (
                  <div className="flex items-start gap-3" aria-live="polite" aria-label="FoodieBot is typing">
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white dark:bg-[#2B1C24] border border-[#F8BBD0] dark:border-[#492A38] shadow-xs text-lg select-none"
                      aria-hidden="true"
                    >
                      🍓
                    </div>
                    <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-sm bg-white dark:bg-[#241A21] border border-[#F8BBD0]/75 dark:border-[#3D2531] px-4 py-3.5 shadow-xs">
                      <span className="h-2 w-2 rounded-full bg-[#E75480] animate-bounce [animation-delay:-0.24s]" />
                      <span className="h-2 w-2 rounded-full bg-[#E75480] animate-bounce [animation-delay:-0.12s]" />
                      <span className="h-2 w-2 rounded-full bg-[#E75480] animate-bounce" />
                      <span className="ml-2 text-xs font-medium text-[#6E5862] dark:text-[#C5AEBA]">
                        Cooking up an answer...
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Input Form */}
              <form
                onSubmit={handleSubmit}
                className="border-t border-[#F8BBD0]/75 dark:border-[#3D2531] bg-white dark:bg-[#22171D] p-3.5 sm:p-4"
              >
                <div className="flex items-center gap-2.5">
                  <label htmlFor="foodiebot-input" className="sr-only">
                    Ask me anything about food
                  </label>
                  <input
                    id="foodiebot-input"
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask me anything about food..."
                    disabled={isLoading}
                    maxLength={2000}
                    className="flex-1 min-w-0 rounded-2xl border border-[#F8BBD0] dark:border-[#462937] bg-[#FFF9FB] dark:bg-[#171014] px-4 py-3 text-sm sm:text-[15px] text-[#1F171B] dark:text-[#FDF7F9] placeholder:text-[#8E737E] dark:placeholder:text-[#9A808D] focus:border-[#E75480] focus:outline-none focus:ring-2 focus:ring-[#F8BBD0]/70 dark:focus:ring-[#E75480]/30 transition-all min-h-[46px]"
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#E75480] to-[#C83765] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed min-h-[46px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E75480]"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span className="hidden sm:inline">Sending</span>
                      </>
                    ) : (
                      <>
                        <span>Send</span>
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

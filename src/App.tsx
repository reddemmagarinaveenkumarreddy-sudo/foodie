import { useCallback, useEffect, useRef, useState } from 'react';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { CategoryGrid } from './components/CategoryGrid';
import { ChatStudio } from './components/ChatStudio';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import type { ChatMessage, ChatSessionRecord, StructuredFoodReply } from './types/food';

const STORAGE_SESSIONS_KEY = 'foodiebot_sessions_v1';
const STORAGE_ACTIVE_ID_KEY = 'foodiebot_active_session_v1';
const STORAGE_THEME_KEY = 'foodiebot_theme_v1';

const WELCOME_TEXT =
  'Hello! Welcome to FoodieBot. What delicious food are you looking for today?';

function createWelcomeMessage(): ChatMessage {
  return {
    id: `welcome-${Date.now()}`,
    role: 'assistant',
    text: WELCOME_TEXT,
    structured: {
      message: WELCOME_TEXT,
      followUpQuestion: 'Looking for a quick 20-minute dinner, Indian spices, or a sweet dessert?',
      matchedCategory: 'none',
    },
    createdAt: Date.now(),
  };
}

function createNewSession(): ChatSessionRecord {
  return {
    id: `session-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: 'New Food Chat',
    updatedAt: Date.now(),
    messages: [createWelcomeMessage()],
  };
}

function loadInitialSessions(): { sessions: ChatSessionRecord[]; activeId: string } {
  try {
    const raw = localStorage.getItem(STORAGE_SESSIONS_KEY);
    const savedActive = localStorage.getItem(STORAGE_ACTIVE_ID_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ChatSessionRecord[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        const activeExists = parsed.some((s) => s.id === savedActive);
        return {
          sessions: parsed,
          activeId: activeExists && savedActive ? savedActive : parsed[0].id,
        };
      }
    }
  } catch {
    // Fallback cleanly to fresh session
  }
  const initial = createNewSession();
  return { sessions: [initial], activeId: initial.id };
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const initialState = useRef(loadInitialSessions());
  const [sessions, setSessions] = useState<ChatSessionRecord[]>(initialState.current.sessions);
  const [activeSessionId, setActiveSessionId] = useState<string>(initialState.current.activeId);
  const [isLoading, setIsLoading] = useState(false);

  const chatInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage quota errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SESSIONS_KEY, JSON.stringify(sessions.slice(0, 20)));
      localStorage.setItem(STORAGE_ACTIVE_ID_KEY, activeSessionId);
    } catch {
      // Ignore storage quota errors
    }
  }, [sessions, activeSessionId]);

  const activeSession =
    sessions.find((s) => s.id === activeSessionId) ?? sessions[0] ?? createNewSession();

  const scrollToAndFocusChat = useCallback(() => {
    const chatEl = document.getElementById('chat');
    if (chatEl) {
      chatEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      chatInputRef.current?.focus();
    }, 350);
  }, []);

  const sendMessageToBot = useCallback(
    async (text: string, options?: { skipUserAppend?: boolean; targetSessionId?: string }) => {
      const trimmed = text.trim();
      if (!trimmed || isLoading) return;

      const sessionId = options?.targetSessionId ?? activeSession.id;
      const currentSession = sessions.find((s) => s.id === sessionId) ?? activeSession;

      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        text: trimmed,
        createdAt: Date.now(),
      };

      const historyPayload = currentSession.messages
        .filter((m) => !m.error && !m.id.startsWith('welcome-'))
        .map((m) => ({
          role: m.role,
          text: m.structured?.message ? `${m.structured.message}${m.structured.recipeTitle ? ` (${m.structured.recipeTitle})` : ''}` : m.text,
        }));

      if (!options?.skipUserAppend) {
        setSessions((prev) =>
          prev.map((s) => {
            if (s.id !== sessionId) return s;
            const isFirstUserMsg = !s.messages.some((m) => m.role === 'user');
            return {
              ...s,
              title: isFirstUserMsg
                ? trimmed.length > 36
                  ? `${trimmed.slice(0, 36)}...`
                  : trimmed
                : s.title,
              updatedAt: Date.now(),
              messages: [...s.messages, userMsg],
            };
          }),
        );
      } else {
        // Remove previous trailing error bubble before retrying
        setSessions((prev) =>
          prev.map((s) =>
            s.id === sessionId
              ? { ...s, messages: s.messages.filter((m) => !m.error) }
              : s,
          ),
        );
      }

      setIsLoading(true);

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: trimmed,
            history: historyPayload,
          }),
        });

        const data = (await res.json()) as {
          reply?: StructuredFoodReply;
          error?: string;
        };

        if (!res.ok || !data.reply) {
          throw new Error(
            data.error || 'Could not reach FoodieBot right now. Please try again.',
          );
        }

        const assistantMsg: ChatMessage = {
          id: `bot-${Date.now()}`,
          role: 'assistant',
          text: data.reply.message,
          structured: data.reply,
          createdAt: Date.now(),
        };

        setSessions((prev) =>
          prev.map((s) =>
            s.id === sessionId
              ? {
                  ...s,
                  updatedAt: Date.now(),
                  messages: [...s.messages, assistantMsg],
                }
              : s,
          ),
        );
      } catch (err: unknown) {
        const errMsg =
          err instanceof Error
            ? err.message
            : 'Something went wrong while talking to FoodieBot. Please try again.';

        const errorBubble: ChatMessage = {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: errMsg,
          structured: { message: errMsg },
          createdAt: Date.now(),
          error: true,
        };

        setSessions((prev) =>
          prev.map((s) =>
            s.id === sessionId
              ? {
                  ...s,
                  updatedAt: Date.now(),
                  messages: [...s.messages, errorBubble],
                }
              : s,
          ),
        );
      } finally {
        setIsLoading(false);
      }
    },
    [activeSession, isLoading, sessions],
  );

  const handlePromptFromPage = useCallback(
    (prompt: string) => {
      scrollToAndFocusChat();
      void sendMessageToBot(prompt);
    },
    [scrollToAndFocusChat, sendMessageToBot],
  );

  const handleNewChat = useCallback(() => {
    const fresh = createNewSession();
    setSessions((prev) => [fresh, ...prev]);
    setActiveSessionId(fresh.id);
    window.setTimeout(() => chatInputRef.current?.focus(), 100);
  }, []);

  const handleClearChat = useCallback(() => {
    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSession.id
          ? {
              ...s,
              title: 'New Food Chat',
              updatedAt: Date.now(),
              messages: [createWelcomeMessage()],
            }
          : s,
      ),
    );
  }, [activeSession.id]);

  const handleDeleteSession = useCallback(
    (sessionId: string) => {
      setSessions((prev) => {
        const remaining = prev.filter((s) => s.id !== sessionId);
        if (remaining.length === 0) {
          const fresh = createNewSession();
          setActiveSessionId(fresh.id);
          return [fresh];
        }
        if (sessionId === activeSessionId) {
          setActiveSessionId(remaining[0].id);
        }
        return remaining;
      });
    },
    [activeSessionId],
  );

  const handleRetryLast = useCallback(() => {
    const lastUserMessage = [...activeSession.messages]
      .reverse()
      .find((m) => m.role === 'user');
    if (lastUserMessage) {
      void sendMessageToBot(lastUserMessage.text, {
        skipUserAppend: true,
        targetSessionId: activeSession.id,
      });
    }
  }, [activeSession, sendMessageToBot]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#140F12] text-[#1F171B] dark:text-[#FDF7F9]">
      <Navbar onStartChatting={scrollToAndFocusChat} />

      <main className="flex-1">
        <HeroSection
          onStartChatting={scrollToAndFocusChat}
          isDark={isDark}
          onToggleTheme={toggleTheme}
        />

        <CategoryGrid onSelectCategory={handlePromptFromPage} />

        <ChatStudio
          messages={activeSession.messages}
          sessions={sessions}
          activeSessionId={activeSession.id}
          isLoading={isLoading}
          isDark={isDark}
          inputRef={chatInputRef}
          onSendMessage={(text) => void sendMessageToBot(text)}
          onClearChat={handleClearChat}
          onNewChat={handleNewChat}
          onSelectSession={(id) => setActiveSessionId(id)}
          onDeleteSession={handleDeleteSession}
          onRetryLast={handleRetryLast}
          onToggleTheme={toggleTheme}
        />

        <CapabilitiesSection onSelectTopic={handlePromptFromPage} />
      </main>

      <Footer
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onStartChatting={scrollToAndFocusChat}
      />
    </div>
  );
}

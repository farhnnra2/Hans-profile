import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Bot,
  LoaderCircle,
  MessageCircle,
  Minus,
  Send,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react';

type ChatRole = 'assistant' | 'user';

type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  isFallback?: boolean;
};

type ImportMetaWithEnv = ImportMeta & {
  env?: Record<string, string | undefined>;
};

const quickPrompts = [
  'Pengalaman QA & Testing',
  'Proyek unggulan',
  'Skill & tech stack',
  'Kontak & lokasi',
];

const defaultChatEndpoint = 'https://puskesmas-bot.onrender.com/api/porto-chat';

const fallbackMessage =
  'Maaf, layanan AI sedang belum tersedia. Kamu tetap bisa menjelajahi bagian portofolio berikut atau menghubungi Farhan lewat email.';

function getChatEndpoint(): string {
  const envUrl = (import.meta as ImportMetaWithEnv).env?.VITE_PORTO_CHAT_API_URL;
  return envUrl && envUrl.trim() ? envUrl.trim() : defaultChatEndpoint;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function getReply(payload: unknown): string | null {
  if (!isRecord(payload)) return null;

  for (const key of ['reply', 'response', 'answer', 'message']) {
    const value = payload[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }

  return null;
}

export function AiChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Halo! Saya asisten AI untuk portofolio Ikhwan Farhan Ramadhan (masih dalam tahap uji coba). Farhan berpengalaman sebagai QA Engineer, UI/UX Designer, dan Fullstack Developer. Ada yang ingin kamu ketahui?',
    },
  ]);
  const messageEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messageEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [isLoading, isMinimized, isOpen, messages]);

  const sendMessage = async (value: string) => {
    const message = value.trim();
    if (!message || isLoading) return;

    const history = messages.map(({ role, content }) => ({ role, content }));
    const userMessage: ChatMessage = {
      id: `${Date.now()}-user`,
      role: 'user',
      content: message,
    };

    setMessages((current) => [...current, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch(getChatEndpoint(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history }),
      });

      if (!response.ok) {
        throw new Error(`Chat API returned ${response.status}`);
      }

      const reply = getReply(await response.json());
      if (!reply) {
        throw new Error('Chat API response did not contain a reply');
      }

      setMessages((current) => [
        ...current,
        { id: `${Date.now()}-assistant`, role: 'assistant', content: reply },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: `${Date.now()}-fallback`,
          role: 'assistant',
          content: fallbackMessage,
          isFallback: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-4 z-[60] sm:bottom-6 sm:right-6">
      {isOpen ? (
        <section
          aria-label="Chat dengan asisten AI"
          className={`w-[min(24rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 shadow-2xl shadow-slate-950/60 backdrop-blur-xl ${
            isMinimized ? '' : 'flex max-h-[min(42rem,calc(100dvh-6rem))] flex-col'
          }`}
        >
          <header className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="rounded-xl bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 p-2 text-white">
                <Bot className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold text-white">Farhan&apos;s AI Assistant (beta).</h2>
                <p className="flex items-center gap-1.5 text-xs text-gray-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Siap membantu
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label={isMinimized ? 'Buka kembali chat' : 'Minimalkan chat'}
                onClick={() => setIsMinimized((current) => !current)}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
              >
                {isMinimized ? <MessageCircle className="h-4 w-4" /> : <Minus className="h-4 w-4" />}
              </button>
              <button
                type="button"
                aria-label="Tutup chat"
                onClick={() => {
                  setIsOpen(false);
                  setIsMinimized(false);
                }}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          {!isMinimized && (
            <>
              <div
                role="log"
                aria-live="polite"
                aria-label="Percakapan"
                className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4"
              >
                {messages.map((message) => {
                  const isUser = message.role === 'user';

                  return (
                    <div
                      key={message.id}
                      className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : ''}`}
                    >
                      <div
                        className={`mt-0.5 rounded-full p-1.5 ${
                          isUser
                            ? 'bg-blue-500/20 text-blue-300'
                            : 'bg-purple-500/20 text-purple-300'
                        }`}
                      >
                        {isUser ? <UserRound className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                      </div>
                      <div
                        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                          isUser
                            ? 'rounded-tr-sm bg-gradient-to-br from-purple-600/90 to-blue-600/90 text-white'
                            : 'rounded-tl-sm border border-white/10 bg-white/[0.06] text-gray-200'
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{message.content}</p>
                        {message.isFallback && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {[
                              ['Pengalaman', '#experience'],
                              ['Proyek', '#projects'],
                              ['Skills', '#skills'],
                              ['Kontak', '#contact'],
                            ].map(([label, href]) => (
                              <a
                                key={href}
                                href={href}
                                onClick={() => setIsOpen(false)}
                                className="rounded-full border border-purple-300/20 bg-purple-400/10 px-2.5 py-1 text-xs text-purple-200 transition hover:bg-purple-400/20"
                              >
                                {label}
                              </a>
                            ))}
                            <a
                              href="mailto:ikhwanfarhan20@gmail.com"
                              className="rounded-full border border-pink-300/20 bg-pink-400/10 px-2.5 py-1 text-xs text-pink-200 transition hover:bg-pink-400/20"
                            >
                              Email
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {messages.length === 1 && !isLoading && (
                  <div className="flex flex-wrap gap-2 pl-9">
                    {quickPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1.5 text-left text-xs text-purple-200 transition hover:border-pink-400/40 hover:bg-pink-500/10"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                )}

                {isLoading && (
                  <div className="flex items-start gap-2.5">
                    <div className="mt-0.5 rounded-full bg-purple-500/20 p-1.5 text-purple-300">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div
                      aria-label="Asisten sedang mengetik"
                      className="flex items-center gap-2 rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-gray-300"
                    >
                      <LoaderCircle className="h-4 w-4 animate-spin text-purple-300" />
                      <span className="text-xs">Sedang mengetik...</span>
                      <span className="flex gap-1">
                        <span className="h-1 w-1 animate-bounce rounded-full bg-pink-300" />
                        <span className="h-1 w-1 animate-bounce rounded-full bg-pink-300 [animation-delay:150ms]" />
                        <span className="h-1 w-1 animate-bounce rounded-full bg-pink-300 [animation-delay:300ms]" />
                      </span>
                    </div>
                  </div>
                )}
                <div ref={messageEndRef} />
              </div>

              <form onSubmit={handleSubmit} className="border-t border-white/10 p-3">
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/70 p-1.5 pl-3 transition focus-within:border-purple-400/50">
                  <input
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    disabled={isLoading}
                    placeholder="Tulis pesan..."
                    aria-label="Tulis pesan"
                    className="min-w-0 flex-1 bg-transparent py-2 text-sm text-white outline-none placeholder:text-gray-500 disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    aria-label="Kirim pesan"
                    className="rounded-lg bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 p-2.5 text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </>
          )}
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2.5 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 px-4 py-3 text-white shadow-xl shadow-purple-900/40 transition hover:scale-[1.03] hover:shadow-purple-500/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-300"
        >
          <span className="relative">
            <MessageCircle className="h-5 w-5" />
            <Sparkles className="absolute -right-2 -top-2 h-3 w-3 text-pink-100 transition group-hover:rotate-12" />
          </span>
          <span className="text-sm font-semibold">Tanya AI</span>
        </button>
      )}
    </div>
  );
}
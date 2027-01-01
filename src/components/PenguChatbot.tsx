import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Send, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ChatMessage } from '../utils/routingAndChat';

const STARTER_PROMPTS = [
  "Summarize Nikhil's AI projects",
  'What are his cybersecurity skills?',
  'How can I contact Nikhil?',
];

const ATTENTION_BUBBLES = [
  'Hey! Ask me about Nikhil! 👋',
  'Want a tour of his projects?',
  'Psst! Chat with Pengu AI ✨',
];

const WELCOME_MESSAGE: ChatMessage = {
  role: 'model',
  text: "Hi! I'm Pengu, Nikhil's friendly AI guide. Ask me anything about his AI/LLM projects, cybersecurity skills, experience, certifications, or how to reach him!",
};

function PenguAvatar({
  sizeClass = 'h-16 w-14',
  animated = true,
  isTyping = false,
}: {
  sizeClass?: string;
  animated?: boolean;
  isTyping?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 64 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={sizeClass}
      aria-hidden="true"
    >
      {/* Feet */}
      <ellipse
        cx="23"
        cy="65"
        rx="7.5"
        ry="4"
        fill="#FFB347"
        className={animated ? 'pengu-foot-tap-left' : ''}
      />
      <ellipse
        cx="41"
        cy="65"
        rx="7.5"
        ry="4"
        fill="#FFB347"
        className={animated ? 'pengu-foot-tap-right' : ''}
      />

      {/* Left flipper */}
      <g className={animated && isTyping ? 'pengu-flipper-left-excited' : ''}>
        <path
          d="M15 36C7 40 6 51 12 55C15 57 18 52 19 46L15 36Z"
          fill="#1E1A2A"
          stroke="#463E5E"
          strokeWidth="1.2"
        />
      </g>

      {/* Right waving flipper */}
      <g className={animated ? 'pengu-wave-hi' : ''}>
        <path
          d="M49 36C57 38 60 47 55 52C52 55 47 51 45 45L49 36Z"
          fill="#1E1A2A"
          stroke="#463E5E"
          strokeWidth="1.2"
        />
      </g>

      {/* Body */}
      <ellipse cx="32" cy="40" rx="19" ry="25" fill="#181523" stroke="#463E5E" strokeWidth="1.5" />

      {/* Belly */}
      <ellipse cx="32" cy="44" rx="12.5" ry="17.5" fill="#FAF7F2" />

      {/* Head */}
      <circle cx="32" cy="24" r="14.5" fill="#181523" />

      {/* Face patch */}
      <path
        d="M20.5 26C20.5 19.5 25 16.5 28.5 16.5C30.4 16.5 31.6 17.5 32 18.8C32.4 17.5 33.6 16.5 35.5 16.5C39 16.5 43.5 19.5 43.5 26C43.5 32 38.5 34.5 32 34.5C25.5 34.5 20.5 32 20.5 26Z"
        fill="#FAF7F2"
      />

      {/* Blinking eyes */}
      <g className={animated ? 'pengu-blink' : ''}>
        <circle cx="26.5" cy="24.5" r="2.8" fill="#120F1B" />
        <circle cx="37.5" cy="24.5" r="2.8" fill="#120F1B" />
        <circle cx="25.5" cy="23.4" r="1.1" fill="#FFFFFF" />
        <circle cx="36.5" cy="23.4" r="1.1" fill="#FFFFFF" />
      </g>

      {/* Rosy cheeks */}
      <ellipse cx="22.8" cy="28" rx="2.5" ry="1.5" fill="#FF6B8B" opacity="0.6" />
      <ellipse cx="41.2" cy="28" rx="2.5" ry="1.5" fill="#FF6B8B" opacity="0.6" />

      {/* Beak */}
      <path
        d="M28.5 27.5C28.5 26.2 35.5 26.2 35.5 27.5C35.5 29.8 33.2 32 32 32C30.8 32 28.5 29.8 28.5 27.5Z"
        fill="#FFB347"
      />

      {/* Rainbow scarf */}
      <path
        d="M17.5 34.5C22.5 38.4 41.5 38.4 46.5 34.5C47 36.4 46.8 38.4 45.8 39.4C40.5 42.4 23.5 42.4 18.2 39.4C17.2 38.4 17 36.4 17.5 34.5Z"
        fill="#FF5E7E"
      />
      <path
        d="M23 37.8C27 39.4 37 39.4 41 37.8L40.5 40.3C36.8 41.5 27.2 41.5 23.5 40.3L23 37.8Z"
        fill="#34D399"
      />
      <rect x="37" y="38.5" width="5.5" height="10.5" rx="2.5" fill="#A855F7" />
      <rect x="37" y="42.5" width="5.5" height="2.2" rx="1.1" fill="#FFB347" />

      {/* Rainbow knit beanie */}
      <path
        d="M18.5 17C19.5 9.5 25 6.5 32 6.5C39 6.5 44.5 9.5 45.5 17H18.5Z"
        fill="#38BDF8"
      />
      <rect x="17" y="15.5" width="30" height="4.2" rx="2.1" fill="#FFB347" />
      <circle cx="32" cy="5.5" r="3.5" fill="#FAF7F2" />
    </svg>
  );
}

export function PenguChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [bubbleIndex, setBubbleIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(true);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Rotate playful attention speech bubble while minimized
  useEffect(() => {
    if (open) return;
    const cycle = window.setInterval(() => {
      setShowBubble(true);
      setBubbleIndex((prev) => (prev + 1) % ATTENTION_BUBBLES.length);
    }, 5200);
    return () => window.clearInterval(cycle);
  }, [open]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (!open) return;
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, loading, open]);

  // Focus input when opening chat
  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 180);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    setErrorMsg(null);
    const nextUserMsg: ChatMessage = { role: 'user', text: trimmed };
    const updatedHistory = [...messages, nextUserMsg];
    setMessages(updatedHistory);
    setInput('');
    setLoading(true);

    try {
      // Omit the static welcome greeting from backend replay if it's still the first message
      const payloadMessages = updatedHistory.filter(
        (m, idx) => !(idx === 0 && m === WELCOME_MESSAGE),
      );

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: payloadMessages }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!res.ok) {
        const fallback =
          res.status === 404
            ? "Pengu's chat API (/api/chat) is not available on this deployment yet. Please redeploy with the latest changes."
            : 'Pengu ran into a hiccup reaching Gemini. Please try again.';
        setErrorMsg(data.error ?? fallback);
        return;
      }

      if (!data.reply) {
        setErrorMsg('No response received from Pengu. Please try again.');
        return;
      }

      setMessages((prev) => [...prev, { role: 'model', text: data.reply as string }]);
    } catch {
      setErrorMsg('Unable to connect to the server. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    setErrorMsg(null);
    setInput('');
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {/* Chat Drawer */}
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Pengu AI Chatbot"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex h-[min(520px,calc(100vh-120px))] w-[min(365px,calc(100vw-32px))] flex-col overflow-hidden rounded-[2rem] bg-[#110D19]/96 shadow-[0_32px_90px_rgba(0,0,0,0.85),0_0_42px_rgba(168,85,247,0.22)]"
          >
            {/* Rainbow shimmer top edge */}
            <div
              aria-hidden="true"
              className="rainbow-hairline h-[2.5px] w-full shrink-0"
            />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/[0.06] p-1">
                  <PenguAvatar sizeClass="h-9 w-8" animated isTyping={loading} />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#FAF7F2]">
                    Pengu AI
                  </p>
                  <p className="rainbow-text font-mono text-[11px] font-medium">
                    Ask anything about Nikhil
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset conversation"
                  title="Reset chat"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#A79DB2] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Pengu AI chat"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#A79DB2] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4">
              {messages.map((msg, idx) => (
                <div
                  key={`${msg.role}-${idx}`}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'rounded-br-sm bg-gradient-to-r from-[#FF6B8B]/90 via-[#FFB347]/90 to-[#A855F7]/90 font-medium text-[#09080C]'
                        : 'rounded-bl-sm bg-white/[0.07] text-[#EDE8F2]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Starter prompts shown before first user message */}
              {messages.length === 1 && !loading && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="rounded-full bg-white/[0.06] px-3 py-1.5 text-left text-xs text-[#DFDAE6] transition-colors hover:bg-white/[0.14] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {/* Typing indicator */}
              {loading && (
                <div className="flex items-center gap-2 text-xs text-[#B8B0C0]">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.07] px-3 py-2">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#FF6B8B] [animation-delay:-0.25s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#FFB347] [animation-delay:-0.12s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#34D399]" />
                  </span>
                  <span className="font-mono text-[11px]">Pengu is thinking…</span>
                </div>
              )}

              {/* Error banner */}
              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-2xl bg-[#FF5E7E]/14 px-3.5 py-2.5 text-xs leading-relaxed text-[#FFD4DE]"
                >
                  {errorMsg}
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 px-4 py-3"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Pengu anything..."
                aria-label="Message Pengu AI"
                maxLength={2000}
                className="flex-1 bg-transparent py-2 text-sm text-[#FAF7F2] placeholder-[#7B7287] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message to Pengu"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#FF6B8B] via-[#FFB347] to-[#A855F7] text-[#09080C] transition-transform hover:scale-105 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347]"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Playful Floating Launcher Row (Always stuck at lower-right corner) */}
      <div className="flex items-end gap-2.5">
        <AnimatePresence mode="wait">
          {!open && showBubble && (
            <motion.button
              key={bubbleIndex}
              type="button"
              onClick={() => {
                setShowBubble(false);
                setOpen(true);
              }}
              initial={{ opacity: 0, y: 8, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.92 }}
              transition={{ duration: 0.25 }}
              className="pengu-bubble-float hidden mb-6 max-w-[195px] whitespace-nowrap rounded-full bg-[#151020]/94 px-3.5 py-2 text-xs font-medium text-[#FAF7F2] shadow-[0_12px_30px_rgba(0,0,0,0.65),0_0_20px_rgba(255,94,126,0.22)] hover:text-[#FFB347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347] sm:inline-flex"
            >
              {ATTENTION_BUBBLES[bubbleIndex]}
            </motion.button>
          )}
        </AnimatePresence>

        {/* Animated Pengu Launcher Button */}
        <button
          type="button"
          onClick={() => {
            setShowBubble(false);
            setOpen((prev) => !prev);
          }}
          aria-label={open ? 'Minimize Pengu AI chatbot' : 'Open Pengu AI chatbot'}
          aria-expanded={open}
          data-testid="pengu-chatbot-launcher"
          className="group relative flex h-[76px] w-[72px] shrink-0 items-end justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347]"
        >
          {/* Ambient pulsing rainbow spotlight beneath Pengu */}
          <span
            aria-hidden="true"
            className="pengu-glow-pulse pointer-events-none absolute -inset-1.5 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255,94,126,0.42) 0%, rgba(255,179,71,0.3) 40%, rgba(168,85,247,0.32) 70%, transparent 100%)',
              filter: 'blur(12px)',
            }}
          />

          {/* Tiny attention sparkle dot */}
          {!open && (
            <span
              aria-hidden="true"
              className="pengu-attention-dot absolute right-1 top-1 z-10 h-3 w-3 rounded-full bg-gradient-to-tr from-[#FF5E7E] to-[#FFB347] shadow-[0_0_12px_rgba(255,179,71,0.9)]"
            />
          )}

          <div
            className={`relative z-10 transition-transform duration-200 group-hover:-translate-y-2 group-hover:scale-110 ${
              open ? '' : 'pengu-play-hop'
            }`}
          >
            <PenguAvatar
              sizeClass="h-[70px] w-[62px] drop-shadow-[0_10px_22px_rgba(0,0,0,0.65)]"
              animated={!open}
            />
          </div>
        </button>
      </div>
    </div>
  );
}

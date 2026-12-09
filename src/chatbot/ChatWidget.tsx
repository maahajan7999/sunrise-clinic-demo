import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Calendar, MessageCircle, Send, X } from "lucide-react";
import { CLINIC_CONFIG } from "../config";
import { askClinicAssistant, type ChatTurn } from "./api";
import { AssistantAvatar, AssistantAvatarMark } from "./AssistantAvatar";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  offerBooking?: boolean;
}

const QUICK_CHIPS = [
  "Clinic timings",
  "Location",
  "Book appointment",
  "Services",
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    text: `Hello! I can help with ${CLINIC_CONFIG.clinicName} timings, location, services, and booking.`,
  },
];

const MAX_INPUT_CHARS = 300;
const RATE_LIMIT_MS = 2000;
const TOOLTIP_DELAY_MS = 4000;

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [rateLimitNotice, setRateLimitNotice] = useState<string | null>(null);
  const [showTooltip, setShowTooltip] = useState(false);

  const reduceMotion = useReducedMotion();
  const lastSentAtRef = useRef<number>(0);
  const tooltipShownOnceRef = useRef<boolean>(false);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Show "Ask us anything" tooltip once after 4s while closed
  useEffect(() => {
    if (isOpen) {
      tooltipShownOnceRef.current = true;
      setShowTooltip(false);
      return;
    }

    if (tooltipShownOnceRef.current) {
      return;
    }

    const timer = window.setTimeout(() => {
      tooltipShownOnceRef.current = true;
      setShowTooltip(true);
    }, TOOLTIP_DELAY_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }
  }, [messages, isTyping, isOpen, reduceMotion]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim().slice(0, MAX_INPUT_CHARS);
    if (!trimmed || isTyping) return;

    const now = Date.now();
    if (now - lastSentAtRef.current < RATE_LIMIT_MS) {
      setRateLimitNotice("Please wait 2 seconds before sending another message.");
      return;
    }

    lastSentAtRef.current = now;
    setRateLimitNotice(null);

    const userMsg: ChatMessage = {
      id: `u-${now}`,
      role: "user",
      text: trimmed,
    };

    const historyForContext: ChatTurn[] = messages
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const result = await askClinicAssistant(trimmed, historyForContext);

    const botMsg: ChatMessage = {
      id: `a-${Date.now()}`,
      role: "assistant",
      text: result.reply,
      offerBooking: result.offerBooking,
    };

    setMessages((prev) => [...prev, botMsg]);
    setIsTyping(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleToggleLauncher = () => {
    tooltipShownOnceRef.current = true;
    setShowTooltip(false);
    setIsOpen((prev) => !prev);
  };

  const handleDismissTooltip = () => {
    tooltipShownOnceRef.current = true;
    setShowTooltip(false);
  };

  return (
    <div className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            id="clinic-faq-chatbot"
            role="dialog"
            aria-label="Sunrise Assistant"
            initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 10, scale: 0.97 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
            }
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[376px] max-h-[72vh] md:max-h-[560px] flex flex-col rounded-[24px] bg-[#F8F5EF] border border-[#2B2F2A]/12 shadow-[0_18px_48px_rgba(43,47,42,0.18)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 bg-[#5B6B54] px-4 py-3 text-white">
              <div className="flex items-center gap-3 min-w-0">
                <AssistantAvatar
                  size={36}
                  showOnlineDot
                  dotRingClassName="ring-[#5B6B54]"
                />
                <div className="min-w-0">
                  <h2 className="font-heading text-base font-semibold text-white leading-tight truncate">
                    Sunrise Assistant
                  </h2>
                  <p className="text-xs text-white/90 leading-snug truncate">
                    Usually replies instantly
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  launcherRef.current?.focus();
                }}
                aria-label="Close assistant"
                className="inline-flex items-center justify-center w-11 h-11 -mr-1.5 rounded-full text-white hover:bg-white/15 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* One-time info notice */}
            <div className="bg-[#E9DFD2]/75 px-4 py-2 text-xs text-[#2B2F2A]/85 border-b border-[#2B2F2A]/8">
              Chat is for general info only.
            </div>

            {/* Messages */}
            <div
              role="log"
              aria-live="polite"
              aria-relevant="additions"
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#F8F5EF]"
            >
              {messages.map((msg, index) => {
                const isAssistant = msg.role === "assistant";
                const isFirstInGroup =
                  index === 0 || messages[index - 1]?.role !== msg.role;

                if (isAssistant) {
                  return (
                    <div key={msg.id} className="flex items-start gap-2">
                      {isFirstInGroup ? (
                        <AssistantAvatar
                          size={28}
                          showOnlineDot={false}
                          className="mt-0.5"
                        />
                      ) : (
                        <span className="w-7 shrink-0" aria-hidden="true" />
                      )}

                      <div className="flex flex-col items-start max-w-[82%]">
                        <div className="rounded-2xl rounded-tl-sm bg-[#EDE5D9] text-[#2B2F2A] border border-[#2B2F2A]/8 shadow-xs px-4 py-2.5 text-sm leading-relaxed tabular-nums">
                          {msg.text}
                        </div>

                        {msg.offerBooking && (
                          <div className="mt-2 flex flex-wrap gap-2">
                            <a
                              href={CLINIC_CONFIG.WHATSAPP_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-2 text-xs font-semibold text-[#1D211C] min-h-[44px] hover:bg-[#1FC15C] transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]"
                            >
                              <MessageCircle
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                              <span>Book on WhatsApp</span>
                            </a>
                            <Link
                              to="/contact"
                              onClick={() => setIsOpen(false)}
                              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#2B2F2A]/20 px-3.5 py-2 text-xs font-semibold text-[#2B2F2A] min-h-[44px] hover:bg-[#E9DFD2]/60 transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]"
                            >
                              <Calendar
                                className="w-3.5 h-3.5 text-[#5B6B54]"
                                aria-hidden="true"
                              />
                              <span>Open booking form</span>
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className="flex flex-col items-end">
                    <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-[#5B6B54] text-white px-4 py-2.5 text-sm leading-relaxed shadow-xs">
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-start gap-2">
                  <AssistantAvatar
                    size={28}
                    showOnlineDot={false}
                    className="mt-0.5"
                  />
                  <div
                    aria-label="Assistant is typing"
                    className="rounded-2xl rounded-tl-sm bg-[#EDE5D9] border border-[#2B2F2A]/8 px-4 py-3 shadow-xs flex items-center gap-1.5"
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full bg-[#5B6B54] ${
                        reduceMotion ? "" : "motion-safe:animate-bounce"
                      }`}
                    />
                    <span
                      className={`w-1.5 h-1.5 rounded-full bg-[#5B6B54] ${
                        reduceMotion
                          ? ""
                          : "motion-safe:animate-bounce [animation-delay:120ms]"
                      }`}
                    />
                    <span
                      className={`w-1.5 h-1.5 rounded-full bg-[#5B6B54] ${
                        reduceMotion
                          ? ""
                          : "motion-safe:animate-bounce [animation-delay:240ms]"
                      }`}
                    />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick chips */}
            <div className="px-4 py-2.5 bg-[#F8F5EF] border-t border-[#2B2F2A]/8 flex flex-wrap gap-2">
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  disabled={isTyping}
                  onClick={() => void sendMessage(chip)}
                  className="inline-flex items-center min-h-[44px] rounded-full border border-[#5B6B54]/45 bg-transparent hover:bg-[#5B6B54] hover:text-white hover:border-[#5B6B54] px-3.5 py-2 text-xs font-medium text-[#2B2F2A] transition-colors motion-reduce:transition-none disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Rate limit notice */}
            {rateLimitNotice && (
              <p
                role="status"
                aria-live="polite"
                className="px-4 py-1 text-[11px] font-medium text-[#5B6B54] bg-white border-t border-[#2B2F2A]/6"
              >
                {rateLimitNotice}
              </p>
            )}

            {/* Input form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 bg-white px-3 py-2.5 border-t border-[#2B2F2A]/10"
            >
              <label htmlFor="clinic-chat-input" className="sr-only">
                Ask about clinic timings, location, services, or booking
              </label>
              <input
                ref={inputRef}
                id="clinic-chat-input"
                type="text"
                maxLength={MAX_INPUT_CHARS}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about timings, location, booking..."
                className="flex-1 min-h-[44px] rounded-full border border-[#2B2F2A]/20 bg-[#F8F5EF]/60 px-4 py-2 text-sm text-[#2B2F2A] placeholder:text-[#2B2F2A]/70 focus:bg-white focus:border-[#5B6B54] focus:outline-2 focus:outline-offset-0 focus:outline-[#5B6B54] focus:ring-2 focus:ring-[#5B6B54]/25"
              />
              <button
                type="submit"
                disabled={isTyping || input.trim().length === 0}
                aria-label="Send message"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#5B6B54] text-white hover:bg-[#4B5A45] disabled:opacity-50 transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54] shrink-0"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>

            {/* Footer */}
            <div className="bg-[#E9DFD2]/65 px-4 py-2 text-center text-[11px] text-[#2B2F2A]/80 border-t border-[#2B2F2A]/8">
              Demo assistant. Not medical advice.
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Launcher & One-time Tooltip */}
      <div className="flex items-center gap-3">
        <AnimatePresence>
          {!isOpen && showTooltip && (
            <motion.button
              type="button"
              onClick={handleDismissTooltip}
              aria-label="Dismiss Ask us anything tooltip"
              initial={reduceMotion ? false : { opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, x: 6 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.2, ease: "easeOut" }
              }
              className="inline-flex items-center min-h-[44px] rounded-full bg-white text-[#2B2F2A] border border-[#2B2F2A]/12 shadow-[0_8px_24px_rgba(43,47,42,0.14)] px-4 py-2 text-xs font-medium whitespace-nowrap hover:bg-[#F8F5EF] transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]"
            >
              Ask us anything
            </motion.button>
          )}
        </AnimatePresence>

        <div className="relative flex items-center justify-center">
          {!isOpen && !reduceMotion && (
            <span
              aria-hidden="true"
              className="chatbot-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#8A9A82]"
            />
          )}
          <button
            ref={launcherRef}
            type="button"
            onClick={handleToggleLauncher}
            aria-expanded={isOpen}
            aria-controls="clinic-faq-chatbot"
            aria-label={
              isOpen ? "Close clinic assistant" : "Open clinic assistant"
            }
            className="relative z-10 w-14 h-14 rounded-full bg-gradient-to-br from-[#5B6B54] to-[#485642] hover:from-[#505F4A] hover:to-[#3E4B39] text-white shadow-[0_10px_28px_rgba(43,47,42,0.22)] flex items-center justify-center transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]"
          >
            {isOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <AssistantAvatarMark className="w-7 h-7 text-white" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

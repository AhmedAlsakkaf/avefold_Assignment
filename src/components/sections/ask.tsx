"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { chatSuggestions, site } from "@/lib/content";
import { Icon } from "@/components/ui/icon";
import { EASE, Reveal, SplitText } from "@/components/ui/reveal";
import { RichText } from "@/components/ui/rich-text";

type Message = { id: number; role: "user" | "assistant"; content: string; error?: boolean };

const GREETING: Message[] = [
  { id: -2, role: "assistant", content: "Hey there!" },
  { id: -1, role: "assistant", content: "Ask me anything about Ahmed: his work, his experience, or how he’d fit in at AveFold." },
];

const FALLBACK_ERROR = `Something went wrong on my side. Try again in a moment, or email Ahmed at ${site.email}.`;

let nextId = 0;

export function Ask() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep the newest message in view while it streams in.
  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTo({ top: log.scrollHeight, behavior: "smooth" });
  }, [messages]);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function send(text: string) {
    const question = text.trim();
    if (!question || busy) return;

    const userMessage: Message = { id: nextId++, role: "user", content: question.slice(0, 1000) };
    const replyId = nextId++;
    const history = [...messages.filter((m) => !m.error), userMessage];

    setMessages([...messages, userMessage, { id: replyId, role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);

    const controller = new AbortController();
    abortRef.current = controller;

    const update = (patch: Partial<Message>) =>
      setMessages((current) => current.map((m) => (m.id === replyId ? { ...m, ...patch } : m)));

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        const data = await response.json().catch(() => null);
        update({ content: data?.message ?? FALLBACK_ERROR, error: true });
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let content = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        content += decoder.decode(value, { stream: true });
        update({ content });
      }
      content += decoder.decode();
      if (!content.trim()) update({ content: FALLBACK_ERROR, error: true });
      else update({ content });
    } catch (error) {
      if ((error as Error).name === "AbortError") {
        setMessages((current) => current.filter((m) => m.id !== replyId || m.content));
      } else {
        update({ content: FALLBACK_ERROR, error: true });
      }
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (busy) {
      abortRef.current?.abort();
      return;
    }
    send(input);
  }

  const all = [...GREETING, ...messages];

  return (
    <section className="section ask" id="ask" aria-labelledby="ask-title">
      <div className="container ask-grid">
        <div className="ask-copy">
          <SplitText id="ask-title" className="h2" lines={["Ask me", "anything."]} />
          <Reveal delay={0.1}>
            <p className="body-lg">An assistant that knows my projects, experience and way of working. Ask it what you’d ask me.</p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="chips">
              {chatSuggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  className="chip"
                  disabled={busy}
                  onClick={() => {
                    send(suggestion);
                    inputRef.current?.focus({ preventScroll: true });
                  }}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.2} y={60} style={{ marginTop: "auto" }}>
            <Image className="ask-avatar" src="/avatars/wow.webp" alt="" width={441} height={659} sizes="240px" />
          </Reveal>
        </div>

        <Reveal y={60} amount={0.15}>
          <div className="chat-stage">
            <div className="chat-card">
              <header className="chat-head">
                <span className="chat-head-avatar">
                  <Image src="/avatars/wink.webp" alt="" width={88} height={125} />
                </span>
                <span className="chat-head-name">
                  Ahmed <Icon name="arrowRight" size={13} style={{ opacity: 0.5 }} />
                </span>
                <span className="chat-head-status">
                  <i /> Replies instantly
                </span>
              </header>

              <div className="chat-log" ref={logRef} data-lenis-prevent aria-live="polite" aria-label="Conversation">
                <p className="chat-day">
                  <b>Today</b>
                </p>
                <AnimatePresence initial={false}>
                  {all.map((message) => (
                    <motion.div
                      key={message.id}
                      layout="position"
                      className={`bubble ${message.role === "user" ? "bubble--user" : "bubble--bot"} ${message.error ? "bubble--error" : ""}`}
                      initial={{ opacity: 0, y: 14, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      style={{ transformOrigin: message.role === "user" ? "100% 100%" : "0% 100%" }}
                    >
                      {message.error ? <Image src="/avatars/sad.webp" alt="" width={68} height={94} /> : null}
                      {message.role === "assistant" && !message.content ? (
                        <span className="typing" aria-label="Typing">
                          <i />
                          <i />
                          <i />
                        </span>
                      ) : message.role === "assistant" ? (
                        <div>
                          <RichText text={message.content} />
                        </div>
                      ) : (
                        message.content
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <form className="chat-composer" onSubmit={onSubmit}>
                <label htmlFor="chat-input" className="sr-only">
                  Your question
                </label>
                <input
                  id="chat-input"
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask about Ahmed…"
                  autoComplete="off"
                  maxLength={1000}
                />
                <button
                  type="submit"
                  className="chat-send"
                  disabled={!busy && !input.trim()}
                  aria-label={busy ? "Stop" : "Send"}
                >
                  <Icon name={busy ? "stop" : "arrowUp"} size={18} />
                </button>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

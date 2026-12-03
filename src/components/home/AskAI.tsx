'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { ArrowUp, Bot } from 'lucide-react';
import { Reveal } from './primitives';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const SUGGESTIONS = [
  'How does the GPU cluster schedule jobs?',
  'How does Axon keep users’ data separate?',
  'What did he build at INCOIS?',
  'Is he open to roles?',
];

export default function AskAI() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading]);

  const send = async (content: string) => {
    if (!content.trim() || loading) return;
    const userMsg: Message = { id: `u-${Date.now()}`, role: 'user', content: content.trim() };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.map(({ role, content }) => ({ role, content })) }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { id: `a-${Date.now()}`, role: 'assistant', content: data.response || data.message || data.error || 'I could not process that request.' },
      ]);
    } catch {
      setMessages((m) => [...m, { id: `e-${Date.now()}`, role: 'assistant', content: 'Connection error. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ask" className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
            <span className="text-lime">AI</span>
            <span className="h-px w-8 bg-white/15" />
            <span>Ask my assistant</span>
          </div>
          <h2 className="mt-5 font-display text-4xl md:text-6xl font-semibold tracking-[-0.03em] text-white">
            Short on time? <span className="font-serif-accent italic font-normal text-white/70">Just ask.</span>
          </h2>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-white/50">
            A small RAG-style assistant that only knows what&apos;s on this page: my projects, stack, experience and design decisions.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="surface overflow-hidden rounded-[28px]">
            <div className="flex items-center gap-3 border-b border-white/[0.06] px-5 py-4">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-lime text-ink">
                <Bot size={16} />
              </span>
              <div>
                <p className="text-[14px] font-medium text-white">SV-AI</p>
                <p className="flex items-center gap-1.5 text-[11px] text-white/40">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Online · answers from portfolio data only
                </p>
              </div>
            </div>

            <div ref={scrollRef} className="custom-scrollbar h-[340px] overflow-y-auto p-5">
              {messages.length === 0 && (
                <div className="flex h-full flex-col justify-end gap-2">
                  <p className="mb-2 text-[13px] text-white/35">Try one of these:</p>
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="w-fit rounded-2xl rounded-bl-md border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-left text-[13.5px] text-white/70 transition hover:border-lime/40 hover:text-white"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <AnimatePresence mode="popLayout">
                {messages.map((m) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mb-3 flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-[14px] leading-relaxed ${
                        m.role === 'user' ? 'rounded-br-md bg-lime text-ink' : 'rounded-bl-md border border-white/[0.07] bg-white/[0.03] text-white/75'
                      }`}
                    >
                      {m.role === 'assistant' ? (
                        <div className="[&_p]:mb-2 last:[&_p]:mb-0 [&_strong]:text-white [&_code]:rounded [&_code]:bg-white/10 [&_code]:px-1 [&_code]:text-[12px] [&_ul]:list-disc [&_ul]:pl-5">
                          <ReactMarkdown>{m.content}</ReactMarkdown>
                        </div>
                      ) : (
                        m.content
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {loading && (
                <div className="flex gap-1.5 px-2 py-2">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="h-1.5 w-1.5 rounded-full bg-white/40"
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-white/[0.06] p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about a project, the stack, a decision…"
                aria-label="Message"
                disabled={loading}
                className="flex-1 rounded-full bg-white/[0.04] px-5 py-3 text-[14px] text-white placeholder:text-white/30 outline-none ring-1 ring-transparent focus:ring-lime/40"
              />
              <button
                type="submit"
                aria-label="Send"
                disabled={loading || !input.trim()}
                className="grid h-11 w-11 place-items-center rounded-full bg-lime text-ink transition hover:brightness-110 disabled:opacity-30"
              >
                <ArrowUp size={18} />
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

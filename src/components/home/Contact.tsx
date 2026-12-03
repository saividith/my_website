'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Code2 } from 'lucide-react';
import { LAST_UPDATED, PERSONAL_INFO } from '@/lib/constants';
import { Magnetic, Reveal } from './primitives';

export default function Contact({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const links = [
    { label: 'GitHub', sub: '@sai-vidith', href: PERSONAL_INFO.github.primary, icon: Github },
    { label: 'LinkedIn', sub: 'Sai Vidith', href: PERSONAL_INFO.linkedin, icon: Linkedin },
    { label: 'LeetCode', sub: '300+ solved', href: PERSONAL_INFO.leetcode, icon: Code2 },
    { label: 'Email', sub: PERSONAL_INFO.email, href: `mailto:${PERSONAL_INFO.email}`, icon: Mail },
  ];

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-5 pt-24 md:pt-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-[36px] border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.01] px-6 py-16 md:px-16 md:py-24">
          <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[80%] -translate-x-1/2 rounded-full bg-lime/20 blur-[100px]" />
          <p className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-lime">06 · Contact</p>
          <h2 className="relative mt-6 font-display text-5xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] tracking-[-0.045em] text-white">
            Let&apos;s build
            <br />
            <span className="font-serif-accent italic font-normal text-white/75">something that ships.</span>
          </h2>
          <p className="relative mt-6 max-w-xl text-lg text-white/50">
            I&apos;m looking for SDE and AI engineering roles and internships for 2027. If you have a hard backend or AI problem, I&apos;d love to hear about it.
          </p>

          <div className="relative mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="group flex items-center gap-2 rounded-full bg-lime px-7 py-4 text-[15px] font-semibold text-ink transition hover:brightness-110"
              >
                Say hello <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
            <button
              onClick={copy}
              className="flex items-center gap-2 rounded-full border border-white/12 px-5 py-4 font-mono text-[13px] text-white/70 transition hover:border-white/30 hover:text-white"
            >
              {copied ? <Check size={15} className="text-lime" /> : <Copy size={15} />}
              {copied ? 'Copied!' : PERSONAL_INFO.email}
            </button>
          </div>

          <div className="relative mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {links.map(({ label, sub, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-ink/40 p-4 transition hover:border-white/20"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-white/70 group-hover:text-lime">
                  <Icon size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[14px] font-medium text-white">{label}</span>
                  <span className="block truncate text-[12px] text-white/40">{sub}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </Reveal>

      <footer className="flex flex-col items-center justify-between gap-4 py-10 text-[12px] text-white/30 md:flex-row">
        <p>
          © 2026 {PERSONAL_INFO.name} · Updated {LAST_UPDATED}
        </p>
        <p className="font-mono">Next.js · TypeScript · Tailwind · Framer Motion</p>
        <button onClick={onOpenTerminal} className="flex items-center gap-2 font-mono hover:text-white/60">
          Open terminal <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px]">⌘K</kbd>
        </button>
      </footer>
    </section>
  );
}

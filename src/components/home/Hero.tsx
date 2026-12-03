'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Github, Linkedin, Mail, MapPin, Terminal } from 'lucide-react';
import { NOW, PERSONAL_INFO, TECH_MARQUEE } from '@/lib/constants';
import { Magnetic } from './primitives';

const ease = [0.16, 1, 0.3, 1] as const;

function useClock(tz: string) {
  const [now, setNow] = useState<string>('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: tz });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, [tz]);
  return now;
}

export default function Hero({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const time = useClock(PERSONAL_INFO.timezone);

  const line = (delay: number) => ({
    initial: { y: '110%' },
    animate: { y: '0%' },
    transition: { duration: 0.9, ease, delay },
  });

  return (
    <section id="top" className="relative mx-auto max-w-6xl px-5 pt-36 md:pt-44 pb-16">
      <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-12 items-end">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-lime/25 bg-lime/[0.06] px-3 py-1.5 text-[11px] sm:text-[12px] text-lime"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
            </span>
            {PERSONAL_INFO.status}
          </motion.div>

          <h1 className="mt-8 font-display text-[44px] leading-[0.98] sm:text-6xl md:text-7xl lg:text-[76px] font-semibold tracking-[-0.045em] text-white">
            <span className="block overflow-hidden pb-1"><motion.span className="block" {...line(0.15)}>I build AI systems</motion.span></span>
            <span className="block overflow-hidden pb-2">
              <motion.span className="block" {...line(0.25)}>
                <span className="font-serif-accent italic font-normal text-white/80">and the infra</span>{' '}
                <span className="bg-gradient-to-r from-lime via-[#e5ffa8] to-sky2 bg-clip-text text-transparent">they run on.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.45 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-white/55"
          >
            I&apos;m <span className="text-white">Sai Vidith</span>, a final-year CSE (Data Science) student in Hyderabad.{' '}
            {PERSONAL_INFO.shortBio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.55 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a href="#work" className="group flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-lime">
                See my work
                <ArrowDownRight size={16} className="transition-transform group-hover:rotate-[-45deg]" />
              </a>
            </Magnetic>
            <button
              onClick={onOpenTerminal}
              className="flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-5 py-3.5 text-sm text-white/80 transition hover:border-white/30 hover:text-white"
            >
              <Terminal size={15} /> Open terminal
              <kbd className="ml-1 rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-white/50">⌘K</kbd>
            </button>
            <div className="ml-1 flex items-center gap-1">
              {[
                { href: PERSONAL_INFO.github.primary, icon: Github, label: 'GitHub' },
                { href: PERSONAL_INFO.linkedin, icon: Linkedin, label: 'LinkedIn' },
                { href: `mailto:${PERSONAL_INFO.email}`, icon: Mail, label: 'Email' },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full text-white/45 transition hover:bg-white/5 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Portrait / now card */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, ease, delay: 0.35 }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-tr from-violet/25 via-transparent to-lime/20 blur-3xl" />
          <div className="surface relative overflow-hidden rounded-[32px] p-2">
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-[26px]">
              <Image src="/me.jpg" alt="Portrait of Sai Vidith" fill priority sizes="(max-width: 1024px) 90vw, 420px" className="object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
              <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-ink/60 px-3 py-1.5 text-[11px] text-white/80 backdrop-blur-md">
                <MapPin size={12} className="text-lime" /> {PERSONAL_INFO.location}
                {time && <span className="text-white/40">· {time} IST</span>}
              </div>
              <div className="absolute inset-x-4 bottom-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Right now</p>
                <ul className="mt-2 space-y-1.5">
                  {NOW.map((n) => (
                    <li key={n.label} className="flex gap-2 text-[13px] leading-snug">
                      <span className="w-[68px] shrink-0 text-lime/90">{n.label}</span>
                      <span className="text-white/80">{n.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tech marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="marquee mt-20 overflow-hidden"
      >
        <div className="marquee-track gap-10">
          {[...TECH_MARQUEE, ...TECH_MARQUEE].map((t, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-xl md:text-2xl text-white/25">
              {t}
              <span className="text-lime/40">✦</span>
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Command, Download, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '@/lib/constants';

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Stack' },
  { id: 'wins', label: 'Wins' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      obs.disconnect();
    };
  }, []);

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-lime" />
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <motion.nav
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className={`flex w-full max-w-4xl items-center justify-between gap-2 rounded-full border px-2 py-2 backdrop-blur-xl transition-colors duration-500 ${
            scrolled ? 'border-white/10 bg-ink/70 shadow-[0_10px_40px_rgba(0,0,0,0.5)]' : 'border-white/[0.06] bg-white/[0.02]'
          }`}
        >
          <a href="#top" className="flex items-center gap-2 rounded-full pl-2 pr-3 py-1.5">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-lime font-display text-[12px] font-bold text-ink">SV</span>
            <span className="hidden sm:block font-display text-sm font-semibold text-white">{PERSONAL_INFO.shortName}</span>
          </a>

          <ul className="hidden md:flex items-center gap-1">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={`relative block rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
                    active === l.id ? 'text-ink' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {active === l.id && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                  )}
                  <span className="relative">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <button
              onClick={onOpenTerminal}
              aria-label="Open terminal"
              className="hidden sm:flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[11px] text-white/60 hover:text-white hover:border-white/25 transition"
            >
              <Command size={12} /> K
            </button>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-1.5 text-[13px] font-medium text-ink hover:brightness-110 transition"
            >
              <Download size={13} /> Resume
            </a>
            <button className="md:hidden grid h-8 w-8 place-items-center rounded-full text-white/70" onClick={() => setOpen((o) => !o)} aria-label="Menu">
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-4 top-20 z-50 rounded-3xl border border-white/10 bg-ink/95 p-3 backdrop-blur-xl md:hidden"
          >
            {LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-white/80 hover:bg-white/5">
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

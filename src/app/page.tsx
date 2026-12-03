'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { ViewState } from '@/lib/state';
import { initializeCommands } from '@/lib/commands';
import Nav from '@/components/home/Nav';
import Hero from '@/components/home/Hero';
import About from '@/components/home/About';
import Work from '@/components/home/Work';
import Experience from '@/components/home/Experience';
import Skills from '@/components/home/Skills';
import Wins from '@/components/home/Wins';
import Contact from '@/components/home/Contact';

const AskAI = dynamic(() => import('@/components/home/AskAI'), { ssr: false });
const TerminalOverlay = dynamic(() => import('@/components/entry/TerminalOverlay'), { ssr: false });

export default function Home() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [terminalView, setTerminalView] = useState<ViewState>('terminal');
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      initializeCommands();
      initialized.current = true;
    }
  }, []);

  const openTerminal = useCallback(() => {
    setTerminalView('terminal');
    setTerminalOpen(true);
  }, []);

  const closeTerminal = useCallback(() => {
    setTerminalOpen(false);
    setTimeout(() => setTerminalView('terminal'), 300);
  }, []);

  // ⌘K / Ctrl+K toggles the terminal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (terminalOpen) closeTerminal();
        else openTerminal();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [terminalOpen, openTerminal, closeTerminal]);

  return (
    <main className="grain relative min-h-screen overflow-x-clip bg-ink">
      <div className="aurora" aria-hidden />
      <div className="dot-grid" aria-hidden />

      <Nav onOpenTerminal={openTerminal} />

      <div className="relative z-10">
        <Hero onOpenTerminal={openTerminal} />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Wins />
        <AskAI />
        <Contact onOpenTerminal={openTerminal} />
      </div>

      <TerminalOverlay isOpen={terminalOpen} onClose={closeTerminal} terminalView={terminalView} onNavigate={setTerminalView} />
    </main>
  );
}

'use client';

import { Trophy } from 'lucide-react';
import { ACHIEVEMENTS, HACKATHONS } from '@/lib/constants';
import { Reveal, SectionHeading, SpotlightCard } from './primitives';

export default function Wins() {
  return (
    <section id="wins" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading index="05" eyebrow="Achievements" title="Hackathons, contests" accent="& wins." />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((a, i) => (
            <Reveal key={a.event} delay={0.04 * i}>
              <SpotlightCard className="h-full p-6" spot={i === 0 ? '#ffb547' : undefined}>
                <div className="flex items-start justify-between">
                  <p className={`font-display text-4xl font-semibold tracking-tight ${i === 0 ? 'text-amber2' : 'text-white'}`}>{a.title}</p>
                  {i === 0 && <Trophy className="text-amber2" size={22} />}
                </div>
                <p className="mt-4 text-[15px] font-medium text-white/85">{a.event}</p>
                <p className="mt-1 text-[13px] text-white/45">{a.detail}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-16">
        <p className="mx-auto max-w-6xl px-5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/35">Hackathons I&apos;ve competed in</p>
        <div className="marquee mt-5 overflow-hidden">
          <div className="marquee-track reverse gap-3">
            {[...HACKATHONS, ...HACKATHONS].map((h, i) => (
              <span key={i} className="whitespace-nowrap rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-2 text-[13px] text-white/60">
                {h}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

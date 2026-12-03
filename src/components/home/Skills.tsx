'use client';

import { Brain, Cloud, Code2, Cpu, Database, Server } from 'lucide-react';
import { CERTIFICATIONS, CURRENTLY_LEARNING, SKILLS } from '@/lib/constants';
import { Reveal, SectionHeading, SpotlightCard } from './primitives';

const ICONS = { code: Code2, server: Server, brain: Brain, database: Database, cloud: Cloud, cpu: Cpu } as const;

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
      <SectionHeading index="04" eyebrow="Stack" title="Tools I reach for" accent="every day." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((group, i) => {
          const Icon = ICONS[group.icon as keyof typeof ICONS] ?? Code2;
          return (
            <Reveal key={group.category} delay={0.04 * i}>
              <SpotlightCard className="h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/[0.05] text-lime">
                    <Icon size={17} />
                  </span>
                  <h3 className="font-display text-[17px] font-semibold text-white">{group.category}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {group.items.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 text-[13px] text-white/70 transition hover:border-lime/40 hover:text-white"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <SpotlightCard className="h-full p-6" spot="#5ee7ff">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Certifications</p>
            <ul className="mt-4 divide-y divide-white/[0.06]">
              {CERTIFICATIONS.map((c) => (
                <li key={c.name} className="flex items-center justify-between gap-4 py-3">
                  <span className={`text-[14px] ${c.featured ? 'text-white font-medium' : 'text-white/70'}`}>{c.name}</span>
                  <span className="shrink-0 font-mono text-[11px] text-white/40">{c.issuer}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>
        <Reveal delay={0.05}>
          <SpotlightCard className="h-full p-6" spot="#9b8cff">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Currently learning</p>
            <ul className="mt-4 space-y-3">
              {CURRENTLY_LEARNING.map((c) => (
                <li key={c} className="flex items-start gap-3 text-[14px] text-white/70">
                  <span className="mt-1.5 h-2 w-2 shrink-0 animate-pulse rounded-full bg-violet" />
                  {c}
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}

'use client';

import { BadgeCheck, GraduationCap, Sparkles } from 'lucide-react';
import { EDUCATION, PERSONAL_INFO, STATS, SYSTEM_PHILOSOPHY, CERTIFICATIONS } from '@/lib/constants';
import { CountUp, Reveal, SectionHeading, SpotlightCard } from './primitives';

export default function About() {
  const gcp = CERTIFICATIONS.find((c) => c.featured);
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
      <SectionHeading index="01" eyebrow="About" title="Engineer first," accent="student second." />

      <div className="grid auto-rows-[minmax(0,auto)] gap-4 md:grid-cols-6">
        {/* Bio */}
        <Reveal className="md:col-span-4 md:row-span-2">
          <SpotlightCard className="h-full p-7 md:p-9">
            <Sparkles className="text-lime" size={20} />
            <p className="mt-6 font-display text-2xl md:text-[28px] leading-snug tracking-[-0.02em] text-white/90 text-balance">
              I like owning things <span className="font-serif-accent italic text-lime">end to end</span>: the API, the database, the
              deployment, and the dashboard that tells me when it breaks.
            </p>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/50">{PERSONAL_INFO.bio}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {['Backend', 'AI / RAG', 'Agents', 'Distributed systems', 'Cloud'].map((t) => (
                <span key={t} className="rounded-full border border-white/10 px-3 py-1 text-[12px] text-white/60">
                  {t}
                </span>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Stats */}
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={0.05 * i} className="md:col-span-1">
            <SpotlightCard className="flex h-full flex-col justify-between p-5 min-h-[150px]">
              <div className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-white">
                {s.prefix}
                <CountUp to={s.value} decimals={s.decimals ?? 0} />
                <span className="text-lime">{s.suffix}</span>
              </div>
              <p className="mt-4 text-[12px] leading-snug text-white/45">{s.label}</p>
            </SpotlightCard>
          </Reveal>
        ))}

        {/* Education */}
        <Reveal className="md:col-span-2">
          <SpotlightCard className="h-full p-6" spot="#9b8cff">
            <GraduationCap className="text-violet" size={20} />
            <p className="mt-4 font-display text-lg font-semibold text-white">B.Tech CSE (Data Science)</p>
            <p className="mt-1 text-[13px] text-white/50">{EDUCATION.institution}</p>
            <div className="mt-4 flex items-center justify-between font-mono text-[12px] text-white/40">
              <span>{EDUCATION.period}</span>
              <span className="text-violet">CGPA {EDUCATION.cgpa}</span>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Certification */}
        <Reveal className="md:col-span-2" delay={0.05}>
          <SpotlightCard className="h-full p-6" spot="#5ee7ff">
            <BadgeCheck className="text-sky2" size={20} />
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Certified</p>
            <p className="mt-1 font-display text-lg font-semibold text-white">{gcp?.issuer} {gcp?.name}</p>
            <div className="mt-4 flex gap-1.5">
              {['#4285F4', '#EA4335', '#FBBC05', '#34A853'].map((c) => (
                <span key={c} className="h-1.5 w-8 rounded-full" style={{ background: c }} />
              ))}
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Principles */}
        <Reveal className="md:col-span-2" delay={0.1}>
          <SpotlightCard className="h-full p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">How I build</p>
            <ul className="mt-4 space-y-2.5">
              {SYSTEM_PHILOSOPHY.map((p) => (
                <li key={p.title} className="group">
                  <p className="text-[14px] font-medium text-white/85">{p.title}</p>
                  <p className="text-[12px] leading-snug text-white/40">{p.description}</p>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}

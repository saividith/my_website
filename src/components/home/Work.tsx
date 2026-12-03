'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, FileText, Github, Lock } from 'lucide-react';
import { MORE_PROJECTS, PROJECTS, RESEARCH, type Project } from '@/lib/constants';
import { Reveal, SectionHeading, SpotlightCard } from './primitives';

const ACCENTS: Record<Project['accent'], string> = {
  lime: '#c8ff4d',
  violet: '#9b8cff',
  cyan: '#5ee7ff',
  amber: '#ffb547',
};

function Pipeline({ project, color }: { project: Project; color: string }) {
  return (
    <div className="relative rounded-2xl border border-white/[0.06] bg-ink/60 p-5">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
        <span>Architecture</span>
        <span className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
        </span>
      </div>
      <ol className="relative mt-5 space-y-2.5">
        <span
          className="flow-line absolute left-[11px] top-2 bottom-2 w-px"
          style={{ ['--flow' as string]: color }}
          aria-hidden
        />
        {project.architecture.components.map((c, i) => (
          <motion.li
            key={c}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06 * i, duration: 0.4 }}
            className="relative flex items-center gap-3"
          >
            <span className="relative z-10 grid h-[23px] w-[23px] shrink-0 place-items-center rounded-full border border-white/10 bg-ink font-mono text-[9px] text-white/50">
              {i + 1}
            </span>
            <span className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[12px] text-white/75">{c}</span>
          </motion.li>
        ))}
      </ol>
      <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-4">
        {project.metrics.map((m) => (
          <div key={m.label}>
            <p className="font-display text-xl font-semibold" style={{ color }}>
              {m.value}
            </p>
            <p className="text-[11px] leading-tight text-white/40">{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const color = ACCENTS[project.accent];
  const isRepo = project.link.includes('github.com');

  return (
    <Reveal>
      <SpotlightCard as="article" spot={color} className="overflow-hidden rounded-[28px] p-6 md:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
              <span style={{ color }}>{String(index + 1).padStart(2, '0')}</span>
              <span className="h-px w-6 bg-white/15" />
              <span>{project.category}</span>
              <span className="text-white/20">·</span>
              <span>{project.period}</span>
            </div>
            <h3 className="mt-5 font-display text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-white">{project.title}</h3>
            <p className="mt-3 font-serif-accent text-xl md:text-2xl italic leading-snug text-white/70">{project.tagline}</p>
            <p className="mt-5 text-[15px] leading-relaxed text-white/50">{project.description}</p>

            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-[13px] text-white/70">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: color }} />
                  {h}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span key={s} className="rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-white/55">
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-auto lg:pt-8">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink transition hover:brightness-110"
                style={{ background: color }}
              >
                {isRepo ? <Github size={15} /> : null}
                {project.linkLabel}
                <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <button
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                className="flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-2.5 text-sm text-white/70 transition hover:border-white/25 hover:text-white"
              >
                Design decisions
                <ChevronDown size={15} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>

          <Pipeline project={project} color={color} />
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-8 grid gap-3 border-t border-white/[0.06] pt-8 md:grid-cols-3">
                {project.architecture.decisions.map((d) => (
                  <div key={d.choice} className="rounded-2xl bg-white/[0.025] p-5">
                    <p className="text-[14px] font-medium text-white">{d.choice}</p>
                    <p className="mt-2 text-[13px] leading-relaxed text-white/50">{d.reason}</p>
                  </div>
                ))}
                <div className="rounded-2xl border border-dashed border-white/10 p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em]" style={{ color }}>
                    Trade-off
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-white/50">{project.architecture.tradeoffs}</p>
                </div>
              </div>
              <p className="mt-4 rounded-xl bg-ink/60 px-4 py-3 font-mono text-[11.5px] leading-relaxed text-white/45">{project.architecture.flow}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </SpotlightCard>
    </Reveal>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
      <SectionHeading
        index="02"
        eyebrow="Selected work"
        title="Things I've built"
        accent="and still run."
        subtitle="Four systems I can talk about for an hour each: what they do, how they're wired, and the trade-offs I made."
      />

      <div className="space-y-6">
        {PROJECTS.filter((p) => p.featured).map((p, i) => (
          <FeaturedProject key={p.id} project={p} index={i} />
        ))}
      </div>

      {/* More builds */}
      <Reveal className="mt-24 mb-8 flex items-end justify-between gap-4">
        <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-white">
          More builds <span className="font-serif-accent italic font-normal text-white/50">& experiments</span>
        </h3>
        <a href="https://github.com/sai-vidith" target="_blank" rel="noopener noreferrer" className="hidden sm:flex items-center gap-1 text-sm text-white/50 hover:text-lime">
          All repos <ArrowUpRight size={14} />
        </a>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MORE_PROJECTS.map((p, i) => {
          const body = (
            <SpotlightCard className="group flex h-full flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-display text-lg font-semibold text-white">{p.title}</h4>
                {p.link ? (
                  <ArrowUpRight size={18} className="shrink-0 text-white/30 transition group-hover:text-lime group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                ) : (
                  <Lock size={15} className="shrink-0 text-white/25" />
                )}
              </div>
              <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-white/50">{p.tagline}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="font-mono text-[10.5px] text-white/35">
                    #{s.toLowerCase().replace(/\s+/g, '')}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          );
          return (
            <Reveal key={p.id} delay={0.04 * i}>
              {p.link ? (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="block h-full">
                  {body}
                </a>
              ) : (
                body
              )}
            </Reveal>
          );
        })}
      </div>

      {/* Research */}
      {RESEARCH.map((r) => (
        <Reveal key={r.id} className="mt-4">
          <SpotlightCard className="flex flex-col gap-6 p-6 md:flex-row md:items-center md:p-8" spot="#9b8cff">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-violet/15 text-violet">
              <FileText size={22} />
            </div>
            <div className="flex-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet">Research · {r.venue}</p>
              <h4 className="mt-1 font-display text-xl font-semibold text-white">{r.title}</h4>
              <p className="mt-2 text-[14px] text-white/50">{r.description}</p>
            </div>
            <div className="flex flex-wrap gap-2 md:max-w-[220px] md:justify-end">
              {r.metrics.map((m) => (
                <span key={m} className="rounded-full bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-white/70">
                  {m}
                </span>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>
      ))}
    </section>
  );
}

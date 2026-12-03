'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Users } from 'lucide-react';
import { LEADERSHIP, WORK_EXPERIENCE } from '@/lib/constants';
import { Reveal, SectionHeading } from './primitives';

const ITEMS = [
  ...WORK_EXPERIENCE.map((w) => ({ ...w, kind: 'work' as const })),
  {
    title: LEADERSHIP[0].title,
    organization: LEADERSHIP[0].organization,
    location: 'VNR VJIET, Hyderabad',
    period: LEADERSHIP[0].period,
    description: LEADERSHIP[0].description,
    highlights: ['Ship features to the club’s production site', 'ML Challenge coordinator, Technovista 2k25', '600+ participants across 9+ events'],
    kind: 'lead' as const,
  },
];

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
      <SectionHeading index="03" eyebrow="Experience" title="Where I've" accent="shipped." />

      <div ref={ref} className="relative md:pl-0">
        {/* rail */}
        <div className="absolute left-[15px] md:left-[calc(30%+15px)] top-0 bottom-0 w-px bg-white/[0.07]" />
        <motion.div style={{ height }} className="absolute left-[15px] md:left-[calc(30%+15px)] top-0 w-px bg-gradient-to-b from-lime via-sky2 to-violet" />

        <div className="space-y-14">
          {ITEMS.map((item, i) => {
            const Icon = item.kind === 'work' ? Briefcase : Users;
            return (
              <Reveal key={item.title + item.organization} delay={0.05 * i}>
                <div className="relative grid gap-4 md:grid-cols-[30%_1fr] md:gap-0">
                  <div className="pl-12 md:pl-0 md:pr-12 md:text-right">
                    <p className="font-mono text-[12px] text-lime/90">{item.period}</p>
                    <p className="mt-1 text-[13px] text-white/40">{item.location}</p>
                  </div>
                  <span className="absolute left-0 md:left-[30%] top-0 grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-ink text-white/70">
                    <Icon size={14} />
                  </span>
                  <div className="pl-12">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-white">{item.title}</h3>
                    <p className="mt-1 font-serif-accent text-lg italic text-white/60">{item.organization}</p>
                    <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/55">{item.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.highlights.map((h) => (
                        <li key={h} className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1 text-[12px] text-white/60">
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

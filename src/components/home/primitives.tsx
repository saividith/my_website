'use client';

import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { ReactNode, useEffect, useRef, useState, MouseEvent, CSSProperties } from 'react';

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  subtitle,
}: {
  index: string;
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
        <span className="text-lime">{index}</span>
        <span className="h-px w-8 bg-white/15" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-5 font-display text-4xl md:text-6xl font-semibold tracking-[-0.03em] text-white text-balance">
        {title}{' '}
        {accent && <span className="font-serif-accent italic text-white/70">{accent}</span>}
      </h2>
      {subtitle && <p className="mt-5 max-w-2xl text-base md:text-lg text-white/50 leading-relaxed">{subtitle}</p>}
    </Reveal>
  );
}

/** Card with a cursor-following spotlight and glowing border. */
export function SpotlightCard({
  children,
  className = '',
  spot,
  as: Tag = 'div',
}: {
  children: ReactNode;
  className?: string;
  spot?: string;
  as?: 'div' | 'article' | 'li';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - r.left}px`);
    el.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  const style = spot
    ? ({ '--spot': `${spot}1a`, '--spot-border': `${spot}99` } as CSSProperties)
    : undefined;
  return (
    <Tag ref={ref as never} onMouseMove={onMove} style={style} className={`surface spotlight ${className}`}>
      {children}
    </Tag>
  );
}

export function CountUp({ to, decimals = 0, duration = 1.6 }: { to: number; decimals?: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return <span ref={ref}>{val.toFixed(decimals)}</span>;
}

/** Button that drifts slightly toward the cursor. */
export function Magnetic({ children, className = '' }: { children: ReactNode; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });
  return (
    <motion.div
      className={`inline-block ${className}`}
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

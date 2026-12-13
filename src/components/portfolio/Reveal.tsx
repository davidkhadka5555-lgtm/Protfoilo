'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'article' | 'li';
  id?: string;
};

/**
 * A gentle, one-time fade-and-rise as content enters the viewport.
 * Renders static content when the visitor prefers reduced motion.
 */
export function Reveal({ children, className, delay = 0, as = 'div', id }: RevealProps) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as];
  if (reduceMotion) {
    const Static = as;
    return <Static id={id} className={className}>{children}</Static>;
  }
  return (
    <Component
      id={id}
      className={className}
      // Keep content visible as a safe fallback if an intersection observer
      // does not fire (for example, when loading directly to an anchor).
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}

export function SectionIntro({
  id,
  kicker,
  title,
  detail,
  tone = 'light',
}: {
  id: string;
  kicker: string;
  title: ReactNode;
  detail?: ReactNode;
  tone?: 'light' | 'dark';
}) {
  return (
    <Reveal className={`section-intro section-intro-${tone}`}>
      <p className="section-kicker">{kicker}</p>
      <h2 id={id}>{title}</h2>
      {detail && <p className="section-detail">{detail}</p>}
    </Reveal>
  );
}

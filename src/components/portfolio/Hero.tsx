'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { portfolio } from '@/lib/portfolio-content';

const startHere = [
  { href: '#work-kyapture', name: 'Kyapture', note: 'Photography product, beta on staging' },
  { href: '#work-wastrika', name: 'WASTRIKA', note: 'Hackathon-winning team prototype' },
  { href: '#work-sayapatri', name: 'Sayapatri Group', note: 'Outreach Officer, Koshi Province' },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();
  const still = Boolean(reduceMotion);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <motion.p
            className="hero-role"
            initial={still ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <span className="hero-role-dot" aria-hidden="true" />
            Full-stack developer, exploring product building
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={still ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05, ease }}
          >
            <span className="hero-name">David Khadka</span>
            <span className="hero-line">builds web products from the interface to the systems behind it.</span>
          </motion.h1>

          <motion.p
            className="hero-intro"
            initial={still ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease }}
          >
            {portfolio.introduction}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={still ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease }}
          >
            <a className="btn btn-primary" href="#work">
              See selected work <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href="#contact">
              Get in touch
            </a>
          </motion.div>
        </div>

        <div className="hero-visual">
          <motion.figure
            className="viewfinder"
            initial={still ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
          >
            <motion.div
              className="viewfinder-photo"
              initial={still ? false : { filter: 'blur(10px)' }}
              animate={{ filter: 'blur(0px)' }}
              transition={{ duration: 1.1, delay: 0.35, ease }}
            >
              <Image
                src="/media/david-portrait.webp"
                alt="David Khadka in a dark shirt, smiling and looking to the side."
                fill
                priority
                sizes="(max-width: 820px) 86vw, 420px"
              />
            </motion.div>
            {(['tl', 'tr', 'bl', 'br'] as const).map((corner) => (
              <motion.span
                key={corner}
                className={`vf-corner vf-${corner}`}
                aria-hidden="true"
                initial={still ? false : { opacity: 0, scale: 1.25 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.45, ease }}
              />
            ))}
            <figcaption className="sr-only">Portrait of David Khadka</figcaption>
          </motion.figure>

          <motion.a
            href="#work-kyapture"
            className="hero-chip hero-chip-build glass"
            initial={still ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease }}
          >
            <span className="hero-chip-logo">
              <Image src="/media/kyapture-logo.webp" alt="" width={38} height={32} />
            </span>
            <span>
              <small>Now building</small>
              <strong>Kyapture</strong>
            </span>
          </motion.a>

          <motion.a
            href="#work-wastrika"
            className="hero-chip hero-chip-win glass"
            initial={still ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.8, ease }}
          >
            <small>Team win</small>
            <strong>WASTRIKA</strong>
          </motion.a>
        </div>
      </div>

      <nav className="hero-start" aria-label="Start exploring">
        <p>Start with</p>
        <ul>
          {startHere.map((item) => (
            <li key={item.href}>
              <a href={item.href}>
                <strong>{item.name}</strong>
                <span>{item.note}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

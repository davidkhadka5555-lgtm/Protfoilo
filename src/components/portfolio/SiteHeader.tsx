'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export const sectionNav = [
  { label: 'Overview', href: '#overview' },
  { label: 'Work', href: '#work' },
  { label: 'Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
] as const;

const trackedIds = [...sectionNav.map((item) => item.href.slice(1)), 'contact'];

function useActiveSection() {
  const [active, setActive] = useState<string>('');
  useEffect(() => {
    const sections = trackedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0));
        let best = '';
        let bestRatio = 0;
        visible.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            best = id;
            bestRatio = ratio;
          }
        });
        setActive(best);
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0, 0.01, 0.25, 0.5, 1] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return active;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();
  const reduceMotion = useReducedMotion();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>('a')?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 820) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="nav-pill">
        <a className="wordmark" href="#top" aria-label="David Khadka, back to top">
          <span className="wordmark-mark" aria-hidden="true">DK</span>
          <span className="wordmark-name">David Khadka</span>
        </a>

        <nav className="nav-links" aria-label="Sections">
          {sectionNav.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <a key={item.href} href={item.href} aria-current={isActive ? 'true' : undefined}>
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="nav-active"
                    transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="nav-label">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <a className={`nav-cta${active === 'contact' ? ' is-current' : ''}`} href="#contact">
          Get in touch
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      <div
        id="mobile-nav"
        ref={panelRef}
        className={`mobile-nav${open ? ' is-open' : ''}`}
        hidden={!open}
      >
        <nav aria-label="Sections">
          {sectionNav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={active === item.href.slice(1) ? 'true' : undefined}>
              {item.label}
            </a>
          ))}
          <a className="mobile-nav-cta" href="#contact" onClick={() => setOpen(false)}>
            Get in touch
          </a>
        </nav>
      </div>
    </header>
  );
}

'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PortfolioMedia } from '@/lib/portfolio-content';

type LightboxProps = {
  items: PortfolioMedia[];
  index: number | null;
  onChange: (index: number | null) => void;
};

export function Lightbox({ items, index, onChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const touchStart = useRef<number | null>(null);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const reduceMotion = useReducedMotion();
  const open = index !== null;
  const item = open ? items[index] : null;

  const close = useCallback(() => onChange(null), [onChange]);
  const step = useCallback(
    (delta: number) => {
      if (index === null) return;
      onChange((index + delta + items.length) % items.length);
    },
    [index, items.length, onChange]
  );

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = `${scrollbar}px`;
    requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLElement>('.lb-close')?.focus());
    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      returnFocus.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      else if (event.key === 'ArrowRight') step(1);
      else if (event.key === 'ArrowLeft') step(-1);
      else if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button'));
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close, step]);

  return (
    <AnimatePresence>
      {item && index !== null && (
        <motion.div
          ref={dialogRef}
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
          onTouchStart={(event) => {
            touchStart.current = event.touches[0].clientX;
          }}
          onTouchEnd={(event) => {
            if (touchStart.current === null || items.length < 2) return;
            const delta = event.changedTouches[0].clientX - touchStart.current;
            if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
            touchStart.current = null;
          }}
        >
          <div className="lb-top">
            <p className="lb-count" aria-live="polite">
              Photo {index + 1} of {items.length}
            </p>
            <button type="button" className="lb-close lb-btn glass-dark" onClick={close}>
              <X size={18} aria-hidden="true" /> Close
            </button>
          </div>

          <motion.figure
            key={item.id}
            className="lb-figure"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
          >
            <div className={`lb-image lb-${item.orientation}${loaded[item.id] ? ' is-loaded' : ''}`}>
              {!loaded[item.id] && (
                <p className="lb-loading" role="status">
                  Loading photo…
                </p>
              )}
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 820px) 96vw, 1100px"
                priority
                onLoad={() => setLoaded((state) => ({ ...state, [item.id]: true }))}
              />
            </div>
            <figcaption className="glass-dark">
              <strong id="lightbox-title">{item.title}</strong>
              <span>{item.caption}</span>
            </figcaption>
          </motion.figure>

          {items.length > 1 && (
            <>
              <button type="button" className="lb-nav lb-prev lb-btn glass-dark" onClick={() => step(-1)}>
                <ChevronLeft size={20} aria-hidden="true" />
                <span className="sr-only">Previous photo</span>
              </button>
              <button type="button" className="lb-nav lb-next lb-btn glass-dark" onClick={() => step(1)}>
                <ChevronRight size={20} aria-hidden="true" />
                <span className="sr-only">Next photo</span>
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

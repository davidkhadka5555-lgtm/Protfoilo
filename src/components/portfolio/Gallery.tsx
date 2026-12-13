'use client';

import Image from 'next/image';
import { KeyboardEvent, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { portfolio, type PortfolioMedia } from '@/lib/portfolio-content';
import { SectionIntro } from './Reveal';
import { VideoTile } from './VideoTile';

export const galleryFilters = [
  { id: 'all', label: 'All' },
  { id: 'kyapture', label: 'Kyapture' },
  { id: 'wastrika', label: 'WASTRIKA' },
  { id: 'sayapatri', label: 'Sayapatri Group' },
] as const;
export type GalleryFilter = (typeof galleryFilters)[number]['id'];

type GalleryProps = {
  filter: GalleryFilter;
  onFilter: (filter: GalleryFilter) => void;
  activeVideo: string | null;
  onPlayVideo: (id: string) => void;
  onOpenPhoto: (item: PortfolioMedia) => void;
};

export function Gallery({ filter, onFilter, activeVideo, onPlayVideo, onOpenPhoto }: GalleryProps) {
  const reduceMotion = useReducedMotion();
  const radioRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const items = portfolio.media.filter((item) => filter === 'all' || item.project === filter);

  function onRadioKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = -1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % galleryFilters.length;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + galleryFilters.length) % galleryFilters.length;
    if (next < 0) return;
    event.preventDefault();
    const id = galleryFilters[next].id;
    onFilter(id);
    radioRefs.current[id]?.focus();
  }

  return (
    <section id="gallery" className="gallery band" aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="gallery-head">
          <SectionIntro
            id="gallery-title"
            kicker="Gallery"
            title="Frames from the journey"
            detail="Event photos, team moments, and project footage. Photos open larger; videos start loading only when you press play."
          />
          <div className="gallery-filter">
            <p id="gallery-filter-label">Show media from</p>
            <div className="segmented segmented-light" role="radiogroup" aria-labelledby="gallery-filter-label">
              {galleryFilters.map((option, index) => {
                const checked = filter === option.id;
                return (
                  <button
                    key={option.id}
                    ref={(el) => {
                      radioRefs.current[option.id] = el;
                    }}
                    type="button"
                    role="radio"
                    aria-checked={checked}
                    tabIndex={checked ? 0 : -1}
                    onClick={() => onFilter(option.id)}
                    onKeyDown={(event) => onRadioKey(event, index)}
                  >
                    {checked && (
                      <motion.span
                        layoutId="gallery-filter"
                        className="segmented-thumb"
                        transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="segmented-label">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {items.length} {items.length === 1 ? 'item' : 'items'}
        </p>

        <ul className="gallery-grid">
          {items.map((item) => (
            <motion.li
              key={item.id}
              id={`media-${item.id}`}
              layout={!reduceMotion}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className={`tile tile-${item.orientation} tile-${item.type}`}
            >
              <figure>
                {item.type === 'video' ? (
                  <VideoTile
                    item={item}
                    active={activeVideo === item.id}
                    onActivate={() => onPlayVideo(item.id)}
                    sizes="(max-width: 600px) 92vw, (max-width: 1024px) 46vw, 360px"
                    className="tile-frame"
                  />
                ) : (
                  <button
                    type="button"
                    className="tile-frame photo-button"
                    onClick={() => onOpenPhoto(item)}
                    aria-label={`View larger photo: ${item.title}`}
                  >
                    <Image src={item.src} alt={item.alt} fill sizes="(max-width: 600px) 92vw, (max-width: 1024px) 46vw, 360px" />
                    <span className="photo-hint glass-dark" aria-hidden="true">
                      <Expand size={14} /> View
                    </span>
                  </button>
                )}
                <figcaption>
                  <strong>{item.title}</strong>
                  <span>
                    {item.type === 'video' ? 'Video' : 'Photo'} · {item.caption}
                  </span>
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

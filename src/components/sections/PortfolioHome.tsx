'use client';

import { useCallback, useState } from 'react';
import { portfolio, type PortfolioMedia, type PortfolioProject } from '@/lib/portfolio-content';
import { SiteHeader } from '@/components/portfolio/SiteHeader';
import { Hero } from '@/components/portfolio/Hero';
import { Overview } from '@/components/portfolio/Overview';
import { Work } from '@/components/portfolio/Work';
import { Story } from '@/components/portfolio/Story';
import { Gallery, type GalleryFilter } from '@/components/portfolio/Gallery';
import { Contact } from '@/components/portfolio/Contact';
import { Lightbox } from '@/components/portfolio/Lightbox';

const photos = portfolio.media.filter((item) => item.type === 'image');

function scrollToElement(id: string, focusSelector?: string) {
  // Wait a frame so filtered gallery items have rendered before scrolling.
  requestAnimationFrame(() => {
    const target = document.getElementById(id);
    if (!target) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    if (focusSelector) target.querySelector<HTMLElement>(focusSelector)?.focus({ preventScroll: true });
  });
}

export function PortfolioHome() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('all');
  // Only one video plays at a time; starting another returns the previous one to its poster.
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const openPhoto = useCallback((item: PortfolioMedia) => {
    setLightboxIndex(photos.findIndex((photo) => photo.id === item.id));
  }, []);

  const openMedia = useCallback(
    (item: PortfolioMedia) => {
      if (item.type === 'image') {
        openPhoto(item);
        return;
      }
      setGalleryFilter('all');
      scrollToElement(`media-${item.id}`, 'button');
    },
    [openPhoto]
  );

  const showProjectMedia = useCallback((project: PortfolioProject['id']) => {
    setGalleryFilter(project);
    scrollToElement('gallery', '[role="radio"][aria-checked="true"]');
  }, []);

  return (
    <div id="top">
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Overview onOpenMedia={openMedia} />
        <Work activeVideo={activeVideo} onPlayVideo={setActiveVideo} onShowMedia={showProjectMedia} />
        <Story />
        <Gallery
          filter={galleryFilter}
          onFilter={setGalleryFilter}
          activeVideo={activeVideo}
          onPlayVideo={setActiveVideo}
          onOpenPhoto={openPhoto}
        />
        <Contact />
      </main>
      <Lightbox items={photos} index={lightboxIndex} onChange={setLightboxIndex} />
    </div>
  );
}

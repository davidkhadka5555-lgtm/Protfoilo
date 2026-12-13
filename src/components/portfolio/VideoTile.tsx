'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Download, Play } from 'lucide-react';
import type { PortfolioMedia } from '@/lib/portfolio-content';

type VideoTileProps = {
  item: PortfolioMedia;
  /** Whether this tile is the one currently allowed to play. */
  active: boolean;
  onActivate: () => void;
  sizes: string;
  className?: string;
};

/**
 * Shows a lightweight poster until the visitor chooses to play.
 * Only then is the (large) video file requested. Formats the browser
 * cannot decode get a clear message and a download link instead.
 */
export function VideoTile({ item, active, onActivate, sizes, className = '' }: VideoTileProps) {
  const [unsupported, setUnsupported] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  function start() {
    if (item.codecs && typeof document !== 'undefined') {
      const probe = document.createElement('video');
      if (!probe.canPlayType(item.codecs) && !probe.canPlayType(item.mime ?? '')) {
        setUnsupported(true);
        return;
      }
    }
    setUnsupported(false);
    onActivate();
  }

  useEffect(() => {
    if (active) videoRef.current?.focus();
  }, [active]);

  const label = `Play video: ${item.title}${item.size ? ` (${item.size})` : ''}`;

  return (
    <div className={`video-tile ${className}`}>
      {active && !unsupported ? (
        <video
          ref={videoRef}
          className="video-el"
          controls
          autoPlay
          playsInline
          preload="metadata"
          poster={item.poster}
          aria-label={item.title}
          src={item.src}
          onError={() => setUnsupported(true)}
        />
      ) : (
        <>
          {item.poster && (
            <Image className="video-poster" src={item.poster} alt={item.alt} fill sizes={sizes} />
          )}
          {unsupported ? (
            <div className="video-unsupported glass-dark" role="status">
              <p>This clip is in a format your browser can’t play here.</p>
              <a href={item.src} download className="btn btn-small btn-light">
                <Download size={15} aria-hidden="true" /> Download the original{item.size ? ` (${item.size})` : ''}
              </a>
            </div>
          ) : (
            <button type="button" className="video-play" onClick={start} aria-label={label}>
              <span className="play-orb" aria-hidden="true">
                <Play size={20} />
              </span>
              <span className="video-play-text" aria-hidden="true">
                Play{item.size ? <small>{item.size}</small> : null}
              </span>
            </button>
          )}
        </>
      )}
    </div>
  );
}

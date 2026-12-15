import { useEffect, useRef, useState } from 'react';
import type { FilmChapterItem } from '@/content';

interface FilmChapterProps {
  chapter: FilmChapterItem;
  index: number;
  total: number;
  isActive: boolean;
  shouldLoad: boolean;
  shouldPreload: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  onBecomeActive: (index: number) => void;
}

export function FilmChapter({
  chapter,
  index,
  total,
  isActive,
  shouldLoad,
  shouldPreload,
  isMobile,
  reducedMotion,
  onBecomeActive,
}: FilmChapterProps) {
  const trackRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const [videoReady, setVideoReady] = useState(false);

  const base = import.meta.env.BASE_URL;
  const variant = isMobile ? '9x16' : '16x9';
  const posterUrl = `${base}film/${chapter.clipBase}-${variant}-poster.jpg`;
  const webmUrl = `${base}film/${chapter.clipBase}-${variant}.webm`;
  const mp4Url = `${base}film/${chapter.clipBase}-${variant}.mp4`;

  // Reset ready flag if orientation variant changes
  useEffect(() => {
    setVideoReady(false);
  }, [variant]);

  // Observe active chapter for lazy-loading + next-clip preloading + mobile autoplay
  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            onBecomeActive(index);
          }
          if (isMobile && !reducedMotion && videoRef.current) {
            if (entry.isIntersecting) {
              const playPromise = videoRef.current.play();
              if (playPromise) {
                playPromise.catch(() => {
                  // Autoplay prevented by browser policy; poster remains visible
                });
              }
            } else {
              videoRef.current.pause();
            }
          }
        }
      },
      { threshold: isMobile ? 0.35 : 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [index, isMobile, onBecomeActive, reducedMotion]);

  // Desktop scroll-driven video scrubbing: scroll position -> video.currentTime
  useEffect(() => {
    if (isMobile || reducedMotion) return;

    let rafId = 0;
    let targetTime = 0;
    let currentTime = 0;
    let needsSeek = false;

    const computeScrollProgress = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = track.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const raw = Math.max(0, Math.min(1, -rect.top / scrollable));
      setProgress(raw);

      const video = videoRef.current;
      if (video && Number.isFinite(video.duration) && video.duration > 0) {
        // Keep slightly inside [0, duration - 0.04] to prevent black final frame on some decoders
        targetTime = raw * Math.max(0, video.duration - 0.04);
        needsSeek = true;
      }
    };

    const tick = () => {
      const video = videoRef.current;
      if (needsSeek && video && video.readyState >= 2) {
        const diff = targetTime - currentTime;
        if (Math.abs(diff) > 0.008) {
          currentTime += diff * 0.22;
          try {
            video.currentTime = currentTime;
          } catch {
            // Ignore transient seek errors while buffering
          }
        } else {
          currentTime = targetTime;
          needsSeek = false;
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    computeScrollProgress();
    window.addEventListener('scroll', computeScrollProgress, { passive: true });
    window.addEventListener('resize', computeScrollProgress, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', computeScrollProgress);
      window.removeEventListener('resize', computeScrollProgress);
      window.cancelAnimationFrame(rafId);
    };
  }, [isMobile, reducedMotion, videoReady]);

  const preloadMode: 'auto' | 'metadata' | 'none' = reducedMotion
    ? 'none'
    : shouldPreload
      ? 'auto'
      : shouldLoad
        ? 'metadata'
        : 'none';

  return (
    <section
      ref={trackRef}
      id={chapter.id}
      className={`chapter-track ${isMobile ? 'is-mobile' : 'is-desktop'}`}
      data-chapter-index={index}
      data-testid={`section-chapter-${chapter.number}`}
      style={{ '--chapter-accent': chapter.accent } as React.CSSProperties}
      aria-labelledby={`chapter-title-${chapter.number}`}
    >
      <div className="chapter-stage">
        {/* Background Film or Poster */}
        <div className="chapter-media" aria-hidden="true">
          <img
            src={posterUrl}
            alt=""
            className="chapter-poster"
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
          />

          {!reducedMotion && shouldLoad && (
            <video
              key={`${chapter.clipBase}-${variant}`}
              ref={videoRef}
              className={`chapter-video ${videoReady ? 'is-ready' : ''}`}
              poster={posterUrl}
              muted
              playsInline
              loop={isMobile}
              autoPlay={isMobile && isActive}
              preload={preloadMode}
              onLoadedData={() => setVideoReady(true)}
              onCanPlay={() => setVideoReady(true)}
            >
              <source src={webmUrl} type="video/webm" />
              <source src={mp4Url} type="video/mp4" />
            </video>
          )}

          {/* Atmospheric tint & editorial legibility scrim */}
          <div className="chapter-scrim" />
          <div className="chapter-accent-wash" />
        </div>

        {/* Overlay Editorial Copy */}
        <div className="wrap chapter-overlay">
          <div className="chapter-meta-row">
            <span className="chapter-num-badge" data-testid={`badge-chapter-${chapter.number}`}>
              <i className="chapter-tick" aria-hidden="true" />
              <span>
                {chapter.number} / {String(total).padStart(2, '0')}
              </span>
              <span className="chapter-label-divider" aria-hidden="true">
                ·
              </span>
              <span className="chapter-label-name">{chapter.label}</span>
            </span>

            {!isMobile && !reducedMotion && (
              <div className="chapter-scrub-readout" aria-hidden="true">
                <span>SCRUB</span>
                <div className="chapter-scrub-bar">
                  <div
                    className="chapter-scrub-fill"
                    style={{ transform: `scaleX(${Math.max(0.02, progress)})` }}
                  />
                </div>
                <span>{String(Math.round(progress * 100)).padStart(2, '0')}%</span>
              </div>
            )}
          </div>

          <div className="chapter-copy-grid">
            <div className="chapter-copy-main">
              <h2 id={`chapter-title-${chapter.number}`} className="chapter-headline">
                {chapter.headline}
              </h2>
              <p className="chapter-body">{chapter.body}</p>
            </div>

            <div className="chapter-specs" aria-label={`${chapter.label} specifications`}>
              {chapter.specs.map((spec, specIndex) => (
                <div
                  className="chapter-spec-card"
                  key={spec.label}
                  data-testid={`spec-chapter-${chapter.number}-${specIndex}`}
                >
                  <strong>{spec.value}</strong>
                  <span>{spec.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

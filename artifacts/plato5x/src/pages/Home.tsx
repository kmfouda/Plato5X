import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CircleDot,
  Clock3,
  Mail,
  Phone,
  ShieldCheck,
  UsersRound,
  Volume2,
  Zap,
} from 'lucide-react';
import { site } from '@/content';
import { Logo } from '@/Logo';
import { FilmChapter } from '@/components/FilmChapter';
import { BriefingModal } from '@/components/BriefingModal';

const benefitIconMap = {
  power: Zap,
  clock: Clock3,
  carbon: CircleDot,
  quiet: Volume2,
  community: UsersRound,
  uptime: ShieldCheck,
};

function useMediaPreferences() {
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setIsMobile(mobileQuery.matches);
      setReducedMotion(motionQuery.matches);
    };

    sync();
    mobileQuery.addEventListener('change', sync);
    motionQuery.addEventListener('change', sync);
    return () => {
      mobileQuery.removeEventListener('change', sync);
      motionQuery.removeEventListener('change', sync);
    };
  }, []);

  return { isMobile, reducedMotion };
}

export default function Home() {
  const { isMobile, reducedMotion } = useMediaPreferences();
  const [activeChapter, setActiveChapter] = useState(0);
  const [briefingOpen, setBriefingOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [heroVideoReady, setHeroVideoReady] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  const base = import.meta.env.BASE_URL;
  const heroVariant = isMobile ? '9x16' : '16x9';
  const heroPoster = `${base}film/${site.hero.clipBase}-${heroVariant}-poster.jpg`;
  const heroWebm = `${base}film/${site.hero.clipBase}-${heroVariant}.webm`;
  const heroMp4 = `${base}film/${site.hero.clipBase}-${heroVariant}.mp4`;

  useEffect(() => {
    setHeroVideoReady(false);
  }, [heroVariant]);

  useEffect(() => {
    const onScroll = () => {
      setHeaderScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleBecomeActive = useCallback((index: number) => {
    setActiveChapter(index);
  }, []);

  return (
    <div className="film-shell">
      {/* Top Navigation */}
      <header className={`film-header ${headerScrolled ? 'is-scrolled' : ''}`}>
        <div className="wrap film-header-inner">
          <a href="#top" aria-label={site.accessibility.homeLink} data-testid="link-logo">
            <Logo tone="dark" />
          </a>
          <nav className="film-nav" aria-label={site.accessibility.primaryNavigation}>
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="film-nav-link"
                data-testid={`link-nav-${item.href.slice(1)}`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="film-btn film-btn-primary film-nav-cta"
              onClick={() => setBriefingOpen(true)}
              data-testid="button-nav-briefing"
            >
              {site.hero.briefing}
              <ArrowUpRight size={14} />
            </button>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO — Beat 1 Autoplaying Muted Loop */}
        <section className="film-hero" id="top" aria-labelledby="hero-title">
          <div className="film-hero-media" aria-hidden="true">
            <img
              src={heroPoster}
              alt=""
              className="film-hero-poster"
              loading="eager"
              decoding="async"
            />
            {!reducedMotion && (
              <video
                key={`hero-${heroVariant}`}
                ref={heroVideoRef}
                className={`film-hero-video ${heroVideoReady ? 'is-ready' : ''}`}
                poster={heroPoster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                onLoadedData={() => setHeroVideoReady(true)}
                onCanPlay={() => setHeroVideoReady(true)}
              >
                <source src={heroWebm} type="video/webm" />
                <source src={heroMp4} type="video/mp4" />
              </video>
            )}
            <div className="film-hero-scrim" />
          </div>

          <div className="wrap film-hero-content">
            <div className="film-hero-copy">
              <div className="eyebrow-mono hero-eyebrow">
                <i className="eyebrow-dot" style={{ backgroundColor: '#F5B700' }} aria-hidden="true" />
                {site.hero.eyebrow}
              </div>
              <h1 id="hero-title" className="hero-headline">
                {site.hero.headline}
              </h1>
              <p className="hero-description">{site.hero.description}</p>

              <div className="hero-cta-row">
                <button
                  type="button"
                  className="film-btn film-btn-primary"
                  onClick={() => setBriefingOpen(true)}
                  data-testid="button-hero-briefing"
                >
                  {site.hero.briefing}
                  <ArrowRight size={15} />
                </button>
                <a
                  href="#chapters"
                  className="film-btn film-btn-ghost"
                  data-testid="link-hero-chapters"
                >
                  {site.hero.explainer}
                  <ArrowDown size={15} />
                </a>
              </div>

              <div className="hero-metrics" aria-label="Key plant metrics">
                {site.hero.proof.map((item, index) => (
                  <div className="hero-metric" key={item.label}>
                    <strong data-testid={`value-hero-proof-${index}`}>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-bottom-bar">
              <div className="hero-ring-legend" aria-label={site.accessibility.plantLegend}>
                {site.brand.loopSegments.map((seg) => (
                  <span key={seg.id}>
                    <i style={{ backgroundColor: seg.color }} aria-hidden="true" />
                    {seg.label}
                  </span>
                ))}
              </div>
              <a href="#chapters" className="hero-scroll-cue" data-testid="link-scroll-cue">
                <span>{site.hero.scroll}</span>
                <ArrowDown size={13} />
              </a>
            </div>
          </div>
        </section>

        {/* ENDLESS SPEC-SHEET MARQUEE STRIP */}
        <section className="spec-marquee" aria-label="Plato5X module specifications" data-testid="section-marquee">
          <div className="spec-marquee-track">
            {[0, 1].map((dup) => (
              <div className="spec-marquee-group" key={dup} aria-hidden={dup === 1}>
                {site.marquee.map((item) => (
                  <span className="spec-marquee-item" key={`${dup}-${item}`}>
                    <span>{item}</span>
                    <i className="spec-marquee-sep" aria-hidden="true">·</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* SIX SCROLL-DRIVEN FILM CHAPTERS */}
        <div id="chapters" className="chapters-wrapper">
          {/* Desktop Floating Chapter Rail */}
          {!isMobile && (
            <nav className="chapter-rail" aria-label="Film chapters">
              {site.chapters.map((chapter, idx) => (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  className={`chapter-rail-item ${activeChapter === idx ? 'is-active' : ''}`}
                  style={{ '--chapter-accent': chapter.accent } as React.CSSProperties}
                  aria-current={activeChapter === idx ? 'step' : undefined}
                  data-testid={`link-rail-chapter-${chapter.number}`}
                >
                  <span className="chapter-rail-tick" />
                  <span className="chapter-rail-num">{chapter.number}</span>
                  <span className="chapter-rail-label">{chapter.label}</span>
                </a>
              ))}
            </nav>
          )}

          {site.chapters.map((chapter, index) => {
            // Lazy-load clips not in view; preload only active + next chapter
            const isNear = Math.abs(index - activeChapter) <= 1 || (index === 0 && activeChapter === 0);
            const shouldPreload = index === activeChapter || index === activeChapter + 1;

            return (
              <FilmChapter
                key={chapter.id}
                chapter={chapter}
                index={index}
                total={site.chapters.length}
                isActive={activeChapter === index}
                shouldLoad={isNear}
                shouldPreload={shouldPreload}
                isMobile={isMobile}
                reducedMotion={reducedMotion}
                onBecomeActive={handleBecomeActive}
              />
            );
          })}
        </div>

        {/* LEGACY DATA CENTER VS PLATO5X COMPARISON */}
        <section id="comparison" className="film-section comparison-section" aria-labelledby="comparison-title">
          <div className="wrap">
            <div className="section-header-split">
              <div>
                <div className="eyebrow-mono" style={{ color: '#23C4D8' }}>
                  {site.comparison.eyebrow}
                </div>
                <h2 id="comparison-title" className="section-title">
                  {site.comparison.title}
                </h2>
              </div>
              <p className="section-lead">{site.comparison.copy}</p>
            </div>

            <div className="comparison-panel">
              <div className="comparison-table-wrap">
                <table className="film-compare-table" data-testid="table-comparison">
                  <thead>
                    <tr>
                      {site.comparison.headers.map((header, idx) => (
                        <th key={header} scope="col" className={idx === 2 ? 'col-plato' : ''}>
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {site.comparison.rows.map((row, rowIndex) => (
                      <tr key={row[0]} data-testid={`row-comparison-${rowIndex}`}>
                        <td className="col-metric">{row[0]}</td>
                        <td className="col-legacy">{row[1]}</td>
                        <td
                          className="col-plato"
                          data-testid={`value-comparison-plato-${rowIndex}`}
                        >
                          {row[2]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="comparison-footnote">{site.comparison.footnote}</div>
            </div>
          </div>
        </section>

        {/* SIX DEVELOPER-BENEFIT CARDS */}
        <section id="benefits" className="film-section benefits-dark-section" aria-labelledby="benefits-title">
          <div className="wrap">
            <div className="section-header-split">
              <div>
                <div className="eyebrow-mono" style={{ color: '#5ED36A' }}>
                  {site.benefits.eyebrow}
                </div>
                <h2 id="benefits-title" className="section-title">
                  {site.benefits.title}
                </h2>
              </div>
              <p className="section-lead">{site.benefits.copy}</p>
            </div>

            <div className="dev-benefits-grid">
              {site.benefits.items.map((item, index) => {
                const Icon = benefitIconMap[item.icon as keyof typeof benefitIconMap];
                return (
                  <article
                    className="dev-benefit-card"
                    key={item.title}
                    data-testid={`card-benefit-${index}`}
                    style={{ '--card-accent': item.accent } as React.CSSProperties}
                  >
                    <div className="dev-benefit-top">
                      <span className="dev-benefit-tick" aria-hidden="true" />
                      <span className="dev-benefit-index">0{index + 1}</span>
                    </div>
                    <div className="dev-benefit-icon">
                      <Icon size={22} strokeWidth={1.65} aria-hidden="true" />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                );
              })}
            </div>

            {/* Closed-loop five-output ribbon */}
            <div className="loop-ribbon" aria-label={site.accessibility.outputLegend}>
              <div className="loop-ribbon-title">
                <span className="eyebrow-mono">FIVE OUTPUTS · ONE PLANT</span>
                <strong>{site.benefits.loopTitle}</strong>
              </div>
              <div className="loop-ribbon-items">
                {site.benefits.loop.map((item, index) => (
                  <span key={item.label} className="loop-ribbon-node">
                    <i style={{ backgroundColor: item.color }} aria-hidden="true" />
                    {item.label}
                    {index < site.benefits.loop.length - 1 && (
                      <span className="loop-ribbon-line" aria-hidden="true" />
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DEPLOYMENT CONFIGURATIONS + BRIEFING CTA */}
        <section id="deployment" className="film-section deploy-dark-section" aria-labelledby="deployment-title">
          <div className="wrap">
            <div className="section-header-split">
              <div>
                <div className="eyebrow-mono" style={{ color: '#9B6BFF' }}>
                  {site.deployment.eyebrow}
                </div>
                <h2 id="deployment-title" className="section-title">
                  {site.deployment.title}
                </h2>
              </div>
              <p className="section-lead">{site.deployment.copy}</p>
            </div>

            <div className="deploy-cards-grid">
              {site.deployment.options.map((option, index) => (
                <article
                  className="deploy-card"
                  key={option.number}
                  data-testid={`card-deployment-${index}`}
                >
                  <span className="eyebrow-mono" style={{ color: '#23C4D8' }}>
                    MODE / {option.number}
                  </span>
                  <h3>{option.title}</h3>
                  <p>{option.body}</p>
                </article>
              ))}
            </div>

            {/* Closing CTA Band */}
            <div className="closing-cta-panel">
              <div className="closing-cta-copy">
                <div className="eyebrow-mono" style={{ color: '#F5B700' }}>
                  {site.credibility.eyebrow}
                </div>
                <h2>Ready to plan your 5 MW to 200 MW+ power path?</h2>
                <p>
                  Speak directly with {site.contact.companyName} ({site.contact.offices}) about site layout, phasing, cooling, and CO₂ offtake.
                </p>
              </div>
              <div className="closing-cta-actions">
                <button
                  type="button"
                  className="film-btn film-btn-primary"
                  onClick={() => setBriefingOpen(true)}
                  data-testid="button-closing-briefing"
                >
                  {site.hero.briefing}
                  <ArrowRight size={15} />
                </button>
                <div className="closing-direct-links">
                  <a href={`tel:${site.contact.phone.replaceAll('-', '')}`} data-testid="link-contact-phone">
                    <Phone size={14} aria-hidden="true" />
                    {site.contact.phone}
                  </a>
                  <a href={`mailto:${site.contact.email}`} data-testid="link-contact-email">
                    <Mail size={14} aria-hidden="true" />
                    {site.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="film-footer">
        <div className="wrap film-footer-grid">
          <div className="film-footer-brand">
            <Logo tone="dark" />
            <p className="film-footer-company">{site.contact.companyName}</p>
            <p className="film-footer-offices">{site.contact.offices}</p>
          </div>

          <div className="film-footer-contact">
            <div className="eyebrow-mono">CONTACT</div>
            <a href={`tel:${site.contact.phone.replaceAll('-', '')}`} data-testid="link-footer-phone">
              {site.contact.phone}
            </a>
            <a href={`mailto:${site.contact.email}`} data-testid="link-footer-email">
              {site.contact.email}
            </a>
            <a
              href={site.contact.website}
              target="_blank"
              rel="noreferrer"
              data-testid="link-footer-company"
            >
              {site.contact.companyLink}
              <ArrowUpRight size={12} />
            </a>
          </div>

          <div className="film-footer-meta">
            <div className="eyebrow-mono">STATUS &amp; ARCHIVE</div>
            <p className="film-footer-patent" data-testid="text-patent-pending">
              {site.brand.patentStatement}
            </p>
            <Link
              href="/blueprint"
              className="film-footer-archive-link"
              data-testid="link-saved-blueprint"
            >
              View saved blueprint edition
              <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>
      </footer>

      <BriefingModal open={briefingOpen} onClose={() => setBriefingOpen(false)} />
    </div>
  );
}

import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight, ArrowUpRight, CircleDot, Clock3, Droplets, Mail, Phone,
  Server, ShieldCheck, Snowflake, Volume2, UsersRound, Zap,
} from 'lucide-react';
import { Link } from 'wouter';
import { site } from '@/content';
import './legacy-blueprint.css';
import { Logo } from '@/Logo';

const iconMap = {
  power: Zap,
  server: Server,
  cool: Snowflake,
  water: Droplets,
  carbon: CircleDot,
  capture: CircleDot,
  clock: Clock3,
  quiet: Volume2,
  community: UsersRound,
  uptime: ShieldCheck,
};

function IsometricPlant({ stage }: { stage: number }) {
  const scene = site.hero.scene;
  const enginePositions = scene.engines.map((label, index) => ({
    label,
    x: 75 + (index % 5) * 53,
    y: 185 + Math.floor(index / 5) * 62,
  }));
  const visible = (minimum: number) => stage >= minimum;
  return (
    <div className="blueprint-stage" aria-label={site.accessibility.plantDiagram}>
      <span className="stage-note top">{site.hero.sceneTag}</span>
      <span className="stage-note bottom">{site.hero.sceneBottom}</span>
      <svg viewBox="0 0 780 520" role="img" aria-labelledby="plant-title plant-desc">
        <title id="plant-title">{scene.accessibleTitle}</title>
        <desc id="plant-desc">{scene.accessibleDescription}</desc>
        <defs>
          <pattern id="plant-grid" width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M22 0H0V22" fill="none" stroke="#3f7480" strokeWidth=".45" opacity=".38" />
          </pattern>
          <linearGradient id="pad-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#153343" />
            <stop offset="1" stopColor="#102a39" />
          </linearGradient>
          <linearGradient id="hall-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#20485a" />
            <stop offset="1" stopColor="#173444" />
          </linearGradient>
        </defs>
        <path d="M390 26 738 210 389 405 39 218Z" fill="url(#plant-grid)" stroke="#428391" strokeWidth="1" opacity=".75" />
        <path d="M390 70 690 228 391 392 90 228Z" fill="url(#pad-fill)" stroke="#5e9ca6" strokeWidth="1" className="svg-stage-draw" />
        <path d="M90 228 391 392 391 412 90 249Z" fill="#102735" stroke="#477d88" strokeWidth=".8" />
        <path d="M391 392 690 228 690 247 391 412Z" fill="#0c2331" stroke="#477d88" strokeWidth=".8" />
        <text x="407" y="416" className="plant-micro">{scene.labels.ground}</text>
        <g className="scene-layer" data-visible={visible(0)}>
          <path d="M411 117 592 213 592 311 411 214Z" fill="url(#hall-fill)" stroke="#75b5bf" strokeWidth="1.2" />
          <path d="M411 117 518 58 698 152 592 213Z" fill="#1e4353" stroke="#75b5bf" strokeWidth="1.2" />
          <path d="M592 213 698 152 698 249 592 311Z" fill="#163342" stroke="#75b5bf" strokeWidth="1.2" />
          <path d="M424 128 579 210 579 280 424 198Z" fill="none" stroke="#477f8b" strokeWidth=".7" />
          {[0, 1, 2, 3, 4].map((rack) => (
            <g key={`rack-${rack}`} transform={`translate(${439 + rack * 27} ${152 + rack * 14})`}>
              <path d="M0 0 14 7 14 58 0 51Z" fill="#102938" stroke="#5d9eaa" strokeWidth=".7" />
              <path d="m3 8 7 3.5M3 16l7 3.5M3 24l7 3.5M3 32l7 3.5M3 40l7 3.5" stroke="#4f8190" strokeWidth="1" />
              {[0, 1, 2].map((light) => <circle key={light} className="rack-light" cx={4 + light * 3} cy={12 + light * 11} r="1" fill={light === 1 ? '#92d99d' : '#58d6de'} />)}
            </g>
          ))}
          <text x="474" y="101" className="plant-label">{scene.labels.hall}</text>
          <text x="471" y="116" className="plant-micro">{scene.itOutput}</text>
        </g>
        <g className="scene-layer" data-visible={visible(1)}>
          <path d="M57 160 332 308 332 340 57 193Z" fill="none" stroke="#9B6BFF" strokeWidth="1.4" opacity=".9" />
          <path d="M57 160 112 130M332 308 387 279M57 193 112 163M332 340 387 311" fill="none" stroke="#9B6BFF" strokeWidth="1" opacity=".65" />
          <text x="100" y="126" className="plant-micro">{scene.labels.wall}</text>
          {enginePositions.map((engine, index) => (
            <g key={engine.label} transform={`translate(${engine.x} ${engine.y})`}>
              <path d="m0 0 36 19v28L0 28Z" className="engine-body" />
              <path d="m0 0 12-7 36 19-12 7Z" className="engine-top" />
              <path d="m36 19 12-7v28l-12 7Z" fill="#173442" stroke="#6fc8d2" strokeWidth=".8" />
              <path d="m6 0 2-14 3-1 2 17M18 7l2-14 3-1 2 18" fill="none" stroke="#b6c6bd" strokeWidth="1.2" />
              <path d="M6 4 30 17M6 12 30 25M6 20 30 33" stroke="#4f8991" strokeWidth=".6" />
              <text x="3" y="40" className="plant-micro">{engine.label}</text>
              {index === 0 && <text x="-3" y="53" className="plant-micro">{scene.engineRating}</text>}
            </g>
          ))}
          <text x="77" y="357" className="plant-micro">{scene.labels.mufflers}</text>
          <path d="M69 154 340 299" fill="none" stroke="#9B6BFF" strokeWidth="1" strokeDasharray="2 3" opacity=".8" />
          <text x="67" y="220" className="plant-label">{scene.liveCapacity[Math.min(stage, 5)]}</text>
        </g>
        <g className="scene-layer" data-visible={visible(2)}>
          <path d="M325 268 397 230 444 255" className="pipe-power svg-pulse" />
          <path d="M442 244 479 223 495 231 458 252Z" fill="#1d4555" stroke="#F5B700" strokeWidth="1" />
          <path d="M458 252v31l37-20v-32" fill="#173846" stroke="#F5B700" strokeWidth="1" />
          <text x="425" y="278" className="plant-micro">{scene.labels.switchboard}</text>
          <path d="m501 237 27-15 27 14-27 15Z" fill="#315b66" stroke="#F5B700" strokeWidth=".85" />
          <path d="m501 237v28l27 15v-29M528 251v29l27-15v-29" fill="#173746" stroke="#F5B700" strokeWidth=".85" />
          <text x="510" y="300" className="plant-micro">{scene.labels.ups}</text>
          <path d="M486 236 445 211 425 222" className="pipe-power svg-pulse" />
          <path d="M528 238 536 215 554 205" className="pipe-power svg-pulse" />
          <path d="m327 265 25-14 20 11-25 15Z" fill="#1e4856" stroke="#F5B700" strokeWidth=".8" />
          <path d="m327 265v18l20 11v-17" fill="#163544" stroke="#F5B700" strokeWidth=".8" />
          <text x="308" y="307" className="plant-micro">{scene.labels.backup}</text>
          <text x="502" y="327" className="plant-label">{scene.itOutput}</text>
        </g>
        <g className="scene-layer" data-visible={visible(3)}>
          <path d="m253 256 76-41 58 31 28-16 27 14 47-26" className="pipe-hot" />
          <path d="m253 263 76-41 58 31 28-16 27 14 47-26" className="pipe-cold svg-pulse" />
          <path d="m368 211 20-11 28 15-20 11Z" fill="#284d59" stroke="#2F8FFF" strokeWidth="1" />
          <path d="m368 211v28l28 16v-29M396 227v28l20-11v-29" fill="#173643" stroke="#2F8FFF" strokeWidth="1" />
          <path d="m402 204 20-11 28 15-20 11Z" fill="#284d59" stroke="#2F8FFF" strokeWidth="1" />
          <path d="m402 204v28l28 16v-29M430 220v28l20-11v-29" fill="#173643" stroke="#2F8FFF" strokeWidth="1" />
          <text x="374" y="265" className="plant-micro">{scene.labels.chiller}</text>
          <text x="378" y="277" className="plant-label">{scene.coolingOutput}</text>
          <path d="m532 80 29-16 34 18-29 16Z" fill="#254c58" stroke="#2F8FFF" strokeWidth="1" />
          <path d="m532 80v17l34 18V98M566 98v17l29-17V82" fill="#183846" stroke="#2F8FFF" strokeWidth="1" />
          {[0, 1, 2].map((fan) => (
            <g key={fan} className="dry-fan" transform={`translate(${549 + fan * 10} ${80 + fan * 5})`}>
              <circle r="3.5" fill="#132f3d" stroke="#2F8FFF" strokeWidth=".65" />
              <path d="M0 0 0-3M0 0 2.7 1.8M0 0-2.5 2" stroke="#a0d8dc" strokeWidth=".7" />
            </g>
          ))}
          <text x="568" y="58" className="plant-micro">{scene.labels.drycooler}</text>
        </g>
        <g className="scene-layer" data-visible={visible(4)}>
          <path d="M122 178 153 143 188 157 223 130 254 146 284 119 314 134" className="pipe-exhaust svg-pulse" />
          <path d="m311 124 24-14 22 12-24 14Z" fill="#234956" stroke="#5ED36A" strokeWidth="1" />
          <path d="m311 124v37l22 12v-37M333 136v37l24-14v-37" fill="#163644" stroke="#5ED36A" strokeWidth="1" />
          <text x="291" y="186" className="plant-micro">{scene.labels.capture}</text>
          <text x="309" y="198" className="plant-label">{scene.captureOutput}</text>
          <path d="M356 139 390 158 414 145" className="pipe-co2 svg-pulse" />
          {[0, 1].map((tank) => (
            <g key={`co2-${tank}`} transform={`translate(${416 + tank * 35} ${126 + tank * 20})`}>
              <path d="M0 7Q0 0 12 0t12 7v33Q12 47 0 40Z" fill="#1b4351" stroke="#5ED36A" strokeWidth="1.1" />
              <ellipse cx="12" cy="7" rx="12" ry="5" fill="#285361" stroke="#5ED36A" strokeWidth=".85" />
              <path d="M5 13v19M12 14v21M19 13v19" stroke="#5ED36A" strokeWidth=".55" opacity=".6" />
            </g>
          ))}
          <text x="409" y="205" className="plant-micro">{scene.labels.co2}</text>
          <path d="M357 153 400 177 421 166" className="pipe-water svg-pulse" />
          {[0, 1].map((tank) => (
            <g key={`water-${tank}`} transform={`translate(${449 + tank * 32} ${193 + tank * 17})`}>
              <path d="M0 5Q0 0 10 0t10 5v25Q10 36 0 30Z" fill="#1b4351" stroke="#23C4D8" strokeWidth="1.1" />
              <ellipse cx="10" cy="5" rx="10" ry="4" fill="#285361" stroke="#23C4D8" strokeWidth=".85" />
              <path d="M4 14h12" stroke="#23C4D8" strokeWidth=".7" />
            </g>
          ))}
          <text x="456" y="258" className="plant-micro">{scene.labels.water}</text>
        </g>
        <g opacity=".7">
          <path d="M63 380h26M76 367v26M650 339h40M670 319v40" className="diagram-faint" />
          <circle cx="63" cy="380" r="2" fill="#74bac3" /><circle cx="690" cy="339" r="2" fill="#74bac3" />
          <text x="44" y="407" className="plant-micro">{scene.labels.output}</text>
        </g>
      </svg>
    </div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a href="#top" aria-label={site.accessibility.homeLink} data-testid="link-logo"><Logo /></a>
        <nav className="header-nav" aria-label={site.accessibility.primaryNavigation}>
          {site.nav.map((item) => <a href={item.href} key={item.href} data-testid={`link-nav-${item.href.slice(1)}`}>{item.label}</a>)}
          <a className="button button-primary header-brief" href="#contact" data-testid="link-nav-briefing">{site.hero.briefing}<ArrowUpRight size={14} /></a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const [stage, setStage] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const timelineRef = useRef<HTMLElement>(null);
  const interactionRef = useRef(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setStage(5);
      setAutoplay(false);
      return;
    }
    const timer = window.setInterval(() => {
      setStage((current) => {
        if (current >= 5) {
          window.clearInterval(timer);
          return 5;
        }
        return current + 1;
      });
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const stopAutoplay = () => {
      if (!interactionRef.current) {
        interactionRef.current = true;
        setAutoplay(false);
      }
    };
    const onScroll = () => {
      const section = timelineRef.current;
      if (!section) return;
      if (!interactionRef.current) {
        interactionRef.current = true;
        setAutoplay(false);
      }
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      setStage(Math.min(5, Math.floor(progress * 6)));
    };
    window.addEventListener('wheel', stopAutoplay, { passive: true, once: true });
    window.addEventListener('touchstart', stopAutoplay, { passive: true, once: true });
    window.addEventListener('keydown', stopAutoplay, { once: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('wheel', stopAutoplay);
      window.removeEventListener('touchstart', stopAutoplay);
      window.removeEventListener('keydown', stopAutoplay);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <Header />
      <section className="hero-timeline" ref={timelineRef} aria-label="Plant assembly sequence">
        <div className="hero-intro wrap">
          <div className="hero-copy">
            <div className="eyebrow">{site.hero.eyebrow}</div>
            <h1 id="hero-title">{site.hero.headline}</h1>
            <p>{site.hero.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact" data-testid="link-hero-briefing">{site.hero.briefing}<ArrowRight size={15} /></a>
              <a className="button button-ghost" href="#how" data-testid="link-hero-explainer">{site.hero.explainer}</a>
            </div>
            <div className="hero-proof">
              {site.hero.proof.map((item, index) => (
                <div className="hero-proof-item" key={item.label}>
                  <strong data-testid={`value-hero-proof-${index}`}>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <IsometricPlant stage={stage} />
          </div>
          {autoplay && <div className="scroll-cue">{site.hero.scroll}</div>}
          {!autoplay && <div className="scroll-cue" aria-live="polite">{site.hero.endline}</div>}
        </div>
      </section>
      <div className="hero-specbar">
        <div className="wrap hero-specbar-inner">
          {site.hero.specs.map((spec, index) => (
            <div className="spec-item" key={spec.label}>
              <strong data-testid={`value-module-spec-${index}`}>{spec.value}</strong>
              <span>{spec.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="wrap hero-endline" aria-label={site.hero.endline}>
        <strong>{site.hero.endline}</strong>
        <div className="hero-legend" aria-label={site.accessibility.plantLegend}>
          {site.hero.legend.map((item) => (
            <span key={item.label}>
              <i className="legend-dot" style={{ backgroundColor: item.color }} />
              {item.label}
            </span>
          ))}
          <span className="legend-divider" aria-hidden="true" />
          {site.hero.secondaryLegend.map((item) => (
            <span key={item.label} className="legend-secondary">
              <i className="legend-dot" style={{ backgroundColor: item.color }} />
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Outputs() {
  return (
    <section className="outputs-section section-pad" id="plant">
      <div className="wrap">
        <div className="outputs-heading">
          <div className="section-heading">
            <div className="eyebrow">{site.outputs.eyebrow}</div>
            <h2>{site.outputs.title}</h2>
            <p>{site.outputs.copy}</p>
          </div>
          <div className="outputs-kicker">{site.outputs.note}</div>
        </div>
        <div className="output-grid">
          {site.outputs.items.map((item, index) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <article className="output-cell" key={item.label} data-testid={`card-output-${index}`}>
                <span className="output-accent" style={{ backgroundColor: item.color }} aria-hidden="true" />
                <Icon className="output-icon" style={{ color: item.color }} strokeWidth={1.6} aria-hidden="true" />
                <CountUpValue item={item} index={index} />
                <span className="output-label">{item.label}</span>
                <span className="output-note">{item.note}</span>
              </article>
            );
          })}
        </div>
        <div className="module-ribbon">
          <span>{site.outputs.scaleLabel}</span>
          <div className="module-scale">
            {site.outputs.scale.map((step, index) => <span key={`${step}-${index}`}><b>{step}</b>{index < site.outputs.scale.length - 1 && <i />}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function CountUpValue({
  item,
  index,
}: {
  item: (typeof site.outputs.items)[number];
  index: number;
}) {
  const [progress, setProgress] = useState(item.counter ? 0 : 1);
  const valueRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!item.counter || !valueRef.current) return;
    const element = valueRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      setProgress(1);
      return;
    }

    let frame = 0;
    let startedAt = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const animate = (now: number) => {
        if (!startedAt) startedAt = now;
        const next = Math.min(1, (now - startedAt) / site.outputs.countUpDurationMs);
        setProgress(next);
        if (next < 1) frame = window.requestAnimationFrame(animate);
      };
      frame = window.requestAnimationFrame(animate);
    }, { threshold: 0.45 });
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [item.counter]);

  const counter = item.counter;
  const visibleValue = counter
    ? `${counter.prefix ?? ''}${Math.round(counter.end * progress).toLocaleString('en-US')}${counter.suffix}`
    : item.value;

  return (
    <strong className="output-value" data-testid={`value-output-${index}`} aria-label={item.value} ref={valueRef}>
      <span aria-hidden="true">{visibleValue}</span>
    </strong>
  );
}

function Process() {
  return (
    <section className="process-section section-pad" id="how">
      <div className="wrap">
        <div className="process-top">
          <div className="section-heading">
            <div className="eyebrow">{site.process.eyebrow}</div>
            <h2>{site.process.title}</h2>
            <p>{site.process.copy}</p>
          </div>
        </div>
        <div className="process-flow">
          {site.process.steps.map((step, index) => (
            <article className="process-step" key={step.title} data-testid={`step-process-${index}`}>
              <div className="process-num">0{index + 1} / {step.short}</div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <div className="process-marker" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="benefits-section section-pad">
      <div className="wrap">
        <div className="benefits-intro">
          <div className="section-heading">
            <div className="eyebrow">{site.benefits.eyebrow}</div>
            <h2>{site.benefits.title}</h2>
          </div>
          <p>{site.benefits.copy}</p>
        </div>
        <div className="benefits-grid">
          {site.benefits.items.map((item, index) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <article className="benefit" key={item.title} data-testid={`card-benefit-${index}`}>
                <Icon className="benefit-icon" strokeWidth={1.5} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            );
          })}
        </div>
        <div className="closed-loop">
          <strong>{site.benefits.loopTitle}</strong>
          <div className="loop-flow">
            {site.benefits.loop.map((item, index) => (
              <span key={item.label}>
                <b className="loop-dot" style={{ backgroundColor: item.color }} aria-hidden="true" />
                {item.label}
                {index < site.benefits.loop.length - 1 && <i />}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Deployment() {
  return (
    <section className="deploy-section section-pad" id="deployment">
      <div className="wrap">
        <div className="section-heading">
          <div className="eyebrow">{site.deployment.eyebrow}</div>
          <h2>{site.deployment.title}</h2>
          <p>{site.deployment.copy}</p>
        </div>
        <div className="deploy-grid">
          {site.deployment.options.map((option, index) => (
            <article className="deploy-option" key={option.number} data-testid={`card-deployment-${index}`}>
              <div className="eyebrow">Configuration / {option.number}</div>
              <h3>{option.title}</h3>
              <p>{option.body}</p>
            </article>
          ))}
        </div>
        <div className="deploy-foot"><span>{site.deployment.footerLeft}</span><span>{site.deployment.footerRight}</span></div>
      </div>
    </section>
  );
}

function Comparison() {
  return (
    <section className="compare-section section-pad">
      <div className="wrap compare-layout">
        <div className="section-heading">
          <div className="eyebrow">{site.comparison.eyebrow}</div>
          <h2>{site.comparison.title}</h2>
          <p>{site.comparison.copy}</p>
        </div>
        <div>
          <table className="compare-table">
            <thead><tr>{site.comparison.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
            <tbody>
              {site.comparison.rows.map((row, index) => (
                <tr key={row[0]} data-testid={`row-comparison-${index}`}>{row.map((cell, column) => <td key={cell} data-testid={column === 2 ? `value-comparison-plato-${index}` : undefined}>{cell}</td>)}</tr>
              ))}
            </tbody>
          </table>
          <div className="compare-footnote">{site.comparison.footnote}</div>
        </div>
      </div>
    </section>
  );
}

function CarbonCommerce() {
  return (
    <section className="commerce-section section-pad">
      <div className="wrap">
        <div className="commerce-head">
          <div className="section-heading">
            <div className="eyebrow">{site.commerce.eyebrow}</div>
            <h2>{site.commerce.title}</h2>
            <p>{site.commerce.copy}</p>
          </div>
        </div>
        <div className="commerce-flow">
          {site.commerce.stages.map((stage, index) => (
            <div className="commerce-group" key={stage} style={{ display: 'contents' }}>
              <article className="commerce-node" data-testid={`step-carbon-${index}`}>
                <span className="eyebrow">0{index + 1} / {site.commerce.stages.length}</span>
                <strong>{stage}</strong>
                <small>{site.commerce.stageNotes[index]}</small>
              </article>
              {index < site.commerce.stages.length - 1 && <ArrowRight className="commerce-arrow" aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Credibility() {
  return (
    <section className="patent-band" id="about">
      <div className="wrap patent-inner">
        <div className="patent-stamp" aria-label={site.brand.patent}>
          <strong>{site.credibility.stamp}</strong>
          <span>{site.credibility.stampSub}</span>
        </div>
        <div className="patent-copy">
          <div className="eyebrow">{site.credibility.eyebrow}</div>
          <h2>{site.credibility.title}</h2>
          <p>{site.credibility.copy}</p>
          <div className="office-line">{site.credibility.offices}</div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [success, setSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const formData = new FormData(form);
    const values = site.contact.fields.map(({ name, label }) => `${label}: ${String(formData.get(name) ?? '')}`);
    const subject = encodeURIComponent(site.contact.mailSubject);
    const body = encodeURIComponent(values.join('\n\n'));
    window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${body}`;
    setSuccess(true);
    formRef.current?.reset();
  };
  return (
    <section className="contact-section section-pad" id="contact">
      <div className="wrap contact-layout">
        <div className="contact-copy">
          <div className="eyebrow">{site.contact.eyebrow}</div>
          <h2>{site.contact.title}</h2>
          <p>{site.contact.copy}</p>
          <div className="contact-details">
            <a href={`tel:${site.contact.phone.replaceAll('-', '')}`} data-testid="link-contact-phone"><Phone aria-hidden="true" />{site.contact.phone}</a>
            <a href={`mailto:${site.contact.email}`} data-testid="link-contact-email"><Mail aria-hidden="true" />{site.contact.email}</a>
            <a href={site.contact.website} target="_blank" rel="noreferrer" data-testid="link-contact-website"><ArrowUpRight aria-hidden="true" />{site.contact.website.replace('https://', '')}</a>
          </div>
        </div>
        <form className="contact-form" onSubmit={onSubmit} ref={formRef} data-testid="form-contact">
          {site.contact.fields.map((field) => (
            <div className={`field ${field.type === 'textarea' ? 'full' : ''}`} key={field.name}>
              <label htmlFor={`contact-${field.name}`}>{field.label}{field.required ? ' *' : ''}</label>
              {field.type === 'textarea' ? (
                <textarea id={`contact-${field.name}`} name={field.name} placeholder={field.placeholder} required={field.required} data-testid={`input-contact-${field.name}`} />
              ) : (
                <input id={`contact-${field.name}`} name={field.name} type={field.type} placeholder={field.placeholder} required={field.required} autoComplete={field.name === 'name' ? 'name' : field.name === 'email' ? 'email' : 'organization-title'} data-testid={`input-contact-${field.name}`} />
              )}
            </div>
          ))}
          <button type="submit" className="button button-primary" data-testid="button-submit-contact">{site.contact.submit}<ArrowRight size={15} /></button>
          {success && <div className="form-success" role="status" aria-live="polite" data-testid="status-contact-success">{site.contact.success}</div>}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span className="footer-brand"><Logo /> <span>{site.footer.copyright}</span></span>
        <span>{site.footer.note}</span>
        <nav className="footer-links" aria-label={site.accessibility.footerNavigation}>
          <a href={site.contact.website} target="_blank" rel="noreferrer" data-testid="link-footer-company">{site.contact.companyLink}</a>
          <a href={`mailto:${site.contact.email}`} data-testid="link-footer-email">{site.contact.email}</a>
        </nav>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <>
      <main>
        <Hero />
        <Outputs />
        <Process />
        <Benefits />
        <Deployment />
        <Comparison />
        <CarbonCommerce />
        <Credibility />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function LegacyBlueprintPage() {
  return (
    <div className="legacy-blueprint-root" style={{ background: "#f5f3ec", color: "#12283a", minHeight: "100vh" }}>
      <div style={{ position: "fixed", bottom: 18, right: 18, zIndex: 999, display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", background: "#07111F", color: "#F3EFE6", border: "1px solid rgba(243,239,230,0.22)", fontFamily: "IBM Plex Mono, monospace", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", boxShadow: "0 12px 32px rgba(0,0,0,0.35)" }}>
        <span>Saved Blueprint Edition</span>
        <Link href="/" style={{ color: "#F5B700", textDecoration: "underline", fontWeight: 600 }}>Return to Film Edition</Link>
      </div>
      <Home />
    </div>
  );
}

export default LegacyBlueprintPage;

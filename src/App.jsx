import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { projects } from './data/projects.js';
import { VeerHeroArtwork, VeerPresentation } from './components/VeerPresentation.jsx';
import { KvatamHeroArtwork, KvatamPresentation } from './components/KvatamPresentation.jsx';
import { UpAwayHeroArtwork, UpAwayPresentation } from './components/UpAwayPresentation.jsx';
import { HskHeroArtwork, HskPresentation } from './components/HskPresentation.jsx';
import { AarohHeroArtwork, AarohPresentation } from './components/AarohPresentation.jsx';
import { AdvaitHeroArtwork, AdvaitPresentation } from './components/AdvaitPresentation.jsx';
import { BeprompterHeroArtwork, BeprompterPresentation } from './components/BeprompterPresentation.jsx';
import { SocialMediaHeroArtwork, SocialMediaPresentation } from './components/SocialMediaPresentation.jsx';

const ARTWORK_HERO = {
  veer: VeerHeroArtwork,
  kvatam: KvatamHeroArtwork,
  upaway: UpAwayHeroArtwork,
  hsk: HskHeroArtwork,
  aaroh: AarohHeroArtwork,
  advait: AdvaitHeroArtwork,
  beprompter: BeprompterHeroArtwork,
  social: SocialMediaHeroArtwork,
};

const PRESENTATIONS = {
  veer: VeerPresentation,
  kvatam: KvatamPresentation,
  upaway: UpAwayPresentation,
  hsk: HskPresentation,
  aaroh: AarohPresentation,
  advait: AdvaitPresentation,
  beprompter: BeprompterPresentation,
  social: SocialMediaPresentation,
};

const CARD_PREFIX = {
  'veer-elegance': 'veer',
  kvatam: 'kvatam',
  'up-away': 'upaway',
  'hsk-builders': 'hsk',
  aaroh: 'aaroh',
  'advait-clinic': 'advait',
  'beprompter-ai': 'beprompter',
  'social-media-management': 'social',
};

const TOTAL_COUNT = String(projects.length).padStart(2, '0');

function getSlug() {
  const match = window.location.pathname.match(/^\/work\/([^/]+)\/?$/);
  return match?.[1] || null;
}

function ProjectArtwork({ project, compact = false, priority = false }) {
  const HeroArtwork = project.ready ? ARTWORK_HERO[project.artwork] : null;
  if (HeroArtwork) {
    return <HeroArtwork project={project} compact={compact} priority={priority} />;
  }
  return (
    <div className={`placeholder-art ${project.accent} ${compact ? 'compact' : ''}`}>
      <div className="placeholder-grid" />
      <span className="placeholder-index">{project.number} / {TOTAL_COUNT}</span>
      <span className="placeholder-monogram">{project.name.split(/\s|&/).filter(Boolean).slice(0,2).map(x => x[0]).join('')}</span>
      <span className="placeholder-wordmark">{project.name}</span>
      <span className="placeholder-note">PROJECT VISUALS TO BE ADDED</span>
    </div>
  );
}

function Header({ active, onIndex }) {
  return (
    <header className="topbar">
      <button className="brand-lockup" onClick={onIndex} aria-label="Back to project index">
        <span className="brand-symbol"><img src="/assets/beprompter-logo.webp" alt="" /></span>
        <span>BEPROMPTER</span><sup>®</sup>
      </button>
      <span className="topbar-divider" />
      <span className="topbar-label">SELECTED WORK <span> / </span> DIGITAL EXPERIENCES</span>
      <div className="topbar-right">
        <span className={`topbar-counter ${active ? 'is-project' : 'is-index'}`}>{active ? `${active.number} / ${TOTAL_COUNT}` : '2026 — PORTFOLIO'}</span>
        <button className="index-button" onClick={onIndex}><span className="index-icon">⌗</span> ALL PROJECTS</button>
      </div>
    </header>
  );
}

function Progress({ current }) {
  return <div className="progress-track" aria-label={`Project ${current} of ${projects.length}`}>{projects.map((p, i) => <span key={p.slug} className={i + 1 === current ? 'active' : i + 1 < current ? 'done' : ''} />)}</div>;
}

function IndexView({ onOpen }) {
  return (
    <main className="index-view">
      <section className="index-intro">
        <div className="eyebrow"><span className="eyebrow-dot" /> BEPROMPTER / PROJECT ARCHIVE</div>
        <h1>Work that<br /><em>moves ideas forward.</em></h1>
        <div className="intro-bottom"><p>A considered selection of digital experiences, platforms and ideas brought to life.</p><span>SCROLL TO EXPLORE ↓</span></div>
      </section>
      <section className="project-index-grid">
        {projects.map((project, idx) => {
          const prefix = CARD_PREFIX[project.slug];
          const isPriority = idx < 2;
          if (prefix) {
            const cardModifier = `${prefix}-index-card`;
            const exploreModifier = `${prefix}-card-explore`;
            return (
              <a
                key={project.slug}
                href={`/work/${project.slug}`}
                className={`project-index-card featured ${cardModifier}`}
                onClick={(event) => {
                  if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                    event.preventDefault();
                    onOpen(project.slug);
                  }
                }}
              >
                <div className="card-visual">
                  <ProjectArtwork project={project} compact priority={isPriority} />
                  <span className="card-arrow">↗</span>
                </div>
                <div className="card-meta"><span>{project.number} / {TOTAL_COUNT}</span><span>{project.eyebrow}</span></div>
                <div className="card-title-row">
                  <h2>{project.name}</h2>
                  <span className={`card-open ${exploreModifier}`}>EXPLORE <i>↗</i></span>
                </div>
              </a>
            );
          }
          return (
            <button key={project.slug} className={`project-index-card ${project.ready ? 'featured' : ''}`} onClick={() => onOpen(project.slug)}>
              <div className="card-visual"><ProjectArtwork project={project} compact priority={isPriority} /><span className="card-arrow">↗</span></div>
              <div className="card-meta"><span>{project.number} / {TOTAL_COUNT}</span><span>{project.eyebrow}</span></div>
              <div className="card-title-row"><h2>{project.name}</h2><span className="card-open">EXPLORE ↗</span></div>
            </button>
          );
        })}
      </section>
      <footer className="index-footer"><span>BEPROMPTER®</span><span>TECHNOLOGY. CREATIVITY. BUILT FOR BUSINESS.</span><span>END OF INDEX — {TOTAL_COUNT} PROJECTS</span></footer>
    </main>
  );
}

function ProjectView({ project, index, onNavigate, onIndex, onLightboxChange }) {
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];

  const renderHeroCopy = (options = {}) => (
    <div className="project-copy">
      <div className="eyebrow"><span className="eyebrow-dot" /> {project.eyebrow}</div>
      {project.titleLines ? (
        <h1 className="kvatam-title">
          {project.titleLines.map((line, i) => (
            <span key={line} className={`kvatam-title-line ${i === 1 ? 'kvatam-title-nowrap' : ''}`}>{line}</span>
          ))}
        </h1>
      ) : (
        <h1>{project.name.split(' ').map((word, i) => <React.Fragment key={word}>{i > 0 && <br />}{word}</React.Fragment>)}</h1>
      )}
      <div className="short-rule" />
      <p className="project-description">{project.description}</p>
      {project.facts && <div className="fact-list">{project.facts.map((fact, i) => <span key={fact}><b>0{i+1}</b>{fact}</span>)}</div>}
      <div className="project-actions">
        {project.url ? (
          <a className="visit-button" href={project.url} target="_blank" rel="noreferrer">
            {project.artwork === 'upaway' ? 'Visit Website' : 'Visit live website'} <span>↗</span>
          </a>
        ) : options.onExploreAccounts ? (
          <button type="button" className="visit-button social-hero-cta" onClick={options.onExploreAccounts}>
            Explore 4 brand accounts <span>↓</span>
          </button>
        ) : (
          <span className="visit-button disabled">Website link pending</span>
        )}
        {(project.url || options.onExploreAccounts) && <span className="domain-label">◎ {project.domain}</span>}
      </div>
    </div>
  );

  const PresentationComponent = PRESENTATIONS[project.artwork];

  return (
    <main className={`project-view accent-${project.accent}`}>
      <div className="project-topline"><span>PROJECT {project.number}</span><span>{project.eyebrow}</span><span>{project.domain}</span></div>
      {PresentationComponent ? (
        <PresentationComponent
          project={project}
          index={index}
          onLightboxChange={onLightboxChange}
          renderHeroLeft={renderHeroCopy}
        />
      ) : (
        <section className={`project-stage ${project.ready ? 'has-real-shots' : 'awaiting-shots'}`}>
          {renderHeroCopy()}
          <div className="project-visual"><ProjectArtwork project={project} />
            {!project.ready && <div className="asset-note"><span className="asset-note-dot" /> {project.status.toUpperCase()} <small>— SCREEN CAPTURES TO BE ADDED</small></div>}
          </div>
        </section>
      )}
      <nav className="deck-navigation" aria-label="Portfolio navigation">
        <button onClick={() => onNavigate(prev.slug)}><span>←</span><small>PREVIOUS</small><b>{prev.name}</b></button>
        <div className="deck-progress"><Progress current={index + 1} /><span>{String(index + 1).padStart(2, '0')} <i>/</i> {TOTAL_COUNT}</span></div>
        <button className="next-nav" onClick={() => onNavigate(next.slug)}><small>NEXT PROJECT</small><b>{next.name}</b><span>→</span></button>
      </nav>
      <div className="project-bottom"><span>BUILT WITH INTENT. PRESENTED BY BEPROMPTER.</span><button onClick={onIndex}>BACK TO ALL PROJECTS ↑</button></div>
    </main>
  );
}

export default function App() {
  const [slug, setSlug] = useState(getSlug);
  const [transition, setTransition] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const currentIndex = useMemo(() => projects.findIndex(p => p.slug === slug), [slug]);
  const activeProject = currentIndex >= 0 ? projects[currentIndex] : null;

  const navigate = useCallback((nextSlug) => {
    if (nextSlug === slug) return;
    setIsLightboxOpen(false);
    setTransition(true);
    window.setTimeout(() => {
      const nextPath = nextSlug ? `/work/${nextSlug}` : '/work';
      window.history.pushState({}, '', nextPath);
      setSlug(nextSlug);
      setTransition(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 180);
  }, [slug]);

  useEffect(() => {
    const onPop = () => {
      setIsLightboxOpen(false);
      setSlug(getSlug());
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (!activeProject || isLightboxOpen) return;
      if (event.key === 'ArrowRight') navigate(projects[(currentIndex + 1) % projects.length].slug);
      if (event.key === 'ArrowLeft') navigate(projects[(currentIndex - 1 + projects.length) % projects.length].slug);
      if (event.key === 'Escape') navigate(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProject, currentIndex, isLightboxOpen, navigate]);

  // Touch swipe for horizontal, presentation-like navigation (guarding nested scroll containers & vertical scrolls).
  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let startScrollY = 0;
    let ignoreSwipe = false;
    const start = (e) => {
      const touch = e.touches?.[0];
      if (!touch) return;
      startX = touch.clientX;
      startY = touch.clientY;
      startScrollY = window.scrollY;
      ignoreSwipe = Boolean(e.target?.closest?.('[data-no-deck-swipe], .gallery-lightbox'));
    };
    const end = (e) => {
      if (!activeProject || isLightboxOpen || ignoreSwipe) return;
      if (Math.abs(window.scrollY - startScrollY) > 10) return;
      const touch = e.changedTouches?.[0];
      if (!touch) return;
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      if (Math.abs(dx) < 88 || Math.abs(dy) > Math.abs(dx) * 0.42) return;
      if (dx < 0) navigate(projects[(currentIndex + 1) % projects.length].slug);
      else navigate(projects[(currentIndex - 1 + projects.length) % projects.length].slug);
    };
    window.addEventListener('touchstart', start, { passive: true });
    window.addEventListener('touchend', end, { passive: true });
    return () => { window.removeEventListener('touchstart', start); window.removeEventListener('touchend', end); };
  }, [activeProject, currentIndex, isLightboxOpen, navigate]);

  return (
    <div className={`app-shell ${transition ? 'is-transitioning' : ''}`}>
      <Header active={activeProject} onIndex={() => navigate(null)} />
      {activeProject ? <ProjectView key={activeProject.slug} project={activeProject} index={currentIndex} onNavigate={navigate} onIndex={() => navigate(null)} onLightboxChange={setIsLightboxOpen} /> : <IndexView onOpen={navigate} />}
    </div>
  );
}

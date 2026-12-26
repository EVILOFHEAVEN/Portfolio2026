import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import htm from 'htm';
import { ISLAND_SLIDES } from './data/portfolioData.js';
import { WorldScene } from './three/WorldScene.js';
import { ClickSparkOverlay, Dock } from './components/ReactBitsEffects.js';
import { SlideHUD } from './components/SlideHUD.js';
import { DetailModal } from './components/DetailModal.js';

const html = htm.bind(React.createElement);

function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [uiHidden, setUiHidden] = useState(false);
  const [autoTour, setAutoTour] = useState(false);
  const [hoverClickable, setHoverClickable] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [modal, setModal] = useState(null);

  const stageRef = useRef(null);
  const worldRef = useRef(null);
  const auraRef = useRef(null);
  const wheelLockRef = useRef(0);

  const activeSlide = ISLAND_SLIDES[activeIndex];

  const goToSlide = useCallback((idx) => {
    const wrapped = (idx + ISLAND_SLIDES.length) % ISLAND_SLIDES.length;
    setActiveIndex(wrapped);
    setActiveHotspot(null);
  }, []);

  useEffect(() => {
    if (!stageRef.current) return undefined;
    const world = new WorldScene(stageRef.current, {
      onSelectSlide: (idx) => {
        setAutoTour(false);
        goToSlide(idx);
      },
      onHoverClickable: (isHovering) => setHoverClickable(isHovering),
      onIslandInteract: (idx) => {
        const slide = ISLAND_SLIDES[idx];
        if (slide?.hotspots?.length) {
          setActiveHotspot((prev) => {
            if (!prev) return slide.hotspots[0];
            const curIdx = slide.hotspots.findIndex((h) => h.id === prev.id);
            return slide.hotspots[(curIdx + 1) % slide.hotspots.length];
          });
        }
      }
    });
    worldRef.current = world;
    return () => world.dispose();
  }, [goToSlide]);

  useEffect(() => {
    if (worldRef.current) worldRef.current.uiHidden = uiHidden;
  }, [uiHidden]);

  useEffect(() => {
    worldRef.current?.setSlide(activeIndex);
  }, [activeIndex]);

  useEffect(() => {
    if (!autoTour || modal) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ISLAND_SLIDES.length);
      setActiveHotspot(null);
    }, 6500);
    return () => clearInterval(timer);
  }, [autoTour, modal]);

  useEffect(() => {
    const onKey = (e) => {
      if (modal) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        setAutoTour(false);
        goToSlide(activeIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        setAutoTour(false);
        goToSlide(activeIndex - 1);
      } else if (e.key >= '1' && e.key <= String(ISLAND_SLIDES.length)) {
        setAutoTour(false);
        goToSlide(Number(e.key) - 1);
      } else if (e.key.toLowerCase() === 'h') {
        setUiHidden((v) => !v);
      }
    };

    const onWheel = (e) => {
      if (modal) return;
      const card = e.target.closest?.('.slide-card');
      if (card && card.scrollHeight > card.clientHeight + 4) {
        const atTop = card.scrollTop <= 0 && e.deltaY < 0;
        const atBottom = card.scrollTop + card.clientHeight >= card.scrollHeight - 2 && e.deltaY > 0;
        if (!atTop && !atBottom) return;
      }
      const now = performance.now();
      if (now - wheelLockRef.current < 580 || Math.abs(e.deltaY) < 18) return;
      wheelLockRef.current = now;
      setAutoTour(false);
      goToSlide(activeIndex + (e.deltaY > 0 ? 1 : -1));
    };

    const onPointerMove = (e) => {
      if (auraRef.current) {
        auraRef.current.style.left = `${e.clientX}px`;
        auraRef.current.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('pointermove', onPointerMove);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [activeIndex, goToSlide, modal]);

  return html`
    <div className="app-root">
      <div
        ref=${stageRef}
        className=${`webgl-stage ${hoverClickable ? 'hovering-clickable' : ''}`}
      />
      <div ref=${auraRef} className="cursor-aura" />
      <${ClickSparkOverlay} color=${activeSlide.accent} />

      <header className="top-hud">
        <div className="brand-pill">
          <span className="brand-star">✦</span>
          <span className="brand-name">SIDDHARTH KORE</span>
          <span className="brand-sub">// ${activeSlide.islandName}</span>
        </div>

        <div className="top-controls">
          <button
            type="button"
            className="hud-chip-btn"
            style=${{ borderColor: 'rgba(0, 188, 212, 0.5)', color: '#7dd3fc' }}
            onClick=${() => setModal({ kind: 'game', data: { title: 'VERTICHRON // Playable Mini' } })}
            title="Play Vertichron Mini-Game right in the browser"
          >
            ▶ Play Game
          </button>
          <button
            type="button"
            className="hud-chip-btn"
            onClick=${() => setModal({ kind: 'resume' })}
            title="Open 2D Resume & Quick Project Overview"
          >
            ⎙ Resume
          </button>
          <button
            type="button"
            className=${`hud-chip-btn tour-btn ${autoTour ? 'active' : ''}`}
            onClick=${() => setAutoTour((v) => !v)}
            title="Toggle automatic fly-through tour"
          >
            ${autoTour ? '❚❚ Tour On' : '▶ Auto Tour'}
          </button>
          <button
            type="button"
            className=${`hud-chip-btn ${uiHidden ? 'active' : ''}`}
            onClick=${() => setUiHidden((v) => !v)}
            title="Hide panels to inspect 3D islands (Shortcut: H)"
          >
            ${uiHidden ? 'Show Card' : '3D View'}
          </button>
          <div className="slide-counter">
            <strong>${String(activeIndex + 1).padStart(2, '0')}</strong> / ${String(ISLAND_SLIDES.length).padStart(2, '0')}
          </div>
        </div>
      </header>

      <button
        type="button"
        className="nav-arrow prev"
        aria-label="Previous island"
        onClick=${() => {
          setAutoTour(false);
          goToSlide(activeIndex - 1);
        }}
      >
        ←
      </button>

      <button
        type="button"
        className="nav-arrow next"
        aria-label="Next island"
        onClick=${() => {
          setAutoTour(false);
          goToSlide(activeIndex + 1);
        }}
      >
        →
      </button>

      <${SlideHUD}
        slide=${activeSlide}
        uiHidden=${uiHidden}
        activeHotspot=${activeHotspot}
        onNext=${() => {
          setAutoTour(false);
          goToSlide(activeIndex + 1);
        }}
        onJump=${(idx) => {
          setAutoTour(false);
          goToSlide(idx);
        }}
        onOpenModal=${(payload) => setModal(payload)}
        onOpenResume=${() => setModal({ kind: 'resume' })}
      />

      <div className="island-hint">
        <span>Drag to orbit 3D island</span>
        <span>•</span>
        <span>Click island to inspect</span>
        <span>•</span>
        <span>Keys 1–${ISLAND_SLIDES.length} / Scroll</span>
      </div>

      <${Dock}
        items=${ISLAND_SLIDES}
        activeIndex=${activeIndex}
        onSelect=${(idx) => {
          setAutoTour(false);
          goToSlide(idx);
        }}
      />

      <${DetailModal}
        modal=${modal}
        onClose=${() => setModal(null)}
        onOpenModal=${(payload) => setModal(payload)}
        onJumpToSlide=${(idx) => {
          setModal(null);
          goToSlide(idx);
        }}
      />
    </div>
  `;
}

createRoot(document.getElementById('root')).render(html`<${App} />`);

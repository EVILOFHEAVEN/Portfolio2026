import React, { useEffect, useState } from 'react';
import htm from 'htm';
import {
  DecryptedText,
  MagnetButton,
  ShinyText,
  SplitText,
  SpotlightCard,
  TiltedCard
} from './ReactBitsEffects.js';
import { RESUME_DATA } from '../data/portfolioData.js';

const html = htm.bind(React.createElement);

function PortalContent({ slide, onNext, onJump, onOpenResume }) {
  return html`
    <div>
      <div className="meta-row">
        ${slide.badges.map((badge) => html`<span key=${badge} className="meta-tag">${badge}</span>`)}
      </div>

      <div style=${{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', marginBottom: '16px' }}>
        <${MagnetButton} onClick=${onNext}>
          <span>${slide.ctaLabel}</span>
          <span>→</span>
        <//>
        <button type="button" className="ghost-btn" onClick=${onOpenResume}>
          ⎙ Resume / 2D Overview
        </button>
      </div>

      <div style=${{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', marginBottom: '8px' }}>
        DIRECT WORLD JUMP
      </div>
      <div style=${{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        ${slide.quickLinks.map(
          (q) => html`
            <button key=${q.label} type="button" className="ghost-btn" onClick=${() => onJump(q.slideIndex)}>
              ${q.label}
            </button>
          `
        )}
      </div>
    </div>
  `;
}

function GameDevContent({ slide, onOpenModal }) {
  return html`
    <div style=${{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div style=${{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
        <${MagnetButton} onClick=${() => onOpenModal({ kind: 'game', data: { title: 'VERTICHRON // Playable Mini' } })}>
          <span>▶ Play Vertichron Mini</span>
        <//>
        <span style=${{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
          Gravity-Flip Sci-Fi Runner • Keyboard & Touch
        </span>
      </div>
      ${slide.projects.map(
        (proj) => html`
          <${TiltedCard} key=${proj.id} maxTilt=${4}>
            <${SpotlightCard}
              spotColor=${slide.accent}
              className="portal-card"
              onClick=${() => onOpenModal({ kind: 'project', data: proj })}
            >
              <div className="portal-card-row">
                ${proj.image &&
                html`<img src=${proj.image} alt=${proj.title} className="portal-thumb" loading="lazy" />`}
                <div style=${{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  <div className="portal-card-top">
                    <strong style=${{ fontFamily: 'var(--font-display)', fontSize: '16.5px' }}>${proj.title}</strong>
                    <span className="meta-tag highlight" style=${{ margin: 0 }}>${proj.badge}</span>
                  </div>
                  <div style=${{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                    ${proj.engine} • ${proj.role}
                  </div>
                  <p style=${{ fontSize: '12.5px', lineHeight: 1.44, color: 'var(--text-secondary)' }}>${proj.tagline}</p>
                  <div className="portal-open-hint">Open Case Study Portal (${proj.gallery?.length || 1} shots) →</div>
                </div>
              </div>
            <//>
          <//>
        `
      )}
    </div>
  `;
}

function ArtPlanetContent({ slide, onOpenModal }) {
  const [studyIdx, setStudyIdx] = useState(2);

  return html`
    <div>
      <div className="grid-2" style=${{ marginBottom: '14px' }}>
        ${slide.artworks.map(
          (art) => html`
            <${TiltedCard} key=${art.id} maxTilt=${5}>
              <${SpotlightCard}
                spotColor=${slide.accent}
                className="portal-card"
                style=${{ height: '100%' }}
                onClick=${() => onOpenModal({ kind: 'art', data: art })}
              >
                ${art.image &&
                html`<img src=${art.image} alt=${art.title} className="art-thumb" loading="lazy" />`}
                <div style=${{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--accent-gold)' }}>
                  ${art.theme}
                </div>
                <strong style=${{ fontFamily: 'var(--font-display)', fontSize: '14.5px' }}>${art.title}</strong>
                <span style=${{ fontSize: '12px', color: 'var(--text-muted)' }}>${art.medium}</span>
                <div className="portal-open-hint" style=${{ marginTop: '4px' }}>Inspect Frame ↗</div>
              <//>
            <//>
          `
        )}
      </div>

      <div style=${{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-gold)', marginBottom: '7px' }}>
        ILLUSTRATIONS
      </div>
      <div className="grid-2" style=${{ marginBottom: '14px' }}>
        ${slide.illustrations.map(
          (art) => html`
            <${TiltedCard} key=${art.id} maxTilt=${5}>
              <${SpotlightCard}
                spotColor=${slide.accent}
                className="portal-card"
                style=${{ height: '100%' }}
                onClick=${() => onOpenModal({ kind: 'art', data: art })}
              >
                <img src=${art.image} alt=${art.title} className="art-thumb" loading="lazy" />
                <strong style=${{ fontFamily: 'var(--font-display)', fontSize: '14px' }}>${art.title}</strong>
                <span style=${{ fontSize: '12px', color: 'var(--text-muted)' }}>${art.theme}</span>
              <//>
            <//>
          `
        )}
      </div>

      <p style=${{ fontSize: '12.5px', color: 'var(--text-secondary)', textAlign: 'center', margin: '0 0 18px' }}>
        You can check more of my illustrations on my Instagram handle${' '}
        <a href="https://www.instagram.com/skcomicart/" target="_blank" rel="noopener noreferrer" style=${{ color: 'var(--accent-gold)', fontWeight: 700 }}>
          @skcomicart
        </a>
      </p>

      <div style=${{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-gold)', marginBottom: '7px' }}>
        ASEPRITES
      </div>
      <div className="grid-2" style=${{ marginBottom: '14px' }}>
        ${slide.aseprites.map(
          (a) => html`
            <${TiltedCard} key=${a.id} maxTilt=${5}>
              <${SpotlightCard}
                spotColor=${slide.accent}
                className="portal-card"
                style=${{ height: '100%' }}
                onClick=${() => onOpenModal({ kind: 'sprite', data: a })}
              >
                <img src=${a.image} alt=${a.title} className="art-thumb pixel-thumb" loading="lazy" />
                <strong style=${{ fontFamily: 'var(--font-display)', fontSize: '14px' }}>${a.title}</strong>
                <span style=${{ fontSize: '12px', color: 'var(--text-muted)' }}>${a.medium}</span>
              <//>
            <//>
          `
        )}
      </div>

      <div style=${{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-gold)', marginBottom: '7px' }}>
        TIMED GREYSCALE DRILLS
      </div>
      <div style=${{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
        ${slide.studies.map(
          (s, idx) => html`
            <div
              key=${s.duration}
              className=${`study-timer-pill ${studyIdx === idx ? 'selected' : ''}`}
              onClick=${() => setStudyIdx(idx)}
            >
              <div>
                <strong style=${{ fontFamily: 'var(--font-display)', fontSize: '13px', color: '#fff' }}>${s.duration}</strong>
                <div style=${{ fontSize: '11.5px', color: 'var(--text-muted)' }}>${s.focus}</div>
              </div>
              <div style=${{ width: '86px', height: '7px', borderRadius: '999px', background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                <div style=${{ width: s.intensity, height: '100%', background: 'linear-gradient(90deg, #fcd34d, #f44d7a)' }} />
              </div>
            </div>
          `
        )}
      </div>
    </div>
  `;
}

function UiUxContent({ slide, onOpenModal }) {
  return html`
    <div>
      <div className="meta-row">
        ${slide.processSteps.map((step) => html`<span key=${step} className="meta-tag">${step}</span>`)}
      </div>
      <div style=${{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        ${slide.cases.map(
          (c) => html`
            <${TiltedCard} key=${c.id} maxTilt=${4}>
              <${SpotlightCard}
                spotColor=${slide.accent}
                className="portal-card"
                onClick=${() => onOpenModal({ kind: 'uiux', data: c })}
              >
                ${c.image &&
                html`<img src=${c.image} alt=${c.title} className="art-thumb" loading="lazy" />`}
                <div className="portal-card-top">
                  <strong style=${{ fontFamily: 'var(--font-display)', fontSize: '15.5px' }}>${c.title}</strong>
                  <span className="meta-tag" style=${{ margin: 0 }}>${c.stage}</span>
                </div>
                <div style=${{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-cyan)' }}>${c.tools}</div>
                <p style=${{ fontSize: '12.5px', lineHeight: 1.48, color: 'var(--text-secondary)' }}>${c.detail}</p>
                <div className="portal-open-hint">View Prototype Flow →</div>
              <//>
            <//>
          `
        )}
      </div>
    </div>
  `;
}

function ModelsContent({ slide, onOpenModal }) {
  return html`
    <div>
      ${slide.modelCategories.map(
        (cat) => html`
          <div key=${cat.id} style=${{ marginBottom: '16px' }}>
            <div style=${{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-active)', marginBottom: '8px' }}>
              ${cat.label.toUpperCase()}
            </div>
            ${cat.items.length
              ? html`
                  <div className="grid-2">
                    ${cat.items.map(
                      (item) => html`
                        <${TiltedCard} key=${item.id} maxTilt=${5}>
                          <${SpotlightCard}
                            spotColor=${slide.accent}
                            className="portal-card"
                            style=${{ height: '100%' }}
                            onClick=${() => onOpenModal({ kind: 'model', data: item })}
                          >
                            <img src=${item.image} alt=${item.title} className="art-thumb" loading="lazy" />
                            <strong style=${{ fontFamily: 'var(--font-display)', fontSize: '14px' }}>${item.title}</strong>
                            <span style=${{ fontSize: '12px', color: 'var(--text-muted)' }}>${item.medium}</span>
                          <//>
                        <//>
                      `
                    )}
                  </div>
                `
              : html`<p style=${{ fontSize: '12.5px', color: 'var(--text-muted)' }}>Models coming soon.</p>`}
          </div>
        `
      )}
    </div>
  `;
}

function HomeContent({ slide, onJump, onOpenResume }) {
  const [copied, setCopied] = useState(false);

  const handleLinkClick = (item) => {
    if (item.action === 'copy') {
      navigator.clipboard?.writeText(item.value).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } else if (item.href) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    }
  };

  return html`
    <div>
      <${SpotlightCard} spotColor=${slide.accent} style=${{ marginBottom: '12px', textAlign: 'left' }}>
        <div className="profile-hero-row">
          ${RESUME_DATA.avatar &&
          html`<img src=${RESUME_DATA.avatar} alt=${RESUME_DATA.name} className="profile-avatar" loading="lazy" />`}
          <div>
            <div style=${{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-cyan)', marginBottom: '4px' }}>
              WHAT MAKES ME DIFFERENT
            </div>
            <p style=${{ fontSize: '13.5px', lineHeight: 1.5, fontStyle: 'italic', color: '#f1f5f9' }}>${slide.quote}</p>
          </div>
        </div>
      <//>

      <div className="meta-row" style=${{ justifyContent: 'center' }}>
        ${RESUME_DATA.tools.map((t) => html`<span key=${t.name} className="meta-tag">${t.name}</span>`)}
      </div>

      <div className="grid-2" style=${{ marginBottom: '14px', textAlign: 'left' }}>
        ${slide.contactLinks.map(
          (item) => html`
            <${TiltedCard} key=${item.label} maxTilt=${5}>
              <${SpotlightCard}
                spotColor=${slide.accent}
                style=${{ cursor: 'pointer', height: '100%' }}
                onClick=${() => handleLinkClick(item)}
              >
                <div style=${{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-cyan)', marginBottom: '3px' }}>
                  ${item.label}${item.action === 'copy' && copied ? ' — COPIED ✓' : ''}
                </div>
                <div style=${{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '13px', wordBreak: 'break-word' }}>
                  ${item.value}
                </div>
                <div style=${{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '3px' }}>${item.hint}</div>
              <//>
            <//>
          `
        )}
      </div>

      <div style=${{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
        <${MagnetButton} onClick=${onOpenResume}>
          <span>⎙ View / Print Resume</span>
        <//>
        <button type="button" className="ghost-btn" onClick=${() => onJump(0)}>
          ↺ Return to Portal
        </button>
      </div>
    </div>
  `;
}

export function SlideHUD({ slide, uiHidden, activeHotspot, onNext, onJump, onOpenModal, onOpenResume }) {
  useEffect(() => {
    document.documentElement.style.setProperty('--accent-active', slide.accent);
  }, [slide]);

  const alignClass =
    slide.align === 'center' ? 'align-center' : slide.align === 'right' ? 'align-right' : '';
  const cardClass =
    slide.id === 'portal'
      ? 'slide-card hero-card'
      : slide.id === 'gamedev' || slide.id === 'models' || slide.id === 'home'
      ? 'slide-card wide'
      : 'slide-card';

  const renderBody = () => {
    switch (slide.id) {
      case 'portal':
        return html`<${PortalContent} slide=${slide} onNext=${onNext} onJump=${onJump} onOpenResume=${onOpenResume} />`;
      case 'gamedev':
        return html`<${GameDevContent} slide=${slide} onOpenModal=${onOpenModal} />`;
      case 'art':
        return html`<${ArtPlanetContent} slide=${slide} onOpenModal=${onOpenModal} />`;
      case 'uiux':
        return html`<${UiUxContent} slide=${slide} onOpenModal=${onOpenModal} />`;
      case 'models':
        return html`<${ModelsContent} slide=${slide} onOpenModal=${onOpenModal} />`;
      case 'home':
        return html`<${HomeContent} slide=${slide} onJump=${onJump} onOpenResume=${onOpenResume} />`;
      default:
        return null;
    }
  };

  return html`
    <main className=${`slide-overlay ${alignClass} ${uiHidden ? 'hidden-ui' : ''}`}>
      <section key=${slide.id} className=${cardClass} aria-label=${slide.title}>
        <div className="category-pill">
          <span>${slide.icon}</span>
          <${ShinyText}>
            <${DecryptedText} text=${slide.category} />
          <//>
        </div>

        <h1 className="slide-title">
          <${SplitText} text=${slide.title} />
        </h1>

        <p className="slide-subtitle">${slide.subtitle}</p>

        ${renderBody()}

        ${activeHotspot &&
        html`
          <div className="hotspot-banner">
            <strong style=${{ color: 'var(--accent-active)', fontFamily: 'var(--font-mono)', fontSize: '11.5px' }}>
              ✦ 3D LANDMARK: ${activeHotspot.label}
            </strong>
            <div style=${{ marginTop: '4px' }}>${activeHotspot.detail}</div>
          </div>
        `}
      </section>
    </main>
  `;
}

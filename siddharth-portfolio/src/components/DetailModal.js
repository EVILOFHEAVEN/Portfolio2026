import React, { useEffect, useState } from 'react';
import htm from 'htm';
import { RESUME_DATA, ISLAND_SLIDES } from '../data/portfolioData.js';
import { MagnetButton, SpotlightCard } from './ReactBitsEffects.js';
import { VertichronGame } from './VertichronGame.js';

const html = htm.bind(React.createElement);

function MediaGallery({ gallery, image, title }) {
  const items = gallery && gallery.length ? gallery : image ? [{ src: image, caption: title }] : [];
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setActiveIdx(0);
  }, [title]);

  if (!items.length) return null;
  const current = items[activeIdx] || items[0];

  return html`
    <div className="modal-gallery">
      <div className="modal-hero-frame">
        ${current.type === 'video'
          ? html`<video key=${current.src} src=${current.src} poster=${current.poster} className="modal-hero-img" controls muted loop playsInline preload="none" />`
          : html`<a href=${current.src} target="_blank" rel="noopener noreferrer" title="Open full size">
              <img src=${current.src} alt=${current.caption || title} className="modal-hero-img" />
            </a>`}
        ${current.caption && html`<div className="modal-hero-caption">${current.caption}</div>`}
      </div>
      ${items.length > 1 &&
      html`
        <div className="modal-thumb-strip">
          ${items.map(
            (item, idx) => html`
              <button
                key=${item.src + idx}
                type="button"
                className=${`modal-thumb-btn ${idx === activeIdx ? 'active' : ''}`}
                onClick=${() => setActiveIdx(idx)}
                title=${item.caption || title}
              >
                <img src=${item.poster || item.src} alt=${item.caption || title} loading="lazy" />
                ${item.type === 'video' && html`<span className="thumb-play">▶</span>`}
              </button>
            `
          )}
        </div>
      `}
    </div>
  `;
}

function ProjectModalBody({ data, onPlayGame }) {
  return html`
    <div>
      <div className="meta-row">
        <span className="meta-tag highlight">${data.badge}</span>
        <span className="meta-tag">${data.engine}</span>
        <span className="meta-tag">${data.role}</span>
      </div>
      <div style=${{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '14px' }}>
        <p className="slide-subtitle" style=${{ margin: 0, flex: '1 1 320px' }}>${data.tagline}</p>
        ${data.playable &&
        html`
          <${MagnetButton} onClick=${onPlayGame}>
            <span>▶ Play Vertichron Mini</span>
          <//>
        `}
      </div>

      <${MediaGallery} gallery=${data.gallery} image=${data.image} title=${data.title} />

      ${data.howToPlay &&
      html`
        <div className="how-to-play">
          <div className="how-title">HOW TO PLAY</div>
          <p className="how-goal">${data.howToPlay.goal}</p>
          <div className="how-grid">
            ${data.howToPlay.controls.map(
              (c) => html`
                <div key=${c.input} className="how-key">
                  <strong>${c.input}</strong>
                  <span>${c.action}</span>
                </div>
              `
            )}
          </div>
          ${data.downloadUrl &&
          html`<a className="magnet-btn how-download" href=${data.downloadUrl} target="_blank" rel="noopener noreferrer">
            ⬇ Download for Windows
          </a>`}
        </div>
      `}

      ${data.sections &&
      html`
        <div className="grid-2" style=${{ marginBottom: '16px' }}>
          ${data.sections.map(
            (sec) => html`
              <${SpotlightCard} key=${sec.title} spotColor="#00bcd4">
                <div style=${{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '13.5px', color: 'var(--accent-cyan)', marginBottom: '4px' }}>
                  ${sec.title}
                </div>
                <p style=${{ fontSize: '12.5px', lineHeight: 1.48, color: 'var(--text-secondary)' }}>${sec.text}</p>
              <//>
            `
          )}
        </div>
      `}

      <div style=${{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', marginBottom: '8px' }}>
        KEY CONTRIBUTIONS
      </div>
      <ul className="contrib-list">
        ${data.highlights.map(
          (item, i) => html`
            <li key=${i}>
              <span className="contrib-bullet">✦</span>
              <span>${item}</span>
            </li>
          `
        )}
      </ul>
    </div>
  `;
}

function ArtModalBody({ data, notesLabel = 'ARTWORK NOTES' }) {
  return html`
    <div>
      <div className="meta-row">
        <span className="meta-tag highlight">${data.theme}</span>
        <span className="meta-tag">${data.medium}</span>
      </div>
      <${MediaGallery} gallery=${data.gallery} image=${data.image} title=${data.title} />
      <div className="art-preview-frame" style=${{ padding: '16px 20px' }}>
        <div className="art-preview-badge">✦ ${notesLabel}</div>
        <p style=${{ fontSize: '13.5px', lineHeight: 1.55, color: 'var(--text-secondary)', maxWidth: '540px' }}>
          ${data.detail}
        </p>
        ${data.files?.map(
          (f) => html`<a key=${f.name} className="meta-tag" href=${f.src} download=${f.name}>⬇ ${f.name}</a>`
        )}
      </div>
    </div>
  `;
}

function UiUxModalBody({ data }) {
  return html`
    <div>
      <div className="meta-row">
        <span className="meta-tag highlight">${data.stage}</span>
        <span className="meta-tag">${data.tools}</span>
      </div>
      <p style=${{ fontSize: '14px', lineHeight: 1.6, color: 'var(--text-secondary)', marginBottom: '14px' }}>
        ${data.detail}
      </p>
      <${MediaGallery} gallery=${data.gallery} image=${data.image} title=${data.title} />
      ${!data.hideProcess &&
      html`
      <div className="art-preview-frame" style=${{ borderColor: 'rgba(56, 189, 248, 0.35)', padding: '18px 20px' }}>
        <div className="art-preview-badge" style=${{ color: '#38bdf8' }}>◈ UI/UX PROCESS & PROTOTYPE</div>
        <div style=${{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '8px' }}>
          ${['Player Flow', 'Wireframe', 'Diegetic HUD', 'Interactive Test'].map(
            (step, idx) => html`
              <span key=${step} className="meta-tag">0${idx + 1}. ${step}</span>
            `
          )}
        </div>
      </div>
      `}
    </div>
  `;
}

function ResumeModalBody({ onJumpToSlide }) {
  const gameSlide = ISLAND_SLIDES.find((s) => s.id === 'gamedev');

  return html`
    <div className="resume-sheet">
      <div style=${{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
        <div style=${{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          ${RESUME_DATA.avatar &&
          html`<img src=${RESUME_DATA.avatar} alt=${RESUME_DATA.name} className="resume-avatar" />`}
          <div>
            <div style=${{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700 }}>${RESUME_DATA.name}</div>
            <div style=${{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--accent-cyan)', marginTop: '3px' }}>
              ${RESUME_DATA.headline}
            </div>
          </div>
        </div>
        <${MagnetButton} onClick=${() => window.open('./assets/SiddharthKore_Game_Designer_Resume.pdf', '_blank', 'noopener')}>
          <span>⎙ Open Resume PDF</span>
        <//>
      </div>

      <p style=${{ fontSize: '13.5px', lineHeight: 1.55, color: 'var(--text-secondary)', marginBottom: '12px' }}>
        ${RESUME_DATA.summary}
      </p>

      <${SpotlightCard} spotColor="#00bcd4" style=${{ marginBottom: '16px' }}>
        <div style=${{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-cyan)', marginBottom: '4px' }}>
          DESIGN PHILOSOPHY
        </div>
        <div style=${{ fontSize: '13px', fontStyle: 'italic', color: '#f1f5f9' }}>${RESUME_DATA.philosophy}</div>
      <//>

      <div style=${{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-gold)', marginBottom: '8px' }}>
        CORE SKILLS & TOOLS
      </div>
      <div className="meta-row">
        ${RESUME_DATA.coreSkills.map((s) => html`<span key=${s} className="meta-tag">${s}</span>`)}
      </div>
      <div className="grid-2" style=${{ marginBottom: '16px' }}>
        ${RESUME_DATA.tools.map(
          (t) => html`
            <div key=${t.name} className="tool-pill">
              <strong>${t.name} <span style=${{ fontSize: '11px', color: 'var(--accent-cyan)', fontWeight: 400 }}>• ${t.category}</span></strong>
              <span>${t.desc}</span>
            </div>
          `
        )}
      </div>

      <div style=${{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-pink)', marginBottom: '8px' }}>
        HIGHLIGHTED PROJECTS & EXPERIENCE
      </div>
      <div style=${{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px' }}>
        ${gameSlide?.projects.map(
          (p) => html`
            <div key=${p.id} className="spotlight-card" style=${{ cursor: 'pointer' }} onClick=${() => onJumpToSlide(1)}>
              <div style=${{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                <strong style=${{ fontFamily: 'var(--font-display)', fontSize: '14px' }}>${p.title}</strong>
                <span style=${{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-gold)' }}>${p.badge}</span>
              </div>
              <div style=${{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>${p.tagline}</div>
            </div>
          `
        )}
      </div>

      <ul className="contrib-list">
        ${RESUME_DATA.experienceHighlights.map(
          (exp, i) => html`
            <li key=${i}>
              <span className="contrib-bullet">✦</span>
              <span>${exp}</span>
            </li>
          `
        )}
      </ul>
    </div>
  `;
}

export function DetailModal({ modal, onClose, onJumpToSlide, onOpenModal }) {
  useEffect(() => {
    if (!modal) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal, onClose]);

  if (!modal) return null;

  const title =
    modal.kind === 'resume'
      ? 'Resume & Quick 2D Overview'
      : modal.kind === 'game'
      ? modal.data?.title || 'VERTICHRON // Playable Mini'
      : modal.data?.title || 'Project Details';

  return html`
    <div className="modal-backdrop" onClick=${onClose} role="dialog" aria-modal="true" aria-label=${title}>
      <div className=${`modal-panel ${modal.kind === 'game' ? 'wide-modal' : ''}`} onClick=${(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">${title}</h2>
          <button type="button" className="modal-close" onClick=${onClose} aria-label="Close modal">
            ✕
          </button>
        </div>

        <div className="modal-body">
          ${modal.kind === 'project' &&
          html`<${ProjectModalBody} data=${modal.data} onPlayGame=${() => onOpenModal({ kind: 'game', data: { title: 'VERTICHRON // Playable Mini' } })} />`}
          ${modal.kind === 'art' && html`<${ArtModalBody} data=${modal.data} />`}
          ${modal.kind === 'model' && html`<${ArtModalBody} data=${modal.data} notesLabel="MODEL NOTES" />`}
          ${modal.kind === 'sprite' && html`<${ArtModalBody} data=${modal.data} notesLabel="SPRITE NOTES" />`}
          ${modal.kind === 'uiux' && html`<${UiUxModalBody} data=${modal.data} />`}
          ${modal.kind === 'game' && html`<${VertichronGame} />`}
          ${modal.kind === 'resume' && html`<${ResumeModalBody} onJumpToSlide=${onJumpToSlide} />`}
        </div>
      </div>
    </div>
  `;
}

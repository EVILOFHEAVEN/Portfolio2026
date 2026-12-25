import React, { useEffect, useRef, useState } from 'react';
import htm from 'htm';

const html = htm.bind(React.createElement);

/**
 * React-Bits inspired SplitText: staggers characters/words smoothly on mount or text change.
 */
export function SplitText({ text, className = '', delayStep = 18 }) {
  const words = String(text || '').split(' ');
  let charCounter = 0;

  return html`
    <span className=${className} aria-label=${text}>
      ${words.map((word, wIdx) => {
        const chars = word.split('').map((ch) => {
          const delay = charCounter * delayStep;
          charCounter += 1;
          return html`
            <span
              key=${`${wIdx}-${charCounter}`}
              className="split-char"
              style=${{ animationDelay: `${delay}ms` }}
            >
              ${ch}
            </span>
          `;
        });
        charCounter += 1;
        return html`
          <span key=${`w-${wIdx}`} style=${{ display: 'inline-block', whiteSpace: 'nowrap' }}>
            ${chars}${wIdx < words.length - 1 ? '\u00A0' : ''}
          </span>
        `;
      })}
    </span>
  `;
}

/**
 * React-Bits inspired ShinyText: sweeping specular highlight across labels.
 */
export function ShinyText({ children, className = '' }) {
  return html`<span className=${`shiny-text ${className}`}>${children}</span>`;
}

/**
 * React-Bits inspired DecryptedText: brief glyph scramble before settling on real text.
 */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789✦◈▲■';
export function DecryptedText({ text, speed = 22 }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    let frame = 0;
    const target = String(text || '');
    const timer = setInterval(() => {
      frame += 1;
      const resolved = Math.floor(frame / 1.5);
      if (resolved >= target.length) {
        setDisplay(target);
        clearInterval(timer);
        return;
      }
      const next = target
        .split('')
        .map((ch, idx) => {
          if (ch === ' ' || idx < resolved) return ch;
          return GLYPHS[(idx + frame) % GLYPHS.length];
        })
        .join('');
      setDisplay(next);
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return html`<span>${display}</span>`;
}

/**
 * React-Bits inspired SpotlightCard: radial spotlight follows pointer inside card.
 */
export function SpotlightCard({ children, className = '', spotColor, style = {}, onClick }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return html`
    <div
      ref=${ref}
      className=${`spotlight-card ${className}`}
      style=${{ ...style, ...(spotColor ? { '--spot-color': spotColor } : {}) }}
      onMouseMove=${handleMove}
      onClick=${onClick}
    >
      ${children}
    </div>
  `;
}

/**
 * React-Bits & awesome-web-effect inspired TiltedCard: gentle 3D tilt on hover.
 */
export function TiltedCard({ children, className = '', maxTilt = 7, style = {} }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(700px) rotateX(${(-py * maxTilt).toFixed(2)}deg) rotateY(${(px * maxTilt).toFixed(2)}deg) translateY(-2px)`;
  };

  const handleLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    }
  };

  return html`
    <div
      ref=${ref}
      className=${`tilted-card ${className}`}
      style=${style}
      onMouseMove=${handleMove}
      onMouseLeave=${handleLeave}
    >
      ${children}
    </div>
  `;
}

/**
 * awesome-web-effect inspired MagnetButton: subtle magnetic cursor pull.
 */
export function MagnetButton({ children, className = 'magnet-btn', onClick, title, style = {} }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  };

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate(0px, 0px)';
  };

  return html`
    <button
      ref=${ref}
      type="button"
      className=${className}
      style=${style}
      title=${title}
      onMouseMove=${handleMove}
      onMouseLeave=${handleLeave}
      onClick=${onClick}
    >
      ${children}
    </button>
  `;
}

/**
 * React-Bits inspired ClickSparkOverlay: spawns radial sparks on pointer clicks.
 */
export function ClickSparkOverlay({ color = '#00bcd4' }) {
  const canvasRef = useRef(null);
  const sparksRef = useRef([]);
  const colorRef = useRef(color);
  colorRef.current = color;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onDown = (e) => {
      const count = 10;
      const now = performance.now();
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.25;
        sparksRef.current.push({
          x: e.clientX,
          y: e.clientY,
          angle,
          speed: 2.2 + Math.random() * 2.8,
          born: now,
          life: 420,
          color: colorRef.current
        });
      }
    };
    window.addEventListener('pointerdown', onDown);

    let rafId;
    const tick = (now) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      sparksRef.current = sparksRef.current.filter((s) => {
        const t = (now - s.born) / s.life;
        if (t >= 1) return false;
        const ease = 1 - Math.pow(1 - t, 3);
        const dist = ease * 36 * (s.speed / 3);
        const len = (1 - t) * 10;
        const x1 = s.x + Math.cos(s.angle) * dist;
        const y1 = s.y + Math.sin(s.angle) * dist;
        const x2 = x1 + Math.cos(s.angle) * len;
        const y2 = y1 + Math.sin(s.angle) * len;
        ctx.strokeStyle = s.color;
        ctx.globalAlpha = 1 - t;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        return true;
      });
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return html`<canvas ref=${canvasRef} className="click-spark-layer" />`;
}

/**
 * React-Bits inspired Dock: bottom magnifying navigation bar for all 8 islands.
 */
export function Dock({ items, activeIndex, onSelect }) {
  const [hoverIdx, setHoverIdx] = useState(null);

  const getScale = (idx) => {
    if (hoverIdx === null) return 1;
    const dist = Math.abs(hoverIdx - idx);
    if (dist === 0) return 1.26;
    if (dist === 1) return 1.12;
    return 1;
  };

  return html`
    <nav className="dock-wrapper" aria-label="Island navigation dock">
      <div className="dock-bar" onMouseLeave=${() => setHoverIdx(null)}>
        ${items.map((item, idx) => {
          const isActive = idx === activeIndex;
          const scale = getScale(idx);
          return html`
            <button
              key=${item.id}
              type="button"
              className=${`dock-item ${isActive ? 'active' : ''}`}
              style=${{
                '--dock-accent': item.accent,
                transform: `scale(${scale}) translateY(${scale > 1 ? -(scale - 1) * 18 : 0}px)`
              }}
              onMouseEnter=${() => setHoverIdx(idx)}
              onClick=${() => onSelect(idx)}
              aria-label=${`Go to ${item.islandName}`}
            >
              <span className="dock-tooltip">${`${idx + 1}. ${item.dockLabel}`}</span>
              <span style=${{ fontSize: '17px', lineHeight: 1 }}>${item.icon}</span>
            </button>
          `;
        })}
      </div>
    </nav>
  `;
}

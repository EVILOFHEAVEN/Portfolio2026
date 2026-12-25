import React, { useCallback, useEffect, useRef, useState } from 'react';
import htm from 'htm';

const html = htm.bind(React.createElement);

const STORAGE_KEY = 'vertichron_mini_high_score';
const W = 720;
const H = 360;
const RAIL_H = 34;

export function VertichronGame() {
  const canvasRef = useRef(null);
  const stateRef = useRef(null);
  const keysRef = useRef({ left: false, right: false });
  const audioCtxRef = useRef(null);

  const [status, setStatus] = useState('ready'); // ready | playing | over
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    try {
      return Number(localStorage.getItem(STORAGE_KEY) || 0);
    } catch {
      return 0;
    }
  });
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(false);
  mutedRef.current = muted;

  const playTone = useCallback((freq, endFreq, duration = 0.09, type = 'triangle', gainVal = 0.08) => {
    if (mutedRef.current) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), ctx.currentTime + duration);
      gain.gain.setValueAtTime(gainVal, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore audio errors when blocked
    }
  }, []);

  const initGame = useCallback(() => {
    stateRef.current = {
      player: {
        x: 130,
        y: H - RAIL_H - 34,
        w: 26,
        h: 34,
        vy: 0,
        grav: 1, // 1 = down, -1 = up
        grounded: true,
        flipCooldown: 0
      },
      speed: 255,
      distance: 0,
      bonus: 0,
      spawnTimer: 0.7,
      coreTimer: 1.1,
      obstacles: [],
      cores: [],
      particles: [],
      stars: Array.from({ length: 42 }, () => ({
        x: Math.random() * W,
        y: RAIL_H + Math.random() * (H - RAIL_H * 2),
        r: 0.8 + Math.random() * 1.8,
        s: 18 + Math.random() * 48
      }))
    };
    setScore(0);
    setStatus('playing');
  }, []);

  const flipGravity = useCallback(() => {
    if (status !== 'playing') {
      initGame();
      playTone(320, 620, 0.11, 'square', 0.06);
      return;
    }
    const g = stateRef.current;
    if (!g) return;
    const p = g.player;
    p.grav *= -1;
    p.grounded = false;
    p.vy = p.grav * 95;
    playTone(p.grav < 0 ? 340 : 520, p.grav < 0 ? 640 : 280, 0.09, 'triangle', 0.08);

    for (let i = 0; i < 12; i++) {
      g.particles.push({
        x: p.x + p.w / 2,
        y: p.y + p.h / 2,
        vx: (Math.random() - 0.5) * 180,
        vy: (Math.random() - 0.5) * 180,
        life: 0.45,
        color: p.grav < 0 ? '#00bcd4' : '#f44d7a'
      });
    }
  }, [initGame, playTone, status]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        if (!e.repeat) flipGravity();
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        keysRef.current.left = true;
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        keysRef.current.right = true;
      }
    };
    const onKeyUp = (e) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        keysRef.current.left = false;
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        keysRef.current.right = false;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [flipGravity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let last = performance.now();

    const drawScene = (dt) => {
      ctx.clearRect(0, 0, W, H);

      // Deep Vortex sky gradient
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#13162b');
      bg.addColorStop(0.5, '#1e223d');
      bg.addColorStop(1, '#18142c');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const g = stateRef.current;

      // Subtle parallax stars & skyline silhouettes
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      if (g) {
        for (const st of g.stars) {
          if (status === 'playing') {
            st.x -= st.s * dt;
            if (st.x < 0) st.x = W;
          }
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Faint grid lines
      ctx.strokeStyle = 'rgba(0, 188, 212, 0.07)';
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, RAIL_H);
        ctx.lineTo(x, H - RAIL_H);
        ctx.stroke();
      }

      // Ceiling & Floor rails (Vertichron containment style)
      ctx.fillStyle = '#3b2429';
      ctx.fillRect(0, 0, W, RAIL_H);
      ctx.fillRect(0, H - RAIL_H, W, RAIL_H);
      ctx.fillStyle = '#d98c5f';
      ctx.fillRect(0, RAIL_H - 5, W, 5);
      ctx.fillRect(0, H - RAIL_H, W, 5);

      if (!g) {
        // Idle attract preview
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(130, H - RAIL_H - 34, 26, 34);
        ctx.fillStyle = '#fcd34d';
        ctx.fillRect(140, H - RAIL_H - 28, 14, 10);
        return;
      }

      if (status === 'playing') {
        g.speed = Math.min(470, g.speed + dt * 6.5);
        g.distance += g.speed * dt * 0.045;
        const totalScore = Math.floor(g.distance + g.bonus);
        setScore(totalScore);

        // Player horizontal steering
        const p = g.player;
        if (keysRef.current.left) p.x -= 210 * dt;
        if (keysRef.current.right) p.x += 210 * dt;
        p.x = Math.max(28, Math.min(W - 140, p.x));

        // Gravity physics
        p.vy += p.grav * 2150 * dt;
        p.y += p.vy * dt;

        if (p.grav > 0 && p.y + p.h >= H - RAIL_H) {
          p.y = H - RAIL_H - p.h;
          p.vy = 0;
          p.grounded = true;
        } else if (p.grav < 0 && p.y <= RAIL_H) {
          p.y = RAIL_H;
          p.vy = 0;
          p.grounded = true;
        }

        // Spawn obstacles
        g.spawnTimer -= dt;
        if (g.spawnTimer <= 0) {
          const onCeiling = Math.random() < 0.48;
          const kindRoll = Math.random();
          let obs;
          if (kindRoll < 0.45) {
            // Containment crate (like Vertichron screenshot!)
            const size = 40;
            obs = {
              kind: 'crate',
              x: W + 30,
              y: onCeiling ? RAIL_H : H - RAIL_H - size,
              w: size,
              h: size
            };
          } else if (kindRoll < 0.78) {
            // Green anomaly pillar
            const h = 88 + Math.random() * 68;
            obs = {
              kind: 'pillar',
              x: W + 30,
              y: onCeiling ? RAIL_H : H - RAIL_H - h,
              w: 34,
              h
            };
          } else {
            // Crimson anomaly spike bar
            const w = 52;
            const h = 28;
            obs = {
              kind: 'spike',
              x: W + 30,
              y: onCeiling ? RAIL_H : H - RAIL_H - h,
              w,
              h,
              onCeiling
            };
          }
          g.obstacles.push(obs);
          const minGap = Math.max(0.62, 1.32 - (g.speed - 255) / 480);
          g.spawnTimer = minGap + Math.random() * 0.45;
        }

        // Spawn collectible Vortex Cores
        g.coreTimer -= dt;
        if (g.coreTimer <= 0) {
          g.cores.push({
            x: W + 24,
            y: RAIL_H + 36 + Math.random() * (H - RAIL_H * 2 - 72),
            r: 10,
            pulse: 0
          });
          g.coreTimer = 1.2 + Math.random() * 1.1;
        }

        // Update obstacles & collision
        for (let i = g.obstacles.length - 1; i >= 0; i--) {
          const o = g.obstacles[i];
          o.x -= g.speed * dt;
          if (o.x + o.w < -20) {
            g.obstacles.splice(i, 1);
            continue;
          }
          // Slightly forgiving hitbox (4px inset)
          if (
            p.x + 4 < o.x + o.w - 3 &&
            p.x + p.w - 4 > o.x + 3 &&
            p.y + 4 < o.y + o.h - 3 &&
            p.y + p.h - 4 > o.y + 3
          ) {
            playTone(190, 55, 0.28, 'sawtooth', 0.1);
            setStatus('over');
            setHighScore((prev) => {
              const next = Math.max(prev, totalScore);
              try {
                localStorage.setItem(STORAGE_KEY, String(next));
              } catch {}
              return next;
            });
            break;
          }
        }

        // Update cores
        for (let i = g.cores.length - 1; i >= 0; i--) {
          const c = g.cores[i];
          c.x -= g.speed * dt;
          c.pulse += dt * 5;
          if (c.x < -30) {
            g.cores.splice(i, 1);
            continue;
          }
          const dx = p.x + p.w / 2 - c.x;
          const dy = p.y + p.h / 2 - c.y;
          if (dx * dx + dy * dy < (c.r + 16) * (c.r + 16)) {
            g.bonus += 100;
            playTone(580, 960, 0.1, 'sine', 0.09);
            for (let k = 0; k < 10; k++) {
              g.particles.push({
                x: c.x,
                y: c.y,
                vx: (Math.random() - 0.5) * 160,
                vy: (Math.random() - 0.5) * 160,
                life: 0.4,
                color: '#fcd34d'
              });
            }
            g.cores.splice(i, 1);
          }
        }
      }

      // Draw obstacles
      for (const o of g.obstacles) {
        if (o.kind === 'crate') {
          ctx.fillStyle = '#94a3b8';
          ctx.fillRect(o.x, o.y, o.w, o.h);
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2;
          ctx.strokeRect(o.x + 1, o.y + 1, o.w - 2, o.h - 2);
          ctx.fillStyle = '#334155';
          ctx.fillRect(o.x + 7, o.y + 7, o.w - 14, o.h - 14);
          ctx.fillStyle = '#e2e8f0';
          ctx.fillRect(o.x + 11, o.y + 12, 6, 4);
          ctx.fillRect(o.x + o.w - 17, o.y + 12, 6, 4);
        } else if (o.kind === 'pillar') {
          ctx.fillStyle = '#65a30d';
          ctx.fillRect(o.x, o.y, o.w, o.h);
          ctx.strokeStyle = '#bef264';
          ctx.lineWidth = 2;
          ctx.strokeRect(o.x + 1, o.y + 1, o.w - 2, o.h - 2);
        } else {
          ctx.fillStyle = '#f43f5e';
          ctx.beginPath();
          const spikes = 3;
          const sw = o.w / spikes;
          for (let s = 0; s < spikes; s++) {
            const sx = o.x + s * sw;
            if (o.onCeiling) {
              ctx.moveTo(sx, o.y);
              ctx.lineTo(sx + sw / 2, o.y + o.h);
              ctx.lineTo(sx + sw, o.y);
            } else {
              ctx.moveTo(sx, o.y + o.h);
              ctx.lineTo(sx + sw / 2, o.y);
              ctx.lineTo(sx + sw, o.y + o.h);
            }
          }
          ctx.closePath();
          ctx.fill();
        }
      }

      // Draw cores
      for (const c of g.cores) {
        const rad = c.r + Math.sin(c.pulse) * 2;
        ctx.fillStyle = 'rgba(0, 188, 212, 0.26)';
        ctx.beginPath();
        ctx.arc(c.x, c.y, rad + 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#00bcd4';
        ctx.beginPath();
        ctx.arc(c.x, c.y, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fcd34d';
        ctx.beginPath();
        ctx.arc(c.x, c.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw particles
      for (let i = g.particles.length - 1; i >= 0; i--) {
        const pt = g.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.life -= dt;
        if (pt.life <= 0) {
          g.particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, pt.life * 2);
        ctx.fillStyle = pt.color;
        ctx.fillRect(pt.x - 2, pt.y - 2, 4, 4);
        ctx.globalAlpha = 1;
      }

      // Draw Chrono (blue suit + golden visor)
      const p = g.player;
      ctx.save();
      ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
      if (p.grav < 0) ctx.scale(1, -1);
      // Jetpack
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(-p.w / 2 - 4, -8, 6, 16);
      // Body
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h - 4);
      // Visor
      ctx.fillStyle = '#fcd34d';
      ctx.fillRect(-2, -p.h / 2 + 5, 14, 10);
      // Legs
      ctx.fillStyle = '#0369a1';
      ctx.fillRect(-p.w / 2 + 3, p.h / 2 - 6, 8, 6);
      ctx.fillRect(p.w / 2 - 11, p.h / 2 - 6, 8, 6);
      ctx.restore();
    };

    const tick = (now) => {
      const dt = Math.min(0.04, (now - last) / 1000);
      last = now;
      drawScene(dt);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playTone, status]);

  return html`
    <div className="game-shell">
      <div className="game-hud-bar">
        <div className="game-scores">
          <span>HIGH SCORE: <strong>${highScore}</strong></span>
          <span>SCORE: <strong style=${{ color: 'var(--accent-cyan)' }}>${score}</strong></span>
        </div>
        <div style=${{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <button
            type="button"
            className="ghost-btn"
            style=${{ padding: '5px 10px', fontSize: '11.5px' }}
            onClick=${() => setMuted((m) => !m)}
          >
            ${muted ? '🔇 Muted' : '🔊 SFX On'}
          </button>
          <button
            type="button"
            className="ghost-btn"
            style=${{ padding: '5px 10px', fontSize: '11.5px' }}
            onClick=${initGame}
          >
            ↺ Restart
          </button>
        </div>
      </div>

      <div className="game-canvas-wrap" onClick=${flipGravity}>
        <canvas ref=${canvasRef} width=${W} height=${H} className="game-canvas" />
        ${status !== 'playing' &&
        html`
          <div className="game-overlay">
            <div style=${{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-cyan)', marginBottom: '6px' }}>
              ${status === 'over' ? 'ANOMALY IMPACT // RUN ENDED' : 'VERTICHRON // THE VORTEX MINI'}
            </div>
            <div style=${{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, marginBottom: '8px' }}>
              ${status === 'over' ? `Score: ${score}` : 'Gravity-Flip Sci-Fi Runner'}
            </div>
            <p style=${{ fontSize: '12.5px', color: 'var(--text-secondary)', maxWidth: '380px', marginBottom: '14px' }}>
              Press <strong>Space / W / ↑</strong> or <strong>Click</strong> to flip gravity between floor & ceiling. Use <strong>A / D</strong> (or <strong>← / →</strong>) to dodge crates & collect cyan Vortex Cores!
            </p>
            <button type="button" className="magnet-btn" onClick=${(e) => { e.stopPropagation(); initGame(); }}>
              <span>${status === 'over' ? '▶ Play Again' : '▶ Launch Mission'}</span>
            </button>
          </div>
        `}
      </div>

      <div className="game-touch-bar">
        <div style=${{ display: 'flex', gap: '8px' }}>
          <button
            type="button"
            className="ghost-btn"
            onPointerDown=${() => { keysRef.current.left = true; }}
            onPointerUp=${() => { keysRef.current.left = false; }}
            onPointerLeave=${() => { keysRef.current.left = false; }}
          >
            ← Left
          </button>
          <button
            type="button"
            className="ghost-btn"
            onPointerDown=${() => { keysRef.current.right = true; }}
            onPointerUp=${() => { keysRef.current.right = false; }}
            onPointerLeave=${() => { keysRef.current.right = false; }}
          >
            Right →
          </button>
        </div>
        <button type="button" className="magnet-btn" style=${{ padding: '9px 18px' }} onClick=${flipGravity}>
          ⇅ Flip Gravity
        </button>
      </div>
    </div>
  `;
}

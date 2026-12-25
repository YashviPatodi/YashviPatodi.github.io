import {useEffect, useRef} from 'react';
import {levels} from './music.js';
import {calm} from './projects.js';

const listeners = new Set(); let id = 0;
/** One clock for everything that moves to the music. */
function beat(fn) {
  listeners.add(fn); if (!id) { const go = t => { id = requestAnimationFrame(go); for (const f of listeners) f(t); }; id = requestAnimationFrame(go); }
  return () => { listeners.delete(fn); if (!listeners.size) { cancelAnimationFrame(id); id = 0; } };
}

/** The sound wave along the top of the controls. It draws the real soundtrack, muted or not. */
export function Wave() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, g = c.getContext('2d'); let was = [];
    const draw = () => {
      const w = c.clientWidth, h = c.clientHeight, r = Math.min(2, devicePixelRatio); if (c.width !== w * r | 0 || c.height !== h * r | 0) { c.width = w * r; c.height = h * r; }
      const n = Math.max(24, Math.floor(w / 11)), half = Math.ceil(n / 2), now = calm.matches ? null : levels(half);
      g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h); g.fillStyle = getComputedStyle(c).color;
      for (let i = 0; i < n; i++) {
        const k = i < half ? half - 1 - i : i - half, want = now ? now[k] || 0 : 0; was[i] = (was[i] || 0) + (want - (was[i] || 0)) * .35;
        const y = 2 + was[i] * (h - 2); g.fillRect(i * w / n + 2, h - y, w / n - 4, y);
      }
    };
    if (calm.matches) { draw(); return; }
    return beat(draw);
  }, []);
  return <canvas ref={ref} className="wave" aria-hidden="true" />;
}

/** Letters that stretch and squeeze, by themselves in silence and with the soundtrack when there is one. */
export function Stretch({children}) {
  const ref = useRef(null);
  useEffect(() => {
    if (calm.matches) return;
    const all = [...ref.current.children], w = all.map(() => 100);
    return beat(t => {
      const now = levels(all.length);
      all.forEach((el, i) => { const want = 100 + 42 * Math.sin(t / 900 - i * .75) + (now ? (now[i] - .35) * 40 : 0); w[i] += (Math.max(50, Math.min(150, want)) - w[i]) * .12; el.style.fontStretch = w[i].toFixed(1) + '%'; });
    });
  }, []);
  return <><span className="sr">{children}</span><span className="stretch" ref={ref} aria-hidden="true">{[...children].map((c, i) => <span key={i} className={c === ' ' ? 'gap' : undefined}>{c === ' ' ? '\u00a0' : c}</span>)}</span></>;
}

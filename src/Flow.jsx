import {useEffect, useRef, useState} from 'react';
import {Cover, Disc} from './Cover.jsx';
import {PROJECTS, calm} from './projects.js';

const N = PROJECTS.length;
const wrap = o => ((o % N) + N + N / 2) % N - N / 2;

/** The covers, fanned out. Drag or swipe to flick through them; click one to play it. */
export default function Flow({onPlay}) {
  const [at, setAt] = useState(0), [held, setHeld] = useState(false), hand = useRef(null), box = useRef(null), hover = useRef(false), dragged = useRef(false);
  useEffect(() => {
    if (calm.matches) return;
    const id = setInterval(() => { if (!hand.current && !hover.current && !document.hidden) setAt(a => Math.round(a) + 1); }, 2800);
    return () => clearInterval(id);
  }, []);
  const step = () => box.current.querySelector('.sleeve').offsetWidth * .72;
  const down = e => { if (e.button) return; hand.current = {id: e.pointerId, x: e.clientX, at, last: e.clientX, speed: 0}; dragged.current = false; };
  const move = e => {
    const h = hand.current; if (!h || h.id !== e.pointerId) return;
    if (!dragged.current) { if (Math.abs(e.clientX - h.x) < 6) return; dragged.current = true; setHeld(true); box.current.setPointerCapture(h.id); }
    h.speed = h.speed * .6 + (e.clientX - h.last) * .4; h.last = e.clientX; setAt(h.at - (e.clientX - h.x) / step());
  };
  const up = e => { const h = hand.current; if (!h || h.id !== e.pointerId) return; hand.current = null; setHeld(false); if (dragged.current) setAt(a => Math.round(a - h.speed / 14)); };
  const front = PROJECTS[((Math.round(at) % N) + N) % N];
  return (
    <div className={`flow ${held ? 'held' : ''}`}>
      <div className="fan" ref={box} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onPointerEnter={e => { hover.current = e.pointerType === 'mouse'; }} onPointerLeave={() => { hover.current = false; }}>
        {PROJECTS.map((p, i) => {
          const o = wrap(i - at), far = Math.abs(o), turn = Math.max(-1, Math.min(1, o));
          return (
            <button key={p.id} className={`sleeve ${p === front ? 'front' : ''}`} data-cover={p.id} tabIndex={-1} aria-hidden="true" draggable="false"
              style={{transform: `translateX(${o * 58 + turn * 34}%) translateZ(${-Math.min(far, 1) * 170 - far * 30}px) rotateY(${-turn * 52}deg)`, zIndex: 20 - Math.round(far * 2), opacity: far > 3.2 ? 0 : 1, visibility: far > 3.6 ? 'hidden' : 'visible'}}
              onClick={() => { if (!dragged.current) onPlay(p); dragged.current = false; }}>
              <Disc p={p} /><Cover p={p} />
            </button>);
        })}
      </div>
      <p className="caption" key={front.id}><strong>{front.title}</strong><span>{front.line}</span></p>
    </div>
  );
}

import {useEffect, useRef, useState} from 'react';
import {Link} from '@astryxdesign/core/Link';
import {Cover, Disc, Icon} from './Cover.jsx';
import {LIVE, calm, linkProps} from './projects.js';

/** Glides a page down to its end, waits, returns to the top and goes again. Returns a stop function. */
function glide(page, isHeld) {
  let id, y = null, before = performance.now(), wait = before + 1900, home = false;
  const go = t => {
    id = requestAnimationFrame(go); const dt = Math.min(50, t - before); before = t;
    if (isHeld()) { y = null; home = false; wait = Math.max(wait, t + 700); return; }
    if (t < wait) return;
    const end = page.scrollHeight - page.clientHeight; if (end < 4) return;
    if (y === null) y = page.scrollTop;
    y = home ? y - Math.max(y * .006, .5) * dt : y + Math.min(1, .15 + (t - wait) / 900) * page.clientHeight * dt / 9500;
    if (!home && y >= end) { y = end; home = true; wait = t + 2200; }
    if (home && y <= 0) { y = 0; home = false; wait = t + 1600; }
    page.scrollTo({top: y, behavior: 'instant'});
  };
  id = requestAnimationFrame(go); return () => cancelAnimationFrame(id);
}

/** Notices the visitor's hands: the page waits while they move or scroll, and is theirs for good once they click or type in it. */
function attend(target) {
  let until = 0; const hands = {used: false, busy: () => performance.now() < until}, off = new AbortController(), on = {passive: true, capture: true, signal: off.signal};
  const rest = ms => () => { until = Math.max(until, performance.now() + ms); };
  target.addEventListener('mousemove', e => { if (e.movementX || e.movementY) rest(1200)(); }, on);
  for (const e of ['wheel', 'touchmove']) target.addEventListener(e, rest(3000), on);
  for (const e of ['click', 'keydown', 'input']) target.addEventListener(e, () => { hands.used = true; rest(3000)(); }, on);
  hands.off = () => off.abort(); return hands;
}

/** The website itself, scrolling by. It is the real one when the portfolio is hosted next to it, a full-length picture elsewhere. */
function Site({p, playing}) {
  const box = useRef(null), roll = useRef(null), frame = useRef(null), on = useRef(playing);
  const [fit, setFit] = useState(null), [ready, setReady] = useState(false);
  on.current = playing;
  useEffect(() => {
    const size = () => { const {clientWidth: w, clientHeight: h} = box.current, small = w < 600, real = small ? 390 : 1280; setFit({small, style: {width: real, height: h * real / w, transform: `scale(${w / real})`}}); };
    size(); const seen = new ResizeObserver(size); seen.observe(box.current); return () => seen.disconnect();
  }, []);
  useEffect(() => {
    if (calm.matches || ready) return;
    const hands = attend(roll.current), stop = glide(roll.current, () => hands.busy() || !on.current);
    return () => { stop(); hands.off(); };
  }, [ready]);
  const loaded = () => {
    setReady(true); if (calm.matches) return;
    const w = frame.current.contentWindow, hands = attend(w);
    frame.current.stop?.(); frame.current.stop = glide(w.document.scrollingElement, () => hands.busy() || hands.used || !on.current);
  };
  useEffect(() => { const f = frame; return () => f.current?.stop?.(); }, []);
  const src = fit && `./img/${p.id}${fit.small ? '-m' : ''}.jpg`;
  return (
    <div className="site" ref={box}>
      <div className="roll" ref={roll} hidden={ready} tabIndex={ready ? undefined : 0} role="region" aria-label={`${p.name}, the whole page`}>
        {src && <a {...linkProps(p)} tabIndex={-1} aria-label={`Open the ${p.name} website`}><img src={src} alt={`The ${p.name} website`} /></a>}
      </div>
      {LIVE && fit && <iframe ref={frame} src={new URL(p.url).pathname} title={`${p.name}, running live`} style={{...fit.style, visibility: ready ? 'visible' : 'hidden'}} onLoad={loaded} />}
    </div>
  );
}

export default function Screen({p, playing, onEject}) {
  return (
    <div className="screen">
      <div className="strip">
        <button className="eject" onClick={onEject}><Icon name="eject" />Eject</button>
        <span className="where">{p.name}</span>
        <Link className="cta open" {...linkProps(p)} color="inherit" isStandalone>Open the website</Link>
      </div>
      <div className="view">
        <div className="slate" aria-hidden="true"><div className="big"><Disc p={p} /><Cover p={p} /></div><strong>{p.title}</strong></div>
        <Site p={p} playing={playing} />
      </div>
    </div>
  );
}

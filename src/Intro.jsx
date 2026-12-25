import {useEffect, useRef, useState} from 'react';
import {Link} from '@astryxdesign/core/Link';
import {LINKEDIN, calm} from './projects.js';

const KEY = 'met-yashvi';
/** True once this visitor has been through the introduction. */
export const met = () => { try { return !!localStorage.getItem(KEY); } catch { return false; } };

/** The first thing a new visitor sees. `titled` plays the opening title before the page; a click or a key moves past it. */
export default function Intro({titled, onLeave, onDone}) {
  const [title, setTitle] = useState(titled && !calm.matches), [leaving, setLeaving] = useState(false), box = useRef(null);
  const leave = () => { try { localStorage.setItem(KEY, '1'); } catch { /* Private window: they will simply meet again. */ } onLeave(); setLeaving(true); };

  useEffect(() => { box.current.focus({preventScroll: true}); }, [title]);
  useEffect(() => { if (title) { const t = setTimeout(() => setTitle(false), 2300); return () => clearTimeout(t); } }, [title]);
  useEffect(() => { if (leaving) { const t = setTimeout(onDone, calm.matches ? 0 : 560); return () => clearTimeout(t); } }, [leaving]);

  return (
    <div className={`intro ${leaving ? 'leaving' : ''}`} role="dialog" aria-modal="true" aria-label="About Yashvi Patodi" tabIndex={-1} ref={box} onClick={title ? () => setTitle(false) : undefined} onKeyDown={e => { if (title ? ['Escape', 'Enter', ' '].includes(e.key) : e.key === 'Escape') { e.preventDefault(); if (title) setTitle(false); else leave(); } }}>
      {titled && !calm.matches && <div className="title" aria-hidden={!title}><p>You’re watching<strong>Yashvi Patodi</strong></p></div>}
      {!title && (
        <div className={`about ${titled ? 'opens' : ''}`}>
          <p className="name">Yashvi Patodi, AI/ML engineer</p>
          <h1><span>I teach computers</span> <span>to pay attention.</span></h1>
          <p className="say">This album is eight small experiments in noticing: what people meant, what changed quietly, what everyone else scrolled past. They’re all live, so go ahead and press things.</p>
          <div className="foot">
            <p><b>Learned on the job</b>LunarTree, IIM Indore</p>
            <p><b>Always in the bag</b>Python, PyTorch, RAG, MCP, FastAPI, React</p>
            <div className="act"><button className="go" onClick={leave}>Play the album</button><Link className="more" href={LINKEDIN} target="_blank" rel="noopener" color="inherit" isStandalone>LinkedIn</Link></div>
          </div>
        </div>)}
    </div>
  );
}

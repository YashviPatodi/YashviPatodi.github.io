import {useEffect, useRef, useState} from 'react';
import {Link} from '@astryxdesign/core/Link';
import {Bars, Cover, Disc, Icon} from './Cover.jsx';
import Intro from './Intro.jsx';
import Notes from './Notes.jsx';
import Stage from './Stage.jsx';
import {Wave} from './Wave.jsx';
import {music, ready, readyAll, wake} from './music.js';
import {LINKEDIN, RESUME, LOBBY, PROJECTS, calm} from './projects.js';

const QUIET = 'no-music';
const quiet = () => { try { return !!localStorage.getItem(QUIET); } catch { return false; } };

// The album always opens from its top: a refresh would otherwise bring back the old place on the page, out of sight behind the introduction.
history.scrollRestoration = 'manual';
const toTop = () => { if (location.hash) history.replaceState(null, '', location.pathname + location.search); scrollTo({top: 0, behavior: 'instant'}); };

export default function App() {
  const [now, setNow] = useState(null), [playing, setPlaying] = useState(false), [wanted, setWanted] = useState(() => !quiet()), [awake, setAwake] = useState(false), [intro, setIntro] = useState('first');
  const sound = wanted && awake, top = useRef(null), running = now ? playing : sound, look = now || LOBBY;
  useEffect(() => { music({song: now?.id || 'lobby', running, sound}); }, [now, running, sound]);

  // The home song starts as soon as the browser allows sound: at once if it can, otherwise on the visitor's first click.
  const hello = () => wake(() => setAwake(true));
  useEffect(() => {
    if (intro || awake || !wanted) return;
    const first = e => { if (!e.target.closest?.('.sound')) hello(); };
    hello(); addEventListener('pointerup', first); addEventListener('click', first);
    return () => { removeEventListener('pointerup', first); removeEventListener('click', first); };
  }, [intro, awake, wanted]);
  // Songs load ahead: the home song during the introduction, a project's when someone reaches for it.
  useEffect(() => { if (wanted) { ready('lobby'); readyAll(['lobby', ...PROJECTS.map(p => p.id)]); } }, []);
  const reach = e => { const id = wanted && (e.target.closest?.('[data-id]')?.dataset.id || (e.target.closest?.('.fan') && document.querySelector('.front')?.dataset.cover)); if (id) ready(id); };

  const setSound = on => {
    try { if (on) localStorage.removeItem(QUIET); else localStorage.setItem(QUIET, '1'); } catch { /* Private window: the choice lasts for this visit. */ }
    setWanted(on); if (on) hello();
  };

  const was = useRef(intro);
  useEffect(() => {
    document.documentElement.classList.toggle('meeting', !!intro);
    if (was.current && !intro) top.current.focus({preventScroll: true});
    was.current = intro;
  }, [intro]);

  const play = p => {
    setNow(p); setPlaying(true);
    const box = top.current.querySelector('.stage').getBoundingClientRect();
    if (box.top < 0 || box.top > innerHeight * .4) scrollTo({top: 0, behavior: calm.matches ? 'auto' : 'smooth'});
  };
  const skip = by => play(PROJECTS[((now ? PROJECTS.indexOf(now) : by > 0 ? -1 : 0) + by + PROJECTS.length) % PROJECTS.length]);
  const toggle = () => now ? setPlaying(!playing) : play(PROJECTS[0]);

  return (<>
    {intro && <Intro titled={intro === 'first'} onLeave={() => { toTop(); if (wanted) hello(); }} onDone={() => setIntro(null)} />}
    <div inert={!!intro} onPointerOver={reach} onFocus={reach} className={`app ${running ? 'running' : ''} ${sound ? 'loud' : ''}`} style={{'--room': look.room, '--ink': look.ink}}>
      <main>
        <section className="player" ref={top} tabIndex={-1} aria-label="The album">
          <div className="grooves" aria-hidden="true" />
          <header>
            <span className={now ? 'name' : 'name home'}>Yashvi Patodi</span>
            <nav aria-label="Main"><button className="again" onClick={() => setIntro('again')}>About</button><Link href="#notes" color="inherit" isStandalone>Track notes</Link><Link href="#experience" color="inherit" isStandalone>Experience</Link><Link href={RESUME} target="_blank" rel="noopener" color="inherit" isStandalone>Resume</Link><Link href={LINKEDIN} target="_blank" rel="noopener" color="inherit" isStandalone>LinkedIn</Link></nav>
          </header>
          <h2 className="lab"><Icon name="tracks" />Tracklist</h2>
          <ol className="list" aria-label="Tracks">{PROJECTS.map((p, i) => (
            <li key={p.id}><button data-id={p.id} aria-current={now === p || undefined} onClick={() => play(p)} aria-label={`Play ${p.title}, ${p.name}`}>
              <span className="no">{now === p ? <Bars /> : <><b>{i + 1}</b><Icon name="play" /></>}</span><Cover p={p} /><span className="t"><strong>{p.title}</strong><span>{p.name}</span></span>
            </button></li>))}
          </ol>
          <Stage now={now} playing={playing} onPlay={play} onEject={() => setNow(null)} />
        </section>
        <Notes />
      </main>
      <aside className="dock" aria-label="Player controls">
        <Wave />
        <div className="what" aria-live="polite"><Disc p={now} />{now ? <span><strong>{now.title}</strong><span>{now.line}</span></span> : <span><strong>{sound ? 'Warming up' : 'Nothing playing'}</strong><span>Pick a track. Any track.</span></span>}</div>
        <div className="keys">
          <button onClick={() => skip(-1)} aria-label="Previous track"><Icon name="prev" /></button>
          <button className="main" onClick={toggle} aria-label={now && playing ? 'Pause' : 'Play'}><Icon name={now && playing ? 'pause' : 'play'} /></button>
          <button onClick={() => skip(1)} aria-label="Next track"><Icon name="next" /></button>
        </div>
        <div className="side">
          <button className={`sound ${now && !sound ? 'nudge' : ''}`} aria-pressed={sound} aria-label={sound ? 'Mute the music' : 'Turn on the music'} onClick={() => setSound(!sound)}>
            <Icon name="phones" /><span><strong>{sound ? 'Music on' : 'Music off'}</strong><span>{sound ? 'Tap to mute' : 'Headphones on? Tap to play'}</span></span>{sound && <Bars />}
          </button>
        </div>
      </aside>
    </div>
  </>);
}

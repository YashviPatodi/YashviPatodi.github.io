// One recording per project, plus `lobby` for the home page. Sources and licence: MUSIC.md.
const early = new Map(); // Files fetched ahead of time, until they are played.
const download = id => fetch(`./songs/${id}.mp3`, {priority: 'high'}).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); });
/** Fetches a song before it is needed, so it starts at once. */
export function ready(id) {
  if (early.has(id) || shelf.has(id)) return early.get(id);
  const file = download(id); file.catch(() => early.delete(id)); early.set(id, file); return file;
}
/** Fetches the rest one at a time. Phones and data savers are left alone: they fetch a song when it is picked. */
export async function readyAll(ids) {
  if (navigator.connection?.saveData || !matchMedia('(hover: hover)').matches) return;
  for (const id of ids) try { await ready(id); } catch { return; }
}
const load = id => { const file = early.get(id) || download(id); early.delete(id); return file.then(b => ctx.decodeAudioData(b)); };

const FAINT = .24; // Background music, not a concert.
let ctx, mix, meter, master, now = null, wanted = {song: null, running: false, sound: false}, data;
const shelf = new Map(); // The last few recordings, so going back to a track is instant.

function open() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return false;
  ctx = new Audio(); mix = ctx.createGain(); meter = ctx.createAnalyser(); master = ctx.createGain();
  // The meter sits before the mute, so the wave on the page still dances when the sound is off.
  meter.fftSize = 512; meter.smoothingTimeConstant = .78; master.gain.value = 0; data = new Uint8Array(meter.frequencyBinCount);
  mix.connect(meter); mix.connect(master).connect(ctx.destination);
  document.addEventListener('visibilitychange', rest);
  return true;
}
/** Stops the clock when paused or out of sight, just after the sound has faded. */
const rest = () => { if (wanted.running && !document.hidden) ctx.resume(); else setTimeout(() => { if (!wanted.running || document.hidden) ctx.suspend(); }, 250); };

function fetchSong(id) {
  if (!shelf.has(id)) { const take = load(id); take.catch(() => shelf.delete(id)); shelf.set(id, take); if (shelf.size > 3) shelf.delete(shelf.keys().next().value); }
  return shelf.get(id);
}
function stopOld() {
  if (!now) return; const {out, src} = now; now = null;
  out.gain.setTargetAtTime(0, ctx.currentTime, .25); setTimeout(() => { src?.stop(); out.disconnect(); }, 1800);
}

/** Asks the browser for sound and calls `then` once it agrees. Most refuse until the visitor's first click, so ask again on each one. */
export function wake(then) { if (ctx || open()) ctx.resume().then(then, () => {}); }

/** Sets what should be playing. Nothing is heard until `wake` has succeeded. */
export function music(want) {
  wanted = want;
  if (!ctx && (!want.running || !open())) return;
  if (want.running && now?.id !== want.song) {
    stopOld();
    const me = now = {id: want.song, out: ctx.createGain(), src: null}; me.out.connect(mix);
    fetchSong(want.song).then(buffer => {
      if (now !== me) return;
      const t = ctx.currentTime; me.src = ctx.createBufferSource(); me.src.buffer = buffer; me.src.loop = true; me.src.connect(me.out);
      me.out.gain.setValueAtTime(0, t); me.out.gain.linearRampToValueAtTime(1, t + .5); me.src.start(t + .03);
    }, () => { if (now === me) now = null; });
  }
  master.gain.setTargetAtTime(want.sound && want.running ? FAINT : 0, ctx.currentTime, want.running ? .15 : .05);
  rest();
}

/** Loudness from 0 to 1 at `count` points from low notes to high ones. Null when nothing is playing. */
export function levels(count) {
  if (!ctx || ctx.state !== 'running' || !now?.src) return null;
  meter.getByteFrequencyData(data);
  return Array.from({length: count}, (_, i) => data[Math.min(data.length - 1, Math.floor(1 + 90 * (i / count) ** 1.7))] / 255);
}

import {ART} from './art.js';

export const Cover = ({p}) => <svg className="cover" viewBox="0 0 100 100" aria-hidden="true" style={{background: p.bg}} dangerouslySetInnerHTML={{__html: ART[p.id]}} />;

/** The record, with the cover art as its label. */
export const Disc = ({p}) => <span className="disc" aria-hidden="true">{p && <Cover p={p} />}</span>;

const ICONS = {
  play: 'M7 4l14 8-14 8z', pause: 'M6 4h4.5v16H6zM13.5 4H18v16h-4.5z', prev: 'M5 5h2.6v14H5zM20 5v14L9 12z', next: 'M16.4 5H19v14h-2.6zM4 5l11 7-11 7z',
  eject: 'M12 4l8 10H4zM4 17h16v3H4z',
  phones: 'M12 3a9 9 0 0 0-9 9v6a3 3 0 0 0 3 3h2v-8H5v-1a7 7 0 0 1 14 0v1h-3v8h2a3 3 0 0 0 3-3v-6a9 9 0 0 0-9-9z',
  tracks: 'M3 5h11v2.2H3zM3 10.9h11v2.2H3zM3 16.8h7V19H3zM18 5v10.2a3 3 0 1 0 2 2.8V8.2h2V5z',
};
export const Icon = ({name}) => <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[name]} fill="currentColor" /></svg>;
export const Bars = () => <span className="bars" aria-hidden="true"><i /><i /><i /><i /></span>;

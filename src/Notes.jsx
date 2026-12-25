import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {Text} from '@astryxdesign/core/Text';
import {Cover, Disc} from './Cover.jsx';
import {LINKEDIN, PROJECTS, linkProps} from './projects.js';

const QUESTIONS = [
  ['So, what do you do?', 'I’m an AI/ML engineer. I look for small daily annoyances and give them more engineering than they were expecting.'],
  ['And all this?', 'Eight of those annoyances, each now a website you can poke at. I promise there is no slide deck.'],
  ['Why is it a music player?', 'Because “please see my list of links” has never made anyone put their headphones on.'],
  ['What about after work?', 'Photos, videos and long opinions about lighting. Also badminton, where the lighting is terrible and I go anyway.'],
];
const SIDES = [
  ['Side A, weekdays', 'Asks a computer the same thing nine different ways.', 'Eight of those conversations went well enough to become websites. The ninth way is usually the one that works.'],
  ['Side B, weekends', 'Asks a friend to stand slightly to the left.', 'Photography, videography, cinematography. Different equipment, same habit: keep adjusting until it finally looks like what was in my head.'],
];

export default () => (
  <>
    <section id="notes" className="notes">
      <Heading level={2} type="display-2" color="inherit">Track notes</Heading>
      <div className="tracks">{PROJECTS.map(p => (
        <Link key={p.id} {...linkProps(p)} color="inherit" display="block"><span className="note">
          <span className="pair"><Disc p={p} /><Cover p={p} /></span>
          <span className="words"><strong>{p.title}</strong><em>{p.name}</em><span>{p.plain}</span><u>Open the website</u></span></span>
        </Link>))}
      </div>
    </section>
    <div className="extras">
      <section className="faq" aria-label="Questions"><dl>{QUESTIONS.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl></section>
      <section className="sides" aria-label="Two sides of Yashvi">{SIDES.map(([side, title, text]) => <article key={side}><p>{side}</p><h2>{title}</h2><p>{text}</p></article>)}</section>
    </div>
    <section className="requests">
      <Heading level={2} type="display-1" color="inherit">Now taking requests.</Heading>
      <Text as="p" display="block" type="large" color="inherit">Hiring, collaborating, or simply have excellent taste? All three get a reply.</Text>
      <Link className="cta" href={LINKEDIN} target="_blank" rel="noopener" color="inherit" isStandalone>Message Yashvi on LinkedIn</Link>
    </section>
  </>
);

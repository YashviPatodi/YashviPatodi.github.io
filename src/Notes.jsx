import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {Text} from '@astryxdesign/core/Text';
import {Cover, Disc} from './Cover.jsx';
import {LINKEDIN, PROJECTS, RESUME, linkProps} from './projects.js';

const QUESTIONS = [
  ['So, what do you do?', 'I’m an AI/ML engineer. I look for small daily annoyances and give them more engineering than they were expecting.'],
  ['And all this?', 'Eight of those annoyances, each now a website you can poke at. I promise there is no slide deck.'],
  ['Why is it a music player?', 'Because “please see my list of links” has never made anyone put their headphones on.'],
  ['What about after work?', 'Photos, videos and badminton. Either a shutter or a shuttle. Basically, I spend my free time trying to get a good shot.'],
];
const FEATURED = [
  ['LunarTree', 'AI Engineer Intern', 'A biotech research platform. Built the MCP server its AI agents rely on, a system to test them, and secure data integrations.', 'Bangalore', '2026'],
  ['BharatGen', 'Research Intern, IIM Indore', 'India’s first government-supported multimodal AI project, under the Department of Science and Technology. Designed a new Transformer model for long-range forecasting.', 'Indore', '2025'],
  ['NMIMS', 'Computer Science Engineering', 'Graduating in 2027\nCGPA 9.67', 'Indore', 'B.Tech'],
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
    <section id="experience" className="featured">
      <div>
        <Heading level={2} type="display-2" color="inherit">Also featured on</Heading>
        <ul>{FEATURED.map(([place, role, text, city, stub]) => <li key={place}><h3>{place}</h3><b>{role}</b><p>{text}</p><div className="stub"><span>{city}</span><strong>{stub}</strong></div></li>)}</ul>
        <div className="kit"><p><b>Instruments</b>Python, PyTorch, RAG, MCP, FastAPI, PostgreSQL, Docker</p><Link className="cta" href={RESUME} target="_blank" rel="noopener" color="inherit" isStandalone>Resume</Link></div>
      </div>
    </section>
    <div className="extras">
      <section className="faq" aria-label="Questions"><dl>{QUESTIONS.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl></section>
    </div>
    <section className="requests">
      <Heading level={2} type="display-1" color="inherit">Now taking requests.</Heading>
      <Text as="p" display="block" type="large" color="inherit">Hiring, collaborating, or simply have excellent taste? All three get a reply.</Text>
      <Link className="cta" href={LINKEDIN} target="_blank" rel="noopener" color="inherit" isStandalone>Message Yashvi on LinkedIn</Link> <Link className="cta plain" href={RESUME} target="_blank" rel="noopener" color="inherit" isStandalone>Resume</Link>
    </section>
  </>
);

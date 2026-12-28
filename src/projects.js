const site = repo => `https://yashvipatodi.github.io/${repo}/`;
const DARK = '#241300', LIGHT = '#ffffff';

/** `bg` is the cover, `room` the colour the whole page turns while the track is on, `ink` the text on it. */
export const PROJECTS = [
  {id: 'fraud', title: 'The Careful Thief', bg: '#123b57', room: '#0f3350', ink: LIGHT, name: 'Fraud Detection', url: site('Fraud_detection'),
    line: 'Can you sneak a payment past it?',
    plain: 'Checks mobile-money payments for fraud before they go through, and explains why it stopped one.'},
  {id: 'rbi', title: 'Ten Thousand Circulars', bg: '#d99a1c', room: '#e0a32a', ink: DARK, name: 'RBI Pit-Stop', url: site('rbi-pitstop'),
    line: 'Which banking rule applied, and when?',
    plain: 'Tells you whether an Indian banking circular is still valid, and what was in force on any date.'},
  {id: 'recovery', title: 'The Control Arm', bg: '#0b6b63', room: '#0a5c55', ink: LIGHT, name: 'Recovery Desk', url: site('recovery-desk'),
    line: 'Who is worth chasing?',
    plain: 'An agent that decides which failed payments deserve a reminder, and leaves everyone else in peace.'},
  {id: 'search', title: 'One Question', bg: '#35256e', room: '#35256e', ink: LIGHT, name: 'Cross-Modal Search', url: site('Cross-Modal-Semantic-Search'),
    line: 'Ask once. Search everything.',
    plain: 'One question searches PDFs, pictures, recordings, videos and text together. Try it on the Moon landing.'},
  {id: 'hinglish', title: 'Nau Hazaar Rupe', bg: '#d4551b', room: '#b0410d', ink: LIGHT, name: 'Hinglish Entity Bench', url: site('hinglish-entity-bench'),
    line: 'Did it hear the price?',
    plain: 'Tests whether speech recognition catches the words that matter when Indians shop or pay by voice.'},
  {id: 'quant', title: 'The Promise', bg: '#1a1a22', room: '#262833', ink: LIGHT, name: 'QuantCore', url: site('QuantCore-Portfolio-Optimizer'),
    line: 'Perfect on paper. And after that?',
    plain: 'A portfolio optimizer that shows what it promised next to what it delivered.'},
  {id: 'trader', title: 'Trader Fourteen', bg: '#a5194f', room: '#8f1443', ink: LIGHT, name: 'Trader Sentiment', url: site('Trader-Sentiment-Analysis'),
    line: 'Does fear really pay?',
    plain: 'Do crypto traders earn more when the market is afraid? Leave traders out and watch the answer change.'},
  {id: 'snap', title: 'What’s in the Dish', bg: '#e0a51f', room: '#f0b93a', ink: DARK, name: 'Snap2Recipe', url: site('Snap2Recipe'),
    line: 'One photo in, one recipe out.',
    plain: 'Photograph a dish, get the recipe, and swap out whatever you do not eat.'},
];
export const LOBBY = {room: '#1c2170', ink: LIGHT};
export const RESUME = './Yashvi_Patodi_Resume.pdf';
export const LINKEDIN = 'https://www.linkedin.com/in/yashvipatodi/';

/** Next to the project websites, on the same address, the screen runs the real ones and can scroll them. Browsers forbid that anywhere else, so other places get a full-length picture. */
export const LIVE = window.self === window.top && location.hostname === new URL(PROJECTS[0].url).hostname;
export const linkProps = p => ({href: p.url, target: '_blank', rel: 'noopener'});
export const calm = matchMedia('(prefers-reduced-motion: reduce)');

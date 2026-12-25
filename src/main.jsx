import {createRoot} from 'react-dom/client';
import {Theme} from '@astryxdesign/core/theme';
import {InternationalizationProvider} from '@astryxdesign/core/i18n';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@fontsource-variable/anybody/wdth.css';
import '@fontsource-variable/figtree/index.css';
import {playerTheme} from './theme/player.js';
import './theme/player.css';
import './styles.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <InternationalizationProvider locale="en-GB">
    <Theme theme={playerTheme} mode="dark"><App /></Theme>
  </InternationalizationProvider>,
);

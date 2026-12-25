import {defineTheme} from '@astryxdesign/core/theme';
import {themePalette} from '@astryxdesign/core/palette';

export const colorModes = ['light', 'dark'];

/** One flat colour at a time. The page takes the colour of whichever track is on; text follows --ink. */
export const playerTheme = defineTheme({
  name: 'player',
  palette: themePalette({
    accent: '#ff7a5c', neutral: '#5b5f8a', danger: '#b3261e', warning: '#8a5200', success: '#1d6f3c',
    recipe: 'astryx-oklch-v2',
  }),
  typography: {
    scale: {base: 17, ratio: 1.25},
    body: {family: 'Figtree Variable', fallbacks: 'system-ui, sans-serif'},
    heading: {family: 'Anybody Variable', fallbacks: 'Arial Black, sans-serif', weight: '800'},
    code: {family: 'ui-monospace', fallbacks: 'monospace'},
  },
  radius: {base: 4, multiplier: 1},
});

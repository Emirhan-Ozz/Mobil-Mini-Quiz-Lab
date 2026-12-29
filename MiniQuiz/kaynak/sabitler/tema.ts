import { Platform } from 'react-native';

export const colors = {
  bgTop: '#020817',
  bgMid: '#06173A',
  bgBottom: '#0A2257',
  panel: 'rgba(8, 32, 78, 0.78)',
  panelStrong: 'rgba(12, 44, 104, 0.92)',
  cyan: '#22D3EE',
  cyanSoft: 'rgba(34, 211, 238, 0.25)',
  blue: '#3B82F6',
  green: '#2EF2A0',
  greenSoft: 'rgba(46, 242, 160, 0.18)',
  pink: '#FF3D7F',
  pinkSoft: 'rgba(255, 61, 127, 0.18)',
  amber: '#FBBF24',
  text: '#E0F2FE',
  textMuted: '#7FA6CF',
  track: 'rgba(125, 166, 207, 0.18)',
} as const;

export const fonts = {
  mono: Platform.select({ android: 'monospace', ios: 'Menlo', default: 'monospace' }),
} as const;

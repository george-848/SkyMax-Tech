export type ThemeId = 'cobalt-slate' | 'nordic-daylight' | 'graphite-amber' | 'alabaster-teal';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  mode: 'Dark' | 'Light';
  description: string;
  swatches: [string, string, string];
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'cobalt-slate',
    name: 'Console Dark',
    mode: 'Dark',
    description: 'Deep navy console #121a2d with cobalt blue & mint emerald',
    swatches: ['#121a2d', '#6487ed', '#34d399'],
  },
  {
    id: 'nordic-daylight',
    name: 'Console Light',
    mode: 'Light',
    description: 'Crisp slate #f3f4f6 & white cards with royal cobalt #3454d1',
    swatches: ['#f3f4f6', '#ffffff', '#3454d1'],
  },
  {
    id: 'graphite-amber',
    name: 'Graphite Amber',
    mode: 'Dark',
    description: 'Carbon charcoal paired with precision amber gold',
    swatches: ['#09090B', '#18181B', '#FAB338'],
  },
  {
    id: 'alabaster-teal',
    name: 'Alabaster Teal',
    mode: 'Light',
    description: 'Clean mineral off-white with deep ocean teal',
    swatches: ['#F8FAFC', '#EFF4F6', '#0F766E'],
  },
];

export const DEFAULT_THEME: ThemeId = 'cobalt-slate';

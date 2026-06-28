export type Tone = 'NATURAL' | 'ASH' | 'GOLD' | 'COPPER' | 'RED' | 'VIOLET';
export type LanguageCode = 'en' | 'ar' | 'it' | 'ru';

export interface ColorEntry {
  code: string;
  level: number;
  tone: Tone;
  family: string;
  names: {
    en: string;
    ar: string;
    it: string;
    ru: string;
  };
  image: string;
  coverage?: string;
}

export interface FilterState {
  levelMin: number;
  levelMax: number;
  tones: string[];
  families: string[];
  searchQuery: string;
}

export const TONE_COLORS: Record<Tone, string> = {
  NATURAL: '#A0826D',
  ASH: '#8B9DC3',
  GOLD: '#C4973A',
  COPPER: '#B87333',
  RED: '#8B1A1A',
  VIOLET: '#A080C0',
};

export const FAMILY_HEADER_COLORS: Record<string, string> = {
  NATURALI: '#1A1A1A',
  'NATURALI PLUS': '#6B1D5E',
  CENERE: '#8B9DC3',
  IRISE: '#D4A0D4',
  BEIGE: '#C4A882',
  DORATI: '#C4973A',
  TABACCO: '#6B4226',
  TROPICALI: '#0D7377',
  RAME: '#B87333',
  BRONZO: '#8B7355',
  ROSSI: '#8B1A1A',
  VIOLA: '#4B0082',
};

export const TONE_GRADIENTS: Record<string, string> = {
  ALL: 'linear-gradient(90deg, #0A0A0A, #3D2B1F, #5C4033, #8B7355, #A0826D, #C4A882, #D4B896, #E2C9A0, #EED5AA, #F5DEB3)',
  NATURAL: 'linear-gradient(90deg, #0A0A0A, #1A1A1A, #3D3028, #5C4A3A, #7A6550, #9A8568, #B8A078, #D4B888, #E2C898, #F0D8A8)',
  ASH: 'linear-gradient(90deg, #0D0D0D, #1E1E24, #353540, #50505C, #6B6B78, #868690, #A0A0A8, #BABAC0, #D0D0D4, #E8E8EA)',
  GOLD: 'linear-gradient(90deg, #1A1208, #3D2B0E, #5C4318, #7B5B22, #9A732C, #B98B36, #D8A340, #E8B850, #F0CD70, #F8E090)',
  COPPER: 'linear-gradient(90deg, #1A0808, #3D1510, #5C2218, #7B2F20, #9A3C28, #B94930, #D85638, #E87050, #F09070, #F8B090)',
  RED: 'linear-gradient(90deg, #1A0000, #3D0808, #5C1010, #7B1818, #9A2020, #B92828, #D83030, #E84848, #F06868, #F88888)',
  VIOLET: 'linear-gradient(90deg, #0D001A, #1E0830, #351046, #50185C, #6B2072, #862888, #A0309E, #B848B8, #D068D0, #E888E8)',
};

export const TONE_TAGS = ['NATURAL', 'ASH', 'GOLD', 'COPPER', 'RED', 'VIOLET'];
export const FAMILY_TAGS = ['NATURALI', 'CENERE', 'DORATI', 'ROSSI', 'RAME', 'BEIGE', 'TABACCO', 'IRISE', 'VIOLA'];

export const TONE_MODIFIERS: Record<string, { levelShift: number; warmth: number; description: string }> = {
  NATURAL: { levelShift: 0, warmth: 0, description: 'Neutral, balanced result' },
  ASH: { levelShift: 0, warmth: -0.4, description: 'Cooler, reduces warmth' },
  GOLD: { levelShift: 0, warmth: +0.3, description: 'Warmer, golden highlights' },
  COPPER: { levelShift: -0.5, warmth: +0.5, description: 'Copper warmth, slightly darker' },
  RED: { levelShift: -0.5, warmth: +0.7, description: 'Intense warmth, deeper result' },
  VIOLET: { levelShift: 0, warmth: -0.2, description: 'Subtle cool reflect' },
};

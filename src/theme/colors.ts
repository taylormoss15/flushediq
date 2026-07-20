/**
 * Flushed IQ — color system.
 * Dark-first, premium "fairway at dusk" palette. One vivid brand green does the
 * heavy lifting; a warm gold is reserved for badges / pro moments. Score bands
 * (red → amber → green) are load-bearing: the weak link has to name itself, so
 * a low pillar reads red at a glance. Keep that mapping sacred.
 */

export const palette = {
  // Surfaces (deep green-black → elevated cards)
  bg: '#0A0F0D',
  bgSoft: '#0E1512',
  surface: '#131C18',
  surfaceHi: '#1A2620',
  surfaceTop: '#22322A',

  // Hairlines
  border: 'rgba(255,255,255,0.07)',
  borderHi: 'rgba(255,255,255,0.14)',

  // Text
  text: '#F1F6F2',
  textDim: '#9DB1A6',
  textFaint: '#65786D',
  textInverse: '#07110B',

  // Brand — fairway lime
  brand: '#3BE081',
  brandBright: '#5CF39B',
  brandDim: '#1FB866',
  brandGlow: 'rgba(59,224,129,0.18)',

  // Gold — badges, pro, apex
  gold: '#FFC24D',
  goldBright: '#FFD888',
  goldDim: '#C8912B',

  // Score bands
  weak: '#FF5D5D',
  weakDim: '#5A2222',
  mid: '#FDB022',
  midDim: '#5A3E12',
  good: '#3BE081',
  goodDim: '#173E29',

  // Utility
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(6,10,8,0.72)',
  scrim: 'rgba(0,0,0,0.55)',
} as const;

/** Per-pillar identity hues — used sparingly for icons / accents, never to
 * override the score-band color of a value. */
export const pillarHue = {
  setup: '#5AB0FF',
  backswing: '#A78BFA',
  impact: '#FF8A5B',
  tempo: '#3BE081',
} as const;

/** Map a 0–100 sub-score to its band color. */
export function scoreColor(v: number): string {
  if (v < 45) return palette.weak;
  if (v < 72) return palette.mid;
  return palette.good;
}

export function scoreColorDim(v: number): string {
  if (v < 45) return palette.weakDim;
  if (v < 72) return palette.midDim;
  return palette.goodDim;
}

export function scoreLabel(v: number): string {
  if (v < 45) return 'Needs work';
  if (v < 72) return 'Getting there';
  if (v < 88) return 'Solid';
  return 'Dialed in';
}

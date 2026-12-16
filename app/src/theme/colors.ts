import type { MemberStatus } from '@/domain/types';

const dark = {
  bg: '#343c3f',
  bar: '#435053',
  card: '#3f494c',
  line: '#5c686b',
  text: '#ffffff',
  muted: '#c3cbcd',
  accent: '#ff8f88',
};
export type Colors = typeof dark;

export const themes = {
  dark,
  light: {
    bg: '#ffffff',
    bar: '#eceff0',
    card: '#eef1f2',
    line: '#ccd3d5',
    text: '#171b1c',
    muted: '#505a5d',
    accent: '#c01f16',
  },
  contrast: {
    bg: '#000000',
    bar: '#000000',
    card: '#1b1b1b',
    line: '#8a8a8a',
    text: '#ffffff',
    muted: '#eeeeee',
    accent: '#ff9a93',
  },
} satisfies Record<string, Colors>;
export type ThemeName = keyof typeof themes;

/** Farby, ktoré sú rovnaké vo všetkých témach. Text na nich je vždy čitateľný. */
export const fixed = {
  red: '#c9261c',
  green: '#177a34',
  amber: '#ff9f0a',
  white: '#ffffff',
  black: '#171b1c',
};

export const statusColors: Record<MemberStatus, { bg: string; fg: string }> = {
  accepted: { bg: '#30d158', fg: '#06210e' },
  declined: { bg: '#ff453a', fg: '#2b0502' },
  withdrawn: { bg: '#ff453a', fg: '#2b0502' },
  noResponse: { bg: '#ff9f0a', fg: '#2d1b00' },
  retrying: { bg: '#ff9f0a', fg: '#2d1b00' },
  ringing: { bg: '#0a6fd6', fg: '#ffffff' },
  offDuty: { bg: '#5f696c', fg: '#ffffff' },
};

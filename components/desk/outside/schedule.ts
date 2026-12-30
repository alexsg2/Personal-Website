import type { Mood } from './moods';

/** How long each one stays outside, in seconds. This matches its animation in animations.ts. */
export const SECONDS = {
  balloon: 36,
  birds: 17,
  cat: 29,
  doze: 36,
  ferry: 30,
  fireworks: 11,
  frog: 15,
  gulls: 17,
  kite: 27,
  lanterns: 26,
  leaves: 17,
  meteors: 8,
  owl: 19,
  peek: 15,
  petals: 17,
  plane: 20,
  robin: 17,
  rocket: 10,
  squirrel: 15,
  storm: 7,
  whale: 9,
};

export type Visitor = keyof typeof SECONDS;

/** Who goes by in each view, in order, then from the start again. */
export const PLAYLISTS: Record<Mood, Visitor[]> = {
  night: ['cat', 'rocket', 'owl', 'lanterns', 'doze', 'plane', 'peek', 'ferry', 'fireworks'],
  rain: ['frog', 'storm', 'ferry', 'frog', 'storm', 'plane'],
  snow: ['cat', 'peek', 'lanterns', 'owl', 'doze', 'ferry'],
  aurora: ['meteors', 'owl', 'cat', 'rocket', 'peek', 'lanterns'],
  sunset: ['cat', 'balloon', 'whale', 'birds', 'doze', 'kite', 'peek'],
  spring: ['petals', 'cat', 'robin', 'kite', 'squirrel', 'balloon', 'doze', 'birds', 'peek'],
  summer: ['cat', 'gulls', 'kite', 'whale', 'robin', 'balloon', 'peek', 'doze'],
  fall: ['leaves', 'cat', 'squirrel', 'birds', 'kite', 'peek', 'robin', 'balloon', 'doze'],
  snowday: ['peek', 'robin', 'cat', 'birds', 'doze', 'ferry'],
};

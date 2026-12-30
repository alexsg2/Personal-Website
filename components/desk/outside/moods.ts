/** The views out of the window. */
export type Mood =
  | 'night'
  | 'rain'
  | 'snow'
  | 'aurora'
  | 'sunset'
  | 'spring'
  | 'summer'
  | 'fall'
  | 'snowday';

const DAY_BY_SEASON: Mood[] = ['snowday', 'spring', 'summer', 'fall'];

/** Night weather repeats every five nights, so it stays the same for a whole night. */
const NIGHTS_BY_SEASON: Mood[][] = [
  ['snow', 'night', 'aurora', 'snow', 'snow'],
  ['night', 'rain', 'night', 'night', 'rain'],
  ['night', 'night', 'aurora', 'night', 'night'],
  ['rain', 'night', 'rain', 'night', 'night'],
];

export function isDay(mood: Mood): boolean {
  return DAY_BY_SEASON.includes(mood);
}

export function isSnowy(mood: Mood): boolean {
  return mood === 'snow' || mood === 'snowday';
}

export function isStarry(mood: Mood): boolean {
  return mood === 'night' || mood === 'aurora';
}

/**
 * Picks the view from the visitor's own clock. Sunrise and sunset are estimated
 * for the middle of the US and the seasons are northern, so no location or
 * weather service is needed.
 */
export function moodAt(date: Date): Mood {
  const year = date.getFullYear();
  const offsetIn = (month: number) => new Date(year, month, 1).getTimezoneOffset();
  const dayOfYear = Math.floor((date.getTime() - new Date(year, 0, 0).getTime()) / 864e5);
  const isSummerTime = date.getTimezoneOffset() < Math.max(offsetIn(0), offsetIn(6));

  const noon = isSummerTime ? 13 : 12;
  const dayLength = 12 - 2.9 * Math.cos((2 * Math.PI * (dayOfYear + 10)) / 365);
  const sunrise = noon - dayLength / 2;
  const sunset = noon + dayLength / 2;
  const hour = date.getHours() + date.getMinutes() / 60;
  const season = Math.floor(((date.getMonth() + 1) % 12) / 3);

  const nearSunrise = hour > sunrise - 0.35 && hour < sunrise + 0.5;
  const nearSunset = hour > sunset - 0.9 && hour < sunset + 0.45;
  if (nearSunrise || nearSunset) return 'sunset';
  if (hour > sunrise && hour < sunset) return DAY_BY_SEASON[season];

  // After midnight still counts as the night before.
  const night = hour < 12 ? dayOfYear + 364 : dayOfYear;
  return NIGHTS_BY_SEASON[season][night % 5];
}

'use client';

import { useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';

// Both depend on the visitor's clock and screen, so they are only drawn in the browser.
// Loading them separately means a phone never fetches the computer's pictures.
const Computer = dynamic(() => import('./Computer'), { ssr: false });
const Phone = dynamic(() => import('./Phone'), { ssr: false });

/** Phones either way up, and tablets held upright. */
const PHONE_SCREEN = '(max-width: 767px), (max-height: 500px), (max-width: 1024px) and (orientation: portrait)';

function watchScreen(onChange: () => void) {
  const query = window.matchMedia(PHONE_SCREEN);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/** The home page: an illustrated desk, laid out for the visitor's screen. */
export default function Desk() {
  const layout = useSyncExternalStore(
    watchScreen,
    () => (window.matchMedia(PHONE_SCREEN).matches ? 'phone' : 'computer'),
    () => null,
  );
  if (!layout) return null;
  return layout === 'phone' ? <Phone /> : <Computer />;
}

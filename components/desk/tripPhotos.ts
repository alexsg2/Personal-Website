import type { StaticImageData } from 'next/image';
import type { TripPhoto } from '@/info/desk';
import beach from './art/trip-beach.webp';
import camp from './art/trip-camp.webp';
import city from './art/trip-city.webp';
import plane from './art/trip-plane.webp';

/** The pictures for the places in `travel`. Real photos go here too, at 4 to 3. */
export const TRIP_PHOTOS: Record<TripPhoto, StaticImageData> = { beach, camp, city, plane };

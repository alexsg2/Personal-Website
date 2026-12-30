import type { ComponentType } from 'react';
import type { Visitor } from './schedule';
import * as drawings from './visitors';

type Drawings = Partial<Record<Visitor, ComponentType>>;

/** Where each one goes: behind the town, in front of it, or on the window ledge. */
const PLACES = {
  behind: {
    ferry: drawings.Ferry,
    fireworks: drawings.Fireworks,
    meteors: drawings.Meteors,
    plane: drawings.Plane,
    rocket: drawings.Rocket,
    storm: drawings.Storm,
    whale: drawings.Whale,
  },
  front: {
    balloon: drawings.Balloon,
    birds: drawings.Birds,
    gulls: drawings.Gulls,
    kite: drawings.Kite,
    lanterns: drawings.Lanterns,
    leaves: drawings.Leaves,
    petals: drawings.Petals,
  },
  ledge: {
    cat: drawings.Cat,
    doze: drawings.Doze,
    frog: drawings.Frog,
    owl: drawings.Owl,
    peek: drawings.Peek,
    robin: drawings.Robin,
    squirrel: drawings.Squirrel,
  },
} satisfies Record<string, Drawings>;

interface PassingByProps {
  place: keyof typeof PLACES;
  visitor: Visitor | null;
}

/** Draws whoever is outside right now, if this is the place they belong. */
export default function PassingBy({ place, visitor }: PassingByProps) {
  const drawingsHere: Drawings = PLACES[place];
  const Drawing = visitor && drawingsHere[visitor];
  return Drawing ? <Drawing /> : null;
}

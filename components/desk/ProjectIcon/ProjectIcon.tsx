import type { ComponentType } from 'react';
import type { GameId, ProjectId } from '@/info/desk';
import LostAndFound from './icons/LostAndFound';
import MuSentence from './icons/MuSentence';
import OldWebsite from './icons/OldWebsite';
import PersonalWebsite from './icons/PersonalWebsite';
import RecipeWebsite from './icons/RecipeWebsite';
import SisterCircle from './icons/SisterCircle';
import SpaceMiningFactory from './icons/SpaceMiningFactory';
import Sudoku from './icons/Sudoku';

const ICONS: Record<ProjectId | GameId, ComponentType> = {
  smf: SpaceMiningFactory,
  recipes: RecipeWebsite,
  website: PersonalWebsite,
  lost: LostAndFound,
  sudoku: Sudoku,
  old: OldWebsite,
  sister: SisterCircle,
  musentence: MuSentence,
};

export default function ProjectIcon({ id, size }: { id: ProjectId | GameId; size: number }) {
  const Icon = ICONS[id];
  return (
    <svg className="relative shrink-0" viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <Icon />
    </svg>
  );
}

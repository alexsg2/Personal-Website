import type { StaticImageData } from 'next/image';
import type { GameId } from '@/info/desk';
import spaceMiningFactory from './art/game-space-mining-factory.webp';
import sudoku from './art/game-sudoku.webp';

export const GAME_COVERS: Record<GameId, StaticImageData> = {
  smf: spaceMiningFactory,
  sudoku,
};

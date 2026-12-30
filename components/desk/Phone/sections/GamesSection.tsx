import Picture from '@/components/desk/Picture';
import { GAME_COVERS } from '@/components/desk/gameCovers';
import { games } from '@/info/desk';
import SectionTitle from '../SectionTitle';
import WorkCard, { CARD_LIST } from '../WorkCard';

/** The games I made. */
export default function GamesSection() {
  return (
    <section id="games" className="pt-[72px]">
      <SectionTitle>Games</SectionTitle>
      <ol className={CARD_LIST}>
        {games.map((game) => (
          <WorkCard
            key={game.id}
            work={game}
            summary={game.description}
            picture={
              <Picture
                src={GAME_COVERS[game.id]}
                className="size-[84px] shrink-0 rounded-[14px] border-[2.5px] border-[var(--outline)] object-cover"
              />
            }
          />
        ))}
      </ol>
    </section>
  );
}

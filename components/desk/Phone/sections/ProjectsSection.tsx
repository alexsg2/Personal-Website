import ProjectIcon from '@/components/desk/ProjectIcon';
import { deskProjects } from '@/info/desk';
import SectionTitle from '../SectionTitle';
import WorkCard, { CARD_LIST } from '../WorkCard';

export default function ProjectsSection() {
  return (
    <section id="projects" className="pt-[72px]">
      <SectionTitle>Projects</SectionTitle>
      <ol className={CARD_LIST}>
        {deskProjects.map((project) => (
          <WorkCard
            key={project.id}
            work={project}
            summary={project.summary}
            picture={
              <span className="grid size-[68px] shrink-0 place-items-center rounded-[14px] border-[2.5px] border-[var(--outline)] bg-[#fbf0d9]">
                <ProjectIcon id={project.id} size={46} />
              </span>
            }
          />
        ))}
      </ol>
    </section>
  );
}

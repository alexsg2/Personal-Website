import Desk from '@/components/desk';
import { about, contact, deskProjects, games } from '@/info/desk';
import type { Work } from '@/info/desk';

export default function Home() {
  return (
    <>
      <Desk />
      <noscript>
        <div className="mx-auto max-w-[640px] px-6 py-10 font-body text-[17px]/[1.55] font-medium text-[#f8edd6] [&_a]:text-[#ffc56a] [&_a]:underline">
          <h1 className="mb-4 font-heading text-4xl font-bold">Alex Georgiev</h1>
          {about.story.map((paragraph) => (
            <p key={paragraph} className="mb-4">{paragraph}</p>
          ))}
          <p>
            <a href={contact.email}>Email</a> <a href={contact.linkedin}>LinkedIn</a> <a href={contact.github}>GitHub</a>
          </p>
          <h2 className="mb-2 mt-6 font-heading text-2xl font-bold">Projects</h2>
          <WorkList works={deskProjects} />
          <h2 className="mb-2 mt-6 font-heading text-2xl font-bold">Games</h2>
          <WorkList works={games} />
        </div>
      </noscript>
    </>
  );
}

function WorkList({ works }: { works: (Work & { description: string })[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5">
      {works.map(({ title, description, links }) => (
        <li key={title}>
          <b>{title}.</b> {description}{' '}
          {links.map(({ label, href }) => (
            <a key={label} href={href}>
              {label}{' '}
            </a>
          ))}
        </li>
      ))}
    </ul>
  );
}

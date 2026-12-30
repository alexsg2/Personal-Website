import ProjectIcon from '@/components/desk/ProjectIcon';

/** The first page on the laptop's screen. The picture has a game on it, and games are on the handheld. */
export default function LaptopPage({ day }: { day: boolean }) {
  return (
    <svg className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 900 893" aria-hidden="true">
      <path d="M131 243H253L255 349H133Z" fill="#fffef2" />
      <g transform="translate(144 246)" opacity={day ? 0.92 : 0.8}>
        <ProjectIcon id="old" size={98} />
      </g>
    </svg>
  );
}

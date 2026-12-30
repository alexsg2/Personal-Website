# Alex Georgiev — Personal Website

My personal portfolio site built with Next.js, TypeScript, Tailwind CSS and Framer Motion. The home page is an illustrated desk where each object opens a section, and the view out of the window follows the season and the time of day on the visitor's own clock.

**Live:** [alexsg2.github.io/Personal-Website](https://alexsg2.github.io/Personal-Website)

## Tech Stack

- **Framework:** Next.js 16 (App Router, static export)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion for pop-ups and cards, Tailwind keyframes for what passes by the window
- **Icons:** Lucide React + Devicons
- **Hosting:** GitHub Pages

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm (comes with Node.js)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/alexsg2/Personal-Website.git
   cd Personal-Website
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

Generate a static export to the `out/` directory:

```bash
npm run build
```

### Other Commands

| Command | Description |
|---|---|
| `npm run dev` | Start dev server on localhost:3000 |
| `npm run build` | Static export to `/out` |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Type check without emitting |

## Project Structure

```
├── app/
│   ├── (desk)/             # Home page, with its own layout and styles
│   └── (classic)/          # Layout shared by the two pages below
│       ├── about/          # About page
│       └── projects/       # Filterable project gallery
├── components/
│   ├── desk/               # The home page
│   │   ├── Computer/       # The desk and its pop-ups on a computer
│   │   ├── Phone/          # The desk and its sections on a phone
│   │   ├── AboutMe/        # The photo and introduction, on both layouts
│   │   ├── WorldMap/       # The travel map, on both layouts
│   │   ├── outside/        # The clock, the views and everything that passes by
│   │   └── art/            # Pictures used by both layouts
│   ├── layout/             # Navbar, footer and theme for the classic pages
│   ├── sections/           # Page-level content sections
│   └── ui/                 # Reusable UI components
├── info/                   # Content data
│   ├── desk.ts             # Everything written on the home page
│   ├── projects.ts         # Projects on the gallery page
│   └── skills.ts           # Skills on the About page
└── public/                 # Static assets (images, resume)
```

Each component lives in its own folder, making it easy to add co-located styles, tests, or utilities alongside it.

## The Desk

- **Text:** edit `info/desk.ts`. Projects go newest first, and one without a `year` gets an "In progress" ribbon. A new project also needs a picture in `components/desk/ProjectIcon/`. Games are listed apart, in `games`, and a game I made needs a cover in `components/desk/gameCovers.ts` too.
- **Resume:** replace `public/resume.pdf`.
- **Travel:** hidden until `shown` is `true` in `travel` in `info/desk.ts`. It's the board on the wall on a computer, and part of About me on a phone. Places, notes and the next trip are in `travel` too. A place's latitude and longitude put its pin on the map. Photos go in `components/desk/art/` and are named in `components/desk/tripPhotos.ts`, at 4 to 3.
- **About me:** the box of cards on the desk opens it. The text is `about` in `info/desk.ts`.
- **Weather:** `components/desk/outside/moods.ts` picks the view, and `schedule.ts` next to it lists what passes by in each one.
- **Credit:** the project pictures are from Streamline's Ultimate Colors set (CC BY 4.0), so the credit in the laptop and at the end of the phone page has to stay.

## Adding a Project to the Gallery Page

Edit `info/projects.ts` and add an entry to the `projects` array:

```ts
{
  id: 'my-project',
  title: 'My Project',
  shortDescription: 'One-line summary for the card.',
  longDescription: 'Full description shown in the modal.',
  thumbnail: '/images/projects/my-project.png',
  date: '2026-01',
  type: 'personal',
  technologies: ['React', 'TypeScript'],
  featured: true,
  repoUrl: 'https://github.com/...',
  liveUrl: 'https://...',
}
```

Drop the thumbnail image into `public/images/projects/`.

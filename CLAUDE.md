# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Czech-language marketing website for a doula ("Od počátku s dulou Lucií") — services, courses/workshops and events. Built with Nuxt 3 + Vue 3, Tailwind CSS v4 (via `@tailwindcss/vite`), SCSS, `@nuxt/image`, `@nuxt/icon`, `@nuxt/fonts`. All user-facing text is in Czech.

## Commands

```bash
npm install
npm run dev        # dev server on http://localhost:3000
npm run build      # production build
npm run generate   # static generation (.output/public; `dist` is a symlink to it)
npm run preview    # preview production build
```

There are no tests or linters configured.

## Architecture

- **Routing** is file-based under `pages/`. Content pages live in `pages/sluzby/` (services) and `pages/kurzy-a-workshopy/` (courses & workshops). Each page is a self-contained Vue SFC with hardcoded content; there is no CMS.
- **Navigation** is centralized in `utils/navigation.ts` (used by desktop/mobile nav and footer). Links are typed by the `ValidPaths` union in `utils/validPaths.ts`. **Adding a new page requires**: creating the `.vue` file, adding its path to `ValidPaths`, and adding an entry to the relevant category in `navigation`.
- **Layout**: `app.vue` → `layouts/default.vue`, which uses components from `layout_components/` (header, main, footer, navigation). Reusable page building blocks are in `components/` (auto-imported by Nuxt).
- **Events** are static data in `data/events.json`, imported directly by `pages/index.vue` and `pages/events.vue` and wrapped in `models/EventModel.ts` (formats dates with `cs-CZ` locale). The optional `category` (`kurz` | `pary` | `deti`) drives the filters and the featured-event photo on `/events` (see `eventCategories` in `models/EventModel.ts`); events without it fall under "Ostatní". `server/api/futureEvents.ts` and `pages/addEvent.vue` are unfinished/commented-out experiments. Reservations link out to reenio.cz.
- **Images**: `public/img/` and `public/maps/` are **gitignored** — images are managed outside git. Referenced as `img/<name>` / `/img/<name>` and rendered via `<NuxtImg>` (webp output, configured in `nuxt.config.ts`).
- **Styles**: `assets/scss/base.scss` is auto-injected into every SCSS block (via `vite.css.preprocessorOptions`); global styles in `main.scss` and `tailwind.css`. Styling in templates is mostly Tailwind utility classes. The `highlighted-text` class with inner `<span>`s is used to emphasize key phrases in paragraphs.

## Course/workshop page pattern

Pages in `pages/kurzy-a-workshopy/` follow a consistent structure (see e.g. `fyzicka-priprava-na-porod.vue`, `dechove-techniky.vue`):

1. `HeaderContainerRounded` hero (`bg-image`, `title`, `description`, `overlay`) with `CoursesButton` in the `#button` slot.
2. `SectionsContainer` (`bg-gray-50`) — round `NuxtImg` on one side, `h2` + `highlighted-text` paragraph on the other (optionally `MailButton`).
3. `SectionsContainer` (`bg-gray-100`) — intro text + `CardsPanelSimple :content="cards"` where `cards` is `{ title, description: string[] }[]`.
4. `SectionsContainer` — "Aktuální termíny … v událostech" heading, `CoursesButton` (links to `/events`), and a row of gallery images from an `images` array.

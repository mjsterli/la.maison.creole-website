# La Maison Creole

A single-page vacation rental website for **La Maison Creole**, built with Angular 21 (standalone components), TailwindCSS v4, and the Angular CLI. The site showcases the property through video tours, photo galleries, floor plans, local experiences, and guest reviews.

## Tech Stack

- **Angular 21** — standalone components, no NgModules
- **TailwindCSS v4** — imported via `@import "tailwindcss"` in `src/styles.css`
- **TypeScript ~5.9**
- **Font Awesome 7** — icons
- **Elfsight** — guest reviews widget

## Prerequisites

- Node.js 22+ (developed against v22)
- npm 11+

## Getting Started

```bash
npm install
npm run dev
```

The dev server runs at <http://localhost:4200> and reloads on file changes.

## Available Scripts

| Command          | Description                                          |
| ---------------- | ---------------------------------------------------- |
| `npm run dev`    | Start the dev server (`ng serve`) on port 4200       |
| `npm start`      | Alias for `ng serve`                                 |
| `npm run build`  | Produce an optimized production build in `dist/`      |
| `npm run watch`  | Rebuild on change using the development configuration |
| `npm test`       | Run unit tests (`ng test`)                           |

## Project Structure

```
src/app/
├── app.ts / app.html        Root component orchestrating all sections
├── safe.pipe.ts             DomSanitizer pipe for the YouTube iframe src
├── components/              One standalone component per page section:
│   ├── nav-bar/             Sticky responsive nav with mobile drawer
│   ├── story/               Hero/landing section with social icons
│   ├── video/               Embedded YouTube tour
│   ├── photo/               Photo gallery with dialog viewer
│   ├── floor-plan/          Property floor plan
│   ├── things-to-do/        Local attractions carousel
│   └── reviews/             Guest testimonials (Elfsight widget)
└── data/                    Component data (JSON):
    ├── navbar-sections.json Navigation section definitions
    ├── image-info.json      Photo gallery metadata (31 images)
    └── attractions.json     Attraction data (5 attractions)
```

Static assets live in `public/assets/` (served at root) and `src/assets/` (build-time).

## Theming

Brand colors are defined as CSS custom properties in `src/styles.css` (e.g. `--creole-yellow`, `--creole-red`, `--creole-green`, `--creole-blue`). Components combine these with Tailwind utility classes and a few shared global classes such as `.section-header` and `.panel`.

## Responsive Design

Components respond to viewport width using `@HostListener('window:resize')` with breakpoints at 391, 432, 484, 570, 665, 764, 768, 975, and 1080 px. The navigation collapses to a hamburger menu at ≤975px.

## Further Documentation

See [`CLAUDE.md`](./CLAUDE.md) for a deeper architecture reference, including the navigation system, data flow, and external integrations.
```

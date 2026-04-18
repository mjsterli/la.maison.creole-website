# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

La Maison Creole is a single-page Angular vacation rental website built with the Angular CLI, TailwindCSS v4, and standalone components. The site showcases a rental property with video tours, photo galleries, floor plans, local experiences, and guest reviews.

## Development Commands

### Starting Development
```bash
npm run dev
```
Starts Angular dev server (ng serve) on http://localhost:4200

### Building for Production
```bash
npm run build
```
Creates optimized production build in `dist/`

### Watching for Changes
```bash
npm run watch
```
Rebuilds on file changes in development mode

## Architecture

### Component Structure

The application uses standalone Angular components:

- **app.ts / app.html** - Root component that orchestrates all sections
- **src/app/components/** - Each major section has its own component:
  - `nav-bar/` - Sticky responsive navigation with mobile drawer
  - `story/` - Landing/hero section with background image and social icons
  - `video/` - Embedded YouTube video
  - `photo/` - Photo gallery with dialog viewer
  - `floor-plan/` - Property floor plan display
  - `things-to-do/` - Local attractions with accordion panel carousel
  - `reviews/` - Guest testimonials via Elfsight widget
- **src/app/safe.pipe.ts** - DomSanitizer pipe for YouTube iframe src

### Data Files

All component data lives in `src/app/data/`:
- `navbar-sections.json` - Navigation section definitions (key, name, subsection, href)
- `image-info.json` - Photo gallery image metadata (31 images)
- `attractions.json` - ThingsToDo attraction data (5 attractions)

### Responsive Design Pattern

Components use `@HostListener('window:resize')` and `window.innerWidth` for responsive breakpoints:
- 391px, 432px, 484px, 570px, 665px, 764px, 768px, 975px, 1080px

### Navigation System

NavBar reads from `navbar-sections.json`. At ≤975px it shows a hamburger + partial links; at >975px it shows all 5 links inline. Scroll-based active link highlighting uses vanilla DOM in `ngOnInit`.

### Theming

CSS custom properties defined in `src/styles.css`:
- `--creole-yellow`: `hsl(45, 100%, 33%)`
- `--creole-red`: `hsl(7, 100%, 26%)`
- `--creole-green`: `hsl(150, 100%, 14%)`
- `--creole-blue`: `hsl(220, 96%, 28%)`
- `--creole-white`: `hsl(0, 0%, 100%)`
- `--creole-gradient-blue`: `rgba(70, 75, 117, 0.5)`
- `--creole-gradient-black`: `hsla(0, 0%, 0%, 0.5)`

Tailwind v4 is imported via `@import "tailwindcss"` in styles.css.

### Assets Organization

- `src/assets/` - SVG logos, background images (build-time)
- `public/assets/` - Served at root: photos/, attractions/, favicon, logo SVG, background JPG
- `public/assets/photos/` - 31 property photos + floor-plan.jpg
- `public/assets/attractions/` - 5 attraction images

### Styling Approach

- TailwindCSS utility classes on all templates
- Global component classes (`.section-header`, `.panel`, etc.) in `src/styles.css`
- CSS custom properties for brand colors

### External Links

- Airbnb booking URL hardcoded in NavBar and StoryContainer
- Elfsight widget (app ID: `99b1f2d7-854a-4cb0-96c3-35b2415d2806`) loaded in ReviewsComponent.ngAfterViewInit
- TripAdvisor link in ThingsToDo

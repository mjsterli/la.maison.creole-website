# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

La Maison Creole is a single-page React vacation rental website built with Vite, Material-UI (MUI), and styled-components. The site showcases a rental property with video tours, photo galleries, floor plans, local experiences, and guest reviews.

## Development Commands

### Starting Development
```bash
npm run dev
```
Starts Vite dev server with hot module replacement

### Building for Production
```bash
npm run build
```
Creates optimized production build in `dist/`

### Linting
```bash
npm run lint
```
Runs ESLint on the codebase

### Preview Production Build
```bash
npm run preview
```
Preview the production build locally

## Architecture

### Component Structure

The application follows a container-based component architecture:

- **App.jsx** - Root component that orchestrates all section containers
- **main.jsx** - Entry point that sets up MUI theme from `src/assets/theme.json`
- **Components** - Each major section has its own container:
  - `NavBar/` - Sticky navigation with responsive menu and drawer
  - `Story/` - Landing/hero section
  - `Photo/` - Photo gallery with dialog viewer
  - `Video/` - Embedded YouTube video
  - `FloorPlan/` - Property layout display
  - `ThingsToDo/` - Local attractions/experiences
  - `Reviews/` - Guest testimonials

### Responsive Design Pattern

Components use MUI's `useMediaQuery` hook extensively for responsive behavior. Common breakpoints:
- 391px, 432px, 484px, 665px, 764px, 975px, 1080px

Example pattern:
```javascript
const mobileMax665 = useMediaQuery('(max-width: 665px)');
const numOfItems = mobileMax665 ? 2 : 4;
```

### Navigation System

The navbar is configured via `src/components/NavBar/navbar.sections.json`, which defines:
- Section keys (video, gallery, floorplan, thingstodo, reviews)
- Display names and subheaders
- Anchor href targets

This JSON file is also used by other components to retrieve section metadata (e.g., PhotoContainer uses it to get the gallery section header).

The NavBar implements scroll-based active link highlighting using vanilla DOM manipulation in a useEffect hook.

### Theming

Theme is centralized in `src/assets/theme.json` and loaded into MUI's ThemeProvider. Custom color palette includes:
- Custom "creole" palette with yellow, red, green, blue variants
- CSS custom properties accessible via `var(--mui-palette-*)`

### Data Management

Component data is stored in JSON files:
- `navbar.sections.json` - Navigation menu items
- `imageInfo.json` - Photo gallery image metadata (filename, location, description)

### Assets Organization

Static assets live in:
- `src/assets/` - Logos, SVGs, background images, theme.json
- `public/assets/photos/` - Photo gallery images (referenced in PhotoContainer)

### Styling Approach

Mixed styling strategy:
- MUI `sx` prop for component-level styles
- CSS files for each component (e.g., `NavBar.css`, `PhotoContainer.css`)
- Global styles in `index.css` and `App.css`
- CSS custom properties for theme values

### External Links

The site links to an Airbnb listing (hardcoded URLs in NavBar for "Book Your Stay" button)

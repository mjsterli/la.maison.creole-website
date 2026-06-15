# Repository Guidelines

## Project Structure & Module Organization

This is an Angular single-page site for La Maison Creole. Application code lives in `src/`: `src/main.ts` bootstraps the app, `src/app/app.*` contains the root standalone component, `src/app/safe.pipe.ts` holds the sanitizer pipe, and `src/app/data/*.json` stores navigation, gallery, and attraction content. Global styles and the Tailwind v4 import live in `src/styles.css`.

Static assets are split between `src/assets/` for build-time app assets and `public/assets/` for root-served photos, thumbnails, attraction images, logos, favicon, and `theme.json`. Social media planning and generated copy live under `social-media/`; automation scripts live under `scripts/`.

## Build, Test, and Development Commands

- `npm install`: install dependencies from `package-lock.json`.
- `npm run dev` or `npm start`: run `ng serve` at `http://localhost:4200`.
- `npm run build`: create the production build in `dist/`.
- `npm run watch`: rebuild continuously with the development configuration.
- `npm test`: run Angular tests through `ng test`.
- `node scripts/generate-thumbs.js`: regenerate photo thumbnails when source gallery images change.

## Coding Style & Naming Conventions

Use TypeScript, Angular standalone components, and Tailwind utility classes. Follow the existing compact root-component structure unless a feature clearly needs extraction. Keep `src/app/data/*.json` normalized and readable.

Prettier is configured in `package.json` with `printWidth: 100`, `singleQuote: true`, and Angular HTML parsing. Use 2-space indentation for TypeScript, HTML, CSS, and JSON. Name new Angular files in lowercase kebab-case, for example `booking-widget.ts`.

## Testing Guidelines

Angular is configured for `ng test`, but this repository currently has no committed `*.spec.ts` files. When adding behavior with branching logic, add focused specs beside the source file using Angular conventions, such as `safe.pipe.spec.ts`. For content-only JSON or copy changes, validate with `npm run build` and a quick local browser check.

## Commit & Pull Request Guidelines

Recent history uses Conventional Commits, for example `feat(social-media): ...`, `style: ...`, and `perf(photo): ...`. Keep commit subjects imperative and scoped when useful: `fix(nav): preserve active link on resize`.

Pull requests should include a short summary, testing performed, and screenshots for visible UI changes. Link related issues or booking/content requests when available. Note any asset-generation steps, especially thumbnail or social-media script output.

## Security & Configuration Tips

Do not commit secrets, private booking credentials, or unpublished guest information. External URLs and widget IDs are part of the public site surface; document changes in the PR and verify production builds before deployment.

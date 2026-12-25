# Melody Wu’s portfolio

This English, text-only portfolio uses React, TypeScript and Vite. The production
build includes the complete résumé in HTML. React attaches the navigation
behavior when the page loads. No application server is needed in production.

## Local development

Use Node.js 22.12 or newer and npm. From this directory, run `npm ci` after
cloning, then `npm run dev` to start Vite with hot reload.

| Command | Purpose |
| --- | --- |
| `npm run typecheck` | Check TypeScript without writing files |
| `npm run build` | Type-check, bundle and render the page to static HTML |
| `npm run preview` | Serve the most recent production build locally |
| `npm run format` | Format the source with Prettier |

## Editing the portfolio

- Edit the introduction and footer in `src/App.tsx`.
- Edit each section in `src/sections/`. The registry in `src/sections/index.ts`
  defines the section order, navigation labels, headings and fragment IDs.
  Keep existing IDs stable so shared links still work.
- Edit the sticky navigation in `src/Header.tsx` and styling in `src/styles.css`.
- The root `index.html` contains page metadata and the Vite entry point.

Run `npm run build` before publishing. Vite creates the assets and
`scripts/prerender.tsx` inserts the React markup into the built page.
The hosting manifest serves `dist/`, which is generated and ignored by Git.

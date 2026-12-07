# Portfolio website source

React / TypeScript / Vite source for the portfolio published from the repository root.
Imported from local gitpage_build/build on 2026-10-15.

## Development

```sh
npm ci
npm run dev
```

## Build and publication

```sh
npm run build
```

Build output is written to dist/. GitHub Pages publishes the root of master.
To publish a future website update, copy the built index.html and assets/ to
the repository root, preserving CNAME. Also copy the built slides/ directory.

Local environment files, dependencies, generated output, and prompt histories
are excluded. No API key is needed by this portfolio source.

## Slides

Both homepage buttons open `slides/index.html`. Replace
`public/slides/index.html` with a static HTML document and put its relative
assets beside it. Vite serves this directory in development and copies it
into `dist/slides/` on build. Copy the rebuilt `dist/slides/` to the
repository root when publishing. The document opens as a standalone page,
so its own layout, scripts, and keyboard controls are available.

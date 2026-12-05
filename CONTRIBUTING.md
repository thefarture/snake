# Contributing to Snake

Read this, then `README.md`, then `docs/spec.md`.

## How we work: Dev Flow Mk IV

- Trunk-based development: small commits straight to `main`, each passing `npm run check`.
- Conventional Commits: `feat(area): short subject`, then a plain body. Push after every commit
  to Codeberg (`origin`).
- `TODO.md` is the board. Decisions go in `docs/decisions/`.
- Prettier and ESLint run on save in VS Code.

## Who owns what

One session owns the whole repo for now: `src/game/` (rules), `src/screen/` (page behaviour),
`src/shared/ui/` (look). `src/screen/` uses the rules only through the exported functions and the game object
described at the top of `rules.js`.

## Running it

Open `index.html`. Checks: `npm install` once, then `npm run check`.

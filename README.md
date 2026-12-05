# Snake

A quick Snake game in the browser. Built with Claude Code.
Home: https://codeberg.org/thefarture/snake

## What it does

- Steer with the arrows or WASD; Space starts, pauses and plays again.
- Food scores a point, grows the snake and speeds it up a little.
- Keeps your best score. Pauses when you switch windows.

## How to run it

Open `index.html` in a browser. No install, no build.

For the checks: `npm install` once, then `npm run check` (lint and tests).

## How it's built

```mermaid
flowchart TB
    A["Keyboard and timer<br/>src/screen/main.js"]
    B["Rules<br/>src/game/rules.js"]
    C["Drawing<br/>src/screen/draw.js"]
    D["Best score<br/>src/screen/best-score.js"]
    A --> B
    A --> C
    A --> D
```

## The tour

1. **The page** (`index.html`): the board and score, then four scripts loaded in order.
2. **The rules** (`src/game/rules.js`): what a game is. Start at `createGame`, then `step`.
3. **Running it** (`src/screen/main.js`): turns keys and ticks into calls to the
   rules; also sets the speed and pauses on window switch.
4. **Drawing** (`src/screen/draw.js`): paints a game on the canvas.
5. **Best score** (`src/screen/best-score.js`): saved in the browser.
6. **The look** (`src/shared/ui/base.css`): colour tokens, layout, font.

## Worked examples

`src/game/rules.test.js` shows the rules in action, such as "the snake cannot reverse into itself".

## Joining in

`CONTRIBUTING.md` for the flow, `docs/spec.md` for the spec, `docs/decisions/` for decisions,
`TODO.md` for the board.

## License

The code is MIT (`LICENSE`). The Atkinson Hyperlegible font, copyright Braille Institute of
America, is under the SIL Open Font License (`src/shared/ui/OFL.txt`).

# Snake: the spec

A quick Snake game that runs in the browser. Open `index.html`; there is nothing to build.

## How it plays

- Steer with the arrows or WASD. Space starts, pauses, and plays again.
- Each food adds one point, one cell of length, and a little speed.
- Hitting a wall or yourself ends the game. Filling the board wins.
- The best score is kept in the browser. Switching windows pauses.

```mermaid
flowchart TB
    A["Press a key"]
    B["Rules move the snake"]
    C["Screen redraws"]
    A --> B --> C
```

## Core sketch

- `src/game/`: the rules. No screen, no keyboard, no clock.
- `src/screen/`: keyboard, timer, drawing, best score.
- `src/shared/ui/`: colours, layout and font.

## What it looks like

![Snake game mock-up](images/game-mockup.png)

A mock-up of the screen, because the game is the thing you look at.

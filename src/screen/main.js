// main.js: runs the game in the page: keyboard in, clock ticking, screen out.
// Part of the screen module. Start reading at the bottom.
// Beside it: draw.js paints the canvas; best-score.js saves the best score.
// Assumes rules.js, draw.js and best-score.js are loaded first.

(function () {
  const BOARD_SIZE = 20;
  const SLOWEST_STEP_MILLISECONDS = 140;
  const FASTEST_STEP_MILLISECONDS = 70;
  const SPEED_UP_PER_FOOD_MILLISECONDS = 3;
  const DIRECTION_KEYS = {
    ArrowUp: "up",
    ArrowDown: "down",
    ArrowLeft: "left",
    ArrowRight: "right",
    w: "up",
    s: "down",
    a: "left",
    d: "right",
  };

  const rules = window.SnakeRules;
  const bestScoreStore = window.SnakeBestScore;
  const canvas = document.getElementById("board");

  let game = rules.createGame(BOARD_SIZE, Math.random);
  let bestScore = bestScoreStore.loadBestScore();
  let isRunning = false;
  let timer = null;

  function messageFor() {
    if (game.status === "lost") return "Game over. Space to play again.";
    if (game.status === "won") return "You filled the board. Space to play again.";
    if (!isRunning) return "Space to start or resume.";
    return "";
  }

  // Brings the canvas and the words up to date with the game.
  function show() {
    window.SnakeDraw.drawGame(canvas, game);
    document.getElementById("score").textContent = game.score;
    document.getElementById("best").textContent = bestScore;
    document.getElementById("message").textContent = messageFor();
  }

  function pause() {
    isRunning = false;
    clearTimeout(timer);
  }

  // One tick: move, keep the best score, redraw, and book the next tick.
  // The snake speeds up a little with each food, down to the fastest step.
  function tick() {
    game = rules.step(game, Math.random);
    if (game.score > bestScore) {
      bestScore = game.score;
      bestScoreStore.saveBestScore(bestScore);
    }
    if (game.status !== "playing") pause();
    else bookNextTick();
    show();
  }

  function bookNextTick() {
    const wait = SLOWEST_STEP_MILLISECONDS - game.score * SPEED_UP_PER_FOOD_MILLISECONDS;
    timer = setTimeout(tick, Math.max(wait, FASTEST_STEP_MILLISECONDS));
  }

  // What Space does: new game if over, otherwise start or pause.
  function pressSpace() {
    if (game.status !== "playing") game = rules.createGame(BOARD_SIZE, Math.random);
    if (isRunning) {
      pause();
    } else {
      isRunning = true;
      bookNextTick();
    }
    show();
  }

  // The keyboard's way in. Space starts, pauses or restarts (holding it counts once);
  // steering only counts while running. Shortcuts with Ctrl, Alt or Meta are left to the browser.
  function handleKey(event) {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    const direction = DIRECTION_KEYS[key];
    if (key !== " " && !direction) return;
    event.preventDefault();
    if (key === " ") {
      if (!event.repeat) pressSpace();
    } else if (isRunning) {
      game = rules.turn(game, direction);
    }
  }

  document.addEventListener("keydown", handleKey);
  // Switching away pauses, so the snake never dies unwatched.
  window.addEventListener("blur", () => {
    pause();
    show();
  });
  show();
})();

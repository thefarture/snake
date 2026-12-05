// rules.js: the rules of Snake, with no screen, keyboard or clock. Start at createGame, then step.
//
// A game is a plain object:
//   size       cells along each side of the square board
//   snake      list of {x, y} cells, head first
//   direction  the way the snake moved last: "up", "down", "left" or "right"
//   turns      direction changes waiting to be used, oldest first (at most two)
//   food       the {x, y} cell holding food, or null when the board is full
//   score      pieces of food eaten
//   status     "playing", "lost" or "won"
// No function changes the game it is given; each returns a new one.
// Gives window.SnakeRules in the browser (require() in tests): createGame, turn, step.
// Wherever a function takes random, it is a function giving a number from 0 up to (not
// including) 1.
// Tests: rules.test.js

(function () {
  const MOVES = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 },
  };
  const OPPOSITES = { up: "down", down: "up", left: "right", right: "left" };
  const MOST_WAITING_TURNS = 2;

  function isSameCell(first, second) {
    return first.x === second.x && first.y === second.y;
  }

  function isOnSnake(cell, snake) {
    return snake.some((part) => isSameCell(part, cell));
  }

  // Picks a random empty cell for the next food.
  // Takes: board size, the snake, random() giving a number from 0 up to (not including) 1.
  // Gives: an {x, y} cell not on the snake, or null if there is none.
  function placeFood(size, snake, random) {
    const emptyCells = [];
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (!isOnSnake({ x, y }, snake)) emptyCells.push({ x, y });
      }
    }
    if (emptyCells.length === 0) return null;
    return emptyCells[Math.floor(random() * emptyCells.length)];
  }

  // Makes a fresh game: a snake three cells long in the middle, heading right.
  // Takes: size (at least 6), random as in placeFood.
  // Gives: a new game.
  function createGame(size, random) {
    const middle = Math.floor(size / 2);
    const snake = [
      { x: middle, y: middle },
      { x: middle - 1, y: middle },
      { x: middle - 2, y: middle },
    ];
    return {
      size,
      snake,
      direction: "right",
      turns: [],
      food: placeFood(size, snake, random),
      score: 0,
      status: "playing",
    };
  }

  // Remembers a direction change for a coming step. Two can wait, so a quick "up, left"
  // between two steps is not lost.
  // Takes: a game and a direction name.
  // Gives: the game with the turn queued; unchanged if the turn would repeat or reverse
  // the direction before it, or two are already waiting.
  function turn(game, direction) {
    const before = game.turns.at(-1) ?? game.direction;
    const isUseless = direction === before || direction === OPPOSITES[before];
    if (isUseless || game.turns.length >= MOST_WAITING_TURNS) return game;
    return { ...game, turns: [...game.turns, direction] };
  }

  // Moves the snake one cell.
  // Takes: a game, random as in placeFood.
  // Gives: the game one step later; a finished game comes back unchanged.
  function step(game, random) {
    if (game.status !== "playing") return game;

    // 1. Use the oldest waiting turn, if any, and find where the head goes.
    const direction = game.turns[0] ?? game.direction;
    const turns = game.turns.slice(1);
    const head = {
      x: game.snake[0].x + MOVES[direction].x,
      y: game.snake[0].y + MOVES[direction].y,
    };

    // 2. The tail moves out of the way unless the snake is eating, so only the parts
    //    that stay put can be bitten.
    const isEating = game.food !== null && isSameCell(head, game.food);
    const bodyThatStays = isEating ? game.snake : game.snake.slice(0, -1);
    const isOffBoard = head.x < 0 || head.y < 0 || head.x >= game.size || head.y >= game.size;
    if (isOffBoard || isOnSnake(head, bodyThatStays)) {
      return { ...game, direction, turns, status: "lost" };
    }

    const snake = [head, ...bodyThatStays];
    if (!isEating) return { ...game, snake, direction, turns };

    // 3. Eating: score a point and put out new food. No room left means the board is won.
    const food = placeFood(game.size, snake, random);
    const status = food === null ? "won" : "playing";
    return { ...game, snake, direction, turns, food, score: game.score + 1, status };
  }

  const rules = { createGame, turn, step };

  // The browser reads it from window.SnakeRules; the tests load it with require().
  if (typeof module === "undefined") window.SnakeRules = rules;
  else module.exports = rules;
})();

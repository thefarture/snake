// Worked examples of the rules' contract.
const test = require("node:test");
const assert = require("node:assert");
const { createGame, turn, step } = require("./rules.js");

const firstChoice = () => 0;

// A 10 by 10 game with the food parked out of the way unless a test moves it.
function exampleGame(changes) {
  return { ...createGame(10, firstChoice), food: { x: 0, y: 0 }, ...changes };
}

test("a step moves the head forward and the tail follows", () => {
  const after = step(exampleGame(), firstChoice);
  assert.deepStrictEqual(after.snake[0], { x: 6, y: 5 });
  assert.strictEqual(after.snake.length, 3);
});

test("eating grows the snake, scores, and puts out new food", () => {
  const after = step(exampleGame({ food: { x: 6, y: 5 } }), firstChoice);
  assert.strictEqual(after.snake.length, 4);
  assert.strictEqual(after.score, 1);
  assert.deepStrictEqual(after.food, { x: 0, y: 0 });
});

test("the snake cannot reverse into itself", () => {
  assert.deepStrictEqual(turn(exampleGame(), "left").turns, []);
});

test("two quick turns are used one step at a time", () => {
  let game = turn(turn(exampleGame(), "up"), "left");
  game = step(step(game, firstChoice), firstChoice);
  assert.deepStrictEqual(game.snake[0], { x: 4, y: 4 });
});

test("hitting a wall loses", () => {
  const snake = [
    { x: 9, y: 5 },
    { x: 8, y: 5 },
  ];
  assert.strictEqual(step(exampleGame({ snake }), firstChoice).status, "lost");
});

// A snake curled in a 2 by 2 square, head about to move down onto its own tail cell.
const curled = [
  { x: 2, y: 2 },
  { x: 3, y: 2 },
  { x: 3, y: 3 },
  { x: 2, y: 3 },
];

test("moving into the cell the tail is leaving is safe", () => {
  const game = exampleGame({ snake: curled, direction: "left", turns: ["down"] });
  assert.strictEqual(step(game, firstChoice).status, "playing");
});

test("biting the body loses", () => {
  const snake = [...curled, { x: 1, y: 3 }];
  const game = exampleGame({ snake, direction: "left", turns: ["down"] });
  assert.strictEqual(step(game, firstChoice).status, "lost");
});

test("filling the board wins", () => {
  const snake = [
    { x: 0, y: 0 },
    { x: 0, y: 1 },
    { x: 1, y: 1 },
  ];
  const game = exampleGame({ size: 2, snake, food: { x: 1, y: 0 } });
  const after = step(game, firstChoice);
  assert.strictEqual(after.status, "won");
  assert.strictEqual(after.food, null);
});

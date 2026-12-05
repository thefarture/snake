// Worked examples of the best-score store's contract, with a stand-in for localStorage.
const test = require("node:test");
const assert = require("node:assert");
const { loadBestScore, saveBestScore } = require("./best-score.js");

test("a saved best score comes back, and nothing saved means 0", () => {
  const saved = new Map();
  global.localStorage = {
    getItem: (key) => saved.get(key) ?? null,
    setItem: (key, value) => saved.set(key, value),
  };
  assert.strictEqual(loadBestScore(), 0);
  saveBestScore(12);
  assert.strictEqual(loadBestScore(), 12);
});

test("blocked storage reads as 0 and saving does not throw", () => {
  const blocked = () => {
    throw new Error("blocked");
  };
  global.localStorage = { getItem: blocked, setItem: blocked };
  saveBestScore(5);
  assert.strictEqual(loadBestScore(), 0);
});

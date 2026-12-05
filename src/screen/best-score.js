// best-score.js: remembers the best score in this browser. Part of the screen module.
// Gives window.SnakeBestScore. Changes the browser's localStorage. If storage is blocked,
// the game still plays; the best score just isn't kept.

(function () {
  const STORAGE_KEY = "snake.bestScore";

  // Gives: the saved best score, or 0.
  function loadBestScore() {
    try {
      return Number(localStorage.getItem(STORAGE_KEY)) || 0;
    } catch {
      return 0;
    }
  }

  // Takes: the score to keep as the best.
  function saveBestScore(score) {
    try {
      localStorage.setItem(STORAGE_KEY, String(score));
    } catch {
      // Storage is blocked: nothing to do.
    }
  }

  const store = { loadBestScore, saveBestScore };

  // The browser reads it from window.SnakeBestScore; the tests load it with require().
  if (typeof module === "undefined") window.SnakeBestScore = store;
  else module.exports = store;
})();

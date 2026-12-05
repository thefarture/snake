// draw.js: paints one game onto the canvas. Part of the screen module.
// Gives window.SnakeDraw.drawGame. Changes only the canvas.

(function () {
  const GAP_BETWEEN_CELLS = 1;

  // Reads a colour token from base.css, so colours are set in one place.
  function colour(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name);
  }

  function fillCell(context, cell, cellWidth, fill) {
    context.fillStyle = fill;
    context.fillRect(
      cell.x * cellWidth + GAP_BETWEEN_CELLS,
      cell.y * cellWidth + GAP_BETWEEN_CELLS,
      cellWidth - 2 * GAP_BETWEEN_CELLS,
      cellWidth - 2 * GAP_BETWEEN_CELLS,
    );
  }

  // Draws the food and the snake over a cleared board.
  // Takes: the canvas element (square) and a game as described in game/rules.js.
  function drawGame(canvas, game) {
    const context = canvas.getContext("2d");
    const cellWidth = canvas.width / game.size;
    context.clearRect(0, 0, canvas.width, canvas.height);
    if (game.food) fillCell(context, game.food, cellWidth, colour("--food"));
    game.snake.forEach((part, index) => {
      const token = index === 0 ? "--snake-head" : "--snake";
      fillCell(context, part, cellWidth, colour(token));
    });
  }

  window.SnakeDraw = { drawGame };
})();

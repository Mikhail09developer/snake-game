const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const grid = 20;
let count = 0;
let speed = 6; // lower = faster
let paused = false;
let gameOverFlag = false;
let started = false;

let score = 0;
let highScore = localStorage.getItem("highScore") || 0;

let snake = {
  x: 160,
  y: 160,
  dx: grid,
  dy: 0,
  cells: [],
  maxCells: 4
};

let apple = {
  x: 320,
  y: 320
};

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function updateScore() {
  document.getElementById("score").innerText =
    "Score: " + score + " | High Score: " + highScore;
}

function loop() {
  if (paused || gameOverFlag || !started) return; 
  requestAnimationFrame(loop);

  if (++count < speed) return;
  count = 0;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  snake.x += snake.dx;
  snake.y += snake.dy;

  // 🚫 Border collision check
  if (
    snake.x < 0 ||
    snake.x >= canvas.width ||
    snake.y < 0 ||
    snake.y >= canvas.height
  ) {
    gameOver();
    return;
  }

  snake.cells.unshift({ x: snake.x, y: snake.y });

  if (snake.cells.length > snake.maxCells) {
    snake.cells.pop();
  }

  // draw apple
  ctx.fillStyle = "red";
  ctx.fillRect(apple.x, apple.y, grid - 1, grid - 1);

  // draw snake
  ctx.fillStyle = "#00ffcc";

  snake.cells.forEach((cell, index) => {
    ctx.fillRect(cell.x, cell.y, grid - 1, grid - 1);

    // eat apple
    if (cell.x === apple.x && cell.y === apple.y) {
      snake.maxCells++;
      score++;

      // speed up every 5 points
      if (score % 5 === 0 && speed > 2) {
        speed--;
      }

      if (score > highScore) {
        highScore = score;
        localStorage.setItem("highScore", highScore);
      }
      updateScore();

      apple.x = getRandomInt(0, 20) * grid;
      apple.y = getRandomInt(0, 20) * grid;
    }

    // collision with self
    for (let i = index + 1; i < snake.cells.length; i++) {
      if (cell.x === snake.cells[i].x && cell.y === snake.cells[i].y) {
        gameOver();
      }
    }
  });
}

function gameOver() {
  gameOverFlag = true;
  ctx.fillStyle = "white";
  ctx.font = "30px Arial";
  ctx.fillText("Game Over!", 120, 180);

  ctx.font = "20px Arial";
  ctx.fillText("Click to Play Again", 110, 220);

  canvas.addEventListener("click", restartGameOnce);
}

function restartGameOnce() {
  canvas.removeEventListener("click", restartGameOnce);
  restartGame();
}

document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowLeft" && snake.dx === 0) {
    snake.dx = -grid;
    snake.dy = 0;
  } else if (e.key === "ArrowUp" && snake.dy === 0) {
    snake.dy = -grid;
    snake.dx = 0;
  } else if (e.key === "ArrowRight" && snake.dx === 0) {
    snake.dx = grid;
    snake.dy = 0;
  } else if (e.key === "ArrowDown" && snake.dy === 0) {
    snake.dy = grid;
    snake.dx = 0;
  }
});

function pauseGame() {
  paused = !paused;
  if (!paused && !gameOverFlag && started) requestAnimationFrame(loop);
}

function restartGame() {
  score = 0;
  speed = 6;
  snake.x = 160;
  snake.y = 160;
  snake.cells = [];
  snake.maxCells = 4;
  snake.dx = grid;
  snake.dy = 0;
  apple.x = getRandomInt(0, 20) * grid;
  apple.y = getRandomInt(0, 20) * grid;
  updateScore();
  paused = false;
  gameOverFlag = false;
  started = true;
  requestAnimationFrame(loop);
}

function startGame() {
  score = 0;
  speed = 6;
  snake.x = 160;
  snake.y = 160;
  snake.cells = [];
  snake.maxCells = 4;
  snake.dx = grid;
  snake.dy = 0;
  apple.x = getRandomInt(0, 20) * grid;
  apple.y = getRandomInt(0, 20) * grid;
  updateScore();
  paused = false;
  gameOverFlag = false;
  started = true;
  requestAnimationFrame(loop);
}

// initialize score display
updateScore();

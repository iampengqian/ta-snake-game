// Game modules will be imported here
import { Snake } from './Snake.js';
import { Food } from './Food.js';
import { Engine } from './Engine.js';

// Game initialization will happen here
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Create game instances
const gridSize = 20;
let snake = new Snake(gridSize);
let food = new Food(gridSize);
let engine = new Engine(snake, food, canvas, ctx, gridSize);

// Initialize snake direction listener
snake.addDirectionListener();

// Update score display
function updateScoreDisplay() {
    document.getElementById('currentScore').textContent = engine.score;
    document.getElementById('highScore').textContent = engine.highScore;
}

// Set up score update callback
engine.onScoreUpdate = updateScoreDisplay;

// Update display on game start and score changes
engine.onGameOver = () => {
    updateScoreDisplay();
    if (engine.score === engine.highScore && engine.score > 0) {
        setTimeout(() => {
            alert(`New High Score: ${engine.highScore}!`);
        }, 100);
    }
};

// Restart game functionality
document.getElementById('restartBtn').addEventListener('click', () => {
    engine.resetGame();
    snake = engine.snake;
    snake.addDirectionListener();
    updateScoreDisplay();
});

// Start the game
engine.start();
updateScoreDisplay();
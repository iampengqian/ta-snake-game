// Game modules will be imported here
import { Snake } from './Snake.js';
import { Food } from './Food.js';
import { Engine } from './Engine.js';

// Game initialization will happen here
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Create game instances
let snake = new Snake();
let food = new Food();
let engine = new Engine(snake, food, canvas, ctx);

// Initialize snake direction listener
snake.addDirectionListener();

// Update score display
function updateScoreDisplay() {
    document.getElementById('currentScore').textContent = engine.score;
    document.getElementById('highScore').textContent = engine.highScore;
}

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
    snake = new Snake();
    food = new Food();
    engine = new Engine(snake, food, canvas, ctx);
    updateScoreDisplay();
    engine.start();
});

// Restart game functionality
document.getElementById('restartBtn').addEventListener('click', () => {
    snake = new Snake();
    food = new Food();
    engine = new Engine(snake, food, canvas, ctx);
    snake.addDirectionListener();
    updateScoreDisplay();
    engine.start();
});

// Start the game
engine.start();
updateScoreDisplay();
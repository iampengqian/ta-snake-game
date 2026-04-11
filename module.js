// Game modules will be imported here
import { Snake } from './Snake.js';
import { Food } from './Food.js';
import { Engine } from './Engine.js';

// Game initialization will happen here
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Create game instances
const snake = new Snake();
const food = new Food();
const engine = new Engine(snake, food, canvas, ctx);

// Start the game
engine.start();
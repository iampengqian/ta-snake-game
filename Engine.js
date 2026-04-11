export class Engine {
    constructor(snake, food, canvas, ctx, gridSize = 20) {
        this.snake = snake;
        this.food = food;
        this.canvas = canvas;
        this.ctx = ctx;
        this.gridSize = gridSize;
        this.gameRunning = false;
        this.gameLoop = null;
        this.score = 0;
        this.highScore = this.loadHighScore();
        this.gameState = 'playing'; // 'playing', 'gameOver'
        this.onScoreUpdate = null;

        // Progressive speed configuration
        this.tickInterval = 200;  // Start at slowest speed
        this.minInterval = 100;   // Maximum speed (minimum interval)
        this.maxInterval = 200;   // Minimum speed (maximum interval)
        this.scoreElement = typeof document !== 'undefined' ? document.getElementById('score') : null;
        this.setupControls();
    }

    loadHighScore() {
        if (typeof localStorage === 'undefined') {
            return 0;
        }
        try {
            return parseInt(localStorage.getItem('snakeHighScore') || '0');
        } catch (error) {
            console.error('Failed to load high score from localStorage:', error);
            return 0;
        }
    }

    saveHighScore() {
        if (typeof localStorage === 'undefined') return;
        try {
            localStorage.setItem('snakeHighScore', this.highScore.toString());
        } catch (error) {
            console.error('Failed to save high score to localStorage:', error);
        }
    }

    updateScore() {
        this.score++;
        if (this.score > this.highScore) {
            this.highScore = this.score;
            this.saveHighScore();
        }

        // Trigger score update callback
        if (this.onScoreUpdate) {
            this.onScoreUpdate();
        }
    }

    resetGame() {
        this.score = 0;
        this.gameState = 'playing';
        this.snake = new Snake(this.gridSize);
        this.snake.addDirectionListener();
        this.food.respawn(this.snake.body);
        if (!this.gameRunning) {
            this.start();
        }
    }

    isGameOver() {
        return this.gameState === 'gameOver';
    }

    checkGameOver() {
        if (this.snake.checkCollision()) {
            this.gameState = 'gameOver';
            this.stop();
            return true;
        }
        return false;
    }

    start() {
        if (this.gameRunning) return;

        this.resetSpeed();
        this.gameRunning = true;
        this.updateGameLoop();
    }

    resetSpeed() {
        this.score = 0;
        this.tickInterval = this.maxInterval;  // Start at slowest speed
        if (this.scoreElement) {
            this.scoreElement.textContent = `Score: ${this.score}`;
        }
        this.updateGameLoop();
    }

    setupControls() {
        if (typeof document === 'undefined') return;

        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowUp':
                    if (this.snake.direction.y === 0) {
                        this.snake.direction = { x: 0, y: -1 };
                    }
                    break;
                case 'ArrowDown':
                    if (this.snake.direction.y === 0) {
                        this.snake.direction = { x: 0, y: 1 };
                    }
                    break;
                case 'ArrowLeft':
                    if (this.snake.direction.x === 0) {
                        this.snake.direction = { x: -1, y: 0 };
                    }
                    break;
                case 'ArrowRight':
                    if (this.snake.direction.x === 0) {
                        this.snake.direction = { x: 1, y: 0 };
                    }
                    break;
            }
        });
    }

    updateGameLoop() {
        if (this.gameLoop) {
            clearInterval(this.gameLoop);
        }
        if (!this.gameRunning) return;

        this.gameLoop = setInterval(() => {
            this.update();
            this.render();
        }, this.tickInterval);
    }

    stop() {
        this.gameRunning = false;
        if (this.gameLoop) {
            clearInterval(this.gameLoop);
            this.gameLoop = null;
        }
    }

    update() {
        // Move snake
        this.snake.move();

        // Check collision with food
        if (this.food.checkCollision(this.snake.body[0])) {
            this.score++;
            if (this.scoreElement) {
                this.scoreElement.textContent = `Score: ${this.score}`;
            }
            this.snake.grow();
            this.updateScore();
            this.food.respawn(this.snake.body);
            this.updateSpeed();
        }

        // Check collision with walls or self
        this.checkGameOver();

        if (this.isGameOver()) {
            this.onGameOver();
        }
    }

    updateSpeed() {
        const newInterval = Math.max(this.maxInterval - this.score * 10, this.minInterval);

        if (newInterval !== this.tickInterval) {
            this.tickInterval = newInterval;
            this.updateGameLoop();
        }
    }

    render() {
        // Clear canvas
        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw snake
        this.snake.draw(this.ctx, this.gridSize);

        // Draw food
        this.food.draw(this.ctx, this.gridSize);

        // Draw score
        this.drawScore();
    }

    drawScore() {
        this.ctx.fillStyle = '#333';
        this.ctx.font = '16px Arial';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(`Score: ${this.score}`, 10, 25);
        this.ctx.fillText(`High Score: ${this.highScore}`, 10, 45);

        if (this.isGameOver()) {
            this.ctx.textAlign = 'center';
            this.ctx.font = '24px Arial';
            this.ctx.fillText('Game Over!', this.canvas.width / 2, this.canvas.height / 2);
        }
    }

    onGameOver() {
        this.drawScore();
    }
}
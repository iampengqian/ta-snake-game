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
    }

    loadHighScore() {
        try {
            return parseInt(localStorage.getItem('snakeHighScore') || '0');
        } catch (error) {
            console.error('Failed to load high score from localStorage:', error);
            return 0;
        }
    }

    saveHighScore() {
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

        this.gameRunning = true;
        this.gameLoop = setInterval(() => {
            this.update();
            this.render();
        }, 100);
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
            this.snake.grow();
            this.updateScore();
            this.food.respawn(this.snake.body);
        }

        // Check collision with walls or self
        this.checkGameOver();

        if (this.isGameOver()) {
            this.onGameOver();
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
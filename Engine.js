export class Engine {
    constructor(snake, food, canvas, ctx) {
        this.snake = snake;
        this.food = food;
        this.canvas = canvas;
        this.ctx = ctx;
        this.gridSize = 20;
        this.gameRunning = false;
        this.gameLoop = null;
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
            this.food.respawn(this.snake.body);
        }

        // Check collision with walls or self
        if (this.snake.checkCollision()) {
            this.stop();
            alert('Game Over!');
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
    }
}
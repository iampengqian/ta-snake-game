export class Food {
    constructor() {
        this.position = this.generatePosition();
    }

    generatePosition() {
        return {
            x: Math.floor(Math.random() * 20),
            y: Math.floor(Math.random() * 20)
        };
    }

    respawn(snakeBody) {
        let newPosition;
        do {
            newPosition = this.generatePosition();
        } while (this.isOnSnake(newPosition, snakeBody));

        this.position = newPosition;
    }

    isOnSnake(position, snakeBody) {
        return snakeBody.some(segment =>
            segment.x === position.x && segment.y === position.y
        );
    }

    draw(ctx, gridSize) {
        ctx.fillStyle = '#FF5722';
        ctx.fillRect(
            this.position.x * gridSize,
            this.position.y * gridSize,
            gridSize - 2,
            gridSize - 2
        );
    }

    checkCollision(snakeHead) {
        return snakeHead.x === this.position.x && snakeHead.y === this.position.y;
    }
}
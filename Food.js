export class Food {
    constructor(gridSize = 20) {
        this.gridSize = gridSize;
        this.position = this.generatePosition();
    }

    generatePosition() {
        return {
            x: Math.floor(Math.random() * this.gridSize),
            y: Math.floor(Math.random() * this.gridSize)
        };
    }

    respawn(snakeBody) {
        // Get all possible positions
        const allPositions = [];
        for (let x = 0; x < this.gridSize; x++) {
            for (let y = 0; y < this.gridSize; y++) {
                allPositions.push({ x, y });
            }
        }

        // Filter out positions occupied by snake
        const availablePositions = allPositions.filter(pos =>
            !this.isOnSnake(pos, snakeBody)
        );

        // Handle edge case: no empty cells
        if (availablePositions.length === 0) {
            // If no available positions, don't respawn (game should end)
            return;
        }

        // Choose random position from available positions
        const randomIndex = Math.floor(Math.random() * availablePositions.length);
        this.position = availablePositions[randomIndex];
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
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
        // Get all empty positions on the board
        const emptyPositions = this.getEmptyPositions(snakeBody);

        // If there are no empty positions, handle the full board edge case
        if (emptyPositions.length === 0) {
            console.warn('Board is full - no food placement possible');
            return;
        }

        // Choose a random position from empty positions
        const randomIndex = Math.floor(Math.random() * emptyPositions.length);
        this.position = emptyPositions[randomIndex];
    }

    getEmptyPositions(snakeBody) {
        const allPositions = [];
        const gridSize = 20;

        // Generate all possible positions
        for (let x = 0; x < gridSize; x++) {
            for (let y = 0; y < gridSize; y++) {
                allPositions.push({ x, y });
            }
        }

        // Filter out positions occupied by snake
        return allPositions.filter(pos => !this.isOnSnake(pos, snakeBody));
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
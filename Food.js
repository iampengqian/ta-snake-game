export class Food {
    constructor() {
        this.boardSize = 20;
        this.position = this.generatePosition();
    }

    generatePosition() {
        return {
            x: Math.floor(Math.random() * this.boardSize),
            y: Math.floor(Math.random() * this.boardSize)
        };
    }

    respawn(snakeBody) {
        // Get all empty positions
        const emptyPositions = this.getEmptyPositions(snakeBody);

        // If no empty positions, handle full board edge case
        if (emptyPositions.length === 0) {
            console.warn('Board is full - cannot place food');
            return;
        }

        // Randomly select from empty positions
        const randomIndex = Math.floor(Math.random() * emptyPositions.length);
        this.position = emptyPositions[randomIndex];
    }

    getEmptyPositions(snakeBody) {
        const occupied = new Set();
        snakeBody.forEach(segment => {
            occupied.add(`${segment.x},${segment.y}`);
        });

        const emptyPositions = [];
        for (let x = 0; x < this.boardSize; x++) {
            for (let y = 0; y < this.boardSize; y++) {
                if (!occupied.has(`${x},${y}`)) {
                    emptyPositions.push({ x, y });
                }
            }
        }

        return emptyPositions;
    }

    isOnSnake(position, snakeBody) {
        return snakeBody.some(segment =>
            segment.x === position.x && segment.y === position.y
        );
    }

    checkCollision(snakeHead) {
        return snakeHead.x === this.position.x && snakeHead.y === this.position.y;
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
}
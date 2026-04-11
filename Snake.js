export class Snake {
    static opposites = {
        'up': 'down',
        'down': 'up',
        'left': 'right',
        'right': 'left'
    };

    constructor(gridSize = 20) {
        this.gridSize = gridSize;
        this.reset();
    }

    reset() {
        this.body = [
            { x: 10, y: 10 },
            { x: 9, y: 10 },
            { x: 8, y: 10 }
        ];
        this.direction = 'right';
        this.lastDirection = 'right';
        this.bufferQueue = [];
        this.isMoving = false;
        this.growth = 0;
    }

    addDirectionListener() {
        // Check if document is available (browser environment)
        if (typeof document !== 'undefined') {
            this.removeDirectionListener();
            document.addEventListener('keydown', this.handleKeyPress = this.handleKeyPress.bind(this));
        }
    }

    removeDirectionListener() {
        if (typeof document !== 'undefined' && this.handleKeyPress) {
            document.removeEventListener('keydown', this.handleKeyPress);
        }
    }

    handleKeyPress(event) {
        const keyMap = {
            'ArrowUp': 'up',
            'ArrowDown': 'down',
            'ArrowLeft': 'left',
            'ArrowRight': 'right',
            'w': 'up',
            's': 'down',
            'a': 'left',
            'd': 'right'
        };

        const newDirection = keyMap[event.key];
        if (!newDirection) return;

        event.preventDefault();

        // Determine the reference direction for validation
        const referenceDirection = this.bufferQueue.length > 0 ?
            this.bufferQueue[this.bufferQueue.length - 1] : this.lastDirection;

        if (newDirection === Snake.opposites[referenceDirection]) {
            return;
        }

        // If not moving, set direction immediately
        if (!this.isMoving) {
            this.direction = newDirection;
            this.lastDirection = newDirection;
        } else {
            // Buffer the input if snake is currently moving
            if (this.bufferQueue.length < 2) {
                this.bufferQueue.push(newDirection);
            }
        }
    }

    processBuffer() {
        if (this.bufferQueue.length > 0) {
            const nextDirection = this.bufferQueue.shift();

            if (nextDirection !== Snake.opposites[this.lastDirection]) {
                this.direction = nextDirection;
                this.lastDirection = nextDirection;
            }
        }
    }

    move() {
        this.processBuffer();

        const head = { ...this.body[0] };

        switch (this.direction) {
            case 'up':
                head.y--;
                break;
            case 'down':
                head.y++;
                break;
            case 'left':
                head.x--;
                break;
            case 'right':
                head.x++;
                break;
        }

        // Wrap around edges
        if (head.x < 0) head.x = this.gridSize - 1;
        if (head.x >= this.gridSize) head.x = 0;
        if (head.y < 0) head.y = this.gridSize - 1;
        if (head.y >= this.gridSize) head.y = 0;

        this.body.unshift(head);

        // Only shrink if not growing
        if (this.growth > 0) {
            this.growth--;
        } else {
            this.shrink();
        }

        this.isMoving = true;

        return head;
    }

    grow() {
        this.growth++;
    }

    shrink() {
        if (this.body.length > 1) {
            this.body.pop();
        }
    }

    checkSelfCollision() {
        const head = this.body[0];
        for (let i = 1; i < this.body.length; i++) {
            if (head.x === this.body[i].x && head.y === this.body[i].y) {
                return true;
            }
        }
        return false;
    }

checkCollision() {
      // Wall collision - now handled by wrap-around, so no wall collision
      // Only check self collision
      return this.checkSelfCollision();
  }

    getHead() {
        return this.body[0];
    }

    getDirection() {
        return this.direction;
    }

    getBody() {
        return [...this.body];
    }

    draw(ctx, gridSize) {
        ctx.fillStyle = '#4CAF50';
        this.body.forEach(segment => {
            ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
        });
    }
}
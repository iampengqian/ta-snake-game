export class Snake {
    constructor(gridSize = 20) {
        this.gridSize = gridSize;
        this.reset();
        this.bufferQueue = [];
        this.lastDirection = null;
        this.isMoving = false;
    }

    reset() {
        this.body = [
            { x: 10, y: 10 },
            { x: 9, y: 10 },
            { x: 8, y: 10 }
        ];
        this.direction = 'right';
        this.nextDirection = 'right';
        this.bufferQueue = [];
        this.lastDirection = 'right';
        this.isMoving = false;
    }

    addDirectionListener() {
        // Check if document is available (browser environment)
        if (typeof document !== 'undefined') {
            document.addEventListener('keydown', (e) => this.handleKeyPress(e));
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

        // Prevent reverse direction
        const opposites = {
            'up': 'down',
            'down': 'up',
            'left': 'right',
            'right': 'left'
        };

        if (newDirection === opposites[this.lastDirection]) {
            return;
        }

        // Buffer the input if snake is currently moving
        if (this.isMoving) {
            this.bufferQueue.push(newDirection);
        } else {
            this.direction = newDirection;
            this.lastDirection = newDirection;
        }
    }

    processBuffer() {
        if (this.bufferQueue.length > 0) {
            const nextDirection = this.bufferQueue.shift();
            const opposites = {
                'up': 'down',
                'down': 'up',
                'left': 'right',
                'right': 'left'
            };

            if (nextDirection !== opposites[this.lastDirection]) {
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
        this.isMoving = true;

        return head;
    }

    grow() {
        // Don't remove tail when growing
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

    getHead() {
        return this.body[0];
    }

    getDirection() {
        return this.direction;
    }

    getBody() {
        return [...this.body];
    }
}
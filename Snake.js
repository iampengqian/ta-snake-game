export class Snake {
    constructor() {
        this.body = [
            { x: 10, y: 10 }
        ];
        this.direction = { x: 0, y: 0 };
        this.growth = 0;
    }

    move() {
        const head = { ...this.body[0] };
        head.x += this.direction.x;
        head.y += this.direction.y;

        this.body.unshift(head);

        if (this.growth > 0) {
            this.growth--;
        } else {
            this.body.pop();
        }
    }

    grow() {
        this.growth++;
    }

    checkCollision() {
        const head = this.body[0];

        // Wall collision
        if (head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 20) {
            return true;
        }

        // Self collision
        for (let i = 1; i < this.body.length; i++) {
            if (head.x === this.body[i].x && head.y === this.body[i].y) {
                return true;
            }
        }

        return false;
    }

    draw(ctx, gridSize) {
        ctx.fillStyle = '#4CAF50';
        this.body.forEach(segment => {
            ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
        });
    }
}
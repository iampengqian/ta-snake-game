import { Food } from './Food.js';

describe('Food', () => {
    let food;

    beforeEach(() => {
        food = new Food();
    });

    test('Food placement generates valid coordinates', () => {
        expect(food.position.x).toBeGreaterThanOrEqual(0);
        expect(food.position.x).toBeLessThan(20);
        expect(food.position.y).toBeGreaterThanOrEqual(0);
        expect(food.position.y).toBeLessThan(20);
    });

    test('Food collision detection returns true for snake overlap', () => {
        const snakeHead = { x: 10, y: 10 };
        food.position = { x: 10, y: 10 };

        expect(food.checkCollision(snakeHead)).toBe(true);
    });

    test('Food collision detection returns false for no overlap', () => {
        const snakeHead = { x: 10, y: 10 };
        food.position = { x: 11, y: 11 };

        expect(food.checkCollision(snakeHead)).toBe(false);
    });

    test('Food placement avoids snake body coordinates', () => {
        const snakeBody = [
            { x: 5, y: 5 },
            { x: 5, y: 6 },
            { x: 6, y: 5 }
        ];

        food.respawn(snakeBody);

        // Ensure food is not on any part of the snake
        const isOnSnake = snakeBody.some(segment =>
            segment.x === food.position.x && segment.y === food.position.y
        );

        expect(isOnSnake).toBe(false);
    });

    test('Handles full board edge case - no empty cells', () => {
        // Create a snake that occupies every cell on the board
        const snakeBody = [];
        for (let x = 0; x < 20; x++) {
            for (let y = 0; y < 20; y++) {
                snakeBody.push({ x, y });
            }
        }

        // This should not throw an error
        expect(() => {
            food.respawn(snakeBody);
        }).not.toThrow();
    });

    test('Respawn places food in empty space', () => {
        const snakeBody = [
            { x: 10, y: 10 },
            { x: 11, y: 10 },
            { x: 12, y: 10 }
        ];

        food.respawn(snakeBody);

        // Verify position is within bounds
        expect(food.position.x).toBeGreaterThanOrEqual(0);
        expect(food.position.x).toBeLessThan(20);
        expect(food.position.y).toBeGreaterThanOrEqual(0);
        expect(food.position.y).toBeLessThan(20);

        // Verify not on snake
        const isOnSnake = snakeBody.some(segment =>
            segment.x === food.position.x && segment.y === food.position.y
        );
        expect(isOnSnake).toBe(false);
    });

    test('getEmptyPositions returns all positions when snake is empty', () => {
        const snakeBody = [];
        const emptyPositions = food.getEmptyPositions(snakeBody);

        expect(emptyPositions.length).toBe(400); // 20x20 grid
    });

    test('getEmptyPositions excludes snake positions', () => {
        const snakeBody = [
            { x: 5, y: 5 },
            { x: 10, y: 10 }
        ];

        const emptyPositions = food.getEmptyPositions(snakeBody);
        expect(emptyPositions.length).toBe(398); // 400 - 2 snake segments

        // Verify none of the snake positions are in emptyPositions
        snakeBody.forEach(segment => {
            expect(emptyPositions.some(pos => pos.x === segment.x && pos.y === segment.y))
                .toBe(false);
        });
    });
});
import { Food } from './Food.js';

describe('Food Class', () => {
    let food;

    beforeEach(() => {
        food = new Food();
    });

    describe('Food placement generates valid coordinates', () => {
        test('should generate positions within board bounds', () => {
            // Generate multiple positions to test randomness
            for (let i = 0; i < 100; i++) {
                const pos = food.generatePosition();
                expect(pos.x).toBeGreaterThanOrEqual(0);
                expect(pos.x).toBeLessThan(20);
                expect(pos.y).toBeGreaterThanOrEqual(0);
                expect(pos.y).toBeLessThan(20);
            }
        });

        test('should create food at valid initial position', () => {
            expect(food.position.x).toBeGreaterThanOrEqual(0);
            expect(food.position.x).toBeLessThan(20);
            expect(food.position.y).toBeGreaterThanOrEqual(0);
            expect(food.position.y).toBeLessThan(20);
        });
    });

    describe('Food collision detection', () => {
        test('should return true when snake head collides with food', () => {
            const snakeHead = { x: food.position.x, y: food.position.y };
            expect(food.checkCollision(snakeHead)).toBe(true);
        });

        test('should return false when snake head does not collide with food', () => {
            const snakeHead = { x: food.position.x + 1, y: food.position.y };
            expect(food.checkCollision(snakeHead)).toBe(false);
        });
    });

    describe('Food placement avoids snake body coordinates', () => {
        test('should respawn at empty position when snake is present', () => {
            const snakeBody = [
                { x: 10, y: 10 },
                { x: 10, y: 11 },
                { x: 10, y: 12 }
            ];

            // Store original position
            const originalPosition = { ...food.position };

            // Respawn food
            food.respawn(snakeBody);

            // Check that food is not on snake
            const isOnSnake = snakeBody.some(segment =>
                segment.x === food.position.x && segment.y === food.position.y
            );
            expect(isOnSnake).toBe(false);

            // Check that food moved to a new position
            expect(food.position.x).not.toBe(originalPosition.x) ||
            expect(food.position.y).not.toBe(originalPosition.y);
        });

        test('should detect when food is on snake body', () => {
            const snakeBody = [
                { x: 5, y: 5 },
                { x: 6, y: 5 },
                { x: 7, y: 5 }
            ];

            const positionOnSnake = { x: 5, y: 5 };
            expect(food.isOnSnake(positionOnSnake, snakeBody)).toBe(true);

            const positionNotOnSnake = { x: 0, y: 0 };
            expect(food.isOnSnake(positionNotOnSnake, snakeBody)).toBe(false);
        });
    });

    describe('Handles full board edge case - no empty cells', () => {
        test('should handle full board scenario without error', () => {
            // Create a snake that occupies the entire board
            const fullSnakeBody = [];
            for (let x = 0; x < 20; x++) {
                for (let y = 0; y < 20; y++) {
                    fullSnakeBody.push({ x, y });
                }
            }

            // This should not throw an error
            expect(() => {
                food.respawn(fullSnakeBody);
            }).not.toThrow();

            // Position should remain unchanged or be handled gracefully
            expect(food.position).toBeDefined();
        });
    });

    describe('getEmptyPositions method', () => {
        test('should return empty positions correctly', () => {
            const snakeBody = [
                { x: 0, y: 0 },
                { x: 1, y: 1 },
                { x: 2, y: 2 }
            ];

            const emptyPositions = food.getEmptyPositions(snakeBody);

            // Should return 400 - 3 = 397 positions (20x20 board minus 3 snake segments)
            expect(emptyPositions.length).toBe(397);

            // None of the empty positions should be in the snake
            emptyPositions.forEach(pos => {
                const isOnSnake = snakeBody.some(segment =>
                    segment.x === pos.x && segment.y === pos.y
                );
                expect(isOnSnake).toBe(false);
            });
        });

        test('should return empty array when board is full', () => {
            const fullSnakeBody = [];
            for (let x = 0; x < 20; x++) {
                for (let y = 0; y < 20; y++) {
                    fullSnakeBody.push({ x, y });
                }
            }

            const emptyPositions = food.getEmptyPositions(fullSnakeBody);
            expect(emptyPositions.length).toBe(0);
        });
    });
});
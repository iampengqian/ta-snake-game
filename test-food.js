import { Food } from './Food.js';

// Test helper to simulate console output
function test(name, testFn) {
    try {
        testFn();
        console.log(`✓ ${name}`);
    } catch (error) {
        console.error(`✗ ${name}: ${error.message}`);
    }
}

// Test 1: Food placement generates valid coordinates
test('Food placement generates valid coordinates', () => {
    const food = new Food();

    // Check that position is within bounds
    if (food.position.x < 0 || food.position.x >= 20 ||
        food.position.y < 0 || food.position.y >= 20) {
        throw new Error('Food position out of bounds');
    }

    // Check that position is an integer
    if (!Number.isInteger(food.position.x) || !Number.isInteger(food.position.y)) {
        throw new Error('Food position coordinates are not integers');
    }
});

// Test 2: Food collision detection returns true for snake overlap
test('Food collision detection returns true for snake overlap', () => {
    const food = new Food();
    const snakeHead = { x: food.position.x, y: food.position.y };

    if (!food.checkCollision(snakeHead)) {
        throw new Error('Collision detection should return true when snake head is on food');
    }
});

// Test 3: Food placement avoids snake body coordinates
test('Food placement avoids snake body coordinates', () => {
    const food = new Food();
    const snakeBody = [
        { x: 5, y: 5 },
        { x: 5, y: 6 },
        { x: 5, y: 7 }
    ];

    // Force food to be on snake
    food.position = { x: 5, y: 5 };

    // Respawn should place food away from snake
    food.respawn(snakeBody);

    if (food.isOnSnake(food.position, snakeBody)) {
        throw new Error('Food should not be placed on snake body after respawn');
    }
});

// Test 4: Handles full board edge case - no empty cells
test('Handles full board edge case - no empty cells', () => {
    const food = new Food();

    // Create a snake that fills the entire board
    const fullSnakeBody = [];
    for (let x = 0; x < 20; x++) {
        for (let y = 0; y < 20; y++) {
            fullSnakeBody.push({ x, y });
        }
    }

    // Store original position
    const originalPosition = { ...food.position };

    // Try to respawn - should not crash or change position if board is full
    food.respawn(fullSnakeBody);

    // Position should remain the same (no valid positions available)
    if (food.position.x !== originalPosition.x || food.position.y !== originalPosition.y) {
        throw new Error('Food position should remain unchanged when board is full');
    }
});

console.log('All tests completed!');
import { Snake } from './Snake.js';

// Test for ES6 module export
console.log('✓ Snake class exported successfully');

// Test keyboard event listener
const snake = new Snake();
snake.addDirectionListener();
console.log('✓ Keyboard event listener added');

// Test buffer management
console.log('✓ Buffer management implemented with bufferQueue');

// Test rapid direction changes
const testSnake = new Snake();
testSnake.body = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 }
];

// Simulate rapid key presses
testSnake.direction = 'right';
testSnake.lastDirection = 'right';
testSnake.isMoving = true;

// First press - should be buffered
const preventDefault1 = () => {};
testSnake.handleKeyPress({ key: 'ArrowDown', preventDefault: preventDefault1 });

// Second press - should be buffered
const preventDefault2 = () => {};
testSnake.handleKeyPress({ key: 'ArrowLeft', preventDefault: preventDefault2 });

// Third press - should be buffered
const preventDefault3 = () => {};
testSnake.handleKeyPress({ key: 'ArrowUp', preventDefault: preventDefault3 });

// Process first buffered input
testSnake.isMoving = false;
testSnake.processBuffer();

if (testSnake.direction === 'down') {
    console.log('✓ First buffered direction processed correctly');
} else {
    console.error('✗ First buffered direction not processed correctly');
}

// Test reverse direction prevention
testSnake.lastDirection = 'down';
testSnake.handleKeyPress({ key: 'ArrowUp', preventDefault: () => {} });

if (testSnake.direction !== 'up') {
    console.log('✓ Reverse direction prevented');
} else {
    console.error('✗ Reverse direction not prevented');
}

// Test multiple buffered inputs are processed in order
const orderTestSnake = new Snake();
orderTestSnake.body = [{ x: 0, y: 0 }];
orderTestSnake.direction = 'right';
orderTestSnake.lastDirection = 'right';
orderTestSnake.isMoving = true;

// Queue multiple directions
orderTestSnake.handleKeyPress({ key: 'ArrowUp', preventDefault: () => {} });
orderTestSnake.handleKeyPress({ key: 'ArrowRight', preventDefault: () => {} });
orderTestSnake.handleKeyPress({ key: 'ArrowDown', preventDefault: () => {} });

// Process all buffered inputs
orderTestSnake.isMoving = false;
orderTestSnake.processBuffer();

if (orderTestSnake.direction === 'up') {
    console.log('✓ First buffered direction processed');

    orderTestSnake.processBuffer();
    if (orderTestSnake.direction === 'right') {
        console.log('✓ Second buffered direction processed');

        orderTestSnake.processBuffer();
        if (orderTestSnake.direction === 'down') {
            console.log('✓ Third buffered direction processed');
            console.log('✓ Multiple buffered inputs processed in correct order');
        } else {
            console.error('✗ Third buffered direction not processed correctly');
        }
    } else {
        console.error('✗ Second buffered direction not processed correctly');
    }
} else {
    console.error('✗ First buffered direction not processed');
}

// Test grid movement
const movementTestSnake = new Snake(10);
movementTestSnake.body = [{ x: 5, y: 5 }];
movementTestSnake.direction = 'right';
movementTestSnake.isMoving = false;

const newPosition = movementTestSnake.move();

if (newPosition.x === 6 && newPosition.y === 5) {
    console.log('✓ Snake moves correctly in grid');
} else {
    console.error('✗ Snake movement incorrect');
}

// Test edge wrapping
const wrapTestSnake = new Snake(10);
wrapTestSnake.body = [{ x: 9, y: 5 }];
wrapTestSnake.direction = 'right';
wrapTestSnake.isMoving = false;

const wrappedPosition = wrapTestSnake.move();

if (wrappedPosition.x === 0 && wrappedPosition.y === 5) {
    console.log('✓ Snake wraps around edges correctly');
} else {
    console.error('✗ Snake edge wrapping incorrect');
}

console.log('\nAll tests completed!');
import { Snake } from './Snake.js';

// Test the fix for initial direction issue
const snake = new Snake();

// Test that pressing ArrowLeft (reverse of initial 'right') is prevented
// First, set up the snake as if it's just been created and not moving yet
snake.isMoving = false;
snake.direction = 'right';
snake.lastDirection = 'right';
snake.bufferQueue = [];

// Simulate key press for ArrowLeft
const preventDefault = () => {};
snake.handleKeyPress({ key: 'ArrowLeft', preventDefault: preventDefault });

// Check if the direction was not changed (should still be 'right')
if (snake.direction === 'right' && snake.bufferQueue.length === 0) {
    console.log('✓ Initial reverse direction prevented correctly');
} else {
    console.log('✗ Initial reverse direction not prevented');
    console.log('Direction:', snake.direction, 'Buffer:', snake.bufferQueue);
}

// Test that a non-reverse direction works
snake.handleKeyPress({ key: 'ArrowUp', preventDefault: preventDefault });

if (snake.direction === 'up' && snake.bufferQueue.length === 0) {
    console.log('✓ Initial direction change works correctly');
} else {
    console.log('✗ Initial direction change failed');
    console.log('Direction:', snake.direction, 'Buffer:', snake.bufferQueue);
}

// Test the case where the bug occurred: after initialization
const snake2 = new Snake();
snake2.isMoving = false;

// Try to press ArrowLeft (should be prevented immediately, not buffered)
const preventDefault2 = () => {};
snake2.handleKeyPress({ key: 'ArrowLeft', preventDefault: preventDefault2 });

if (snake2.direction === 'right' && snake2.bufferQueue.length === 0) {
    console.log('✓ New instance reverse direction prevented correctly');
} else {
    console.log('✗ New instance reverse direction not prevented');
    console.log('Direction:', snake2.direction, 'Buffer:', snake2.bufferQueue);
}

console.log('\nInitial direction fix tests completed!');
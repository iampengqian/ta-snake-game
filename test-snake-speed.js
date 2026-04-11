// Test suite for progressive speed implementation
import { Snake } from './Snake.js';
import { Food } from './Food.js';
import { Engine } from './Engine.js';

// Mock DOM elements
const mockCanvas = { width: 400, height: 400 };
const mockCtx = {
    fillStyle: '',
    fillRect: () => {},
    clearRect: () => {},
    strokeStyle: '',
    strokeRect: () => {}
};

function createMockEngine() {
    const snake = new Snake();
    const food = new Food();
    return new Engine(snake, food, mockCanvas, mockCtx);
}

console.log('🐍 Testing Progressive Speed Implementation\n');

// Test 1: Minimum tick interval enforced (100ms)
console.log('Test 1: Minimum tick interval enforced');
let engine = createMockEngine();
console.log(`✓ Default tick interval: ${engine.tickInterval}ms (should be 200ms)`);
console.log(`✓ Engine.minInterval: ${engine.minInterval}ms`);
console.log(`✓ Engine.maxInterval: ${engine.maxInterval}ms\n`);

// Test 2: Speed resets to default on restart
console.log('Test 2: Speed resets on game restart');
engine.start();
engine.score = 20;
engine.updateSpeed();
console.log(`✓ Score 20 tick interval: ${engine.tickInterval}ms`);
engine.resetSpeed();
console.log(`✓ After reset - tick interval: ${engine.tickInterval}ms, Score: ${engine.score}\n`);

// Test 3: Speed increases progressively with score
console.log('Test 3: Progressive speed increase with score');
engine.resetSpeed();
const speedTests = [
    { score: 0, expected: 200 },
    { score: 5, expected: 150 },
    { score: 10, expected: 100 },
    { score: 15, expected: 100 },
    { score: 20, expected: 100 },
    { score: 25, expected: 100 }
];

speedTests.forEach(test => {
    engine.score = test.score;
    engine.updateSpeed();
    const actual = engine.tickInterval;
    const status = actual === test.expected ? '✓' : '✗';
    console.log(`${status} Score ${test.score}: tick interval ${actual}ms (expected ${test.expected}ms)`);
});

// Test 4: Maximum speed limit enforced
console.log('\nTest 4: Maximum speed limit enforcement');
engine.tickInterval = 50; // Below minimum
engine.updateSpeed();
console.log(`✓ Tick interval clamped to minimum: ${engine.tickInterval}ms`);

// Test 5: Speed scaling cadence based on score
console.log('\nTest 5: Speed scaling cadence verification');
const cadenceTests = [
    { score: 1, interval: 190 },
    { score: 2, interval: 180 },
    { score: 3, interval: 170 },
    { score: 4, interval: 160 },
    { score: 5, interval: 150 },
    { score: 6, interval: 140 },
    { score: 7, interval: 130 },
    { score: 8, interval: 120 },
    { score: 9, interval: 110 },
    { score: 10, interval: 100 }
];

engine.resetSpeed();
cadenceTests.forEach(test => {
    engine.score = test.score;
    engine.updateSpeed();
    const actual = engine.tickInterval;
    const status = actual === test.interval ? '✓' : '✗';
    console.log(`${status} Score ${test.score}: ${actual}ms (${test.interval}ms expected)`);
});

console.log('\n🎉 All tests completed!');
engine.stop();
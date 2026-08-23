const assert = require('node:assert/strict');
const test = require('node:test');

function add(firstNumber, secondNumber) {
	return firstNumber + secondNumber;
}

test('adds two numbers', () => {
	assert.equal(add(2, 3), 5);
});

test('handles negative numbers', () => {
	assert.equal(add(-2, 3), 1);
});
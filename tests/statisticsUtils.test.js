import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { sum, average, max } from '../AT00CK37-3004/src/math/statisticsUtils.js';

const closeTo = (actual, expected, eps = 1e-9) =>
  assert.ok(Math.abs(actual - expected) < eps, `expected ${actual} to be close to ${expected}`);

describe('sum', () => {
  test('adds positive integers', () => {
    assert.equal(sum([1, 2, 3, 4]), 10);
  });

  test('works with a single element', () => {
    assert.equal(sum([42]), 42);
  });

  test('handles negative numbers', () => {
    assert.equal(sum([-1, -2, -3]), -6);
  });

  test('handles mixed positive and negative numbers that cancel out', () => {
    assert.equal(sum([5, -5]), 0);
  });

  test('handles decimals (with floating point tolerance)', () => {
    closeTo(sum([0.1, 0.2, 0.3]), 0.6);
  });

  test('handles zeros', () => {
    assert.equal(sum([0, 0, 0]), 0);
  });

  test('handles large numbers', () => {
    assert.equal(sum([1e9, 2e9, 3e9]), 6e9);
  });

  test('does not mutate the input array', () => {
    const input = [3, 1, 2];
    sum(input);
    assert.deepEqual(input, [3, 1, 2]);
  });

  test('UNSPECIFIED: empty array returns 0', () => {
    assert.equal(sum([]), 0);
  });
});

describe('average', () => {
  test('calculates the average of integers', () => {
    assert.equal(average([2, 4, 6]), 4);
  });

  test('returns the element itself for a single-element array', () => {
    assert.equal(average([7]), 7);
  });

  test('can return a non-integer result', () => {
    assert.equal(average([1, 2]), 1.5);
  });

  test('handles negative numbers', () => {
    assert.equal(average([-2, -4, -6]), -4);
  });

  test('handles mixed signs', () => {
    assert.equal(average([-10, 10]), 0);
  });

  test('handles decimals (with floating point tolerance)', () => {
    closeTo(average([0.5, 1.5, 2.5]), 1.5);
  });

  test('is not affected by element order', () => {
    assert.equal(average([1, 5, 9]), average([9, 1, 5]));
  });

  test('does not mutate the input array', () => {
    const input = [1, 2, 3];
    average(input);
    assert.deepEqual(input, [1, 2, 3]);
  });

  test('UNSPECIFIED: empty array throws or returns NaN (never a misleading number)', () => {
    let result;
    try {
      result = average([]);
    } catch {
      return; // throwing is acceptable
    }
    assert.ok(Number.isNaN(result), `expected NaN but got ${result}`);
  });
});

describe('max', () => {
  test('finds the maximum of positive numbers', () => {
    assert.equal(max([1, 5, 3]), 5);
  });

  test('works with a single element', () => {
    assert.equal(max([9]), 9);
  });

  test('finds the maximum when all numbers are negative', () => {
    assert.equal(max([-5, -1, -10]), -1);
  });

  test('works when the maximum is the first element', () => {
    assert.equal(max([10, 2, 3]), 10);
  });

  test('works when the maximum is the last element', () => {
    assert.equal(max([2, 3, 10]), 10);
  });

  test('handles duplicate maximum values', () => {
    assert.equal(max([4, 9, 9, 1]), 9);
  });

  test('handles decimals', () => {
    assert.equal(max([1.5, 1.25, 1.75]), 1.75);
  });

  test('does not mutate the input array', () => {
    const input = [3, 1, 2];
    max(input);
    assert.deepEqual(input, [3, 1, 2]);
  });

  test('UNSPECIFIED: empty array throws, or returns -Infinity/undefined/NaN', () => {
    let result;
    try {
      result = max([]);
    } catch {
      return;
    }
    assert.ok(
      result === -Infinity || result === undefined || Number.isNaN(result),
      `unexpected result for empty array: ${result}`
    );
  });
});

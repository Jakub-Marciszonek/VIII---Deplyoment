import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { divide } from '../AT00CK37-3004/src/math/basicMathUtils.js';
import { roundTo } from '../AT00CK37-3004/src/math/roundingUtils.js';

describe('divide', () => {
  test('divides evenly', () => {
    assert.equal(divide(10, 2), 5);
  });

  test('returns a decimal when not evenly divisible', () => {
    assert.equal(divide(7, 2), 3.5);
  });

  test('dividing by 1 returns the same number', () => {
    assert.equal(divide(9, 1), 9);
  });

  test('zero divided by a non-zero number is 0', () => {
    assert.equal(divide(0, 5), 0);
  });

  test('handles negative numerator', () => {
    assert.equal(divide(-10, 2), -5);
  });

  test('handles negative denominator', () => {
    assert.equal(divide(10, -2), -5);
  });

  test('negative divided by negative is positive', () => {
    assert.equal(divide(-10, -2), 5);
  });

  test('handles decimals', () => {
    assert.equal(divide(1, 4), 0.25);
  });

  test('dividing by a number greater than the numerator gives a value below 1', () => {
    assert.equal(divide(1, 10), 0.1);
  });

  test('UNSPECIFIED: division by zero throws or returns a non-finite number, never a finite one', () => {
    let result;
    try {
      result = divide(1, 0);
    } catch {
      return; // throwing is acceptable
    }
    assert.ok(!Number.isFinite(result), `expected Infinity/NaN but got ${result}`);
  });
});

describe('roundTo', () => {
  test('rounds down to 2 decimals', () => {
    assert.equal(roundTo(3.14159, 2), 3.14);
  });

  test('rounds up to 2 decimals', () => {
    assert.equal(roundTo(2.678, 2), 2.68);
  });

  test('rounds to 0 decimals (integer)', () => {
    assert.equal(roundTo(1234.5678, 0), 1235);
  });

  test('rounds to 1 decimal', () => {
    assert.equal(roundTo(9.96, 1), 10);
  });

  test('leaves a number unchanged if it already has fewer decimals', () => {
    assert.equal(roundTo(5, 2), 5);
    assert.equal(roundTo(5.5, 3), 5.5);
  });

  test('handles zero', () => {
    assert.equal(roundTo(0, 3), 0);
  });

  test('handles negative numbers', () => {
    assert.equal(roundTo(-2.567, 1), -2.6);
  });

  test('cleans up floating point noise (0.1 + 0.2)', () => {
    assert.equal(roundTo(0.1 + 0.2, 2), 0.3);
  });

  test('rounds to many decimals', () => {
    assert.equal(roundTo(1.23456789, 5), 1.23457);
  });

  test('rounds a halfway value up (positive)', () => {
    assert.equal(roundTo(2.5, 0), 3);
  });
});

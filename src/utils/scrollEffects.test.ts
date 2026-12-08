import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateParallaxOffset,
  getStaggerDelayMs,
  shouldAnimateMotion,
} from './scrollEffects';

test('getStaggerDelayMs computes bounded sequential delays for grid cards', () => {
  assert.equal(getStaggerDelayMs(0), 0);
  assert.equal(getStaggerDelayMs(1), 85);
  assert.equal(getStaggerDelayMs(2), 170);
  assert.equal(getStaggerDelayMs(10), 340);
  assert.equal(getStaggerDelayMs(-2), 0);
});

test('calculateParallaxOffset clamps vertical travel cleanly within safe bounds', () => {
  assert.equal(calculateParallaxOffset(0, 0, 0.18, 44), 0);
  assert.equal(calculateParallaxOffset(100, 0, 0.18, 44), 18);
  assert.equal(calculateParallaxOffset(5000, 0, 0.18, 44), 44);
  assert.equal(calculateParallaxOffset(-5000, 0, 0.18, 44), -44);
  assert.equal(calculateParallaxOffset(2800, 3000, 0.26, 68), -52);
  assert.equal(calculateParallaxOffset(3200, 3000, 0.26, 68), 52);
});

test('shouldAnimateMotion respects prefers-reduced-motion setting', () => {
  assert.equal(shouldAnimateMotion(false), true);
  assert.equal(shouldAnimateMotion(true), false);
});

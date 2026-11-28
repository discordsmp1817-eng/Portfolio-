import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeSplashFontSize,
  computeEntryFlightTransforms,
  computeScrollProgress,
  computeCardTilt,
  computeMagneticOffset,
  easeOutCubicCount,
} from './animationMath';

test('computeSplashFontSize clamps between 48px and 84px', () => {
  assert.equal(computeSplashFontSize(320, 300), 48);
  assert.equal(computeSplashFontSize(1440, 900), 84);
  assert.equal(computeSplashFontSize(500, 500), 70);
});

test('computeEntryFlightTransforms centers and docks accurately', () => {
  const transforms = computeEntryFlightTransforms(
    { left: 0, top: 0, width: 100, height: 100 },
    { left: 100, top: 20, width: 40, height: 40 },
    1000,
    800
  );
  assert.equal(transforms.appearStart, 'translate(450px, 374px) scale(0.92)');
  assert.equal(transforms.centered, 'translate(450px, 350px) scale(1)');
  assert.equal(transforms.docked, 'translate(70px, -10px) scale(0.4)');
});

test('computeScrollProgress handles bounds and zero maxScroll', () => {
  assert.equal(computeScrollProgress(0, 800, 800), 0);
  assert.equal(computeScrollProgress(500, 1800, 800), 0.5);
  assert.equal(computeScrollProgress(1200, 1800, 800), 1);
  assert.equal(computeScrollProgress(-50, 1800, 800), 0);
});

test('computeCardTilt computes center 0 and edge extremes', () => {
  const rect = { left: 100, top: 100, width: 200, height: 200 };
  assert.deepEqual(computeCardTilt(200, 200, rect), { rotateX: -0, rotateY: 0 });
  assert.deepEqual(computeCardTilt(300, 100, rect), { rotateX: 6, rotateY: 6 });
  assert.deepEqual(computeCardTilt(100, 300, rect), { rotateX: -6, rotateY: -6 });
});

test('computeMagneticOffset scales delta from button center', () => {
  const rect = { left: 100, top: 40, width: 120, height: 40 };
  assert.deepEqual(computeMagneticOffset(160, 60, rect), { x: 0, y: 0 });
  assert.deepEqual(computeMagneticOffset(200, 80, rect), { x: 10, y: 7 });
});

test('easeOutCubicCount eases monotonically to target', () => {
  assert.equal(easeOutCubicCount(0, 24), 0);
  assert.equal(easeOutCubicCount(1, 24), 24);
  const mid = easeOutCubicCount(0.5, 24);
  assert.ok(mid > 12 && mid < 24);
});

export interface RectBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface EntryFlightTransforms {
  appearStart: string;
  centered: string;
  docked: string;
}

/**
 * Computes the splash font size in pixels so the flying logo mark scales
 * proportionally across mobile and desktop viewports.
 */
export function computeSplashFontSize(viewportWidth: number, viewportHeight: number): number {
  const minDim = Math.min(viewportWidth, viewportHeight);
  return Math.round(Math.min(Math.max(minDim * 0.14, 48), 84));
}

/**
 * Computes CSS transform strings for the 3-step entry logo animation:
 * appearStart -> centered -> docked onto the navbar logo bounding box.
 */
export function computeEntryFlightTransforms(
  flyBox: RectBox,
  targetBox: RectBox,
  viewportWidth: number,
  viewportHeight: number
): EntryFlightTransforms {
  const safeFlyW = flyBox.width > 0 ? flyBox.width : 1;
  const safeFlyH = flyBox.height > 0 ? flyBox.height : 1;

  const startX = viewportWidth / 2 - safeFlyW / 2;
  const startY = viewportHeight / 2 - safeFlyH / 2;
  const endX = targetBox.left + targetBox.width / 2 - safeFlyW / 2;
  const endY = targetBox.top + targetBox.height / 2 - safeFlyH / 2;
  const endScale = targetBox.width > 0 ? targetBox.width / safeFlyW : 1;

  return {
    appearStart: `translate(${startX}px, ${startY + 24}px) scale(0.92)`,
    centered: `translate(${startX}px, ${startY}px) scale(1)`,
    docked: `translate(${endX}px, ${endY}px) scale(${endScale})`,
  };
}

/**
 * Clamped [0, 1] scroll progress ratio for the navbar progress bar.
 */
export function computeScrollProgress(scrollY: number, scrollHeight: number, viewportHeight: number): number {
  const maxScroll = scrollHeight - viewportHeight;
  if (maxScroll <= 0) return 0;
  return Math.max(0, Math.min(scrollY / maxScroll, 1));
}

/**
 * Computes perspective 3D tilt angles (in degrees) for service cards.
 */
export function computeCardTilt(
  clientX: number,
  clientY: number,
  rect: RectBox,
  maxAngle = 6
): { rotateX: number; rotateY: number } {
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  if (centerX <= 0 || centerY <= 0) {
    return { rotateX: 0, rotateY: 0 };
  }
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  const rotateX = ((y - centerY) / centerY) * -maxAngle;
  const rotateY = ((x - centerX) / centerX) * maxAngle;
  return { rotateX, rotateY };
}

/**
 * Computes magnetic pull offset for the navbar CTA button.
 */
export function computeMagneticOffset(
  clientX: number,
  clientY: number,
  rect: RectBox
): { x: number; y: number } {
  const x = (clientX - (rect.left + rect.width / 2)) * 0.25;
  const y = (clientY - (rect.top + rect.height / 2)) * 0.35;
  return { x, y };
}

/**
 * Cubic ease-out interpolation for animated stat counters.
 */
export function easeOutCubicCount(progress: number, target: number): number {
  const clamped = Math.max(0, Math.min(progress, 1));
  if (clamped >= 1) return target;
  const eased = 1 - Math.pow(1 - clamped, 3);
  return Math.round(eased * target);
}

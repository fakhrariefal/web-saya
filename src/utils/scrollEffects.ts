export function getStaggerDelayMs(
  index: number,
  stepMs = 85,
  maxDelayMs = 340
): number {
  if (!Number.isFinite(index) || index <= 0) {
    return 0;
  }
  const safeStep = Number.isFinite(stepMs) && stepMs > 0 ? stepMs : 85;
  const safeMax = Number.isFinite(maxDelayMs) && maxDelayMs >= 0 ? maxDelayMs : 340;
  return Math.min(Math.round(index * safeStep), safeMax);
}

export function calculateParallaxOffset(
  scrollY: number,
  sectionTop = 0,
  speed = 0.18,
  maxOffset = 44
): number {
  if (!Number.isFinite(scrollY) || !Number.isFinite(sectionTop)) {
    return 0;
  }
  const raw = (scrollY - sectionTop) * speed;
  if (!Number.isFinite(raw)) {
    return 0;
  }
  return Math.max(-maxOffset, Math.min(maxOffset, Math.round(raw * 10) / 10));
}

export function shouldAnimateMotion(prefersReducedMotion: boolean): boolean {
  return !prefersReducedMotion;
}

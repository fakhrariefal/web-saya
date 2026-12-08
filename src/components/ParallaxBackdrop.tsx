import { useEffect, useRef } from 'react';
import { calculateParallaxOffset, shouldAnimateMotion } from '../utils/scrollEffects';

interface ParallaxBackdropProps {
  imageUrl: string;
  speed?: number;
  maxOffset?: number;
  anchor?: 'top' | 'center';
  className?: string;
}

export default function ParallaxBackdrop({
  imageUrl,
  speed = 0.24,
  maxOffset = 68,
  anchor = 'top',
  className = '',
}: ParallaxBackdropProps) {
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!shouldAnimateMotion(prefersReduced)) {
      return;
    }

    let rafId = 0;

    const updatePosition = () => {
      rafId = 0;
      const node = layerRef.current;
      const parent = node?.parentElement;
      if (!node || !parent) {
        return;
      }

      const rect = parent.getBoundingClientRect();
      const scrollY = window.scrollY || window.pageYOffset || 0;

      const offset =
        anchor === 'top'
          ? calculateParallaxOffset(scrollY, 0, speed, maxOffset)
          : calculateParallaxOffset(
              scrollY + window.innerHeight / 2,
              rect.top + scrollY + rect.height / 2,
              speed,
              maxOffset
            );

      node.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    updatePosition();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [anchor, speed, maxOffset]);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      data-parallax-layer="true"
      className={`pointer-events-none absolute inset-x-0 -top-20 -bottom-20 bg-cover bg-center will-change-transform ${className}`}
      style={{ backgroundImage: `url(${imageUrl})` }}
    />
  );
}

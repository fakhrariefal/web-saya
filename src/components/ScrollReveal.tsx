import { useEffect, useRef, useState, type ReactNode } from 'react';
import { shouldAnimateMotion } from '../utils/scrollEffects';

interface ScrollRevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
  direction?: 'up' | 'none';
}

export default function ScrollReveal({
  children,
  delayMs = 0,
  className = '',
  direction = 'up',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!shouldAnimateMotion(prefersReduced)) {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 60) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 60) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.01,
        rootMargin: '0px 0px 60px 0px',
      }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const hiddenTransform = direction === 'up' ? 'translate3d(0, 14px, 0)' : 'translate3d(0, 0, 0)';

  return (
    <div
      ref={ref}
      className={className}
      data-scroll-reveal={isVisible ? 'visible' : 'pending'}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate3d(0, 0, 0)' : hiddenTransform,
        transition:
          'opacity 460ms cubic-bezier(0.22, 1, 0.36, 1), transform 460ms cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: `${delayMs}ms`,
        willChange: isVisible ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}

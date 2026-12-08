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
    if (!node) {
      setIsVisible(true);
      return;
    }

    const checkPosition = () => {
      const rect = node.getBoundingClientRect();
      const triggerLine = window.innerHeight - 56;
      if (rect.top <= triggerLine) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    // Reveal immediately only if already clearly inside the initial above-the-fold view
    if (checkPosition()) {
      return;
    }

    let observer: IntersectionObserver | null = null;

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight - 56) {
              setIsVisible(true);
              observer?.disconnect();
              break;
            }
          }
        },
        {
          threshold: 0.05,
          rootMargin: '0px 0px -56px 0px',
        }
      );

      observer.observe(node);
    }

    const handleScrollFallback = () => {
      if (checkPosition()) {
        observer?.disconnect();
        window.removeEventListener('scroll', handleScrollFallback);
      }
    };

    window.addEventListener('scroll', handleScrollFallback, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', handleScrollFallback);
    };
  }, []);

  const hiddenTransform = direction === 'up' ? 'translate3d(0, 32px, 0)' : 'translate3d(0, 0, 0)';

  return (
    <div
      ref={ref}
      className={className}
      data-scroll-reveal={isVisible ? 'visible' : 'pending'}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate3d(0, 0, 0)' : hiddenTransform,
        transition:
          'opacity 700ms cubic-bezier(0.22, 1, 0.36, 1), transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: isVisible ? `${delayMs}ms` : '0ms',
        willChange: isVisible ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}

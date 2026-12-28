import React, { useEffect, useRef, useState } from 'react';

interface DeferredMountProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
  rootMargin?: string;
}

/**
 * Defers mounting heavy below-the-fold lazy visualizations until they approach the viewport.
 * Falls back to immediate mount when IntersectionObserver is unavailable.
 */
export const DeferredMount: React.FC<DeferredMountProps> = ({
  children,
  fallback,
  rootMargin = '350px 0px',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldMount, setShouldMount] = useState<boolean>(() => {
    return typeof window === 'undefined' || !('IntersectionObserver' in window);
  });

  useEffect(() => {
    if (shouldMount) return;
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldMount, rootMargin]);

  return <div ref={containerRef}>{shouldMount ? children : fallback}</div>;
};

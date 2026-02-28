import { useEffect, useRef } from 'react';

/**
 * Activates the CSS mobile stack animation on `.mobile-stack-item` children.
 * Adds `mobile-stack-watch` (hidden) then `mobile-stack-visible` (revealed)
 * via IntersectionObserver when each card enters the viewport on mobile only.
 *
 * Usage:
 *   const stackRef = useMobileStack(items); // pass data array as dep
 *   <div ref={stackRef} className="... mobile-stack-list">
 */
export function useMobileStack<T extends HTMLElement = HTMLDivElement>(dep?: unknown) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth >= 768) return;

    const container = ref.current;
    if (!container) return;

    const items = container.querySelectorAll<HTMLElement>('.mobile-stack-item');
    if (!items.length) return;

    // Start each item invisible (watch state)
    items.forEach((item) => {
      item.classList.remove('mobile-stack-visible');
      item.classList.add('mobile-stack-watch');
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('mobile-stack-visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dep]);

  return ref;
}

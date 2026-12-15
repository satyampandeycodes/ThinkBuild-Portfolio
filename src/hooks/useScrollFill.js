import { useEffect } from 'react';

/**
 * Writes a 0–1 reading progress value to a CSS custom property on the
 * referenced element as it passes through the viewport. Used for the
 * experience and education timelines.
 */
export default function useScrollFill(ref, property = '--scroll-fill') {
  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      element.style.setProperty(property, '1');
      return undefined;
    }

    let frame = 0;

    const update = () => {
      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      const start = viewport * 0.88;
      const span = rect.height + viewport * 0.55;
      const value = Math.min(1, Math.max(0, (start - rect.top) / span));
      element.style.setProperty(property, value.toFixed(3));
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref, property]);
}

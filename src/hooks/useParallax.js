import { useEffect } from 'react';

/**
 * Very light scroll parallax: writes a small pixel offset to a CSS custom
 * property based on the parent element's position in the viewport. Desktop
 * only, and skipped for reduced motion. Transforms are composited, so this
 * stays cheap.
 */
export default function useParallax(ref, strength = 14, property = '--parallax') {
  useEffect(() => {
    const element = ref.current;
    const parent = element?.parentElement;
    if (!element || !parent) return undefined;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(max-width: 1023px)').matches ||
      !('IntersectionObserver' in window)
    ) {
      return undefined;
    }

    let frame = 0;
    let visible = false;

    const update = () => {
      if (!visible) return;
      const rect = parent.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = (rect.top + rect.height / 2 - viewport / 2) / viewport;
      element.style.setProperty(property, (progress * strength).toFixed(2));
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) onScroll();
      },
      { rootMargin: '120px 0px' }
    );

    observer.observe(parent);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref, strength, property]);
}

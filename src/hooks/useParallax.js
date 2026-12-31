import { useEffect, useState, useRef } from 'react';

/**
 * Tracks scroll position and normalized pointer coordinates smoothly via rAF
 * for buttery multi-layer parallax motion.
 */
export function useParallax() {
  const [state, setState] = useState({
    scrollY: 0,
    scrollProgress: 0,
    mouseX: 0,
    mouseY: 0,
  });

  useEffect(() => {
    let rafId = null;
    let latestScrollY = window.scrollY;
    let latestMouseX = 0;
    let latestMouseY = 0;
    let needsUpdate = false;

    const update = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, latestScrollY / docHeight)) : 0;

      setState({
        scrollY: latestScrollY,
        scrollProgress: progress,
        mouseX: latestMouseX,
        mouseY: latestMouseY,
      });
      needsUpdate = false;
    };

    const scheduleUpdate = () => {
      if (!needsUpdate) {
        needsUpdate = true;
        rafId = window.requestAnimationFrame(update);
      }
    };

    const onScroll = () => {
      latestScrollY = window.scrollY;
      scheduleUpdate();
    };

    const onMouseMove = (e) => {
      latestMouseX = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
      latestMouseY = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1
      scheduleUpdate();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return state;
}

/**
 * Reveals an element once when it enters the viewport.
 */
export function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

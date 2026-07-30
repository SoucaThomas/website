'use client';

import { useEffect, useRef, type ElementType, type ReactNode } from 'react';

/**
 * Reveal — scroll-triggered entrance that ENHANCES an already-visible default.
 *
 * The base state (SSR, no-JS, reduced-motion, headless) is fully visible: the
 * hidden→shown transition only applies while `html.reveal-ready` is set, which
 * the pre-paint script in layout adds solely when JS runs and motion is allowed.
 */
export function Reveal({
  as,
  children,
  className,
  delay = 0,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const Tag = (as ?? 'div') as ElementType;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!document.documentElement.classList.contains('reveal-ready')) return;

    const show = () => el.classList.add('is-visible');

    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
      show();
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show();
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
    );
    io.observe(el);

    // Safety net: never leave content hidden if the observer can't fire
    // (background tab, headless/full-page capture, print). Real scrollers
    // trigger the observer well before this.
    const fallback = window.setTimeout(show, 1500);
    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <Tag ref={ref} data-reveal className={className} style={{ ['--reveal-delay' as string]: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

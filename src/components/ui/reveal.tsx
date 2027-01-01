'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  index?: number;
  /** Render as a different element when needed. */
  as?: 'div' | 'section' | 'li' | 'article' | 'span';
}

export function Reveal({ className, children, index = 0, as = 'div', ...props }: RevealProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Respect reduced motion and environments without IntersectionObserver.
    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
    );

    observer.observe(node);
    // Safety net: never leave content hidden if the observer misbehaves.
    const fallback = window.setTimeout(() => setVisible(true), 2500);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  const Tag = as as 'div';

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      className={cn('reveal', visible ? 'reveal-visible' : 'reveal-hidden', className)}
      style={{ transitionDelay: `${Math.min(index, 8) * 70}ms`, ...props.style }}
      {...(props as React.HTMLAttributes<HTMLDivElement>)}
    >
      {children}
    </Tag>
  );
}

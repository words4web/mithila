'use client';

import { useEffect, useRef, useState } from 'react';
import type { CounterStatProps } from '@/types/ui';

export function CounterStat({ target, eyebrow, label }: CounterStatProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1200;
          const start = performance.now();

          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            setCount(Math.floor(progress * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div
      ref={ref}
      className="flex items-center gap-4 border-l-4 border-accent pl-4"
    >
      <span className="font-serif text-4xl font-bold text-primary">
        {count}
      </span>
      <div>
        <p className="text-xs uppercase tracking-wider text-slate-500">
          {eyebrow}
        </p>
        <p className="text-sm font-bold uppercase text-primary">{label}</p>
      </div>
    </div>
  );
}

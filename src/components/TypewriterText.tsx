import React, { useEffect, useRef, useState } from 'react';

type TypewriterVariant = 'nav' | 'eyebrow' | 'heading' | 'body' | 'label';

interface TypewriterTextProps {
  text: string;
  variant?: TypewriterVariant;
  immediate?: boolean;
  delayMs?: number;
  inline?: boolean;
  showCaret?: boolean;
  className?: string;
}

const VARIANT_CONFIG: Record<TypewriterVariant, { intervalMs: number; maxTicks: number }> = {
  nav: { intervalMs: 14, maxTicks: 22 },
  label: { intervalMs: 14, maxTicks: 26 },
  eyebrow: { intervalMs: 15, maxTicks: 30 },
  heading: { intervalMs: 16, maxTicks: 42 },
  body: { intervalMs: 14, maxTicks: 54 },
};

export const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  variant = 'body',
  immediate = false,
  delayMs = 0,
  inline = false,
  showCaret = false,
  className = '',
}) => {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const hasStartedRef = useRef(false);
  const [visibleCount, setVisibleCount] = useState<number>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return text.length;
    }
    return 0;
  });
  const [isDone, setIsDone] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisibleCount(text.length);
      setIsDone(true);
      hasStartedRef.current = true;
      return;
    }

    if (hasStartedRef.current) {
      setVisibleCount(text.length);
      setIsDone(true);
      return;
    }

    let timerId: number | undefined;
    let delayId: number | undefined;

    const startTyping = () => {
      if (hasStartedRef.current) return;
      hasStartedRef.current = true;

      const { intervalMs, maxTicks } = VARIANT_CONFIG[variant];
      const step = Math.max(1, Math.ceil(text.length / maxTicks));

      delayId = window.setTimeout(() => {
        let current = 0;
        timerId = window.setInterval(() => {
          current = Math.min(text.length, current + step);
          setVisibleCount(current);
          if (current >= text.length) {
            if (timerId !== undefined) window.clearInterval(timerId);
            setIsDone(true);
          }
        }, intervalMs);
      }, delayMs);
    };

    if (immediate) {
      startTyping();
      return () => {
        if (delayId !== undefined) window.clearTimeout(delayId);
        if (timerId !== undefined) window.clearInterval(timerId);
      };
    }

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      startTyping();
      return () => {
        if (delayId !== undefined) window.clearTimeout(delayId);
        if (timerId !== undefined) window.clearInterval(timerId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startTyping();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -16px 0px' }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (delayId !== undefined) window.clearTimeout(delayId);
      if (timerId !== undefined) window.clearInterval(timerId);
    };
  }, [text, variant, immediate, delayMs]);

  const wrapperDisplay = inline ? 'inline-block' : 'block';
  const typedSlice = text.slice(0, visibleCount);

  return (
    <span ref={containerRef} className={`relative ${wrapperDisplay} ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className={`invisible select-none pointer-events-none ${wrapperDisplay}`}>
        {text}
      </span>
      <span aria-hidden="true" className={`absolute top-0 left-0 right-0 ${wrapperDisplay}`}>
        {typedSlice}
        {showCaret && !isDone && visibleCount > 0 && (
          <span className="inline-block w-[1.5px] h-[0.88em] bg-current ml-0.5 align-middle opacity-60" />
        )}
      </span>
    </span>
  );
};

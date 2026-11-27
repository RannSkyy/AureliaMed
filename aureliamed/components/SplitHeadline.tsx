'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface SplitHeadlineProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  immediate?: boolean;
}

export function SplitHeadline({
  text,
  as = 'h2',
  className = '',
  immediate = false,
}: SplitHeadlineProps) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const words = text.trim().split(/\s+/);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const wordNodes = el.querySelectorAll('.split-word-inner');
      if (!wordNodes.length) return;

      if (immediate) {
        gsap.fromTo(
          wordNodes,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.03,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      } else {
        gsap.fromTo(
          wordNodes,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
            stagger: 0.025,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 99%',
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [text, immediate]);

  const Tag = as;

  return (
    <Tag ref={containerRef} className={className} aria-label={text}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block pb-0.5 -mb-0.5 mr-[0.26em] last:mr-0"
          aria-hidden="true"
        >
          <span className="split-word-inner inline-block will-change-transform">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}

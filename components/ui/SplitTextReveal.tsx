"use client";

import { ReactNode, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

interface SplitTextRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Masked line reveal — content slides up from behind a clip mask.
 */
export default function SplitTextReveal({
  children,
  className = "",
  delay = 0,
  y = 100,
}: SplitTextRevealProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!wrap.current || !inner.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner.current,
        { yPercent: y, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.2,
          delay,
          ease: "power4.out",
          scrollTrigger: { trigger: wrap.current, start: "top 88%", once: true },
        }
      );
    }, wrap);
    return () => ctx.revert();
  }, [delay, y]);

  return (
    <div ref={wrap} className={`overflow-hidden ${className}`}>
      <div ref={inner}>{children}</div>
    </div>
  );
}

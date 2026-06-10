"use client";

import { ReactNode, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

interface ParallaxImageProps {
  children: ReactNode;
  className?: string;
  /** parallax travel in percent */
  amount?: number;
}

/**
 * Wraps a visual layer and drifts it vertically against scroll for depth.
 * The inner layer is oversized so edges never show.
 */
export default function ParallaxImage({
  children,
  className = "",
  amount = 14,
}: ParallaxImageProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!wrap.current || !layer.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        layer.current,
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: "none",
          scrollTrigger: {
            trigger: wrap.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    }, wrap);
    return () => ctx.revert();
  }, [amount]);

  return (
    <div ref={wrap} className={`overflow-hidden ${className}`}>
      <div
        ref={layer}
        className="h-[130%] w-full -translate-y-[15%]"
        style={{ willChange: "transform" }}
      >
        {children}
      </div>
    </div>
  );
}

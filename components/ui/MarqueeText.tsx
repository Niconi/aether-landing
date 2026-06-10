"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

interface MarqueeTextProps {
  text: string;
  className?: string;
  /** base seconds per loop */
  speed?: number;
  reverse?: boolean;
}

/**
 * Infinite marquee whose speed reacts to scroll velocity.
 */
export default function MarqueeText({
  text,
  className = "",
  speed = 22,
  reverse = false,
}: MarqueeTextProps) {
  const track = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!track.current) return;

    const ctx = gsap.context(() => {
      const tween = gsap.to(track.current, {
        xPercent: reverse ? 50 : -50,
        ease: "none",
        duration: speed,
        repeat: -1,
      });

      // Speed up with scroll velocity
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const v = Math.abs(self.getVelocity()) / 1000;
          gsap.to(tween, {
            timeScale: 1 + Math.min(v, 4),
            duration: 0.4,
            overwrite: true,
          });
        },
      });

      return () => st.kill();
    }, track);

    return () => ctx.revert();
  }, [speed, reverse]);

  const chunk = (
    <span className="mx-6 inline-flex items-center gap-6">
      <span>{text}</span>
      <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-gradient-to-r from-volt to-plasma" />
    </span>
  );

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div ref={track} className="inline-block will-change-transform">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i}>{chunk}</span>
        ))}
      </div>
    </div>
  );
}

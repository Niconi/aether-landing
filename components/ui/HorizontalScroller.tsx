"use client";

import { ReactNode, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface HorizontalScrollerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Pins its section and converts vertical scroll into horizontal travel.
 * Children inside the track receive a subtle scale/rotate as they pass.
 */
export default function HorizontalScroller({ children, className = "" }: HorizontalScrollerProps) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    if (!section.current || !track.current || reduced) return;

    const ctx = gsap.context(() => {
      const getDistance = () => track.current!.scrollWidth - window.innerWidth;

      const tween = gsap.to(track.current, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      // Per-card motion as they travel through the viewport
      const cards = gsap.utils.toArray<HTMLElement>("[data-hcard]", track.current);
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { scale: 0.88, rotate: 2.5, opacity: 0.45 },
          {
            scale: 1,
            rotate: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: "left 95%",
              end: "left 45%",
              scrub: true,
            },
          }
        );
      });
    }, section);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [reduced]);

  return (
    <div ref={section} className={`relative overflow-hidden ${className}`}>
      <div ref={track} className="flex h-screen w-max items-center will-change-transform">
        {children}
      </div>
    </div>
  );
}

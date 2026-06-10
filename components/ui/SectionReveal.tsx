"use client";

import { ReactNode, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  /** clip direction */
  from?: "bottom" | "left" | "right";
}

/**
 * Clip-path reveal for whole blocks — wipes content in as it enters.
 */
export default function SectionReveal({
  children,
  className = "",
  from = "bottom",
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!ref.current) return;

    const clips = {
      bottom: ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"],
      left: ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)"],
      right: ["inset(0% 0% 0% 100%)", "inset(0% 0% 0% 0%)"],
    } as const;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { clipPath: clips[from][0], y: from === "bottom" ? 60 : 0 },
        {
          clipPath: clips[from][1],
          y: 0,
          duration: 1.4,
          ease: "power4.inOut",
          scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [from]);

  return (
    <div ref={ref} className={className} style={{ willChange: "clip-path, transform" }}>
      {children}
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Soft ambient light that trails the cursor across the whole page,
 * giving surfaces a dynamic lighting feel.
 */
export default function CursorGlow() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!glow.current || !window.matchMedia("(pointer: fine)").matches) return;

    const x = gsap.quickTo(glow.current, "x", { duration: 1.4, ease: "power3" });
    const y = gsap.quickTo(glow.current, "y", { duration: 1.4, ease: "power3" });

    const move = (e: MouseEvent) => {
      x(e.clientX);
      y(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={glow}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[1] h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25"
      style={{
        background:
          "radial-gradient(circle, rgba(61,123,255,0.25) 0%, rgba(162,77,255,0.12) 35%, transparent 70%)",
        willChange: "transform",
      }}
    />
  );
}

"use client";

import { ReactNode, useRef } from "react";

interface SpotlightEffectProps {
  children: ReactNode;
  className?: string;
  color?: string;
}

/**
 * Card wrapper with a cursor-follow light: a radial highlight tracks the
 * pointer inside the element, plus an animated border glow.
 */
export default function SpotlightEffect({
  children,
  className = "",
  color = "rgba(61,123,255,0.25)",
}: SpotlightEffectProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`group/spot relative overflow-hidden ${className}`}
      style={{ "--spot-x": "50%", "--spot-y": "50%" } as React.CSSProperties}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background: `radial-gradient(420px circle at var(--spot-x) var(--spot-y), ${color}, transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}

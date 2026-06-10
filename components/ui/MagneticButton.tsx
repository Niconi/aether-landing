"use client";

import { ReactNode, useRef } from "react";
import { gsap } from "@/lib/gsap";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  href?: string;
  onClick?: () => void;
}

/**
 * Button that magnetically follows the cursor with elastic return.
 */
export default function MagneticButton({
  children,
  className = "",
  strength = 0.35,
  href,
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(el, { x: x * strength, y: y * strength, duration: 0.4, ease: "power3.out" });
    gsap.to(inner.current, { x: x * strength * 0.4, y: y * strength * 0.4, duration: 0.4 });
  };

  const onLeave = () => {
    gsap.to([ref.current, inner.current], {
      x: 0,
      y: 0,
      duration: 0.9,
      ease: "elastic.out(1, 0.35)",
    });
  };

  const Comp: any = href ? "a" : "button";

  return (
    <Comp
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor="hover"
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full px-10 py-5 font-body text-sm font-medium uppercase tracking-[0.2em] transition-colors ${className}`}
    >
      <span
        aria-hidden
        className="absolute inset-0 -z-10 scale-0 rounded-full bg-gradient-to-r from-volt to-plasma opacity-90 transition-transform duration-500 ease-out group-hover:scale-110"
      />
      <span ref={inner} className="relative z-10 flex items-center gap-3">
        {children}
      </span>
    </Comp>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { siteRevealed } from "@/lib/reveal";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·/—#";

interface TextScrambleProps {
  children: string;
  className?: string;
  /** start when scrolled into view (default) or right after the site reveal */
  trigger?: "scroll" | "mount";
  delay?: number;
  duration?: number;
}

/**
 * Decode effect — characters cycle through random glyphs and resolve
 * left-to-right. Same character count throughout, so zero layout shift.
 */
export default function TextScramble({
  children: text,
  className = "",
  trigger = "scroll",
  delay = 0,
  duration = 1,
}: TextScrambleProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let timeout: ReturnType<typeof setTimeout>;
    let cancelled = false;
    let io: IntersectionObserver | null = null;

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / (duration * 1000), 1);
        const revealed = Math.floor(p * text.length);
        el.textContent = text
          .split("")
          .map((ch, i) =>
            ch === " " || i < revealed
              ? ch
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          )
          .join("");
        if (p < 1) raf = requestAnimationFrame(tick);
        else el.textContent = text;
      };
      raf = requestAnimationFrame(tick);
    };

    const schedule = () => {
      timeout = setTimeout(run, delay * 1000);
    };

    if (trigger === "mount") {
      siteRevealed().then(() => {
        if (!cancelled) schedule();
      });
    } else {
      io = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            schedule();
            io?.disconnect();
          }
        },
        { rootMargin: "0px 0px -10% 0px" }
      );
      io.observe(el);
    }

    return () => {
      cancelled = true;
      io?.disconnect();
      clearTimeout(timeout);
      cancelAnimationFrame(raf);
      el.textContent = text;
    };
  }, [text, trigger, delay, duration]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}

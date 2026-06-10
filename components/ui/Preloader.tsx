"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { markRevealed } from "@/lib/reveal";

/**
 * Cinematic entry sequence — wordmark rises in, a counter runs to 100,
 * then a two-tone curtain sweeps up to reveal the page.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const accent = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.display = "none";
      markRevealed();
      return;
    }

    document.documentElement.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      const count = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          el.style.display = "none";
          document.documentElement.style.overflow = "";
        },
      });

      tl.fromTo(
        ".preloader-char",
        { yPercent: 120, rotate: 6 },
        { yPercent: 0, rotate: 0, stagger: 0.06, duration: 0.8, ease: "power4.out" }
      )
        .fromTo(
          ".preloader-meta",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5 },
          0.3
        )
        .to(
          count,
          {
            v: 100,
            duration: 1.4,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counter.current)
                counter.current.textContent = String(Math.round(count.v)).padStart(3, "0");
            },
          },
          0.2
        )
        .to(line.current, { scaleX: 1, duration: 1.4, ease: "power2.inOut" }, 0.2)
        .to(
          ".preloader-char",
          { yPercent: -120, rotate: -4, stagger: 0.04, duration: 0.5, ease: "power3.in" },
          "+=0.15"
        )
        .to(".preloader-meta", { opacity: 0, duration: 0.3 }, "<")
        .to(panel.current, { yPercent: -100, duration: 0.85, ease: "power4.inOut" }, ">-0.1")
        .add(() => markRevealed(), "<+0.35")
        .to(accent.current, { yPercent: -100, duration: 0.85, ease: "power4.inOut" }, "<+0.18");
    }, el);

    return () => {
      document.documentElement.style.overflow = "";
      ctx.revert();
    };
  }, []);

  return (
    <div ref={root} aria-hidden className="fixed inset-0 z-[200]">
      {/* Accent curtain revealed briefly as the main panel lifts */}
      <div
        ref={accent}
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, rgba(61,123,255,0.35) 0%, rgba(10,10,18,1) 45%, rgba(162,77,255,0.3) 120%)",
        }}
      />

      {/* Main panel */}
      <div ref={panel} className="absolute inset-0 flex items-center justify-center bg-void">
        <div className="text-center">
          <div className="overflow-hidden">
            <div className="flex justify-center">
              {"AETHER".split("").map((c, i) => (
                <span
                  key={i}
                  className="preloader-char inline-block font-display text-6xl uppercase tracking-tight text-white md:text-8xl"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
          <p className="preloader-meta mt-6 font-mono text-[10px] uppercase tracking-[0.5em] text-ghost">
            Digital Experience Studio
          </p>
        </div>

        <div className="preloader-meta absolute inset-x-8 bottom-8 flex items-center gap-6 md:inset-x-12 md:bottom-10">
          <div className="h-px flex-1 bg-white/10">
            <div
              ref={line}
              className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-volt to-plasma"
            />
          </div>
          <span ref={counter} className="font-mono text-sm tabular-nums text-ghost">
            000
          </span>
        </div>
      </div>
    </div>
  );
}

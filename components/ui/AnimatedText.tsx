"use client";

import { useRef, ElementType } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { splitText, SplitMode } from "@/lib/splitText";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { siteRevealed } from "@/lib/reveal";

interface AnimatedTextProps {
  children: string;
  as?: ElementType;
  mode?: SplitMode;
  className?: string;
  stagger?: number;
  delay?: number;
  /** animate when scrolled into view (default) or immediately on mount */
  trigger?: "scroll" | "mount";
}

/**
 * Splits text and reveals it with a blur-to-sharp, rise-and-rotate stagger.
 */
export default function AnimatedText({
  children,
  as: Tag = "span",
  mode = "chars",
  className = "",
  stagger = 0.025,
  delay = 0,
  trigger = "scroll",
}: AnimatedTextProps) {
  const ref = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = splitText(el, mode);
    let mounted = true;
    const ctx = gsap.context(() => {
      const tween = gsap.fromTo(
        targets,
        {
          yPercent: 110,
          rotate: mode === "chars" ? 6 : 3,
          opacity: 0,
          filter: "blur(12px)",
        },
        {
          yPercent: 0,
          rotate: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.1,
          ease: "power4.out",
          stagger,
          delay,
          // mount-triggered text waits for the preloader curtain to lift
          paused: trigger === "mount",
          ...(trigger === "scroll"
            ? {
                scrollTrigger: {
                  trigger: el,
                  start: "top 85%",
                  once: true,
                },
              }
            : {}),
        }
      );

      if (trigger === "mount") {
        siteRevealed().then(() => {
          if (mounted) tween.play();
        });
      }
    }, el);

    return () => {
      mounted = false;
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [children, mode, stagger, delay, trigger]);

  return (
    <Tag ref={ref} className={`split-parent ${className}`}>
      {children}
    </Tag>
  );
}

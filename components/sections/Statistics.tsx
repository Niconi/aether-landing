"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import AnimatedText from "@/components/ui/AnimatedText";
import TextScramble from "@/components/ui/TextScramble";
import { STATS } from "@/lib/data";

export default function Statistics() {
  const section = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!section.current) return;

    const ctx = gsap.context(() => {
      // Background shifts from void black toward a deep gradient as you pass through
      gsap.fromTo(
        section.current,
        { backgroundColor: "#000000" },
        {
          backgroundColor: "#0A0A16",
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top 80%",
            end: "center center",
            scrub: true,
          },
        }
      );

      // Number rolling count-up
      gsap.utils.toArray<HTMLElement>(".stat-number").forEach((el) => {
        const target = Number(el.dataset.value || 0);
        const counter = { v: 0 };
        gsap.to(counter, {
          v: target,
          duration: 2,
          ease: "power2.out",
          snap: { v: 1 },
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(counter.v));
          },
        });

        // Glow pulse on arrival
        gsap.fromTo(
          el.parentElement,
          { textShadow: "0 0 0px rgba(61,123,255,0)" },
          {
            textShadow: "0 0 45px rgba(61,123,255,0.55)",
            duration: 1.4,
            delay: 0.6,
            yoyo: true,
            repeat: 1,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} className="relative overflow-hidden px-6 py-32 md:py-44">
      <div aria-hidden className="absolute inset-0 opacity-40">
        <div className="absolute left-1/4 top-0 h-80 w-80 rounded-full bg-volt/10 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-plasma/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.45em] text-plasma">
          <TextScramble>By the numbers</TextScramble>
        </p>
        <h2 className="mb-20 max-w-3xl font-display text-[clamp(2.4rem,5.5vw,5rem)] uppercase leading-[0.95] tracking-tightest text-white md:mb-28">
          <AnimatedText mode="words" stagger={0.05}>
            Obsession, measured
          </AnimatedText>
        </h2>

        <div className="grid grid-cols-2 gap-x-8 gap-y-16 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="font-display text-[clamp(3rem,7vw,6rem)] leading-none text-white">
                {/* min-width reserves the final digit count so the count-up
                    never shifts layout (CLS) */}
                <span
                  className="stat-number inline-block tabular-nums"
                  data-value={s.value}
                  style={{ minWidth: `${String(s.value).length}ch` }}
                >
                  0
                </span>
                <span className="bg-gradient-to-r from-volt to-plasma bg-clip-text text-transparent">
                  {s.suffix}
                </span>
              </div>
              <p className="mt-4 font-body text-sm font-light uppercase tracking-[0.15em] text-ghost">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

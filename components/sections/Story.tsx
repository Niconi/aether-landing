"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { STORY_STEPS } from "@/lib/data";

/**
 * Pinned storytelling scene — the section holds while scroll drives a
 * timeline that morphs between three statements.
 */
export default function Story() {
  const section = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    if (!section.current || reduced) return;

    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray<HTMLElement>(".story-step");
      const orbs = gsap.utils.toArray<HTMLElement>(".story-orb");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${steps.length * 100}%`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
        },
      });

      steps.forEach((step, i) => {
        const headline = step.querySelectorAll(".story-line");
        const copy = step.querySelector(".story-copy");
        const eyebrow = step.querySelector(".story-eyebrow");

        // Enter
        tl.fromTo(
          step,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.18 },
          i === 0 ? 0 : ">-0.05"
        )
          .fromTo(
            headline,
            { yPercent: 120, rotate: 4, filter: "blur(10px)" },
            { yPercent: 0, rotate: 0, filter: "blur(0px)", stagger: 0.06, duration: 0.35, ease: "power4.out" },
            "<"
          )
          .fromTo(
            [eyebrow, copy],
            { y: 40, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.3 },
            "<+0.1"
          )
          .to(orbs[i % orbs.length], { scale: 1.6, autoAlpha: 0.5, duration: 0.5 }, "<");

        // Hold, then exit (except final step)
        tl.to({}, { duration: 0.35 });
        if (i < steps.length - 1) {
          tl.to(headline, {
            yPercent: -120,
            rotate: -3,
            filter: "blur(8px)",
            stagger: 0.04,
            duration: 0.3,
            ease: "power3.in",
          })
            .to([eyebrow, copy], { y: -30, autoAlpha: 0, duration: 0.25 }, "<")
            .to(step, { autoAlpha: 0, duration: 0.1 })
            .to(orbs[i % orbs.length], { scale: 1, autoAlpha: 0.2, duration: 0.4 }, "<");
        }
      });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="story" ref={section} className="relative h-screen overflow-hidden bg-surface">
      {/* Reactive background orbs */}
      <div aria-hidden className="absolute inset-0">
        <div className="story-orb absolute left-[10%] top-[20%] h-96 w-96 rounded-full bg-volt/15 opacity-20 blur-[120px]" />
        <div className="story-orb absolute bottom-[15%] right-[12%] h-[28rem] w-[28rem] rounded-full bg-plasma/15 opacity-20 blur-[120px]" />
        <div className="story-orb absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 opacity-20 blur-[100px]" />
      </div>

      {STORY_STEPS.map((step) => (
        <div
          key={step.eyebrow}
          className="story-step invisible absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <p className="story-eyebrow mb-8 font-mono text-xs uppercase tracking-[0.45em] text-volt">
            {step.eyebrow}
          </p>
          <h2 className="font-display uppercase leading-[0.95] tracking-tightest text-white">
            {step.headline.split(" ").reduce<string[][]>(
              (lines, word) => {
                const last = lines[lines.length - 1];
                if (last.join(" ").length + word.length > 16) lines.push([word]);
                else last.push(word);
                return lines;
              },
              [[]]
            ).map((line, li) => (
              <span key={li} className="block overflow-hidden">
                <span className="story-line block text-[clamp(2.6rem,8.5vw,8rem)]">
                  {line.join(" ")}
                </span>
              </span>
            ))}
          </h2>
          <p className="story-copy mt-10 max-w-lg font-body text-base font-light leading-relaxed text-ghost md:text-lg">
            {step.copy}
          </p>
        </div>
      ))}
    </section>
  );
}

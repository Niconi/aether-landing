"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import MagneticButton from "@/components/ui/MagneticButton";
import FloatingParticles from "@/components/ui/FloatingParticles";
import AnimatedText from "@/components/ui/AnimatedText";

/**
 * Dramatic finale — typography scales up to fill the screen while the
 * background light intensifies, then the CTA lands.
 */
export default function FinalCTA() {
  const section = useRef<HTMLElement>(null);
  const big = useRef<HTMLHeadingElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!section.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        big.current,
        { scale: 0.6, opacity: 0.15, filter: "blur(6px)" },
        {
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top bottom",
            end: "center center",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        glow.current,
        { opacity: 0.1, scale: 0.7 },
        {
          opacity: 0.7,
          scale: 1.25,
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top 80%",
            end: "center center",
            scrub: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="cta" ref={section} className="relative flex min-h-screen items-center justify-center overflow-hidden bg-void px-6 py-32">
      {/* Intensifying backdrop */}
      <div
        ref={glow}
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(61,123,255,0.28) 0%, rgba(162,77,255,0.18) 40%, transparent 70%)",
          willChange: "transform, opacity",
        }}
      />
      <FloatingParticles count={50} />

      <div className="relative z-10 text-center">
        <h2
          ref={big}
          className="font-display text-[clamp(4rem,15vw,14rem)] uppercase leading-[0.9] tracking-tightest text-white"
          style={{ willChange: "transform, opacity" }}
        >
          Let&rsquo;s make
          <br />
          <span className="bg-gradient-to-r from-volt via-white to-plasma bg-clip-text text-transparent">
            history
          </span>
        </h2>

        <p className="mx-auto mt-10 max-w-md font-body text-base font-light text-ghost md:text-lg">
          <AnimatedText mode="words" stagger={0.04}>
            One project at a time. Tell us what you&rsquo;re building.
          </AnimatedText>
        </p>

        <div className="mt-14">
          <MagneticButton
            href="mailto:hello@aether.studio"
            strength={0.45}
            className="border border-white/20 text-white hover:border-transparent"
          >
            Start a project
            <span aria-hidden>↗</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

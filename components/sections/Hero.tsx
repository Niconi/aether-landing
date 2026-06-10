"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import AnimatedText from "@/components/ui/AnimatedText";
import TextScramble from "@/components/ui/TextScramble";
import MagneticButton from "@/components/ui/MagneticButton";
import FloatingParticles from "@/components/ui/FloatingParticles";

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const beams = useRef<HTMLDivElement>(null);
  const scrollHint = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!section.current) return;

    const ctx = gsap.context(() => {
      // Ambient light beams drift forever
      gsap.utils.toArray<HTMLElement>(".hero-beam").forEach((beam, i) => {
        gsap.to(beam, {
          xPercent: i % 2 === 0 ? 30 : -30,
          rotate: i % 2 === 0 ? 8 : -8,
          opacity: 0.5,
          duration: 9 + i * 3,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      });

      // Scroll hint pulse
      gsap.to(scrollHint.current, {
        y: 10,
        opacity: 0.4,
        duration: 1.2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      // Hero collapses into the next section while scrolling
      gsap.to(content.current, {
        scale: 0.85,
        yPercent: -12,
        opacity: 0,
        filter: "blur(8px)",
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "bottom 35%",
          scrub: 0.6,
        },
      });

      gsap.to(beams.current, {
        opacity: 0,
        scale: 1.2,
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    // Depth parallax — headline and beams drift subtly against the cursor
    const contentX = gsap.quickTo(content.current, "x", { duration: 1, ease: "power3" });
    const contentY = gsap.quickTo(content.current, "y", { duration: 1, ease: "power3" });
    const beamsX = gsap.quickTo(beams.current, "x", { duration: 1.6, ease: "power3" });
    const beamsY = gsap.quickTo(beams.current, "y", { duration: 1.6, ease: "power3" });

    const onMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      contentX(nx * 22);
      contentY(ny * 14);
      beamsX(nx * -38);
      beamsY(ny * -24);
    };
    window.addEventListener("mousemove", onMouseMove);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={section} className="relative flex h-screen items-center justify-center overflow-hidden">
      {/* Animated gradient mesh + light beams */}
      <div ref={beams} aria-hidden className="absolute inset-0">
        <div className="hero-mesh absolute inset-0" />
        <div className="hero-beam absolute -left-1/4 top-0 h-[140%] w-1/3 rotate-12 bg-gradient-to-b from-volt/25 via-volt/5 to-transparent blur-3xl" />
        <div className="hero-beam absolute right-0 top-[-20%] h-[140%] w-1/4 -rotate-12 bg-gradient-to-b from-plasma/25 via-plasma/5 to-transparent blur-3xl" />
        <div className="hero-beam absolute left-1/3 top-1/4 h-[80%] w-1/5 rotate-45 bg-gradient-to-b from-white/5 to-transparent blur-2xl" />
        <FloatingParticles count={80} />
      </div>

      <div ref={content} className="relative z-10 mx-auto max-w-7xl px-6 text-center" style={{ willChange: "transform, opacity" }}>
        <p className="mb-8 font-mono text-xs uppercase tracking-[0.5em] text-ghost">
          <TextScramble trigger="mount" delay={0.2} duration={1.4}>
            Aether — Digital Experience Studio
          </TextScramble>
        </p>

        <h1 className="font-display text-[clamp(3.5rem,12vw,11rem)] uppercase leading-[0.92] tracking-tightest text-white">
          <AnimatedText mode="chars" trigger="mount" delay={0.45} stagger={0.035}>
            Beyond
          </AnimatedText>
          <br />
          <span className="bg-gradient-to-r from-volt via-white to-plasma bg-clip-text text-transparent">
            <AnimatedText mode="chars" trigger="mount" delay={0.7} stagger={0.035}>
              the screen
            </AnimatedText>
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-xl font-body text-base font-light leading-relaxed text-ghost md:text-lg">
          <AnimatedText mode="words" trigger="mount" delay={1.1} stagger={0.04}>
            We craft cinematic web experiences for brands that refuse to be ordinary.
          </AnimatedText>
        </p>

        <div className="mt-12 flex items-center justify-center gap-6">
          <MagneticButton href="#showcase" className="border border-white/15 text-white hover:border-transparent">
            See the work
            <span aria-hidden>→</span>
          </MagneticButton>
        </div>
      </div>

      {/* Scroll indicator */}
      <div ref={scrollHint} className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-center">
        <div className="mx-auto mb-3 h-12 w-px bg-gradient-to-b from-transparent via-white/60 to-transparent" />
        <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-ghost">Scroll</span>
      </div>
    </section>
  );
}

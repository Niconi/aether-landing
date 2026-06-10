"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import ParallaxImage from "@/components/ui/ParallaxImage";
import SpotlightEffect from "@/components/ui/SpotlightEffect";
import SplitTextReveal from "@/components/ui/SplitTextReveal";
import AnimatedText from "@/components/ui/AnimatedText";
import TextScramble from "@/components/ui/TextScramble";
import TiltCard from "@/components/ui/TiltCard";
import { PROJECTS } from "@/lib/data";

export default function Showcase() {
  const section = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!section.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".showcase-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 120, opacity: 0, rotate: i % 2 === 0 ? 1.5 : -1.5 },
          {
            y: 0,
            opacity: 1,
            rotate: 0,
            duration: 1.3,
            ease: "power4.out",
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
          }
        );
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section id="showcase" ref={section} className="relative bg-void px-6 py-32 md:px-12 md:py-44">
      <div className="mx-auto max-w-7xl">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.45em] text-volt">
          <TextScramble>Selected work</TextScramble>
        </p>
        <h2 className="mb-20 font-display text-[clamp(2.8rem,7vw,6.5rem)] uppercase leading-[0.95] tracking-tightest text-white md:mb-28">
          <AnimatedText mode="chars" stagger={0.02}>Projects that</AnimatedText>
          <br />
          <AnimatedText mode="chars" stagger={0.02} className="text-ghost">left a mark</AnimatedText>
        </h2>

        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          {PROJECTS.map((p, i) => (
            <TiltCard key={p.name} className={`showcase-card ${i % 2 === 1 ? "md:mt-24" : ""}`}>
              <SpotlightEffect
                color={`${p.accent}33`}
                className="group rounded-3xl border border-white/10 transition-all duration-500 hover:border-white/30"
              >
                <a href="#cta" data-cursor="hover" className="block p-3">
                  {/* Visual with parallax + hover scale */}
                  <ParallaxImage className="relative aspect-[4/3] rounded-2xl" amount={10}>
                    <div
                      className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      style={{
                        background: `
                          radial-gradient(80% 90% at 20% 15%, ${p.accent}40 0%, transparent 55%),
                          radial-gradient(70% 80% at 85% 85%, ${p.accent}22 0%, transparent 60%),
                          linear-gradient(160deg, #0E0E18 0%, #05050A 100%)`,
                      }}
                    >
                      <span
                        aria-hidden
                        className="absolute inset-0 flex items-center justify-center font-display text-[clamp(4rem,10vw,9rem)] uppercase tracking-tight text-white/[0.07] transition-all duration-700 group-hover:text-white/[0.14]"
                      >
                        {p.name}
                      </span>
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/70 via-transparent to-transparent p-7 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <span className="font-body text-sm text-white/90">View case study</span>
                      <span aria-hidden className="text-white">↗</span>
                    </div>

                    {/* Animated border glow */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{ boxShadow: `inset 0 0 0 1px ${p.accent}66, 0 0 60px -15px ${p.accent}66` }}
                    />
                  </ParallaxImage>

                  <div className="flex items-end justify-between px-4 py-6">
                    <div>
                      <SplitTextReveal>
                        <h3 className="font-display text-3xl uppercase tracking-tight text-white md:text-4xl">
                          {p.name}
                        </h3>
                      </SplitTextReveal>
                      <p className="mt-2 font-body text-sm font-light text-ghost">{p.category}</p>
                    </div>
                    <span className="font-mono text-xs text-ghost">{p.year}</span>
                  </div>
                </a>
              </SpotlightEffect>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

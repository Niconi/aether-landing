"use client";

import HorizontalScroller from "@/components/ui/HorizontalScroller";
import SpotlightEffect from "@/components/ui/SpotlightEffect";
import TextScramble from "@/components/ui/TextScramble";
import { FEATURES } from "@/lib/data";

export default function Features() {
  return (
    <section id="features" className="relative bg-void">
      <HorizontalScroller>
        {/* Intro panel */}
        <div className="flex h-full w-screen shrink-0 flex-col justify-center px-8 md:w-[55vw] md:px-20">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.45em] text-plasma">
            <TextScramble>Capabilities</TextScramble>
          </p>
          <h2 className="font-display text-[clamp(2.8rem,7vw,6.5rem)] uppercase leading-[0.95] tracking-tightest text-white">
            What we
            <br />
            <span className="bg-gradient-to-r from-volt to-plasma bg-clip-text text-transparent">
              do best
            </span>
          </h2>
          <p className="mt-8 max-w-md font-body font-light text-ghost">
            Scroll to travel through five disciplines — each one obsessed over,
            none of them outsourced.
          </p>
          <div aria-hidden className="mt-12 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.3em] text-ghost">
            <span className="h-px w-16 bg-gradient-to-r from-volt to-transparent" />
            Keep scrolling
          </div>
        </div>

        {/* Cards */}
        {FEATURES.map((f, i) => (
          <div key={f.title} data-hcard className="mr-8 w-[82vw] shrink-0 md:mr-12 md:w-[34rem]" style={{ willChange: "transform" }}>
            <SpotlightEffect
              color={i % 2 === 0 ? "rgba(61,123,255,0.22)" : "rgba(162,77,255,0.22)"}
              className="glass rounded-3xl border border-white/10 p-10 backdrop-blur-xl transition-colors duration-500 hover:border-white/25 md:p-12"
            >
              {/* Visual */}
              <div className={`relative mb-10 h-48 overflow-hidden rounded-2xl bg-gradient-to-br ${f.hue} bg-surface-2`}>
                <span
                  aria-hidden
                  className="absolute inset-0 flex items-center justify-center font-display text-[7rem] uppercase leading-none text-white/[0.06]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[0.35em] text-white/60">
                  {f.tag}
                </span>
              </div>

              <h3 className="font-display text-3xl uppercase tracking-tight text-white md:text-4xl">
                {f.title}
              </h3>
              <p className="mt-5 font-body font-light leading-relaxed text-ghost">{f.copy}</p>
            </SpotlightEffect>
          </div>
        ))}

        {/* Outro spacer */}
        <div className="flex h-full w-[40vw] shrink-0 items-center justify-center">
          <p aria-hidden className="rotate-90 font-mono text-xs uppercase tracking-[0.5em] text-ghost/50">
            Continue ↓
          </p>
        </div>
      </HorizontalScroller>
    </section>
  );
}

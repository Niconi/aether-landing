"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import MarqueeText from "@/components/ui/MarqueeText";
import { FOOTER_LINKS } from "@/lib/data";

export default function Footer() {
  const logo = useRef<HTMLAnchorElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!logo.current) return;
    const ctx = gsap.context(() => {
      // Breathing gradient on the logo mark
      gsap.to(logo.current, {
        backgroundPosition: "200% center",
        duration: 6,
        repeat: -1,
        ease: "none",
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer className="relative border-t border-white/10 bg-void">
      {/* Infinite marquee */}
      <div className="border-b border-white/10 py-8">
        <MarqueeText
          text="AETHER — DIGITAL EXPERIENCE STUDIO"
          className="font-display text-[clamp(2rem,5vw,4rem)] uppercase tracking-tight text-white/90"
        />
        <MarqueeText
          reverse
          speed={28}
          text="MOTION · IMMERSION · STORYTELLING · CRAFT"
          className="mt-2 font-mono text-sm uppercase tracking-[0.3em] text-ghost/70"
        />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-12 px-6 py-16 md:flex-row md:items-center md:px-12">
        {/* Animated logo */}
        <a
          ref={logo}
          href="#"
          data-cursor="hover"
          className="bg-gradient-to-r from-volt via-white to-plasma bg-[length:200%_auto] bg-clip-text font-display text-4xl uppercase tracking-tight text-transparent"
        >
          Aether
        </a>

        {/* Interactive links */}
        <nav className="flex flex-wrap gap-x-10 gap-y-4">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              data-cursor="hover"
              className="group relative font-body text-sm uppercase tracking-[0.2em] text-ghost transition-colors hover:text-white"
            >
              {link.label}
              <span
                aria-hidden
                className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-volt to-plasma transition-all duration-400 group-hover:w-full"
              />
            </a>
          ))}
        </nav>

        <p className="font-mono text-xs text-ghost/60">
          © {new Date().getFullYear()} Aether Studio
        </p>
      </div>
    </footer>
  );
}

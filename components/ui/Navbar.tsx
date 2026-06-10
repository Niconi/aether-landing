"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { siteRevealed } from "@/lib/reveal";
import { FOOTER_LINKS } from "@/lib/data";

/**
 * Fixed navigation — drops in after the preloader reveal, turns to glass
 * once you leave the hero, hides on scroll down and returns on scroll up.
 */
export default function Navbar() {
  const nav = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = nav.current;
    if (!el) return;
    let mounted = true;

    const ctx = gsap.context(() => {
      gsap.set(el, { yPercent: -130 });

      ScrollTrigger.create({
        start: 60,
        end: "max",
        onToggle: (self) => el.classList.toggle("nav-scrolled", self.isActive),
        onUpdate: (self) => {
          gsap.to(el, {
            yPercent: self.direction === 1 && self.scroll() > 400 ? -130 : 0,
            duration: 0.6,
            ease: "power3.out",
            overwrite: "auto",
          });
        },
      });
    }, el);

    siteRevealed().then(() => {
      if (!mounted) return;
      gsap.to(el, { yPercent: 0, duration: 1, ease: "power4.out", delay: 0.5 });
    });

    return () => {
      mounted = false;
      ctx.revert();
    };
  }, []);

  return (
    <header
      ref={nav}
      className="fixed inset-x-0 top-0 z-[95] px-4 pt-4 md:px-6"
      style={{ transform: "translateY(-130%)" }}
    >
      <div className="nav-shell mx-auto flex max-w-7xl items-center justify-between rounded-full border border-transparent px-6 py-3 transition-all duration-500">
        <a
          href="#"
          data-cursor="hover"
          className="font-display text-2xl uppercase tracking-tight text-white"
        >
          Aether<span className="text-volt">.</span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              data-cursor="hover"
              className="group relative font-body text-xs uppercase tracking-[0.2em] text-ghost transition-colors hover:text-white"
            >
              {link.label}
              <span
                aria-hidden
                className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-volt to-plasma transition-all duration-300 group-hover:w-full"
              />
            </a>
          ))}
        </nav>

        <a
          href="#cta"
          data-cursor="hover"
          className="rounded-full border border-white/15 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.25em] text-white transition-colors duration-300 hover:border-volt hover:text-volt"
        >
          Start a project
        </a>
      </div>
    </header>
  );
}

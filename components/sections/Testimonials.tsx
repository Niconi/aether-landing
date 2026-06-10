"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import AnimatedText from "@/components/ui/AnimatedText";
import TextScramble from "@/components/ui/TextScramble";
import { TESTIMONIALS } from "@/lib/data";

/**
 * Cinematic 3D carousel: cards live in perspective space, tilt toward the
 * cursor, and rotate through depth when navigating.
 */
export default function Testimonials() {
  const [active, setActive] = useState(0);
  const stage = useRef<HTMLDivElement>(null);

  // Cursor-reactive tilt for the whole stage
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 18 });

  const onMove = (e: React.MouseEvent) => {
    const rect = stage.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const pos = (i: number) => {
    // relative slot: 0 = front, 1 = right-back, -1 / 2 = left-back
    const rel = ((i - active) % TESTIMONIALS.length + TESTIMONIALS.length) % TESTIMONIALS.length;
    if (rel === 0) return { x: 0, z: 0, rotY: 0, opacity: 1, scale: 1 };
    if (rel === 1) return { x: 320, z: -260, rotY: -28, opacity: 0.35, scale: 0.85 };
    return { x: -320, z: -260, rotY: 28, opacity: 0.35, scale: 0.85 };
  };

  return (
    <section className="relative overflow-hidden bg-void px-6 py-32 md:py-44">
      <div className="mx-auto max-w-7xl">
        <p className="mb-6 text-center font-mono text-xs uppercase tracking-[0.45em] text-volt">
          <TextScramble>Voices</TextScramble>
        </p>
        <h2 className="mb-20 text-center font-display text-[clamp(2.4rem,5.5vw,5rem)] uppercase leading-[0.95] tracking-tightest text-white">
          <AnimatedText mode="words" stagger={0.05}>What partners say</AnimatedText>
        </h2>

        <motion.div
          ref={stage}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1200 }}
          className="relative mx-auto h-[26rem] max-w-3xl [perspective:1200px]"
        >
          {TESTIMONIALS.map((t, i) => {
            const p = pos(i);
            return (
              <motion.figure
                key={t.name}
                animate={{ x: p.x, z: p.z, rotateY: p.rotY, opacity: p.opacity, scale: p.scale }}
                transition={{ type: "spring", stiffness: 90, damping: 20 }}
                style={{ transformStyle: "preserve-3d" }}
                onClick={() => setActive(i)}
                data-cursor="hover"
                className="glass absolute inset-x-0 top-1/2 mx-auto -translate-y-1/2 cursor-pointer rounded-3xl border border-white/10 p-10 text-center backdrop-blur-xl md:p-14"
              >
                <blockquote className="font-body text-xl font-light leading-relaxed text-white md:text-2xl">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8">
                  <p className="font-body font-medium text-white">{t.name}</p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-ghost">{t.role}</p>
                </figcaption>
              </motion.figure>
            );
          })}
        </motion.div>

        {/* Navigation */}
        <div className="mt-14 flex items-center justify-center gap-3">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.name}
              onClick={() => setActive(i)}
              aria-label={`Show testimonial from ${t.name}`}
              data-cursor="hover"
              className={`h-2 rounded-full transition-all duration-500 ${
                i === active ? "w-10 bg-gradient-to-r from-volt to-plasma" : "w-2 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

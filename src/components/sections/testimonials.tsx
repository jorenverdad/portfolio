"use client";

import React, { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { m } from "motion/react";
import { Pause, Play } from "lucide-react";
import HoneyMaeImg from "@/assets/imgs/IMG_3983.jpeg";
import { SPRING_SMOOTH } from "@/lib/motion-presets";

// Lightweight ~220B inline SVG grain (replaces 32KB base64 PNG)
const NOISE_SVG_URI =
  "data:image/svg+xml,%3Csvg viewBox='0 0 128 128' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

export type Testimonial = {
  readonly quote: string;
  readonly author: string;
  readonly role: string;
  readonly picture?: StaticImageData | string;
};

export type TestimonialsProps = {
  readonly className?: string;
  readonly testimonials?: ReadonlyArray<Testimonial>;
};

const DEFAULT_TESTIMONIALS: ReadonlyArray<Testimonial> = [
  {
    quote:
      "Joren's ability to translate complex design requirements into flawless, performant code is unmatched. The attention to micro-interactions completely elevated our product.",
    author: "Sarah Jenkins",
    role: "Product Lead at TechNova",
  },
  {
    quote:
      "Not just a developer, but a true design engineer. They brought a level of polish to our frontend that we didn't even know was possible.",
    author: "Marcus Chen",
    role: "Creative Director",
  },
  {
    quote:
      "Working with Joren was a game-changer. The codebase is incredibly maintainable, and the user experience is smoother than ever.",
    author: "Honey Mae Omela",
    role: "UI/UX Designer",
    picture: HoneyMaeImg,
  },
  {
    quote:
      "I've never seen someone so meticulous about both code quality and visual aesthetics. A rare combination of talents.",
    author: "David Kim",
    role: "Senior Designer",
  },
  {
    quote:
      "Joren delivered beyond our expectations. The animations are buttery smooth, and the architecture is robust and scalable.",
    author: "Alex Thompson",
    role: "Founder at WebStudio",
  },
  {
    quote:
      "A visionary engineer who understands that performance and design must work hand-in-hand to build something unforgettable.",
    author: "Liam Harper",
    role: "VP of Engineering",
  },
];

const TestimonialCard = React.memo(function TestimonialCard({
  testimonial,
}: {
  readonly testimonial: Testimonial;
}) {
  return (
    <div className="pr-4 sm:pr-6 flex-shrink-0">
      <div className="relative w-[280px] xs:w-[320px] md:w-[400px] h-full p-6 sm:p-8 md:p-10 rounded-3xl bg-bg-surface border border-edge-subtle hover:border-brand-500/30 overflow-hidden flex flex-col group hover:-translate-y-2 transition-[transform,border-color,background-color] duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.275)]">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 via-transparent to-warm-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

        <div
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none group-hover:opacity-[0.05] transition-opacity duration-700"
          style={{
            backgroundImage: `url("${NOISE_SVG_URI}")`,
          }}
        />

        {/* Zero-blur ambient corner glow */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklch, var(--color-brand-500) 20%, transparent), transparent 70%)",
          }}
        />

        <div className="relative z-10 flex flex-col h-full justify-between flex-grow">
          <div className="flex flex-col gap-8">
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-2xl border border-edge-subtle flex items-center justify-center bg-bg-void shadow-sm group-hover:border-brand-500/30 group-hover:bg-brand-500/10 transition-[transform,border-color,background-color] duration-500 group-hover:rotate-[-6deg] group-hover:scale-110 origin-center">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-muted-foreground group-hover:text-brand-500 transition-colors duration-500"
                >
                  <path
                    d="M10 11V17H4V11C4 7.68629 6.68629 5 10 5V7C8.34315 7 7 8.34315 7 10V11H10ZM20 11V17H14V11C14 7.68629 16.686 5 20 5V7C18.3431 7 17 8.34315 17 10V11H20Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
            </div>

            <p className="text-base md:text-lg text-foreground/80 font-sans leading-relaxed tracking-wide group-hover:text-foreground transition-colors duration-500">
              {testimonial.quote}
            </p>
          </div>

          <div className="flex items-center gap-4 mt-10 pt-6 border-t border-edge-subtle/50 group-hover:border-edge-subtle transition-colors duration-500">
            <div className="relative h-12 w-12 flex-shrink-0 rounded-full overflow-hidden border border-edge-subtle group-hover:border-brand-500/40 transition-colors duration-500">
              <div className="absolute inset-0 bg-bg-void group-hover:bg-brand-500/10 transition-colors duration-500" />
              {testimonial.picture ? (
                <Image
                  src={testimonial.picture}
                  alt={testimonial.author}
                  fill
                  sizes="48px"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center font-heading text-base font-medium text-foreground/80 group-hover:text-brand-100 transition-[color,transform] duration-500 group-hover:scale-110">
                  {testimonial.author.charAt(0)}
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <h4 className="font-semibold text-foreground text-sm tracking-wide group-hover:text-brand-100 transition-colors duration-500">
                {testimonial.author}
              </h4>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium mt-1 group-hover:text-brand-500/80 transition-colors duration-500">
                {testimonial.role}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export function TestimonialsSection({
  className,
  testimonials = DEFAULT_TESTIMONIALS,
}: TestimonialsProps) {
  const [isPaused, setIsPaused] = useState(false);

  const marqueeItems = React.useMemo(
    () => [...testimonials, ...testimonials],
    [testimonials],
  );

  const reversedMarqueeItems = React.useMemo(
    () => [...testimonials].reverse().concat([...testimonials].reverse()),
    [testimonials],
  );

  return (
    <section
      className={`py-32 relative bg-bg-void overflow-hidden flex flex-col items-center ${className ?? ""}`}
    >
      {/* Zero-blur decorative ambient gradients */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-55"
        style={{
          background:
            "radial-gradient(circle 480px at 0% 35%, color-mix(in oklch, var(--color-brand-500) 14%, transparent), transparent 70%), radial-gradient(circle 420px at 100% 70%, color-mix(in oklch, var(--color-warm-500) 12%, transparent), transparent 70%)",
        }}
      />

      <div className="container mx-auto px-6 relative z-10 mb-14">
        {/* Section Label */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={SPRING_SMOOTH}
          className="flex items-center gap-3.5 mb-10 md:mb-14 select-none"
        >
          <span className="font-mono text-xs md:text-sm font-bold text-brand-500 tracking-widest bg-brand-500/10 px-2.5 py-1 rounded-md border border-brand-500/20">
            04
          </span>
          <span className="font-mono text-xs md:text-sm font-medium text-muted-foreground/30">
            /
          </span>
          <span className="font-mono text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-muted-foreground">
            Testimonials
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-edge-subtle/50 via-edge-subtle/10 to-transparent ml-4" />
        </m.div>
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={SPRING_SMOOTH}
          >
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
              Client <span className="text-brand-500">Perspectives</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground font-sans max-w-2xl mx-auto">
              Don&apos;t just take my word for it. Here&apos;s what clients and
              collaborators say about my approach to building high-performance
              applications, polished interfaces, and complete digital products.
            </p>
          </m.div>
        </div>

        {/* Accessible Pause / Play control for WCAG 2.2.2 */}
        <div className="flex justify-end mt-8">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={
              isPaused
                ? "Play testimonials marquee"
                : "Pause testimonials marquee"
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-edge-subtle/80 bg-bg-surface/70 px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground hover:border-brand-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 transition-colors cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="size-3 text-brand-500" aria-hidden="true" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="size-3 text-brand-500" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div
        className="relative w-full max-w-[100vw] overflow-hidden flex flex-col gap-6 py-4"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        {/* Row 1 - scrolling left via GPU CSS animation */}
        <div className="group/row1 flex w-full overflow-hidden">
          <div
            data-paused={isPaused ? "true" : undefined}
            className="flex w-max marquee-track-left [--marquee-duration:40s] group-hover/row1:[animation-play-state:paused] group-focus-within/row1:[animation-play-state:paused]"
          >
            {marqueeItems.map((testimonial, idx) => (
              <TestimonialCard
                key={`row1-${testimonial.author}-${idx}`}
                testimonial={testimonial}
              />
            ))}
          </div>
        </div>

        {/* Row 2 - scrolling right via GPU CSS animation */}
        <div className="group/row2 flex w-full overflow-hidden">
          <div
            data-paused={isPaused ? "true" : undefined}
            className="flex w-max marquee-track-right [--marquee-duration:45s] group-hover/row2:[animation-play-state:paused] group-focus-within/row2:[animation-play-state:paused]"
          >
            {reversedMarqueeItems.map((testimonial, idx) => (
              <TestimonialCard
                key={`row2-${testimonial.author}-${idx}`}
                testimonial={testimonial}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

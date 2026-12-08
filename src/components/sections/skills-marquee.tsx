"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

const SKILLS = [
  "UI/UX Designer",
  "Creative Developer",
  "Frontend Developer",
  "Backend Developer",
  "Web Developer",
  "Mobile Developer",
  "Performance Optimizer",
  "Design Technologist",
  "Systems Architect",
  "Software Engineer",
  "QA Engineer",
  "AI Enthusiast",
  "CyberSecurity Enthusiast",
  "CTF Player",
];

const MARQUEE_ITEMS = [...SKILLS, ...SKILLS];

export function SkillsMarquee() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      aria-label="Core disciplines and skills"
      className="relative flex w-full flex-col items-center justify-center overflow-hidden py-4 md:py-8"
    >
      <div className="flex w-full justify-end px-2 mb-1">
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? "Play skills marquee" : "Pause skills marquee"}
          className="inline-flex items-center gap-1.5 rounded-full border border-edge-subtle/70 bg-bg-surface/60 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground hover:border-brand-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 transition-colors cursor-pointer"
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

      <div className="group relative flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div
          data-paused={isPaused ? "true" : undefined}
          className="flex w-max marquee-track-right items-center gap-6 md:gap-12 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] py-10"
        >
          {MARQUEE_ITEMS.map((skill, i) => (
            <div
              key={`${skill}-${i}`}
              className="flex items-center gap-6 md:gap-12 group/item"
            >
              <div className="relative">
                <span className="relative z-10 block text-4xl text-center md:text-6xl lg:text-7xl font-heading font-black tracking-tighter uppercase text-transparent [-webkit-text-stroke:1px_var(--color-muted-foreground)] opacity-70 transition-[opacity,color,transform] duration-500 group-hover/item:opacity-100 group-hover/item:text-brand-500 group-hover/item:[-webkit-text-stroke:0px_transparent] group-hover/item:-skew-x-12 cursor-default select-none">
                  {skill}
                </span>
              </div>
              <span
                aria-hidden="true"
                className="text-2xl md:text-4xl text-warm-500/30 font-light select-none"
              >
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

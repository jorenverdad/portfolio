"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  m,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { ChevronRight, Briefcase, MapPin } from "lucide-react";
import { TelemetryRadar } from "./telemetry";
import { JourneyMilestone } from "./types";
import { DEFAULT_MILESTONES } from "./constants";
import { calculateDuration } from "./utils";

const emptySubscribe = () => () => {};

function getClientYearMonth(): string {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}`;
}

function getServerYearMonth(): string {
  return "";
}

export interface ExperienceViewProps {
  readonly milestones?: ReadonlyArray<JourneyMilestone>;
}

export function ExperienceView({
  milestones = DEFAULT_MILESTONES,
}: ExperienceViewProps) {
  const currentYearMonth = useSyncExternalStore(
    emptySubscribe,
    getClientYearMonth,
    getServerYearMonth,
  );
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const milestoneRefs = useRef<Array<HTMLDivElement | null>>([]);
  const timelineRef = useRef<HTMLDivElement>(null);

  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });
  const rawScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const scaleY = useSpring(rawScaleY, { stiffness: 180, damping: 28 });

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -45% 0px",
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          const index = parseInt(id.replace("milestone-", ""), 10);
          if (!isNaN(index)) {
            setActiveIndex(index);
          }
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions,
    );
    milestoneRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      observer.disconnect();
    };
  }, [milestones]);

  const scrollToMilestone = (index: number) => {
    setActiveIndex(index);
    const element = document.getElementById(`milestone-${index}`);
    if (element) {
      const offset = 120;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
      {/* Sticky Telemetry Console (4-cols) */}
      <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit flex flex-col gap-6 journey-left-column">
        <div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight text-foreground uppercase mb-4">
            The <span className="text-brand-500">Chronology.</span>
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed font-sans max-w-md">
            A trace of system architecture, team leadership, and interactive
            design milestones.
          </p>
        </div>

        <div className="border border-edge-subtle bg-bg-surface/20 backdrop-blur-md p-6 rounded-[2rem] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-3 left-3 w-3.5 h-3.5 border-t-2 border-l-2 border-muted-foreground/20 group-hover:border-brand-500/40 transition-colors duration-500" />
          <div className="absolute top-3 right-3 w-3.5 h-3.5 border-t-2 border-r-2 border-muted-foreground/20 group-hover:border-brand-500/40 transition-colors duration-500" />
          <div className="absolute bottom-3 left-3 w-3.5 h-3.5 border-b-2 border-l-2 border-muted-foreground/20 group-hover:border-brand-500/40 transition-colors duration-500" />
          <div className="absolute bottom-3 right-3 w-3.5 h-3.5 border-b-2 border-r-2 border-muted-foreground/20 group-hover:border-brand-500/40 transition-colors duration-500" />

          <div className="flex flex-col gap-5">
            <div className="flex justify-between items-center border-b border-edge-subtle/30 pb-3.5 text-[10px] font-mono text-muted-foreground/50 font-bold uppercase tracking-wider">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                SYSTEM ACTIVE
              </div>
              <div>LOC: 37.7749° N</div>
            </div>

            <TelemetryRadar />

            <div className="flex flex-col gap-2.5 mt-2">
              {milestones.map((milestone, index) => (
                <button
                  key={index}
                  onClick={() => scrollToMilestone(index)}
                  className={`w-full flex items-center justify-between p-3.5 rounded-xl border font-mono text-xs text-left transition-all duration-300 cursor-pointer ${
                    activeIndex === index
                      ? "border-brand-500/30 bg-brand-500/5 text-brand-100 font-bold shadow-[0_0_15px_rgba(224,32,32,0.06)]"
                      : "border-edge-subtle/40 hover:border-edge-subtle bg-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-[10px] ${activeIndex === index ? "text-brand-500" : "text-muted-foreground/30"}`}
                    >
                      0{index + 1}
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-semibold tracking-wide truncate max-w-[150px] md:max-w-[200px]">
                        {milestone.role}
                      </span>
                      <span className="text-[10px] font-normal text-muted-foreground/60 truncate max-w-[150px] md:max-w-[200px]">
                        {milestone.company}
                      </span>
                    </div>
                  </div>
                  <ChevronRight
                    className={`size-3.5 transition-transform duration-300 ${activeIndex === index ? "translate-x-0.5 text-brand-500" : "text-muted-foreground/30"}`}
                  />
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-edge-subtle/30 pt-4 font-mono text-center">
              <div className="flex flex-col">
                <span className="text-lg font-bold text-foreground">5+</span>
                <span className="text-[9px] text-muted-foreground/60 uppercase font-semibold">
                  Yrs Code
                </span>
              </div>
              <div className="flex flex-col border-x border-edge-subtle/30">
                <span className="text-lg font-bold text-foreground">
                  {milestones.length}
                </span>
                <span className="text-[9px] text-muted-foreground/60 uppercase font-semibold">
                  Milestones
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-foreground">20+</span>
                <span className="text-[9px] text-muted-foreground/60 uppercase font-semibold">
                  Builds
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Cards (8-cols) */}
      <div ref={timelineRef} className="lg:col-span-8 relative">
        <div className="absolute left-3 md:left-8 top-3 bottom-3 w-[2px] bg-edge-subtle/40 pointer-events-none z-0">
          <m.div
            style={{ scaleY }}
            className="w-full h-full bg-gradient-to-b from-brand-500 via-warm-500 to-brand-500 origin-top shadow-[0_0_12px_rgba(224,32,32,0.4)]"
          />
        </div>

        <div className="space-y-12 md:space-y-16 pl-10 md:pl-20 relative z-10">
          {milestones.map((milestone, index) => {
            const isRich = "highlights" in milestone || "metrics" in milestone;
            const highlights = milestone.highlights ?? [milestone.description];
            const metrics = milestone.metrics ?? [];
            const tags = milestone.tags ?? [];
            const location = milestone.location ?? "";
            const isActive = activeIndex === index;
            const duration = milestone.startDate
              ? calculateDuration(
                  milestone.startDate,
                  milestone.endDate,
                  currentYearMonth,
                )
              : "";
            const dateText = milestone.period || milestone.year || "";
            const dateDisplay = duration
              ? `${dateText} · ${duration}`
              : dateText;
            const displayRole = milestone.role || milestone.title || "";
            const displayCompany = milestone.company || milestone.role || "";

            return (
              <div
                key={index}
                id={`milestone-${index}`}
                ref={(el) => {
                  milestoneRefs.current[index] = el;
                }}
                className="relative scroll-mt-28 group"
              >
                <div className="absolute -left-[45px] md:-left-[73px] top-4 select-none pointer-events-none flex items-center justify-center size-9 md:size-[52px]">
                  <AnimatePresence>
                    {isActive && (
                      <m.svg
                        key="active-ring"
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={
                          shouldReduceMotion
                            ? { scale: 1, opacity: 1 }
                            : { scale: 1, opacity: 1, rotate: 360 }
                        }
                        exit={{ scale: 0.6, opacity: 0 }}
                        transition={{
                          rotate: {
                            duration: 8,
                            ease: "linear",
                            repeat: Infinity,
                          },
                          default: { duration: 0.3 },
                        }}
                        className="absolute size-9 md:size-[48px] text-brand-500/40"
                        viewBox="0 0 100 100"
                      >
                        <circle
                          cx="50"
                          cy="50"
                          r="45"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeDasharray="10 8"
                        />
                      </m.svg>
                    )}
                  </AnimatePresence>

                  <div
                    className={`absolute rounded-full transition-all duration-500 ${
                      isActive
                        ? "size-6 md:size-8 bg-brand-500/20 shadow-[0_0_15px_rgba(224,32,32,0.5)] scale-110"
                        : "size-4 md:size-6 bg-transparent group-hover:bg-brand-500/10"
                    }`}
                  />

                  <div
                    className={`absolute rounded-full transition-all duration-500 ${
                      isActive
                        ? "size-2.5 md:size-3.5 bg-brand-500"
                        : "size-2 md:size-3 bg-edge-subtle border-2 border-muted-foreground/30 group-hover:border-brand-500/50 group-hover:bg-bg-void"
                    }`}
                  />
                </div>

                <m.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ type: "spring", stiffness: 80, damping: 20 }}
                  className={`border p-6 md:p-8 rounded-[2rem] bg-bg-surface/30 backdrop-blur-md shadow-2xl relative overflow-hidden transition-all duration-500 group/card ${
                    isActive
                      ? "border-brand-500/30 shadow-[0_0_35px_rgba(224,32,32,0.05)] bg-bg-surface/40"
                      : "border-edge-subtle/40 hover:border-brand-500/20 hover:bg-bg-surface/35"
                  }`}
                >
                  <div
                    className={`absolute inset-0 bg-radial from-brand-500/5 via-transparent to-transparent pointer-events-none transition-opacity duration-700 ${
                      isActive
                        ? "opacity-100"
                        : "opacity-0 group-hover/card:opacity-100"
                    }`}
                  />

                  <div className="absolute top-4 right-4 text-[9px] font-mono text-muted-foreground/20 group-hover/card:text-brand-500/40 transition-colors duration-500 select-none">
                    [EXP-0{index + 1}]
                  </div>

                  <div className="flex flex-col gap-1.5 mb-5 relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-heading text-xl md:text-2xl font-bold tracking-tight text-foreground group-hover/card:text-brand-100 transition-colors duration-300">
                        {displayRole}
                      </h3>
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full font-mono border transition-all duration-300 ${
                          isActive
                            ? "text-brand-100 bg-brand-500/10 border-brand-500/20"
                            : "text-warm-500 bg-warm-500/5 border-warm-500/10 group-hover/card:border-warm-500/20"
                        }`}
                      >
                        {dateDisplay}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs md:text-sm font-medium text-brand-500">
                      <div className="flex items-center gap-1.5">
                        <Briefcase className="size-3.5 text-brand-500/60" />
                        {displayCompany}
                      </div>
                      {location && (
                        <div className="flex items-center gap-1.5 text-muted-foreground/60 font-mono text-[11px] md:text-xs">
                          <MapPin className="size-3 text-muted-foreground/40" />
                          {location}
                        </div>
                      )}
                    </div>
                  </div>

                  {isRich && metrics.length > 0 && (
                    <div className="grid grid-cols-3 gap-3 md:gap-4 mb-6 relative z-10">
                      {metrics.map((metric, mIndex) => (
                        <div
                          key={mIndex}
                          className="border border-edge-subtle/50 bg-bg-void/40 px-3.5 py-2.5 rounded-2xl flex flex-col items-center justify-center text-center group/metric transition-all duration-300 hover:border-brand-500/20 hover:bg-bg-void/60"
                        >
                          <span className="text-[9px] md:text-[10px] font-mono text-muted-foreground/50 uppercase tracking-wider mb-1 truncate w-full">
                            {metric.label}
                          </span>
                          <span className="text-base md:text-xl font-bold font-heading text-brand-500 tracking-tight animate-fade-in">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="space-y-3 mb-6 relative z-10">
                    {highlights.map((highlight, hIndex) => (
                      <div
                        key={hIndex}
                        className="flex items-start gap-2.5 text-sm md:text-base text-muted-foreground leading-relaxed"
                      >
                        <span className="text-brand-500/60 font-mono mt-1 text-[11px] select-none">
                          &gt;
                        </span>
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>

                  {isRich && tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-edge-subtle/30 relative z-10 select-none">
                      {tags.map((tag, tIndex) => (
                        <span
                          key={`${tag}-${tIndex}`}
                          className="px-2.5 py-1 font-mono text-[10px] md:text-xs rounded-lg border border-edge-subtle/60 bg-bg-void/20 text-muted-foreground/80 hover:border-brand-500/20 hover:bg-brand-500/5 hover:text-brand-100 hover:shadow-[0_0_12px_rgba(224,32,32,0.05)] transition-all duration-300 cursor-default"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </m.div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

"use client";

import React, {
  useState,
  useSyncExternalStore,
  useCallback,
  useEffect,
  useRef,
} from "react";
import Link from "next/link";
import Image from "next/image";
import {
  m,
  AnimatePresence,
  LayoutGroup,
  useReducedMotion,
} from "motion/react";
import { Button } from "@/components/ui/button";
import { GridPattern } from "@/components/ui/grid-pattern";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

export type Project = {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly image?: string;
  readonly images?: ReadonlyArray<string>;
  readonly video?: string;
  readonly yOffset: number;
  readonly link?: string;
};

export type ProjectsProps = {
  readonly className?: string;
  readonly projects?: ReadonlyArray<Project>;
};

function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (callback: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", callback);
      return () => media.removeEventListener("change", callback);
    },
    [query],
  );

  const getSnapshot = useCallback(() => {
    return window.matchMedia(query).matches;
  }, [query]);

  const getServerSnapshot = useCallback(() => {
    return false;
  }, []);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

const DEFAULT_PROJECTS: ReadonlyArray<Project> = [
  {
    id: "proj-1",
    title: "JoSan Website",
    category: "Frontend Web App",
    image: "/projects/josan-preview.webp",
    video:
      "/projects/JoSan - AI-Powered Content Moderation - Google Chrome.mp4",
    yOffset: -16,
    link: "#",
  },
  {
    id: "proj-2",
    title: "VzStellar Website",
    category: "Full-stack Web App",
    image: "/projects/vzstellar-preview.webp",
    video: "/projects/VZ Stellar Realty - Google Chrome.mp4",
    yOffset: 24,
    link: "#",
  },
  {
    id: "proj-3",
    title: "HM Portfolio",
    category: "Frontend Web App",
    image: "/projects/portfolio-preview.webp",
    video: "/projects/Portfolio- Honey.mp4",
    yOffset: -24,
    link: "#",
  },
  {
    id: "proj-4",
    title: "JoSan Extension",
    category: "Chromium Web Extension",
    image: "/projects/josan-extension-preview.webp",
    video: "/projects/JoSan Extension - Chromium.mp4",
    yOffset: 16,
    link: "#",
  },
  {
    id: "proj-5",
    title: "Uwu Hotel Booking",
    category: "Mobile App",
    image: "/projects/UwU.png",
    images: [
      "/projects/UwU.png",
      "/projects/UwU1.png",
      "/projects/UwU2.png",
      "/projects/UwU3.png",
      "/projects/UwU4.png",
      "/projects/UwU5.png",
    ],
    yOffset: -12,
    link: "#",
  },
  {
    id: "proj-10",
    title: "Sinawali Showdown",
    category: "Cross-Platform App",
    image: "/projects/sinawali-preview.png",
    images: [
      "/projects/sinawali-preview.png",
      "/projects/sinawali-1.png",
      "/projects/sinawali-2.png",
      "/projects/sinawali-3.png",
      "/projects/sinawali-4.png",
    ],
    yOffset: 20,
    link: "#",
  },
  {
    id: "proj-11",
    title: "Fashion-MNIST CNN Benchmark",
    category: "Machine Learning",
    image: "/projects/fashion-mnist-preview.png",
    images: [
      "/projects/fashion-mnist-preview.png",
      "/projects/fashion-mnist-1.png",
      "/projects/fashion-mnist-2.png",
      "/projects/fashion-mnist-3.png",
      "/projects/fashion-mnist-4.png",
      "/projects/fashion-mnist-5.png",
    ],
    yOffset: -18,
    link: "#",
  },
] as const;

type ProjectCardProps = {
  readonly project: Project;
  readonly index: number;
  readonly isActive: boolean;
  readonly isDesktop: boolean;
  readonly onActive: (id: string) => void;
  readonly hoveredId: string | null;
};

const ProjectCard = React.memo(function ProjectCard({
  project,
  index,
  isActive,
  isDesktop,
  onActive,
  hoveredId,
}: ProjectCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [hasBeenActive, setHasBeenActive] = useState(false);
  const [isHoverIntentActive, setIsHoverIntentActive] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [isSlideshowPaused, setIsSlideshowPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  if (isActive && !hasBeenActive) {
    setHasBeenActive(true);
  }

  const handleMouseEnter = useCallback(() => {
    onActive(project.id);
  }, [project.id, onActive]);

  const handleFocus = useCallback(() => {
    onActive(project.id);
  }, [project.id, onActive]);

  const handleClick = useCallback(() => {
    onActive(project.id);
  }, [project.id, onActive]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onActive(project.id);
      }
    },
    [project.id, onActive],
  );

  const images = project.images;
  const hasMultipleImages = !!(images && images.length > 1);
  const baseImage = project.image ?? images?.[0] ?? "";

  // Reset state when the project card becomes inactive (render-phase state adjustment)
  const [prevIsActive, setPrevIsActive] = useState(isActive);
  if (isActive !== prevIsActive) {
    setPrevIsActive(isActive);
    if (!isActive) {
      setCurrentImageIndex(0);
      setIsHoverIntentActive(false);
      setIsVideoReady(false);
      setIsSlideshowPaused(false);
    }
  }

  // Autoplay slideshow when active (respecting reduced motion & user pause)
  useEffect(() => {
    if (
      !isActive ||
      !hasMultipleImages ||
      !images ||
      shouldReduceMotion ||
      isSlideshowPaused
    ) {
      return;
    }

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isActive, hasMultipleImages, images, shouldReduceMotion, isSlideshowPaused]);

  const handlePrev = useCallback(() => {
    if (!images || images.length === 0) return;
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images]);

  const handleNext = useCallback(() => {
    if (!images || images.length === 0) return;
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  }, [images]);

  // Hover-intent debounce for video loading (250ms delay)
  useEffect(() => {
    if (!isActive || shouldReduceMotion || !project.video) {
      return;
    }

    const timer = setTimeout(() => {
      setIsHoverIntentActive(true);
    }, 250);

    return () => {
      clearTimeout(timer);
    };
  }, [isActive, shouldReduceMotion, project.video]);

  // Manage video playback cleanly when mounted
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isHoverIntentActive) return;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Prevent unhandled promise rejection if unmounted or autoplay blocked
      });
    }

    return () => {
      video.pause();
    };
  }, [isHoverIntentActive]);

  return (
    <m.div
      onMouseEnter={handleMouseEnter}
      onFocus={handleFocus}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      layout
      layoutDependency={hoveredId}
      initial={false}
      style={{
        flex: isActive ? 6 : 1,
        borderRadius: 24,
      }}
      animate={{
        y: isDesktop ? (isActive ? 0 : project.yOffset) : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 170,
        damping: 25,
        mass: 0.9,
      }}
      className={`
        relative cursor-pointer group bg-bg-surface min-w-0 min-h-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 overflow-hidden
        ${isActive ? "h-full w-full" : "w-[90%] md:w-full h-full md:h-[85%]"}
      `}
      tabIndex={0}
    >
      {/* Background Image/Video Container (Scale Animated) */}
      <m.div
        className="absolute inset-0 w-full h-full origin-center rounded-2xl md:rounded-3xl overflow-hidden"
        initial={false}
        animate={{
          scale: isActive ? 1.0 : 1.2,
        }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Base Poster Image (Rendered for ALL projects - never blank) */}
        {baseImage && (
          <Image
            src={baseImage}
            alt=""
            role="presentation"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={`object-cover transition-[filter] duration-700 ease-out ${
              isActive
                ? "grayscale-0 brightness-100"
                : "grayscale brightness-[0.4]"
            }`}
            loading="lazy"
          />
        )}

        {/* Video Layer (Active + Debounced + Not Reduced Motion) */}
        {project.video && isHoverIntentActive && !shouldReduceMotion && (
          <video
            ref={videoRef}
            src={project.video}
            preload="auto"
            loop
            muted
            playsInline
            autoPlay
            onPlaying={() => setIsVideoReady(true)}
            className={`object-cover w-full h-full absolute inset-0 transition-opacity duration-500 ease-out ${
              isVideoReady ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Slideshow for projects with multiple images */}
        {!project.video && hasMultipleImages && images && (
          <m.div
            className="absolute inset-0 w-full h-full"
            initial={false}
            animate={{
              opacity: isActive ? 1 : 0,
            }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {hasBeenActive ? (
              <AnimatePresence initial={false} mode="popLayout">
                <m.div
                  key={currentImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image
                    src={images[currentImageIndex] ?? baseImage}
                    alt=""
                    role="presentation"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                    loading="lazy"
                  />
                </m.div>
              </AnimatePresence>
            ) : null}
          </m.div>
        )}
      </m.div>

      {/* Story-style progress indicators & Pause/Play control at top */}
      {isActive && hasMultipleImages && images && (
        <div className="absolute top-4 left-4 right-4 z-30 flex items-center gap-2">
          <div className="flex flex-1 gap-1.5">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  setCurrentImageIndex(idx);
                }}
                className="h-1 flex-1 rounded-full overflow-hidden focus:outline-none pointer-events-auto cursor-pointer"
                aria-label={`Go to slide ${idx + 1}`}
              >
                <div
                  className={`h-full transition-colors duration-300 ${
                    idx === currentImageIndex
                      ? "bg-white"
                      : "bg-white/30 hover:bg-white/50"
                  }`}
                />
              </button>
            ))}
          </div>
          {!shouldReduceMotion && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                setIsSlideshowPaused((prev) => !prev);
              }}
              aria-label={
                isSlideshowPaused ? "Play slideshow" : "Pause slideshow"
              }
              className="flex items-center justify-center size-6 rounded-full bg-black/50 hover:bg-black/75 text-white border border-white/15 backdrop-blur-md pointer-events-auto cursor-pointer transition-colors"
            >
              {isSlideshowPaused ? (
                <Play className="size-2.5" aria-hidden="true" />
              ) : (
                <Pause className="size-2.5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      )}

      {/* Floating Arrows (individually keyed inside AnimatePresence) */}
      <AnimatePresence>
        {isActive && hasMultipleImages && images && (
          <m.button
            key="slide-prev"
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              handlePrev();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white border border-white/10 backdrop-blur-md transition-colors pointer-events-auto cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </m.button>
        )}
        {isActive && hasMultipleImages && images && (
          <m.button
            key="slide-next"
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              handleNext();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white border border-white/10 backdrop-blur-md transition-colors pointer-events-auto cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </m.button>
        )}
      </AnimatePresence>

      {/* Overlays */}
      <m.div
        initial={false}
        animate={{ opacity: isActive ? 0.8 : 0 }}
        transition={{ duration: 0.35 }}
        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 rounded-2xl md:rounded-3xl"
      />

      {/* Content */}
      <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 md:p-8">
        <m.div
          animate={{
            opacity: isActive ? 1 : 0,
            y: isActive ? 0 : 20,
          }}
          transition={{
            duration: 0.35,
            delay: isActive ? 0.08 : 0,
          }}
          className={`flex flex-col gap-3 ${isActive ? "pointer-events-auto" : "pointer-events-none"}`}
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <span className="px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold tracking-wider uppercase backdrop-blur-md border border-brand-500/30 whitespace-nowrap">
              {project.category}
            </span>
            <span className="text-white/50 text-sm font-mono whitespace-nowrap">
              0{index + 1}
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight line-clamp-2">
            {project.title}
          </h3>

          <AnimatePresence>
            {isActive && (
              <m.div
                key="explore-cta"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="mt-2"
              >
                <Button
                  render={<Link href={`/projects?id=${project.id}`} />}
                  nativeButton={false}
                  className="bg-white text-black hover:bg-white/90 rounded-full px-6 font-medium shadow-sm group/btn"
                >
                  Explore Project
                  <ArrowUpRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </Button>
              </m.div>
            )}
          </AnimatePresence>
        </m.div>
      </div>
    </m.div>
  );
});

export function ProjectsSection({
  className,
  projects = DEFAULT_PROJECTS,
}: ProjectsProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const handleActive = useCallback((id: string) => {
    setHoveredId(id);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHoveredId(null);
  }, []);

  return (
    <section
      className={`py-32 bg-bg-void relative border-t border-edge-subtle overflow-hidden ${className ?? ""}`}
    >
      <GridPattern className="opacity-[0.05]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16 md:mb-24">
          {/* Section Label */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="flex items-center gap-3.5 mb-10 md:mb-14 select-none"
          >
            <span className="font-mono text-xs md:text-sm font-bold text-brand-500 tracking-widest bg-brand-500/10 px-2.5 py-1 rounded-md border border-brand-500/20">
              02
            </span>
            <span className="font-mono text-xs md:text-sm font-medium text-muted-foreground/30">
              /
            </span>
            <span className="font-mono text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-muted-foreground">
              Projects
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-edge-subtle/50 via-edge-subtle/10 to-transparent ml-4" />
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-30"
          >
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
              Featured <span className="text-brand-500">Projects.</span>
            </h2>

            <p className="text-base sm:text-lg md:text-xl text-muted-foreground font-sans max-w-2xl leading-relaxed mb-8">
              Explore full-stack applications, custom design systems, and
              interactive web tools built to solve real problems and deliver
              clean user experiences.
            </p>

            <Button
              variant="outline"
              render={<Link href="/projects" />}
              nativeButton={false}
              className="rounded-full px-8 border-edge-default hover:bg-bg-elevated hover:text-foreground transition-colors duration-300 group"
            >
              Explore All Projects
              <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Button>
          </m.div>
        </div>

        {/* Accordion Layout */}
        <LayoutGroup id="featured-projects">
          <div
            className="flex flex-col md:flex-row w-full h-[520px] sm:h-[620px] md:h-[600px] gap-2 md:gap-3 items-center justify-center"
            onMouseLeave={handleMouseLeave}
          >
            {projects.map((project, index) => {
              const isActive = hoveredId === project.id;

              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  isActive={isActive}
                  isDesktop={isDesktop}
                  onActive={handleActive}
                  hoveredId={hoveredId}
                />
              );
            })}
          </div>
        </LayoutGroup>
      </div>
    </section>
  );
}

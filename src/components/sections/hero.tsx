"use client";

import { useState, useEffect, useCallback } from "react";
import { GridPattern } from "@/components/ui/grid-pattern";
import {
  m,
  AnimatePresence,
  useMotionTemplate,
  type Variants,
} from "motion/react";
import { Download, Copy, Check, MapPin, Clock } from "lucide-react";
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";
import { usePointerSpotlight } from "@/lib/use-pointer-spotlight";
import { SPRING_SMOOTH, SPRING_SNAPPY } from "@/lib/motion-presets";

export interface HeroProps {
  readonly className?: string;
}

const containerVariants: Variants = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: SPRING_SMOOTH,
  },
};

// Keep LCP <h1> visible immediately on SSR/FCP with only a subtle compositor settle
const headlineVariants: Variants = {
  hidden: { opacity: 1, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: SPRING_SMOOTH,
  },
};

const tooltipSpring = {
  type: "spring" as const,
  bounce: 0.15,
  visualDuration: 0.25,
};

function DownloadResumeButton() {
  const spotlight = usePointerSpotlight<HTMLAnchorElement>();
  const glowBackground = useMotionTemplate`radial-gradient(100px circle at ${spotlight.x}px ${spotlight.y}px, rgba(255, 255, 255, 0.25), transparent 80%)`;

  return (
    <m.a
      href="/pdfs/Verdad_CV_2026.pdf"
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={spotlight.onMouseEnter}
      onMouseMove={spotlight.onMouseMove}
      onMouseLeave={spotlight.onMouseLeave}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
      variants={{
        initial: { scale: 1 },
        hover: { scale: 1.02 },
        tap: { scale: 0.98 },
      }}
      transition={SPRING_SNAPPY}
      className="relative flex items-center justify-center gap-2.5 h-14 px-8 text-base font-semibold text-white bg-brand-500 rounded-full overflow-hidden group shadow-[0_0_30px_-5px_rgba(224,32,32,0.4)] hover:shadow-[0_0_40px_-5px_rgba(224,32,32,0.6)] transition-shadow duration-300"
    >
      {/* Interactive Glow */}
      <m.div
        className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: glowBackground }}
      />

      {/* Animated Shine Layer */}
      <m.div
        variants={{
          initial: { x: "-100%", opacity: 0 },
          hover: {
            x: "200%",
            opacity: [0, 1, 0],
            transition: { duration: 1.5, repeat: Infinity, ease: "linear" },
          },
        }}
        className="absolute inset-0 w-1/2 z-0 pointer-events-none bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg]"
      />

      <div className="relative z-10 flex items-center justify-center size-5 overflow-hidden">
        <m.div
          variants={{
            initial: { y: 0, opacity: 1 },
            hover: {
              y: 24,
              opacity: 0,
              transition: { type: "spring", bounce: 0, visualDuration: 0.25 },
            },
          }}
          className="absolute flex items-center justify-center"
        >
          <Download className="size-4 text-white" />
        </m.div>
        <m.div
          variants={{
            initial: { y: -24, opacity: 0 },
            hover: {
              y: 0,
              opacity: 1,
              transition: { type: "spring", bounce: 0, visualDuration: 0.25 },
            },
          }}
          className="absolute flex items-center justify-center"
        >
          <Download className="size-4 text-white" />
        </m.div>
      </div>
      <span className="relative z-10 tracking-wide text-white transition-colors duration-300">
        Download Resume
      </span>
    </m.a>
  );
}

function SocialIconButton({
  href,
  icon: Icon,
  label,
  tooltip,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
  tooltip: string;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const spotlight = usePointerSpotlight<HTMLAnchorElement>();
  const borderGlow = useMotionTemplate`radial-gradient(50px circle at ${spotlight.x}px ${spotlight.y}px, rgba(224,32,32,0.8), transparent 100%)`;
  const innerGlow = useMotionTemplate`radial-gradient(40px circle at ${spotlight.x}px ${spotlight.y}px, rgba(224,32,32,0.1), transparent 100%)`;

  const handleMouseEnter = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      setIsHovered(true);
      spotlight.onMouseEnter(event);
    },
    [spotlight],
  );

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    spotlight.onMouseLeave();
  }, [spotlight]);

  return (
    <m.a
      href={href}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={handleMouseEnter}
      onMouseMove={spotlight.onMouseMove}
      onMouseLeave={handleMouseLeave}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
      variants={{
        initial: { scale: 1 },
        hover: { scale: 1.05 },
        tap: { scale: 0.95 },
      }}
      transition={SPRING_SNAPPY}
      className="relative flex items-center justify-center size-14 rounded-full border border-brand-500/20 bg-bg-surface/30 backdrop-blur-md text-muted-foreground hover:text-foreground transition-colors group shadow-sm hover:shadow-[0_0_20px_-5px_rgba(224,32,32,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
      aria-label={label}
    >
      {/* Spotlight Border */}
      <m.div
        className="absolute -inset-px pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"
        style={{
          padding: "1px",
          background: borderGlow,
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      {/* Spotlight Inner Glow */}
      <m.div
        className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"
        style={{ background: innerGlow }}
      />

      <Icon className="size-5 z-10 relative transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5" />
      <AnimatePresence>
        {isHovered && (
          <m.div
            key="social-tooltip"
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.94 }}
            transition={tooltipSpring}
            className="absolute bottom-full mb-3 px-3 py-1.5 rounded-md bg-foreground text-background shadow-xl whitespace-nowrap z-20 pointer-events-none flex flex-col items-center"
          >
            <span className="text-xs font-semibold tracking-wide">
              {tooltip}
            </span>
            <div className="absolute -bottom-1 w-2 h-2 bg-foreground rotate-45 rounded-sm" />
          </m.div>
        )}
      </AnimatePresence>
    </m.a>
  );
}

export function HeroSection({ className }: HeroProps) {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState<string>("");
  const [isHovered, setIsHovered] = useState(false);

  const badgeSpotlight = usePointerSpotlight<HTMLDivElement>();
  const copySpotlight = usePointerSpotlight<HTMLButtonElement>();

  const badgeBorderGlow = useMotionTemplate`radial-gradient(100px circle at ${badgeSpotlight.x}px ${badgeSpotlight.y}px, rgba(224,32,32,0.8), transparent 100%)`;
  const badgeInnerGlow = useMotionTemplate`radial-gradient(80px circle at ${badgeSpotlight.x}px ${badgeSpotlight.y}px, rgba(224,32,32,0.1), transparent 100%)`;
  const copyBorderGlow = useMotionTemplate`radial-gradient(50px circle at ${copySpotlight.x}px ${copySpotlight.y}px, rgba(224,32,32,0.8), transparent 100%)`;
  const copyInnerGlow = useMotionTemplate`radial-gradient(40px circle at ${copySpotlight.x}px ${copySpotlight.y}px, rgba(224,32,32,0.1), transparent 100%)`;

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Manila",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      };
      setTime(new Intl.DateTimeFormat("en-US", options).format(new Date()));
    };

    updateTime();
    const now = new Date();
    const delay = (60 - now.getSeconds()) * 1000 - now.getMilliseconds();

    let intervalId: ReturnType<typeof setInterval> | undefined;
    const timeoutId = setTimeout(() => {
      updateTime();
      intervalId = setInterval(updateTime, 60000);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("jorenverdad@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyMouseEnter = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      setIsHovered(true);
      copySpotlight.onMouseEnter(event);
    },
    [copySpotlight],
  );

  const handleCopyMouseLeave = useCallback(() => {
    setIsHovered(false);
    copySpotlight.onMouseLeave();
  }, [copySpotlight]);

  return (
    <section
      className={`relative min-h-screen flex items-center justify-center overflow-hidden bg-bg-void pt-20 ${className ?? ""}`}
    >
      {/* Background Grid Pattern */}
      <GridPattern className="opacity-30 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]" />

      {/* Natural Ambient Top Glow - Organic radial falloff, zero-blur GPU performance */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[640px] pointer-events-none select-none opacity-40 dark:opacity-100"
        style={{
          background:
            "radial-gradient(ellipse 90% 65% at 50% -15%, color-mix(in oklch, var(--color-brand-500) 28%, transparent) 0%, color-mix(in oklch, var(--color-brand-500) 12%, transparent) 40%, color-mix(in oklch, var(--color-brand-500) 3%, transparent) 75%, transparent 100%)",
        }}
      />
      {/* Concentrated soft beacon at the navigation apex */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[840px] h-[320px] pointer-events-none select-none opacity-30 dark:opacity-85"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 0%, color-mix(in oklch, var(--color-brand-500) 22%, transparent) 0%, color-mix(in oklch, var(--color-brand-500) 6%, transparent) 60%, transparent 100%)",
        }}
      />

      <div className="container relative z-10 mx-auto px-6 flex flex-col items-center text-center">
        <m.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center"
        >
          <m.div variants={itemVariants}>
            <m.div
              onMouseEnter={badgeSpotlight.onMouseEnter}
              onMouseMove={badgeSpotlight.onMouseMove}
              onMouseLeave={badgeSpotlight.onMouseLeave}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              variants={{
                initial: { scale: 1 },
                hover: { scale: 1.05 },
                tap: { scale: 0.95 },
              }}
              transition={SPRING_SNAPPY}
              className="relative inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3.5 px-3.5 sm:px-4.5 py-2 rounded-full border border-edge-default bg-bg-surface/50 text-xs font-medium text-muted-foreground mb-8 backdrop-blur-md shadow-sm hover:border-brand-500/30 hover:bg-bg-surface/80 transition-colors duration-300 group cursor-default hover:shadow-[0_0_20px_-5px_rgba(224,32,32,0.2)]"
            >
              {/* Spotlight Border */}
              <m.div
                className="absolute -inset-px pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"
                style={{
                  padding: "1px",
                  background: badgeBorderGlow,
                  WebkitMask:
                    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                }}
              />
              {/* Spotlight Inner Glow */}
              <m.div
                className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"
                style={{ background: badgeInnerGlow }}
              />

              <span className="relative z-10 flex items-center gap-2 text-foreground/90">
                <MapPin className="size-3.5 text-brand-500 group-hover:scale-110 transition-transform duration-300" />
                <span className="font-sans tracking-wide">Philippines</span>
              </span>
              <span className="relative z-10 w-px h-3.5 bg-edge-subtle hidden sm:block" />
              <span className="relative z-10 flex items-center gap-2">
                <Clock className="size-3.5 text-brand-500 group-hover:rotate-12 transition-transform duration-300" />
                <span className="font-sans">PHT (UTC+8)</span>
                {time && (
                  <span className="font-mono text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded text-[10px] border border-brand-500/25 select-none">
                    {time}
                  </span>
                )}
              </span>
            </m.div>
          </m.div>

          <m.h1
            variants={headlineVariants}
            className="font-bricolage text-4xl xs:text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-foreground max-w-5xl mb-6"
          >
            Engineering digital experiences with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-600">
              precision.
            </span>
          </m.h1>

          <m.p
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed font-sans"
          >
            Full-stack engineer specializing in frontend development. I build
            scalable applications from design to deployment, with a focus on
            crafting interfaces that feel as good as they look.
          </m.p>

          <m.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 mt-4"
          >
            <DownloadResumeButton />

            <div className="flex items-center gap-3">
              <SocialIconButton
                href="https://www.instagram.com/verdadjoren/"
                icon={FaInstagram}
                label="Instagram Profile"
                tooltip="Instagram"
              />
              <SocialIconButton
                href="https://www.facebook.com/jorenverdad/"
                icon={FaFacebook}
                label="Facebook Profile"
                tooltip="Facebook"
              />
              <SocialIconButton
                href="https://www.linkedin.com/in/jorenverdad/"
                icon={FaLinkedin}
                label="LinkedIn Profile"
                tooltip="LinkedIn"
              />
              <m.button
                onClick={handleCopyEmail}
                onMouseEnter={handleCopyMouseEnter}
                onMouseMove={copySpotlight.onMouseMove}
                onMouseLeave={handleCopyMouseLeave}
                onFocus={() => setIsHovered(true)}
                onBlur={() => setIsHovered(false)}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
                variants={{
                  initial: { scale: 1 },
                  hover: { scale: 1.05 },
                  tap: { scale: 0.95 },
                }}
                transition={SPRING_SNAPPY}
                className="relative flex items-center justify-center size-14 rounded-full border border-brand-500/20 bg-bg-surface/30 backdrop-blur-md text-muted-foreground hover:text-foreground transition-colors group shadow-sm hover:shadow-[0_0_20px_-5px_rgba(224,32,32,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 cursor-pointer"
                aria-label="Copy Email"
              >
                {/* Spotlight Border */}
                <m.div
                  className="absolute -inset-px pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"
                  style={{
                    padding: "1px",
                    background: copyBorderGlow,
                    WebkitMask:
                      "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                  }}
                />
                {/* Spotlight Inner Glow */}
                <m.div
                  className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"
                  style={{ background: copyInnerGlow }}
                />

                <div className="z-10 relative flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5">
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <m.div
                        key="check"
                        initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.5, rotate: 45 }}
                        transition={SPRING_SNAPPY}
                      >
                        <Check className="size-5 text-green-500" />
                      </m.div>
                    ) : (
                      <m.div
                        key="copy"
                        initial={{ opacity: 0, scale: 0.5, rotate: 45 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.5, rotate: -45 }}
                        transition={SPRING_SNAPPY}
                      >
                        <Copy className="size-5" />
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>

                <AnimatePresence>
                  {(isHovered || copied) && (
                    <m.div
                      key="copy-tooltip"
                      initial={{ opacity: 0, y: 8, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.94 }}
                      transition={tooltipSpring}
                      className="absolute bottom-full mb-3 px-3 py-1.5 rounded-md bg-foreground text-background shadow-xl whitespace-nowrap z-20 pointer-events-none flex flex-col items-center"
                    >
                      <span className="text-xs font-semibold tracking-wide">
                        {copied ? "Copied!" : "Copy Email"}
                      </span>
                      <div className="absolute -bottom-1 w-2 h-2 bg-foreground rotate-45 rounded-sm" />
                    </m.div>
                  )}
                </AnimatePresence>
              </m.button>
            </div>
          </m.div>
        </m.div>
      </div>
    </section>
  );
}

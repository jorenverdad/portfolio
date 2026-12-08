"use client";

import React, { useState } from "react";
import { m, AnimatePresence, LayoutGroup } from "motion/react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Mail, ArrowUpRight } from "lucide-react";
import { FaLinkedin, FaGithub, FaFacebook, FaInstagram } from "react-icons/fa6";
import {
  SPRING_PILL,
  SPRING_SMOOTH,
  SPRING_SNAPPY,
} from "@/lib/motion-presets";

const SOCIALS = [
  {
    name: "Instagram",
    icon: FaInstagram,
    href: "https://www.instagram.com/verdadjoren/",
  },
  {
    name: "Facebook",
    icon: FaFacebook,
    href: "https://www.facebook.com/jorenverdad/",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/jorenverdad/",
  },
  { name: "GitHub", icon: FaGithub, href: "https://github.com/jorenverdad" },
] as const;

export function ContactSection() {
  const email = "jorenverdad@gmail.com";
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);

  return (
    <section className="relative py-32 overflow-hidden bg-background">
      {/* Zero-blur background glow & grid */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle 480px at 50% 50%, color-mix(in oklch, var(--color-brand-500) 12%, transparent), transparent 70%)",
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={SPRING_SMOOTH}
          className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-8"
        >
          {/* Section Label */}
          <div className="flex items-center gap-3.5 mb-10 md:mb-14 select-none w-full">
            <span className="font-mono text-xs md:text-sm font-bold text-brand-500 tracking-widest bg-brand-500/10 px-2.5 py-1 rounded-md border border-brand-500/20">
              05
            </span>
            <span className="font-mono text-xs md:text-sm font-medium text-muted-foreground/30">
              /
            </span>
            <span className="font-mono text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-muted-foreground">
              Contact
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-edge-subtle/50 via-edge-subtle/10 to-transparent ml-4" />
          </div>

          <m.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ ...SPRING_SMOOTH, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-edge-subtle text-sm font-medium text-brand-500 mb-4"
          >
            <span className="relative flex h-2 w-2">
              <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500" />
            </span>
            Available for new opportunities
          </m.div>

          <h2 className="font-heading text-5xl md:text-7xl font-bold tracking-tight text-foreground">
            Let&apos;s build something <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-warm-500 relative inline-block">
              exceptional.
              <m.span
                className="absolute -bottom-2 left-0 w-full h-[4px] bg-brand-500 rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
                style={{ transformOrigin: "left" }}
              />
            </span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            I&apos;m always open to discussing product design work or
            partnership opportunities. Reach out and let&apos;s create the next
            big thing together.
          </p>

          <m.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            className="pt-8"
          >
            <a
              href={`mailto:${email}`}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-16 px-12 text-xl rounded-full shadow-[0_0_40px_-10px_rgba(224,32,32,0.5)] bg-brand-500 hover:bg-brand-600 text-white transition-colors duration-300 shimmer-btn border border-brand-100/20 inline-flex items-center gap-3 group/contact-btn cursor-pointer",
              )}
            >
              <Mail className="size-6 transition-transform duration-300 group-hover/contact-btn:scale-110" />
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="size-6 transition-transform duration-300 group-hover/contact-btn:translate-x-1 group-hover/contact-btn:-translate-y-1" />
            </a>
          </m.div>

          {/* Socials Row */}
          <m.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.35 }}
            className="flex flex-col justify-center items-center gap-8 pt-16 mt-8 w-full max-w-lg mx-auto relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-edge-subtle before:to-transparent"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 py-1 bg-background text-xs font-medium text-muted-foreground uppercase tracking-[0.2em] rounded-full border border-edge-subtle/50 backdrop-blur-sm">
              Connect with me
            </div>

            <LayoutGroup id="contact-dock">
              <div
                onMouseLeave={() => setHoveredSocial(null)}
                className="flex items-center gap-2 md:gap-4 p-2 md:p-3 rounded-full border border-edge-subtle dark:border-white/[0.05] dark:border-t-white/10 bg-bg-surface/60 dark:bg-white/[0.02] backdrop-blur-xl shadow-xl relative"
              >
                {SOCIALS.map((social, idx) => {
                  const Icon = social.icon;
                  const isHovered = hoveredSocial === social.name;

                  return (
                    <m.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => setHoveredSocial(social.name)}
                      onFocus={() => setHoveredSocial(social.name)}
                      onBlur={() => setHoveredSocial(null)}
                      initial={{ opacity: 0, y: 16, scale: 0.9 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        ...SPRING_SMOOTH,
                        delay: 0.35 + idx * 0.05,
                      }}
                      className="relative flex items-center justify-center size-14 md:size-16 rounded-full group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                      aria-label={`Visit my ${social.name}`}
                    >
                      <AnimatePresence>
                        {isHovered && (
                          <m.div
                            key="dock-hover-pill"
                            layoutId="dock-hover"
                            className="absolute inset-0 bg-brand-500/10 border border-brand-500/30 rounded-full shadow-[0_0_15px_-3px_rgba(224,32,32,0.4)]"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={SPRING_PILL}
                          />
                        )}
                      </AnimatePresence>

                      <AnimatePresence>
                        {isHovered && (
                          <m.div
                            key="dock-tooltip"
                            initial={{ opacity: 0, y: 8, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 4, scale: 0.94 }}
                            transition={{
                              type: "spring",
                              bounce: 0.15,
                              visualDuration: 0.25,
                            }}
                            className="absolute bottom-full mb-3 px-3 py-1.5 rounded-md bg-foreground text-background shadow-xl whitespace-nowrap z-20 pointer-events-none flex flex-col items-center"
                          >
                            <span className="text-xs font-semibold tracking-wide">
                              {social.name}
                            </span>
                            <div className="absolute -bottom-1 w-2 h-2 bg-foreground rotate-45 rounded-sm" />
                          </m.div>
                        )}
                      </AnimatePresence>

                      <m.div
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.95 }}
                        transition={SPRING_SNAPPY}
                        className="relative z-10 flex items-center justify-center w-full h-full"
                      >
                        <Icon
                          className={cn(
                            "size-6 md:size-7 transition-[color,filter] duration-300",
                            isHovered
                              ? "text-brand-500 drop-shadow-[0_0_12px_rgba(224,32,32,0.8)]"
                              : "text-muted-foreground/60",
                          )}
                        />
                      </m.div>
                    </m.a>
                  );
                })}
              </div>
            </LayoutGroup>
          </m.div>
        </m.div>
      </div>
    </section>
  );
}

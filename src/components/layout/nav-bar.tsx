"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Dialog } from "@base-ui/react/dialog";
import { Menu, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  m,
  LayoutGroup,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { SPRING_PILL, SPRING_SMOOTH } from "@/lib/motion-presets";

export interface NavBarLink {
  readonly label: string;
  readonly href: string;
}

export interface NavBarProps {
  readonly links?: ReadonlyArray<NavBarLink>;
  readonly className?: string;
}

const DEFAULT_LINKS: ReadonlyArray<NavBarLink> = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Project", href: "#projects" },
  { label: "Service", href: "#service" },
  { label: "Testimonial", href: "#testimonial" },
  { label: "Contact", href: "#contact" },
] as const;

function scrollToSection(sectionId: string, e?: React.MouseEvent): void {
  e?.preventDefault();
  if (typeof window === "undefined") return;

  const prefersReduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }

  window.history.replaceState(null, "", window.location.pathname);
}

export function NavBar({ links = DEFAULT_LINKS, className }: NavBarProps) {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const navRef = useRef<HTMLDivElement>(null);
  const isFooterIntersectingRef = useRef(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const nextScrolled = latest > 20;
    setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
    if (latest < 50) {
      setActiveSection("home");
    }
  });

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setIsScrolled(window.scrollY > 20);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const baseSectionIds = links
      .map((link) => link.href.replace("#", ""))
      .filter(Boolean);
    const sectionIds = Array.from(
      new Set([...baseSectionIds, "about-journey", "about-tech"]),
    );
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isFooterIntersectingRef.current) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-30% 0px -50% 0px",
        threshold: 0,
      },
    );

    elements.forEach((el) => observer.observe(el));

    const footerEl = document.getElementById("site-footer");
    let footerObserver: IntersectionObserver | null = null;
    if (footerEl) {
      footerObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isFooterIntersectingRef.current = Boolean(entry?.isIntersecting);
          if (entry?.isIntersecting) {
            setActiveSection("contact");
          }
        },
        { root: null, threshold: 0.05 },
      );
      footerObserver.observe(footerEl);
    }

    return () => {
      observer.disconnect();
      footerObserver?.disconnect();
    };
  }, [links]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 flex justify-center pointer-events-none ${className ?? ""}`}
    >
      <div
        className={`pointer-events-auto transition-[max-width,transform,border-radius,box-shadow,background-color,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-center bg-bg-surface/65 backdrop-blur-xl backdrop-saturate-150 border border-edge-subtle ${
          isScrolled
            ? "w-[calc(100%-2rem)] max-w-[1024px] translate-y-4 h-16 rounded-full shadow-lg shadow-black/10 px-6 md:px-8"
            : "w-full max-w-full translate-y-0 h-18 rounded-none border-t-transparent border-x-transparent px-6"
        }`}
      >
        <div className="w-full flex items-center justify-between container mx-auto">
          <Link
            href="/"
            className="flex items-center transition-opacity hover:opacity-90"
          >
            <Image
              src="/logo-white.gif"
              alt="Joren"
              width={139}
              height={40}
              priority
              unoptimized
              className="h-10 w-auto object-contain hidden dark:block"
              draggable={false}
            />
            <Image
              src="/logo-black.gif"
              alt="Joren"
              width={139}
              height={40}
              priority
              unoptimized
              className="h-10 w-auto object-contain block dark:hidden"
              draggable={false}
            />
          </Link>

          {/* Desktop Nav */}
          <LayoutGroup id="main-nav">
            <nav
              ref={navRef}
              onMouseLeave={() => setHoveredIndex(null)}
              className="hidden md:flex items-center gap-1 relative py-2"
            >
              {links.map((link, idx) => {
                const href = link.href.replace("#", "");
                const isActive =
                  activeSection === href || activeSection.startsWith(href + "-");
                const isPillActive =
                  hoveredIndex !== null ? hoveredIndex === idx : isActive;
                return (
                  <a
                    key={link.label}
                    href={`/${link.href}`}
                    onClick={(e) =>
                      scrollToSection(link.href.replace("#", ""), e)
                    }
                    onMouseEnter={() => setHoveredIndex(idx)}
                    className={`relative z-10 px-4 py-1.5 text-sm font-medium rounded-full transition-colors duration-300 ${
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isPillActive && (
                      <m.span
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-brand-500/10 rounded-full -z-10"
                        transition={SPRING_PILL}
                      />
                    )}
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </LayoutGroup>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://github.com/jorenverdad"
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden flex items-center gap-2 h-10 px-4 rounded-full border border-edge-default bg-bg-surface/80 hover:bg-bg-elevated hover:border-brand-500 text-muted-foreground hover:text-brand-500 text-sm font-medium transition-[color,background-color,border-color,box-shadow,transform] duration-200 group shadow-sm hover:shadow-[0_0_15px_rgba(224,32,32,0.05)] active:scale-95"
            >
              <div className="absolute inset-0 rounded-full bg-brand-500/0 group-hover:bg-brand-500/5 transition-colors duration-300" />
              <FaGithub className="relative z-10 size-4.5 transition-transform duration-300 group-hover:scale-115 group-hover:rotate-6 text-foreground group-hover:text-brand-500" />
              <span className="relative z-10 text-foreground group-hover:text-brand-500 transition-colors duration-300">
                GitHub
              </span>
            </a>
            <ThemeToggle size="md" variant="circle" />
          </div>

          {/* Mobile Menu Trigger */}
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger className="md:hidden flex h-11 w-11 items-center justify-center rounded-lg border border-edge-default bg-bg-surface/80 hover:bg-bg-elevated text-foreground transition-colors duration-200 active:scale-95 focus:outline-none">
              <Menu className="size-5" />
            </Dialog.Trigger>

            <Dialog.Portal>
              {/* Backdrop */}
              <Dialog.Backdrop
                className={`fixed inset-0 z-50 bg-bg-void/80 backdrop-blur-sm transition-opacity duration-300 ${
                  open
                    ? "opacity-100 pointer-events-auto"
                    : "opacity-0 pointer-events-none"
                }`}
              />

              {/* Drawer Content */}
              <Dialog.Popup
                className={`fixed inset-y-0 right-0 z-50 w-full max-w-xs bg-bg-surface border-l border-edge-subtle p-8 shadow-2xl flex flex-col justify-between transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  open
                    ? "translate-x-0 opacity-100"
                    : "translate-x-full opacity-0"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-12">
                    <span className="font-heading text-2xl font-bold tracking-tight text-foreground">
                      Menu<span className="text-brand-500">.</span>
                    </span>
                    <Dialog.Close className="flex h-11 w-11 items-center justify-center rounded-lg border border-edge-default bg-bg-surface hover:bg-bg-elevated text-foreground transition-colors duration-200 active:scale-95 focus:outline-none">
                      <X className="size-5" />
                    </Dialog.Close>
                  </div>

                  <nav className="flex flex-col gap-6">
                    {links.map((link, idx) => {
                      const href = link.href.replace("#", "");
                      const isActive =
                        activeSection === href ||
                        activeSection.startsWith(href + "-");
                      return (
                        <m.a
                          key={link.label}
                          href={`/${link.href}`}
                          onClick={(e) => {
                            scrollToSection(link.href.replace("#", ""), e);
                            setOpen(false);
                          }}
                          initial={false}
                          animate={
                            open
                              ? { opacity: 1, x: 0 }
                              : { opacity: 0, x: 24 }
                          }
                          transition={{
                            ...SPRING_SMOOTH,
                            delay: open ? idx * 0.045 : 0,
                          }}
                          className={`text-lg font-medium transition-colors duration-200 ${
                            isActive
                              ? "text-brand-500"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {link.label}
                        </m.a>
                      );
                    })}
                  </nav>
                </div>

                <m.div
                  initial={false}
                  animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={{
                    ...SPRING_SMOOTH,
                    delay: open ? links.length * 0.045 : 0,
                  }}
                  className="flex items-center gap-3 mt-12"
                >
                  <a
                    href="https://github.com/jorenverdad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative overflow-hidden flex-1 flex items-center justify-center gap-2 h-12 rounded-xl border border-edge-default bg-bg-surface hover:bg-bg-elevated hover:border-brand-500 text-muted-foreground hover:text-brand-500 text-base font-medium transition-[color,background-color,border-color,box-shadow,transform] duration-200 group"
                  >
                    <div className="absolute inset-0 rounded-xl bg-brand-500/0 group-hover:bg-brand-500/5 transition-colors duration-300" />
                    <FaGithub className="relative z-10 size-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 text-muted-foreground group-hover:text-brand-500" />
                    <span className="relative z-10 text-muted-foreground group-hover:text-brand-500 transition-colors duration-300">
                      jorenverdad
                    </span>
                  </a>
                  <ThemeToggle size="lg" variant="rounded" />
                </m.div>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}

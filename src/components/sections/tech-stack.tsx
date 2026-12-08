"use client";

import React, { useState, useSyncExternalStore } from "react";
import {
  m,
  Variants,
  AnimatePresence,
  LayoutGroup,
} from "motion/react";
import StackIcon, { IconName } from "tech-stack-icons";
import { SPRING_PILL } from "@/lib/motion-presets";

export const CATEGORIES = [
  "Languages",
  "Frontend",
  "Backend",
  "Database",
  "DevOps & Cloud",
  "Mobile",
  "Desktop",
  "Tools",
  "Agentic IDEs",
  "OS",
] as const;

export type TechCategory = (typeof CATEGORIES)[number];

export type TechItem = {
  readonly name: string;
  readonly color: string;
  readonly darkColor?: string;
  readonly category?: TechCategory | readonly TechCategory[];
  readonly preferred?: boolean;
  readonly iconName?: IconName;
  readonly iconClass?: string;
  readonly customIcon?: React.ReactNode;
  readonly hideInGrid?: boolean;
};

function CoolifyIcon({ className }: { readonly className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Coolify</title>
      <path d="M4.364 4.364V0h17.454v4.364zm0 13.09H0V4.365h4.364zm0 0h17.454v4.364H4.364ZM6.545 6.546v-1.7H22.3V2.182H24v4.363zm0 0v10.4h-1.7v-10.4ZM3.882 17.936v1.7h-1.7v-1.7ZM24 24H6.545v-1.7H22.3v-2.664H24Z" />
    </svg>
  );
}

function GitHubActionsIcon({
  className,
}: {
  readonly className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.95 16.95a2.25 2.25 0 1 1-3.182-3.182 2.25 2.25 0 0 1 3.182 3.182zm0-6.718a2.25 2.25 0 1 1-3.182-3.182 2.25 2.25 0 0 1 3.182 3.182zM9.232 14.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}

function KaliLinuxIcon({ className }: { readonly className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12.79 2.18C9.8 2.18 7.36 3.7 5.78 5.79c-.48.64-.83 1.32-1.1 2.02-.17.44.2.88.65.76.86-.23 1.98-.46 3.17-.36-1.08.84-2.16 1.88-2.97 3.18-.24.38.12.84.55.7 1.07-.34 2.4-.58 3.68-.3-1.26 1-2.46 2.38-3.06 4.08-.15.42.3.8.7.6 1.25-.62 2.75-1.15 4.28-1.03-.66 1.15-1.05 2.54-.84 4.02.18 1.27 1.12 2.22 2.32 2.48-.36-.95-.3-2.17.34-3.18.88-1.4 2.66-2.15 4.3-1.88.65.11 1.25.37 1.75.74-.14-1.36-.7-2.66-1.66-3.71 1.04-.17 2.05.05 2.94.5-.26-1.51-1.07-2.93-2.34-3.93.96-.15 1.92.04 2.77.45-.45-2.06-1.7-3.92-3.48-5.15-.63-.44-1.32-.78-2.05-1.02.42-.38.87-.7 1.35-.95-1.22-.95-2.75-1.6-4.29-1.6z" />
    </svg>
  );
}

export const TECH_STACK: readonly TechItem[] = [
  // ==========================================
  // LANGUAGES
  // ==========================================
  { name: "HTML5", iconName: "html5", color: "#E34F26" },
  { name: "CSS3", iconName: "css3", color: "#1572B6" },
  {
    name: "JavaScript",
    iconName: "js",
    color: "#F7DF1E",
    category: "Languages",
  },
  {
    name: "TypeScript",
    iconName: "typescript",
    color: "#3178C6",
    category: "Languages",
    preferred: true,
  },
  {
    name: "Python",
    iconName: "python",
    color: "#3776AB",
    category: "Languages",
  },
  {
    name: "PHP",
    iconName: "php",
    color: "#777BB4",
    darkColor: "#8892BF",
    category: "Languages",
  },

  // ==========================================
  // FRONTEND
  // ==========================================
  {
    name: "Bootstrap",
    iconName: "bootstrap5",
    color: "#7952B3",
    category: "Frontend",
  },
  {
    name: "Nuxt",
    iconName: "nuxtjs",
    color: "#00DC82",
    category: "Frontend",
  },
  {
    name: "Pinia",
    iconName: "pinia",
    color: "#FFE56C",
    darkColor: "#FFE56C",
    category: "Frontend",
  },
  { name: "React", iconName: "react", color: "#61DAFB", category: "Frontend" },
  {
    name: "Next.js",
    iconName: "nextjs2",
    color: "#000000",
    darkColor: "#FFFFFF",
    category: "Frontend",
    preferred: true,
  },
  {
    name: "Sass",
    iconName: "sass",
    color: "#CC6699",
    category: "Frontend",
  },
  {
    name: "Shadcn UI",
    iconName: "shadcnui",
    color: "#000000",
    darkColor: "#FFFFFF",
    category: "Frontend",
    preferred: true,
  },
  {
    name: "Three.js",
    iconName: "threejs",
    color: "#000000",
    darkColor: "#FFFFFF",
    category: "Frontend",
  },
  { name: "Vue.js", iconName: "vuejs", color: "#4FC08D", category: "Frontend" },
  {
    name: "Tailwind CSS",
    iconName: "tailwindcss",
    color: "#06B6D4",
    category: "Frontend",
    preferred: true,
  },
  {
    name: "Vuetify",
    iconName: "vuetify",
    color: "#1867C0",
    category: "Frontend",
  },
  {
    name: "Motion",
    iconName: "motion",
    color: "#000000",
    darkColor: "#FFFFFF",
    category: "Frontend",
    preferred: true,
  },
  {
    name: "Zustand",
    iconName: "zustand",
    color: "#443E38",
    darkColor: "#F4F4F5",
    category: "Frontend",
  },

  // ==========================================
  // BACKEND (Servers, BaaS, & ORMs)
  // ==========================================
  {
    name: "Node.js",
    iconName: "nodejs",
    color: "#339933",
    category: "Backend",
    preferred: true,
  },
  {
    name: "Django",
    iconName: "django",
    color: "#092E20",
    darkColor: "#44B78B",
    category: "Backend",
  },
  {
    name: "Firebase",
    iconName: "firebase",
    color: "#FFCA28",
    category: "Backend",
  },
  {
    name: "Laravel",
    iconName: "laravel",
    color: "#FF2D20",
    category: "Backend",
  },
  {
    name: "Supabase",
    iconName: "supabase",
    color: "#3ECF8E",
    category: "Backend",
    preferred: true,
  },

  // ==========================================
  // DATABASE (Raw Storage & Caching)
  // ==========================================
  {
    name: "PostgreSQL",
    iconName: "postgresql",
    color: "#4169E1",
    category: "Database",
    preferred: true,
  },
  { name: "MySQL", iconName: "mysql", color: "#4479A1", category: "Database" },
  {
    name: "Prisma ORM",
    iconName: "prisma",
    color: "#2D3748",
    darkColor: "#FFFFFF",
    category: "Database",
  },
  { name: "Redis", iconName: "redis", color: "#EE0000", category: "Database" },

  // ==========================================
  // DEVOPS & CLOUD
  // ==========================================
  {
    name: "Vercel",
    iconName: "vercel",
    color: "#000000",
    darkColor: "#FFFFFF",
    category: "DevOps & Cloud",
    preferred: true,
  },
  {
    name: "Coolify",
    customIcon: <CoolifyIcon className="w-full h-full text-[#6B16ED]" />,
    color: "#6B16ED",
    category: "DevOps & Cloud",
    preferred: true,
  },
  {
    name: "Docker",
    iconName: "docker",
    color: "#2496ED",
    category: "DevOps & Cloud",
    preferred: true,
  },
  {
    name: "Cloudflare",
    iconName: "cloudflare",
    color: "#F38020",
    category: "DevOps & Cloud",
  },
  {
    name: "GitHub Actions",
    customIcon: <GitHubActionsIcon className="w-full h-full" />,
    color: "#2088FF",
    category: "DevOps & Cloud",
    hideInGrid: true,
  },
  {
    name: "Nginx",
    iconName: "nginx",
    color: "#009639",
    category: "DevOps & Cloud",
  },
  {
    name: "Proxmox",
    iconName: "proxmox",
    color: "#E57000",
    category: "DevOps & Cloud",
  },
  {
    name: "Sentry",
    iconName: "sentry",
    color: "#362D59",
    darkColor: "#FFFFFF",
    category: "DevOps & Cloud",
  },

  // ==========================================
  // MOBILE
  // ==========================================
  {
    name: "Capacitor",
    iconName: "ionic",
    color: "#119EFF",
    category: "Mobile",
  },
  {
    name: "React Native",
    iconName: "reactnative",
    color: "#61DAFB",
    category: "Mobile",
  },

  // ==========================================
  // DESKTOP
  // ==========================================
  {
    name: "Electron",
    iconName: "electron",
    color: "#2E3242",
    category: "Desktop",
  },

  // ==========================================
  // TOOLS
  // ==========================================
  { name: "ESLint", iconName: "eslint", color: "#4B32C3", category: "Tools" },
  {
    name: "Figma",
    iconName: "figma",
    color: "#F24E1E",
    category: "Tools",
  },
  {
    name: "Git",
    iconName: "git",
    color: "#F05032",
    category: "Tools",
    preferred: true,
  },
  {
    name: "GitHub",
    iconName: "github",
    color: "#000000",
    darkColor: "#FFFFFF",
    category: "Tools",
    preferred: true,
  },
  {
    name: "NPM",
    iconName: "npm",
    color: "#CB3837",
    darkColor: "#CB3837",
    category: "Tools",
  },
  {
    name: "Playwright",
    iconName: "playwright",
    color: "#2EAD33",
    category: "Tools",
  },
  {
    name: "PNPM",
    iconName: "pnpm",
    color: "#F69220",
    darkColor: "#F69220",
    category: "Tools",
    preferred: true,
  },
  { name: "Postman", iconName: "postman", color: "#FF6C37", category: "Tools" },
  {
    name: "Prettier",
    iconName: "prettier",
    color: "#F7B93E",
    category: "Tools",
  },
  { name: "Vite", iconName: "vitejs", color: "#646CFF", category: "Tools" },
  {
    name: "Vitest",
    iconName: "vitest",
    color: "#FCC72B",
    category: "Tools",
  },

  // ==========================================
  // Agentic IDEs & CODING ASSISTANTS
  // ==========================================
  {
    name: "Antigravity",
    iconName: "antigravity",
    color: "#4285F4",
    darkColor: "#8AB4F8",
    category: "Agentic IDEs",
    preferred: true,
  },
  {
    name: "Claude Code",
    iconName: "claude",
    color: "#DA7756",
    darkColor: "#F59E0B",
    category: "Agentic IDEs",
    preferred: true,
  },
  {
    name: "Cursor",
    iconName: "cursor",
    color: "#000000",
    darkColor: "#FFFFFF",
    category: "Agentic IDEs",
  },
  {
    name: "Copilot",
    iconName: "copilotgithub",
    color: "#000000",
    darkColor: "#FFFFFF",
    category: "Agentic IDEs",
  },
  {
    name: "Codex",
    iconName: "openai",
    color: "#10A37F",
    darkColor: "#10A37F",
    category: "Agentic IDEs",
  },

  // ==========================================
  // OPERATING SYSTEMS
  // ==========================================
  {
    name: "Kali Linux",
    customIcon: <KaliLinuxIcon className="w-full h-full" />,
    color: "#557C94",
    category: "OS",
  },
  {
    name: "Linux",
    iconName: "linux",
    color: "#FCC624",
    category: ["OS", "DevOps & Cloud"],
  },
  {
    name: "Ubuntu",
    iconName: "ubuntu",
    color: "#E95420",
    darkColor: "#E95420",
    category: "OS",
  },
  { name: "Windows", iconName: "windows11", color: "#0078D4", category: "OS" },
];

export type CellInfo = {
  readonly x: number;
  readonly y: number;
  readonly distance: number;
  readonly index: number;
  readonly tech?: TechItem;
  readonly delay: number;
};

export type GridData = {
  readonly cols: number;
  readonly rows: number;
  readonly cells: readonly CellInfo[];
};

function computeGridData(
  cols: number,
  rows: number,
  isMobile: boolean,
): GridData {
  const cx = Math.floor(cols / 2);
  const cy = Math.floor(rows / 2);

  const cells: Array<{
    x: number;
    y: number;
    distance: number;
    index: number;
    tech?: TechItem;
    delay: number;
  }> = [];

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const dx = x - cx;
      const dy = y - cy;
      const distance = isMobile ? dx * dx * 5 + dy * dy : dx * dx + dy * dy * 5;

      cells.push({ x, y, distance, index: y * cols + x, delay: 0 });
    }
  }

  const sortedCells = [...cells].sort((a, b) => {
    if (a.distance !== b.distance) return a.distance - b.distance;
    if (a.y !== b.y) return a.y - b.y;
    return a.x - b.x;
  });

  const gridItems = TECH_STACK.filter((tech) => !tech.hideInGrid);
  gridItems.forEach((tech, i) => {
    const cell = sortedCells[i];
    if (cell) {
      cell.tech = tech;
    }
  });

  cells.sort((a, b) => a.index - b.index);

  const maxDist = Math.max(...cells.map((c) => c.distance));
  cells.forEach((c) => {
    const normDist = c.distance / (maxDist || 1);
    c.delay = Math.sqrt(normDist) * 0.45;
  });

  return { cols, rows, cells };
}

const DESKTOP_GRID: GridData = computeGridData(19, 9, false);
const MOBILE_GRID: GridData = computeGridData(5, 13, true);

export type CategorizedGroup = {
  readonly category: TechCategory;
  readonly items: readonly TechItem[];
};

const isInCategory = (tech: TechItem, cat: TechCategory): boolean => {
  if (Array.isArray(tech.category)) {
    return tech.category.includes(cat);
  }
  return tech.category === cat;
};

const CATEGORIZED_STACK: readonly CategorizedGroup[] = CATEGORIES.map(
  (category) => ({
    category,
    items: TECH_STACK.filter((t) => isInCategory(t, category)).sort(
      (a, b) => (b.preferred ? 1 : 0) - (a.preferred ? 1 : 0),
    ),
  }),
).filter((group) => group.items.length > 0);

export type ViewMode = "grid" | "list";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      duration: 0.1,
    },
  },
};

const cellVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.7,
    y: 10,
  },
  show: (delay: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
      delay,
    },
  }),
};

const listContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "tween",
      ease: [0.16, 1, 0.3, 1],
      duration: 0.4,
    },
  },
};

const emptySubscribe = () => () => {};

function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

function subscribeMediaQuery(callback: () => void) {
  const mql = window.matchMedia("(max-width: 767px)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getMobileSnapshot() {
  return window.matchMedia("(max-width: 767px)").matches;
}

function getServerMobileSnapshot() {
  return false;
}

function subscribeDarkMode(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getDarkSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerDarkSnapshot() {
  return true;
}

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getStoredViewModeSnapshot(): ViewMode {
  const saved = localStorage.getItem("tech-stack-view");
  return saved === "list" ? "list" : "grid";
}

function getServerViewModeSnapshot(): ViewMode {
  return "grid";
}

export function TechStackSection({
  className,
}: {
  readonly className?: string;
}) {
  const mounted = useMounted();
  const isMobile = useSyncExternalStore(
    subscribeMediaQuery,
    getMobileSnapshot,
    getServerMobileSnapshot,
  );
  const isDark = useSyncExternalStore(
    subscribeDarkMode,
    getDarkSnapshot,
    getServerDarkSnapshot,
  );
  const storedViewMode = useSyncExternalStore(
    subscribeStorage,
    getStoredViewModeSnapshot,
    getServerViewModeSnapshot,
  );

  const [activeViewMode, setActiveViewMode] = useState<ViewMode | null>(null);
  const viewMode = activeViewMode ?? storedViewMode;

  const handleViewModeChange = (mode: ViewMode) => {
    setActiveViewMode(mode);
    try {
      localStorage.setItem("tech-stack-view", mode);
    } catch {
      // Ignore storage write errors in private browsing/sandboxes
    }
  };

  const gridData = isMobile ? MOBILE_GRID : DESKTOP_GRID;

  if (!mounted) {
    return (
      <section
        id="tech-stack"
        className={`py-32 md:py-48 bg-bg-base relative overflow-hidden min-h-[800px] flex flex-col items-center justify-center ${className ?? ""}`}
      >
        <div className="container mx-auto px-6 relative z-10 w-full">
          <div className="mb-8 text-center flex flex-col items-center">
            <h2 className="font-heading text-4xl md:text-6xl font-extrabold tracking-tight uppercase mb-6 text-foreground">
              The <span className="text-brand-500">Stack.</span>
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed font-sans">
              A curated collection of languages, frameworks, and tools
              calibrated for sub-second performance, strict type-safety, and
              interactive fluidity.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="tech-stack"
      className={`py-32 md:py-48 bg-bg-base relative overflow-hidden flex flex-col items-center justify-center ${className ?? ""}`}
    >
      <div className="container mx-auto px-6 relative z-30 mb-8">
        <div className="text-center flex flex-col items-center">
          <m.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
            className="font-heading text-4xl md:text-6xl font-extrabold tracking-tight uppercase mb-6 text-foreground"
          >
            The <span className="text-brand-500">Stack.</span>
          </m.h2>

          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed font-sans"
          >
            A curated collection of languages, frameworks, and tools calibrated
            for sub-second performance, strict type-safety, and interactive
            fluidity.
          </m.p>

          <LayoutGroup id="tech-stack-toggle">
            <m.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-8 flex items-center p-1.5 bg-muted/40 border border-border/60 rounded-full backdrop-blur-md shadow-sm"
            >
              {(["grid", "list"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => handleViewModeChange(mode)}
                  className={`relative px-8 py-2.5 rounded-full text-sm font-bold transition-colors cursor-pointer ${
                    viewMode === mode
                      ? "text-background"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {viewMode === mode && (
                    <m.div
                      layoutId="active-pill"
                      className="absolute inset-0 bg-foreground rounded-full shadow-md"
                      transition={SPRING_PILL}
                    />
                  )}
                  <span className="relative z-10 capitalize tracking-wide">
                    {mode}
                  </span>
                </button>
              ))}
            </m.div>
          </LayoutGroup>
        </div>
      </div>

      <div className="w-full relative min-h-[600px] flex flex-col items-center">
        <AnimatePresence mode="wait">
          {viewMode === "grid" && (
            <m.div
              key="grid-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="w-full flex justify-center items-center relative z-20 pointer-events-none overflow-visible flex-1"
            >
              <div className="relative">
                <m.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-100px" }}
                  className="grid gap-2 md:gap-3 lg:gap-4 pointer-events-auto w-max"
                  style={{
                    gridTemplateColumns: `repeat(${gridData.cols}, max-content)`,
                    gridTemplateRows: `repeat(${gridData.rows}, max-content)`,
                  }}
                >
                  {gridData.cells.map((cell) =>
                    cell.tech ? (
                      <TechCell
                        key={cell.index}
                        tech={cell.tech}
                        delay={cell.delay}
                        isDark={isDark}
                      />
                    ) : (
                      <EmptyCell key={cell.index} delay={cell.delay} />
                    ),
                  )}
                </m.div>

                {/* Gradient fade overlays — blend grid edges into the active theme background */}
                <div
                  className="absolute inset-0 pointer-events-none z-10"
                  style={{
                    background:
                      "radial-gradient(ellipse 60% 64% at 50% 50%, transparent 0%, color-mix(in oklch, var(--background) 0%, transparent) 20%, color-mix(in oklch, var(--background) 35%, transparent) 55%, color-mix(in oklch, var(--background) 75%, transparent) 75%, var(--background) 92%)",
                    transform: "translateZ(0)",
                  }}
                />
                <div
                  className="absolute inset-y-0 left-0 w-[25%] pointer-events-none z-10"
                  style={{
                    background:
                      "linear-gradient(to right, var(--background) 0%, color-mix(in oklch, var(--background) 70%, transparent) 40%, transparent 100%)",
                    transform: "translateZ(0)",
                  }}
                />
                <div
                  className="absolute inset-y-0 right-0 w-[25%] pointer-events-none z-10"
                  style={{
                    background:
                      "linear-gradient(to left, var(--background) 0%, color-mix(in oklch, var(--background) 70%, transparent) 40%, transparent 100%)",
                    transform: "translateZ(0)",
                  }}
                />
                <div
                  className="absolute inset-x-0 top-0 h-[30%] pointer-events-none z-10"
                  style={{
                    background:
                      "linear-gradient(to bottom, var(--background) 0%, color-mix(in oklch, var(--background) 60%, transparent) 40%, transparent 100%)",
                    transform: "translateZ(0)",
                  }}
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-[30%] pointer-events-none z-10"
                  style={{
                    background:
                      "linear-gradient(to top, var(--background) 0%, color-mix(in oklch, var(--background) 60%, transparent) 40%, transparent 100%)",
                    transform: "translateZ(0)",
                  }}
                />
              </div>
            </m.div>
          )}

          {viewMode === "list" && (
            <m.div
              key="list-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="w-full max-w-5xl mx-auto relative z-20 px-6 py-12"
            >
              <TechStackList isDark={isDark} />
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

const TechStackList = React.memo(function TechStackList({
  isDark,
}: {
  readonly isDark: boolean;
}) {
  return (
    <m.div
      variants={listContainerVariants}
      initial="hidden"
      animate="show"
      className="flex flex-col w-full"
    >
      {CATEGORIZED_STACK.map(({ category, items }, index) => {
        const isLast = index === CATEGORIZED_STACK.length - 1;

        return (
          <m.div
            key={category}
            variants={rowVariants}
            className={`flex flex-col md:flex-row md:items-start gap-4 md:gap-12 py-8 md:py-10 ${!isLast ? "border-b border-black/5 dark:border-white/[0.05]" : ""}`}
          >
            <div className="md:w-48 flex-shrink-0 pt-2">
              <h3 className="text-xs font-mono font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.25em]">
                {category}
              </h3>
            </div>

            <div className="flex flex-wrap gap-3">
              {items.map((tech) => (
                <div
                  key={tech.name}
                  className="group relative flex items-center gap-2.5 px-4 py-2.5 rounded-full 
                    bg-white dark:bg-white/[0.02] 
                    border border-black/[0.08] dark:border-white/[0.08]
                    hover:border-black/20 dark:hover:border-white/[0.2]
                    shadow-sm hover:shadow-md dark:shadow-none
                    hover:scale-105 active:scale-95
                    transition-[transform,border-color,box-shadow,background-color] duration-200 cursor-pointer"
                >
                  {/* Background effects container */}
                  <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none -z-10">
                    {/* Subtle Glow background on hover */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-[0.05] dark:group-hover:opacity-[0.1] transition-opacity duration-300"
                      style={{ backgroundColor: tech.color }}
                    />
                    {/* Decorative corner accent - very subtle */}
                    <div
                      className="absolute top-0 right-0 w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: `radial-gradient(circle at top right, ${tech.color}30, transparent 60%)`,
                      }}
                    />
                  </div>

                  {/* Icon */}
                  <div className="relative z-10 w-5 h-5 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {tech.customIcon ? (
                      <div
                        className="w-full h-full flex items-center justify-center"
                        style={{
                          color:
                            isDark && tech.darkColor
                              ? tech.darkColor
                              : tech.color,
                        }}
                      >
                        {tech.customIcon}
                      </div>
                    ) : tech.iconName ? (
                      <StackIcon
                        name={tech.iconName}
                        variant={isDark ? "dark" : "light"}
                        className={`w-full h-full ${tech.iconName === "nextjs" ? "dark:invert" : ""}`}
                      />
                    ) : tech.iconClass ? (
                      <i
                        className={tech.iconClass}
                        style={{
                          color: tech.darkColor ?? tech.color,
                          fontSize: "1.25rem",
                        }}
                      />
                    ) : null}
                  </div>

                  {/* Text */}
                  <span className="relative z-10 text-sm font-semibold text-zinc-700 dark:text-zinc-300 pr-1">
                    {tech.name}
                  </span>

                  {/* Preferred Stack Star Badge */}
                  {tech.preferred && (
                    <div
                      className="absolute -top-1 -right-1 z-20 flex items-center justify-center 
                        w-4 h-4 md:w-[18px] md:h-[18px] rounded-full 
                        bg-gradient-to-br from-amber-400 to-amber-500 
                        text-white shadow-[0_2px_8px_rgba(0,0,0,0.3)]
                        border border-background dark:border-background
                        transition-all duration-300 ease-out
                        group-hover:scale-110 group-hover:rotate-[15deg]"
                      title="Preferred Choice"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-2.5 h-2.5 md:w-3 md:h-3 fill-white text-white"
                      >
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </m.div>
        );
      })}
    </m.div>
  );
});

type EmptyCellProps = {
  readonly delay: number;
};

const EmptyCell = React.memo(function EmptyCell({ delay }: EmptyCellProps) {
  return (
    <div
      className="w-14 h-14 md:w-[72px] md:h-[72px] lg:w-[88px] lg:h-[88px] rounded-xl md:rounded-2xl 
        border border-black/[0.08] dark:border-white/[0.02] 
        bg-black/[0.015] dark:bg-white/[0.01]
        shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)] dark:shadow-none
        transition-colors duration-500 
        hover:border-black/15 dark:hover:border-white/[0.04]
        hover:bg-black/[0.03] dark:hover:bg-white/[0.04]
        animate-cell-empty"
      style={{
        animationDelay: `${delay}s`,
        animationFillMode: "both",
      }}
    />
  );
});

type TechCellProps = {
  readonly tech: TechItem;
  readonly delay: number;
  readonly isDark: boolean;
};

const TechCell = React.memo(function TechCell({
  tech,
  delay,
  isDark,
}: TechCellProps) {
  return (
    <m.div
      variants={cellVariants}
      custom={delay}
      className="relative z-10 hover:z-50 group w-14 h-14 md:w-[72px] md:h-[72px] lg:w-[88px] lg:h-[88px] flex items-center justify-center rounded-xl md:rounded-2xl cursor-pointer
        bg-white/90 dark:bg-white/[0.04]
        border border-black/[0.06] dark:border-white/[0.08]
        shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.02)]
        dark:shadow-[0_4px_12px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.05)]
        hover:scale-110 active:scale-95
        transition-[transform,background-color,border-color,box-shadow] duration-200
        hover:bg-white dark:hover:bg-white/[0.06]
        hover:border-black/15 dark:hover:border-white/[0.15]
        hover:shadow-[0_12px_28px_rgba(0,0,0,0.08),0_2px_6px_rgba(0,0,0,0.04)]
        dark:hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
    >
      {/* Zero-blur subtle colorful aura behind the icon on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl md:rounded-2xl pointer-events-none -z-10"
        style={{
          background: `radial-gradient(circle, ${tech.color}28 0%, transparent 70%)`,
        }}
      />

      {/* Icon Container */}
      <div className="relative z-10 text-2xl md:text-3xl lg:text-4xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
        {tech.customIcon ? (
          <div
            className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 flex items-center justify-center"
            style={{
              color: isDark && tech.darkColor ? tech.darkColor : tech.color,
            }}
          >
            {tech.customIcon}
          </div>
        ) : tech.iconName ? (
          <StackIcon
            name={tech.iconName}
            variant={isDark ? "dark" : "light"}
            className={`w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 ${tech.iconName === "nextjs" ? "dark:invert" : ""}`}
          />
        ) : tech.iconClass ? (
          <i
            className={tech.iconClass}
            style={{ color: tech.darkColor ?? tech.color }}
          />
        ) : null}
      </div>

      {/* Preferred Stack Star Badge */}
      {tech.preferred && (
        <div
          className="absolute -top-1 -right-1 z-20 flex items-center justify-center 
            w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 rounded-full 
            bg-gradient-to-br from-amber-400 to-amber-500 
            text-white shadow-[0_2px_8px_rgba(0,0,0,0.3)]
            border border-background dark:border-background
            transition-all duration-300 ease-out
            group-hover:scale-110 group-hover:rotate-[15deg]"
          title="Preferred Choice"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-2 h-2 md:w-2.5 md:h-2.5 lg:w-3 lg:h-3 fill-white text-white"
          >
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        </div>
      )}

      {/* Tooltip */}
      <div
        className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 z-[60] px-3.5 py-2 
        bg-zinc-950 dark:bg-white text-white dark:text-zinc-900 
        rounded-xl opacity-0 scale-90 pointer-events-none 
        transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 whitespace-nowrap 
        shadow-[0_8px_24px_rgba(0,0,0,0.3)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.15)]
        border border-white/10 dark:border-black/5 flex flex-col items-center justify-center"
      >
        <span className="text-[10px] md:text-xs font-mono font-bold tracking-wider">
          {tech.name}
        </span>
        {tech.preferred && (
          <span className="text-[9px] md:text-[10px] font-mono font-normal tracking-wide text-amber-500 dark:text-amber-600 mt-0.5">
            (Preferred)
          </span>
        )}
        <div
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 
          bg-zinc-950 dark:bg-white rotate-45 border-r border-b border-white/10 dark:border-black/5"
        />
      </div>
    </m.div>
  );
});

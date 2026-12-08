import { Suspense, type CSSProperties } from "react";
import { NavBar } from "@/components/layout/nav-bar";
import { Footer } from "@/components/layout/footer";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import { HeroSection } from "@/components/sections/hero";
import { fetchGitHubStats } from "@/lib/github";
import { AboutSection } from "@/components/sections/about";
import { JourneySection } from "@/components/sections/journey";
import { TechStackSection } from "@/components/sections/tech-stack";
import { ProjectsSection } from "@/components/sections/projects";
import { ServicesSection } from "@/components/sections/services";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { ContactSection } from "@/components/sections/contact";

async function AboutWithStats() {
  const githubStats = await fetchGitHubStats();
  return <AboutSection stats={githubStats} />;
}

function deferredSectionStyle(intrinsicHeight: string): CSSProperties {
  return { "--intrinsic-height": intrinsicHeight } as CSSProperties;
}

export default function Home() {
  return (
    <>
      <NavBar />
      <main className="flex flex-col min-h-screen">
        {/* Above-the-fold Hero: never deferred so LCP renders immediately */}
        <div id="home">
          <HeroSection />
        </div>

        <div
          id="about"
          className="section-deferred"
          style={deferredSectionStyle("960px")}
        >
          <Suspense
            fallback={
              <div className="min-h-[400px] w-full animate-pulse bg-bg-surface/20 rounded-3xl" />
            }
          >
            <AboutWithStats />
          </Suspense>
        </div>

        <div
          id="about-journey"
          className="section-deferred"
          style={deferredSectionStyle("1000px")}
        >
          <JourneySection />
        </div>

        <div
          id="about-tech"
          className="section-deferred"
          style={deferredSectionStyle("820px")}
        >
          <TechStackSection />
        </div>

        <div
          id="projects"
          className="section-deferred"
          style={deferredSectionStyle("860px")}
        >
          <ProjectsSection />
        </div>

        <div
          id="service"
          className="section-deferred"
          style={deferredSectionStyle("1400px")}
        >
          <ServicesSection />
        </div>

        <div
          id="testimonial"
          className="section-deferred"
          style={deferredSectionStyle("780px")}
        >
          <TestimonialsSection />
        </div>

        <div
          id="contact"
          className="section-deferred"
          style={deferredSectionStyle("640px")}
        >
          <ContactSection />
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

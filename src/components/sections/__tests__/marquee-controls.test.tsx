import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SkillsMarquee } from "../skills-marquee";
import { TestimonialsSection } from "../testimonials";

describe("Marquee Pause/Play Accessibility Controls", () => {
  it("toggles pause state and accessible label on SkillsMarquee without aria-pressed", () => {
    const { container } = render(<SkillsMarquee />);

    const toggleBtn = screen.getByRole("button", {
      name: /pause skills marquee/i,
    });
    expect(toggleBtn).not.toHaveAttribute("aria-pressed");

    const track = container.querySelector(".marquee-track-right");
    expect(track).not.toHaveAttribute("data-paused", "true");

    fireEvent.click(toggleBtn);

    expect(
      screen.getByRole("button", { name: /play skills marquee/i }),
    ).toBeInTheDocument();
    expect(track).toHaveAttribute("data-paused", "true");
  });

  it("toggles pause state and accessible label on TestimonialsSection without aria-pressed", () => {
    const { container } = render(<TestimonialsSection />);

    const toggleBtn = screen.getByRole("button", {
      name: /pause testimonials marquee/i,
    });
    expect(toggleBtn).not.toHaveAttribute("aria-pressed");

    const leftTrack = container.querySelector(".marquee-track-left");
    const rightTrack = container.querySelector(".marquee-track-right");
    expect(leftTrack).not.toHaveAttribute("data-paused", "true");
    expect(rightTrack).not.toHaveAttribute("data-paused", "true");

    fireEvent.click(toggleBtn);

    expect(
      screen.getByRole("button", { name: /play testimonials marquee/i }),
    ).toBeInTheDocument();
    expect(leftTrack).toHaveAttribute("data-paused", "true");
    expect(rightTrack).toHaveAttribute("data-paused", "true");
  });
});

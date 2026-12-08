import React from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { GitHubStatsCard } from "../github-stats";

const SAMPLE_STATS = {
  publicRepos: 42,
  followers: 128,
  totalStars: 315,
  totalCommits: 1840,
};

describe("GitHubStatsCard", () => {
  beforeEach(() => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("prefers-reduced-motion"),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders all 4 stat labels and immediate values under reduced motion", () => {
    render(<GitHubStatsCard stats={SAMPLE_STATS} />);

    expect(screen.getByText("Repositories")).toBeInTheDocument();
    expect(screen.getByText("Followers")).toBeInTheDocument();
    expect(screen.getByText("Stars Earned")).toBeInTheDocument();
    expect(screen.getByText("Total Commits")).toBeInTheDocument();

    expect(screen.getByText("42")).toBeInTheDocument();
    expect(screen.getByText("128")).toBeInTheDocument();
    expect(screen.getByText("315")).toBeInTheDocument();
    expect(screen.getByText("1,840")).toBeInTheDocument();
  });
});

import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { m } from "motion/react";
import { MotionProvider } from "../motion-provider";

describe("MotionProvider", () => {
  it("renders children inside LazyMotion strict and MotionConfig", () => {
    render(
      <MotionProvider>
        <m.div data-testid="motion-child">Hello Motion</m.div>
      </MotionProvider>,
    );

    expect(screen.getByTestId("motion-child")).toHaveTextContent(
      "Hello Motion",
    );
  });
});

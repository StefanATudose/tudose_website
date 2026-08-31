import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { CircularProgress } from "./CircularProgress";

describe("CircularProgress", () => {
  it("renders with default props and accessibility attributes", () => {
    render(<CircularProgress />);

    const statusElement = screen.getByRole("status");
    expect(statusElement).toBeInTheDocument();
    expect(statusElement).toHaveAttribute("aria-label", "Loading image...");

    const srText = screen.getByText("Loading image...");
    expect(srText).toHaveClass("sr-only");

    const svg = statusElement.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveClass("animate-spin");
    expect(svg).toHaveAttribute("width", "36");
    expect(svg).toHaveAttribute("height", "36");

    const circles = statusElement.querySelectorAll("circle");
    expect(circles).toHaveLength(2);
    // Background track circle
    expect(circles[0]).toHaveAttribute("stroke", "currentColor");
    // Foreground progress arc
    expect(circles[1]).toHaveAttribute("stroke", "#DB5F32");
  });

  it("supports custom size, strokeWidth, and color", () => {
    render(
      <CircularProgress
        size={48}
        strokeWidth={4}
        color="#ffffff"
        ariaLabel="Custom loading..."
        className="custom-class"
      />
    );

    const statusElement = screen.getByRole("status");
    expect(statusElement).toHaveAttribute("aria-label", "Custom loading...");
    expect(statusElement).toHaveClass("custom-class");

    const svg = statusElement.querySelector("svg");
    expect(svg).toHaveAttribute("width", "48");
    expect(svg).toHaveAttribute("height", "48");

    const circles = statusElement.querySelectorAll("circle");
    expect(circles[1]).toHaveAttribute("stroke", "#ffffff");
    expect(circles[1]).toHaveAttribute("stroke-width", "4");
  });
});

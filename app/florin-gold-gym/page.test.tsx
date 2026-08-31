import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import FlorinGoldGymCaseStudy from "./page";

// Mock next/navigation if needed
vi.mock("next/navigation", () => ({
  usePathname: () => "/florin-gold-gym",
}));

describe("FlorinGoldGymCaseStudy Image Carousel Loading State", () => {
  it("displays circular progress bar when image is loading and removes it once loaded", () => {
    render(<FlorinGoldGymCaseStudy />);

    // Initially, image has not loaded yet -> circular progress bar must appear
    const spinner = screen.getByTestId("carousel-loading-spinner");
    expect(spinner).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveAttribute("aria-label", "Loading image...");

    // Find the current slide image
    const initialImage = screen.getByAltText("Dynamic QR Turnstile Check-In");
    expect(initialImage).toBeInTheDocument();
    expect(initialImage).toHaveClass("opacity-0");

    // Simulate image loaded event
    fireEvent.load(initialImage);

    // Progress bar should now be gone and image visible
    expect(screen.queryByTestId("carousel-loading-spinner")).not.toBeInTheDocument();
    expect(initialImage).toHaveClass("opacity-100");
  });

  it("shows circular progress bar when changing to an unloaded slide and hides it when loaded", () => {
    render(<FlorinGoldGymCaseStudy />);

    // 1. Initial image loads
    const img1 = screen.getByAltText("Dynamic QR Turnstile Check-In");
    fireEvent.load(img1);
    expect(screen.queryByTestId("carousel-loading-spinner")).not.toBeInTheDocument();

    // 2. Advance to next slide
    const nextBtn = screen.getByRole("button", { name: /next slide/i });
    fireEvent.click(nextBtn);

    // Now slide 2 is active ("Plan Selection & Onboarding"), which has not loaded yet
    expect(screen.getByTestId("carousel-loading-spinner")).toBeInTheDocument();
    const img2 = screen.getByAltText("Plan Selection & Onboarding");
    expect(img2).toHaveClass("opacity-0");

    // 3. Slide 2 finishes loading
    fireEvent.load(img2);
    expect(screen.queryByTestId("carousel-loading-spinner")).not.toBeInTheDocument();
    expect(img2).toHaveClass("opacity-100");

    // 4. Navigate back to Slide 1 (already loaded previously)
    const prevBtn = screen.getByRole("button", { name: /previous slide/i });
    fireEvent.click(prevBtn);

    // Because slide 1 was already loaded, circular progress bar should NOT appear
    expect(screen.queryByTestId("carousel-loading-spinner")).not.toBeInTheDocument();
  });

  it("shows circular progress bar when switching tabs to Dashboard", () => {
    render(<FlorinGoldGymCaseStudy />);

    // Switch to Admin Dashboard tab
    const dashboardTabBtn = screen.getByRole("button", { name: /admin dashboard/i });
    fireEvent.click(dashboardTabBtn);

    // First dashboard slide has not loaded yet -> circular progress bar is displayed
    expect(screen.getByTestId("carousel-loading-spinner")).toBeInTheDocument();

    const dashImg = screen.getByAltText("Live Turnstile & Member Command Center");
    expect(dashImg).toBeInTheDocument();

    fireEvent.load(dashImg);
    expect(screen.queryByTestId("carousel-loading-spinner")).not.toBeInTheDocument();
    expect(dashImg).toHaveClass("opacity-100");
  });
});

# Testing Guide

This document describes the testing framework set up for the `tudose_website` project, covering both unit tests, component tests, and end-to-end integration tests.

---

## Testing Strategy

To ensure code quality, UI stability, and feature correctness, the test suite is split into two complementary layers:

```mermaid
graph TD
    A[Test Suite] --> B[Unit & Component Tests]
    A --> C[E2E & Integration Tests]
    B --> B1[Framework: Vitest]
    B --> B2[DOM Env: happy-dom]
    B --> B3[RTL: React Testing Library]
    C --> C1[Framework: Playwright]
    C --> C2[Browser Env: Chromium]
```

### 1. Unit & Component (Integration) Testing
* **Framework**: [Vitest](https://vitest.dev/)
* **Environment**: `happy-dom` (fast, lightweight browser/DOM emulator)
* **Helper**: `@testing-library/react` (React Testing Library)
* **Scope**: Individual utilities and custom React state-management hooks or helper functions.
* **Exclusion**: Vitest is explicitly configured to ignore files under the `tests/` directory (where E2E specs live) to avoid runner runtime clashes.
* **Test Location**: Placed alongside the implementation files (e.g., `app/**/*.test.ts`).

### 2. End-to-End (E2E) Browser Integration Testing
* **Framework**: [Playwright](https://playwright.dev/)
* **Environment**: Real browser environments (defaults to Chromium)
* **Scope**: Core user navigation flows, verifying that elements load correctly, testing Next.js router transitions (between the homepage `/` and the case study page `/florin-gold-gym`), and checking external links.
* **Test Location**: Placed in the dedicated `tests/` directory at the project root (e.g., `tests/navigation.spec.ts`).

---

## Configuration Files

* **`vitest.config.mts`**: Registers the React and `tsconfigPaths` plugins, sets the environment to `happy-dom`, and excludes `tests/**` (Playwright tests) from the Vitest runtime:
  ```typescript
  exclude: [...configDefaults.exclude, "tests/**"]
  ```
* **`vitest.setup.ts`**: Configures global mocks required for Virtual DOM tests:
  * Mocking `window.scrollTo` (not supported natively in happy-dom).
  * Mocking `next/image` to render as a plain HTML `<img>` tag for ease of attribute assertions.
* **`playwright.config.ts`**: Configures Playwright's test directory (`tests/`), local webServer details (`npm run dev` with reuse of existing server if active), and target browser profiles.

---

## Running Tests

### Unit & Component Tests

```bash
# Run Vitest tests once
npm run test

# Run Vitest in watch mode (ideal during development)
npm run test:watch
```

### E2E Integration Tests

Make sure the dev server is running, or let Playwright start it automatically:

```bash
# Run E2E tests against Chromium (headless by default)
npm run test:e2e

# Run Playwright tests with the interactive UI runner
npx playwright test --ui
```

---

## E2E Test Example: Navigation & Localization

Our primary E2E test file (`tests/navigation.spec.ts`) verifies the structure of the personal portfolio website, bilingual routing, and video assets:

```typescript
import { test, expect } from "@playwright/test";

test.describe("Portfolio Navigation & Localization", () => {
  test("should render the English home page copy and navigate to Florin Gold Gym case study", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("Turn manual tasks into seamless, automated workflows.");
    await expect(page.locator("text=Hi, I'm Stefan.")).toBeVisible();

    const florinGymLink = page.locator("a[href='/florin-gold-gym']");
    await florinGymLink.click();
    await expect(page).toHaveURL(/\/florin-gold-gym/);
    await expect(page.locator("video source")).toHaveAttribute("src", "/interviu_engleza.mp4");
  });

  test("should switch to Romanian version via navbar and verify Romanian page & video", async ({ page }) => {
    await page.goto("/");
    const roSwitch = page.locator("nav a[aria-label='Schimbă în Română']");
    await roSwitch.click();
    await expect(page).toHaveURL(/\/ro$/);
    await expect(page.locator("h1")).toContainText("Transformă sarcinile manuale în fluxuri de lucru automatizate.");

    const roGymLink = page.locator("a[href='/ro/florin-gold-gym']");
    await roGymLink.click();
    await expect(page).toHaveURL(/\/ro\/florin-gold-gym/);
    await expect(page.locator("video source")).toHaveAttribute("src", "/interviu_romana.mp4");
  });
});
```

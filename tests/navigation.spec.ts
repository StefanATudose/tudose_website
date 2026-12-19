import { test, expect } from "@playwright/test";

test.describe("Portfolio Redesign Navigation & Localization", () => {
  test("renders English homepage sections, RFQ demo, testimonial, and navigates to Florin Gold Gym", async ({ page }) => {
    await page.goto("/");

    // Hero headline and portrait
    await expect(page.locator("h1")).toContainText("Automated quoting for B2B distributors.");
    const avatar = page.locator("img[alt='Ștefan Tudose']");
    await expect(avatar).toBeVisible();

    // Section anchors exist
    await expect(page.locator("#rfq-demo")).toBeVisible();
    await expect(page.locator("#proof")).toBeVisible();
    await expect(page.locator("#services")).toBeVisible();
    await expect(page.locator("#work")).toBeVisible();
    await expect(page.locator("#process")).toBeVisible();
    await expect(page.locator("#contact")).toBeVisible();

    // RFQ demo video element is mounted with poster
    const rfqVideo = page.locator("#rfq-demo video");
    await expect(rfqVideo).toHaveAttribute("poster", "/images/rfq-demo-poster-en.jpg");
    await expect(page.locator("#rfq-demo video source")).toHaveAttribute("src", "/rfq_demo_en.mp4");

    // Homepage Florin testimonial video is mounted
    const proofVideoSource = page.locator("#proof video source");
    await expect(proofVideoSource).toHaveAttribute("src", "/interviu_engleza.mp4");

    // Work showcase tabs work
    await page.getByRole("tab", { name: /TechVector/i }).click();
    await expect(page.locator("#work")).toContainText("Search thousands of internal documents in seconds.");
    await page.getByRole("tab", { name: /Kaizen/i }).click();
    await expect(page.locator("#work")).toContainText("Why I validate business value before writing code.");
    await page.getByRole("tab", { name: /Florin Gold Gym/i }).click();
    await expect(page.locator("#work")).toContainText("500+ paying members, physical turnstiles, zero paper cards.");

    // Navigate to Florin Gold Gym case study from Work tab
    const caseStudyLink = page.locator("#work a[href='/florin-gold-gym']");
    await expect(caseStudyLink).toBeVisible();
    await caseStudyLink.click();

    await expect(page).toHaveURL(/\/florin-gold-gym/);
    await expect(page.locator("h1")).toContainText("Florin Gold Gym");
    await expect(page.locator("video source")).toHaveAttribute("src", "/interviu_engleza.mp4");

    await page.locator("text=Back to Main Page").click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("switches to Romanian via navbar and verifies RO copy and videos", async ({ page }) => {
    await page.goto("/");

    const roSwitch = page.locator("nav a[aria-label='Schimbă în Română']").first();
    await expect(roSwitch).toBeVisible();
    await roSwitch.click();

    await expect(page).toHaveURL(/\/ro$/);
    await expect(page.locator("h1")).toContainText("Ofertare automată pentru distribuitori B2B.");
    await expect(page.locator("#rfq-demo video")).toHaveAttribute("poster", "/images/rfq-demo-poster-ro.jpg");
    await expect(page.locator("#rfq-demo video source")).toHaveAttribute("src", "/rfq_demo_ro.mp4");
    await expect(page.locator("#proof video source")).toHaveAttribute("src", "/interviu_romana.mp4");

    // Navigate to Romanian case study
    const roGymLink = page.locator("#proof a[href='/ro/florin-gold-gym']");
    await expect(roGymLink).toBeVisible();
    await roGymLink.click();

    await expect(page).toHaveURL(/\/ro\/florin-gold-gym/);
    await expect(page.locator("video source")).toHaveAttribute("src", "/interviu_romana.mp4");

    // Switch back to English case study
    const enSwitch = page.locator("nav a[aria-label='Switch to English']").first();
    await expect(enSwitch).toBeVisible();
    await enSwitch.click();

    await expect(page).toHaveURL(/\/florin-gold-gym/);
    await expect(page.locator("video source")).toHaveAttribute("src", "/interviu_engleza.mp4");
  });

  test("stacks hero text and portrait cleanly without overlap on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const h1Box = await page.locator("h1").boundingBox();
    const portraitBox = await page.locator("img[alt='Ștefan Tudose']").boundingBox();
    const primaryCtaBox = await page.locator("#hero a[href='#rfq-demo']").boundingBox();

    expect(h1Box).not.toBeNull();
    expect(portraitBox).not.toBeNull();
    expect(primaryCtaBox).not.toBeNull();

    // Portrait sits cleanly above the headline without overlapping on mobile
    expect(portraitBox!.y + portraitBox!.height).toBeLessThanOrEqual(h1Box!.y);
  });

  test("renders image carousel and switches tabs in Florin Gold Gym case study", async ({ page }) => {
    await page.goto("/florin-gold-gym");

    await expect(page.locator("h3", { hasText: "Dynamic QR Turnstile Check-In" })).toBeVisible();
    await page.locator("button[aria-label='Next slide']").click();
    await expect(page.locator("h3", { hasText: "Plan Selection & Onboarding" })).toBeVisible();

    await page.locator("button", { hasText: "Admin Dashboard" }).click();
    await expect(page.locator("h3", { hasText: "Live Turnstile & Member Command Center" })).toBeVisible();
  });
});

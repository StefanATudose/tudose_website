import { test, expect } from "@playwright/test";

test.describe("Portfolio Navigation & Localization", () => {
  test("should render the English home page copy and navigate to Florin Gold Gym case study", async ({ page }) => {
    // 1. Visit the English home page
    await page.goto("/");

    // 2. Verify homepage headline and copy
    await expect(page.locator("h1")).toContainText("Turn manual tasks into seamless, automated workflows.");
    await expect(page.locator("text=/Hi, I'm [SȘ]tefan\\./")).toBeVisible();
    await expect(page.locator("text=I translate complex technical problems into simple, reliable software solutions for growing businesses.")).toBeVisible();

    // 3. Verify that the three projects are present in the list
    await expect(page.locator("text=TechVector").first()).toBeVisible();
    await expect(page.locator("text=Florin Gold Gym").first()).toBeVisible();
    await expect(page.locator("text=Kaizen").first()).toBeVisible();

    // 4. Verify that Kaizen startup story has its own repurposed section
    await expect(page.locator("text=Why you need a consultant with real business experience.")).toBeVisible();

    // 5. Navigate to the Florin Gold Gym page by clicking the project card
    const florinGymLink = page.locator("a[href='/florin-gold-gym']");
    await expect(florinGymLink).toBeVisible();
    await florinGymLink.click();

    // 6. Verify URL has changed to /florin-gold-gym
    await expect(page).toHaveURL(/\/florin-gold-gym/);

    // 7. Verify Florin Gold Gym case study title & content
    await expect(page.locator("h1")).toContainText("Florin Gold Gym");
    await expect(page.locator("text=A premier facility trapped in the 1990s.")).toBeVisible();
    await expect(page.locator("text=Client Testimonial")).toBeVisible();

    // 8. Verify English video source
    const videoSource = page.locator("video source");
    await expect(videoSource).toHaveAttribute("src", "/interviu_engleza.mp4");

    // 9. Test back button links back to the main portfolio page
    const backBtn = page.locator("text=Back to Main Page");
    await expect(backBtn).toBeVisible();
    await backBtn.click();

    // 10. Verify we are back on the homepage
    await expect(page).toHaveURL(/\/$/);
  });

  test("should switch to Romanian version via navbar and verify Romanian page & video", async ({ page }) => {
    // 1. Visit the home page
    await page.goto("/");

    // 2. Click Romanian switch in the navbar
    const roSwitch = page.locator("nav a[aria-label='Schimbă în Română']");
    await expect(roSwitch).toBeVisible();
    await roSwitch.click();

    // 3. Verify URL is /ro
    await expect(page).toHaveURL(/\/ro$/);

    // 4. Verify Romanian copywriting on home page
    await expect(page.locator("h1")).toContainText("Transformă sarcinile manuale în fluxuri de lucru automatizate.");
    await expect(page.locator("text=/Bună, sunt [SȘ]tefan\\./")).toBeVisible();
    await expect(page.locator("text=Serviciile Mele")).toBeVisible();
    await expect(page.locator("text=Cum te pot ajuta: Integrează AI în afacerea ta.")).toBeVisible();
    await expect(page.locator("text=De ce poți avea încredere în mine: Software-ul meu nu își permite să eșueze.")).toBeVisible();

    // 5. Click the Romanian case study CTA
    const roGymLink = page.locator("a[href='/ro/florin-gold-gym']");
    await expect(roGymLink).toBeVisible();
    await roGymLink.click();

    // 6. Verify URL is /ro/florin-gold-gym
    await expect(page).toHaveURL(/\/ro\/florin-gold-gym/);

    // 7. Verify Romanian case study content
    await expect(page.locator("h1")).toContainText("Florin Gold Gym");
    await expect(page.locator("text=O sală de top blocată în anii 1990.")).toBeVisible();
    await expect(page.locator("text=Testimonial Client")).toBeVisible();

    // 8. Verify Romanian video source
    const roVideoSource = page.locator("video source");
    await expect(roVideoSource).toHaveAttribute("src", "/interviu_romana.mp4");

    // 9. Test switching back to English from the case study page
    const enSwitch = page.locator("nav a[aria-label='Switch to English']");
    await expect(enSwitch).toBeVisible();
    await enSwitch.click();

    // 10. Verify we are navigated to the English case study page
    await expect(page).toHaveURL(/\/florin-gold-gym/);
    const enVideoSource = page.locator("video source");
    await expect(enVideoSource).toHaveAttribute("src", "/interviu_engleza.mp4");
  });

  test("should seamlessly render the page with dark baseline and preloaded hero image", async ({ page }) => {
    await page.goto("/");

    // Verify main content is fully accessible and visible immediately
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("text=/Hi, I'm [SȘ]tefan\\./")).toBeVisible();

    // Verify hero avatar has loaded
    const avatar = page.locator("img[alt='Stefan Tudose']");
    await expect(avatar).toBeVisible();
  });

  test("should render image carousel and navigate between slides and tabs in Florin Gold Gym case study", async ({ page }) => {
    await page.goto("/florin-gold-gym");

    // Verify initial slide is visible
    await expect(page.locator("h3", { hasText: "Dynamic QR Turnstile Check-In" })).toBeVisible();

    // Click next slide
    const nextBtn = page.locator("button[aria-label='Next slide']");
    await nextBtn.click();

    // Verify second slide title appears
    await expect(page.locator("h3", { hasText: "Plan Selection & Onboarding" })).toBeVisible();

    // Switch to Admin Dashboard tab
    const dashTab = page.locator("button", { hasText: "Admin Dashboard" });
    await dashTab.click();

    // Verify first dashboard slide
    await expect(page.locator("h3", { hasText: "Live Turnstile & Member Command Center" })).toBeVisible();
  });
});

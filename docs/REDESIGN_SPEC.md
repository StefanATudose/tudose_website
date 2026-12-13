# `stefantudose.com` Redesign Specification (Implemented)

Current design and engineering reference for `stefantudose.com` (Next.js 16, React 19, Tailwind CSS v4, TypeScript, bilingual `EN` and `RO`).

## 1. Visual System & Copy Standards

### Palette (Warm Editorial Paper)

| Role | Token / Value | Usage |
| :--- | :--- | :--- |
| Primary Canvas | `#FAF9F6` | Hero, Testimonial, Work Showcase, Footer, Case Study Hero & Solution |
| Alternate Band | `#F4F2ED` | RFQ Demo, Services, Process, Case Study Problem & Testimonial |
| Hairline Border | `#E6E3DC` | Section dividers (`border-t`), card borders, media frame borders |
| Primary Ink | `#141413` | Headlines, primary button fill, active tab underline, media stage canvas |
| Body Ink | `#2E2D2A` | Primary readable paragraph copy |
| Muted Ink | `#52504C` | Secondary metadata, inactive tabs, captions, footer links |
| Verified Accent | `#15803D` | Active SVG signal paths, reticle locks, live status indicators |

### Design & Copy Rules

- Flat matte surfaces separated by solid `1px` `#E6E3DC` borders. Zero decorative gradients, blur orbs, glowing shadows, or background grids.
- Rectangular controls (`rounded-md`, 4px to 6px) for all buttons, tabs, and containers. Zero `rounded-full` pills on interactive controls or tags.
- Zero eyebrow labels or uppercase kickers above section headlines. Sections open directly with centered headlines (`text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.1] text-[#141413] text-balance`).
- Unified outer container `max-w-7xl mx-auto px-5 sm:px-6 lg:px-8` across all sections, with inner constraints (`max-w-5xl`, `max-w-4xl`, `max-w-3xl`) for generous whitespace.
- Two button styles across the site: primary solid (`bg-[#141413] hover:bg-[#2B2A28] text-[#FAF9F6] rounded-md`) and secondary outline (`border border-[#141413] text-[#141413] hover:bg-[#141413] hover:text-[#FAF9F6] rounded-md`).
- Compact, direct copy (2 to 3 lines max), plain language, zero em-dashes, zero marketing buzzwords.

---

## 2. Homepage Architecture (`/` and `/ro`)

```mermaid
flowchart TD
    NAV["Fixed Navbar (72px, light #FAF9F6 across all routes, active-section underline, EN / RO)"]
    S1["1. Hero (#hero, #FAF9F6): SplitHeadline reveal + CTA + circular portrait"]
    S2["2. RFQ Demo (#rfq-demo, #F4F2ED): Centered intro + poster preview + animated modal"]
    S3["3. Client Testimonial (#proof, #FAF9F6): Split video modal + centered quote & case study CTA"]
    S4["4. Services (#services, #F4F2ED): 3 enlarged 4:3 cards with interactive inline SVGs"]
    S5["5. Work Showcase (#work, #FAF9F6): Sliding layoutId tabs + zero-layout-shift stage + modal"]
    S6["6. Process (#process, #F4F2ED): 3 staggered steps with large hover-accented numbers"]
    S7["7. Footer (#contact, #FAF9F6): Single primary CTA + bottom copy-email & LinkedIn bar"]

    NAV --> S1 --> S2 --> S3 --> S4 --> S5 --> S6 --> S7
```

### Section Details

#### 1. Hero (`HeroSection.tsx`, `#hero`, `#FAF9F6`)
- Two-column desktop split (`lg:grid-cols-12`): left `lg:col-span-7` centered headline, 2-line subcopy, primary CTA (`#rfq-demo`), and underlined secondary link (`#contact`); right `lg:col-span-5` circular portrait (`public/images/stefan-portrait.webp`), stacked above text on mobile.

#### 2. RFQ Demo (`RfqDemoSection.tsx`, `#rfq-demo`, `#F4F2ED`)
- Centered `max-w-3xl` block with 1-line headline, 1-line subcopy, and `aspect-video` poster preview (`preload="none"` so native format errors never appear over the poster).
- Clicking Play opens a `max-w-5xl` lightbox modal (`Escape` and backdrop dismiss, scroll lock) playing localized `/rfq_demo_en.mp4`, `/rfq_demo_ro.mp4`, or external YouTube/Loom embeds via env vars.

#### 3. Client Testimonial (`TestimonialSection.tsx`, `#proof`, `#FAF9F6`)
- Centered headline over a `max-w-5xl` 12-column split.
- Left (`lg:col-span-7`): preview video with localized posters (`/images/florin-video-poster-en.jpg`, `/images/florin-video-poster-ro.jpg`) extracted at `00:00:16`, bottom-left Play button, opening a `max-w-5xl` modal.
- Right (`lg:col-span-5`): centered quote (`max-w-[36ch] text-balance`), Florin Gold Gym logo and attribution, and secondary outline button linking to `/florin-gold-gym` or `/ro/florin-gold-gym`.

#### 4. Services (`ServicesSection.tsx` + `services/`, `#services`, `#F4F2ED`)
- Centered `SplitHeadline` over a `max-w-7xl` `grid-cols-1 lg:grid-cols-3` layout.
- Each `#FAF9F6` matte card uses an enlarged `aspect-[4/3]` (`320px` wide on `md` tablet horizontal layout) `#F4F2ED` stage (`data-svg-slot`) hosting an interactive inline SVG (`viewBox="0 0 400 300"`), paired with centered title and description below. Hovering anywhere on a card activates its SVG.
- Shared SVG architecture (`SvgPrimitives.tsx`): `VizStage` (dual-axis edge-fade mask), `ReticleLock` (4-corner `#15803D` targeting brackets), and `useActiveAnimation` (pauses `requestAnimationFrame` loops when offscreen via `useInView`, when `document.hidden` is true, or when `prefers-reduced-motion: reduce` is active).
  - Card 01 (`RfqPipelineViz.tsx`): panning 6-node RFQ-to-ERP node graph on a `16x16` dot-matrix grid with branching cubic Bezier cables and traveling signal pulses. Moving the cursor across the container pans the graph smoothly from left edge (`0`) to right edge (`-212`); hovering or tapping a node highlights its connected paths and locks the reticle without pulling the node away from the cursor.
  - Card 02 (`ProductionSystemViz.tsx`): 3D pointer-tilted (`perspective: 1100px`, damped `useSpring`) desktop dashboard paired with an overlapping mobile QR check-in mockup, live dashed sync connector, and dual reticle locks. Cycles across 3 operational pairs or locks onto any hovered/tapped pair while dimming inactive blocks (`opacity: 0.28`).
  - Card 03 (`PrivateRagViz.tsx`): 2.5D tilted orbital retrieval system on a drafting crosshair grid with depth-sorted back/front hemisphere layers (`z = sin(theta)`), expanding query signal waves, geometric source icons, and pointer-interactive citation lock vectors.

#### 5. Work Showcase (`WorkShowcaseSection.tsx`, `#work`, `#FAF9F6`)
- Centered `SplitHeadline` and typographic `role="tablist"` (`Florin Gold Gym`, `TechVector`, `Kaizen`) with a Framer Motion `layoutId` sliding underline.
- Two-column split on desktop (`lg:col-span-5` text, `lg:col-span-7` visual); on tablet and mobile, visual renders above text (`order-first lg:order-last`).
- Unified `#141413` `aspect-[16/10]` stage across all tabs and across Dashboard and Mobile App views (0px layout shift), with `AnimatePresence` crossfade between tabs.
- No caption text beneath the visual. Centered navigator sits directly below the stage (`Dashboard` / `Aplicație Mobilă` toggle with `layoutId` underline for Gym; `< 01 / 04 >` for TechVector).
- Clicking any visual opens an animated `AnimatePresence` full-window lightbox modal (`max-w-6xl`, `h-[80vh]`, `object-contain`, Escape and backdrop close).

#### 6. Process (`ProcessSection.tsx`, `#process`, `#F4F2ED`)
- Text sits directly on `#F4F2ED` with no outer card border (`grid-cols-1 lg:grid-cols-3`, staggered entrance via `StaggerContainer`).
- Three centered steps with large architectural numbers (`1`, `2`, `3`) that brighten on card hover:
  1. Free consultation and upfront fixed project quote (ERP and inbound channel review).
  2. Build with regular progress updates (any scope addition is priced separately upfront for client approval).
  3. Production deployment and team handoff with documentation (without transferring reusable IP rights).

#### 7. Footer (`Footer.tsx`, `#contact`, `#FAF9F6`)
- Single centered focal point: headline, 1-sentence free consultation and fixed-quote subcopy, and one primary solid CTA button.
- Minimal bottom bar: copyright on the left, discreet inline click-to-copy email (`contact@stefantudose.com`, zero-width-shift swap to `Copied` / `Copiat`) and LinkedIn link on the right.

---

## 3. Florin Gold Gym Case Study (`/florin-gold-gym` and `/ro/florin-gold-gym`)

Implemented via the shared `FlorinCaseStudyView.tsx` component (thin wrappers in `app/florin-gold-gym/page.tsx` and `app/ro/florin-gold-gym/page.tsx`), using the same warm `#FAF9F6` / `#F4F2ED` palette, unified light `Navbar`, and `SplitHeadline` / `Reveal` / `StaggerContainer` motion:

1. Hero (`#FAF9F6`): back link, animated Florin Gold Gym logo badge, `SplitHeadline` `Florin Gold Gym` H1, and 2-line summary.
2. Problem (`#F4F2ED`): `SplitHeadline` headings, facility context, handwritten cardboard pass photo (`/images/abonament_cartonas.jpeg`), and 3 staggered unboxed pain points (3 columns on desktop, hairline-divided list on tablet and mobile).
3. Solution (`#FAF9F6`): unboxed interactive carousel switching between `Mobile App` (5 screens) and `Admin Dashboard` (4 screens) with a sliding `layoutId` active tab background inside a fixed-height zero-layout-shift stage with cached image loading (`CircularProgress`), symmetric outline `<` / `>` buttons, and rectangular slide indicators.
4. Testimonial (`#F4F2ED`): centered 16:9 interview video with localized posters (`/images/florin-video-poster-en.jpg` / `ro.jpg`) and bottom-left click-to-play overlay (hover scale feedback) so native controls never obscure subtitles before playback, followed by Florin's centered quote and `<Footer />`.

---

## 4. Branding & Favicon Assets

- Circular geometric `T` favicon (`#141413` glyph on solid `#FAF9F6` circle with `#E6E3DC` border):
  - `app/icon.svg`
  - `app/favicon.ico` (16x16, 32x32, 48x48)
  - `app/icon.png` (512x512)
  - `app/apple-icon.png` (180x180)
- Localized video posters: `public/images/florin-video-poster-en.jpg`, `public/images/florin-video-poster-ro.jpg`, `public/images/rfq-demo-poster.jpg`.
- Hero portrait: `public/images/stefan-portrait.webp`.

---

## 5. Verification Suite

- Type check: `npx tsc --noEmit`
- Unit tests (Vitest): `npx vitest run` (`CircularProgress.test.tsx`, `app/florin-gold-gym/page.test.tsx`)
- E2E tests (Playwright Chromium): `npx playwright test tests/navigation.spec.ts --project=chromium`

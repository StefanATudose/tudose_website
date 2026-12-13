# Architecture Documentation

High-level architecture and file map for `stefantudose.com`.

## Technical Stack

- Framework: Next.js 16 (App Router)
- Library: React 19
- Styling: Tailwind CSS v4
- Motion & Icons: Framer Motion, Lucide React
- Language: TypeScript
- Testing: Vitest, Playwright

## Route & Component Structure

```mermaid
graph TD
    A[app/ Root] --> B[EN Homepage: app/page.tsx]
    A --> C[RO Homepage: app/ro/page.tsx]
    A --> D[EN Case Study: app/florin-gold-gym/page.tsx]
    A --> E[RO Case Study: app/ro/florin-gold-gym/page.tsx]
    A --> F[Layout & Assets: app/layout.tsx, globals.css, icon.svg]
    A --> G[Components: app/components/]
    A --> H[Content: app/data/content.ts]
```

### Key Directories & Files

- `app/layout.tsx` & `app/globals.css`: Global Geist font setup, `#FAF9F6` canvas, CSS tokens, and `MotionProvider` (`reducedMotion="user"`).
- `app/icon.svg`, `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`: Circular `#FAF9F6` / `#141413` `T` favicon assets.
- `app/page.tsx` & `app/ro/page.tsx`: English and Romanian landing page entry points composing the 7 homepage sections.
- `app/florin-gold-gym/page.tsx` & `app/ro/florin-gold-gym/page.tsx`: Thin bilingual route wrappers rendering `FlorinCaseStudyView`.
- `app/data/content.ts`: Single source of truth for all EN and RO homepage copy, links, and media paths.
- `app/components/navigation/Navbar.tsx`: Fixed 72px navigation bar with `ScrollProgressBar`, localized anchors, mobile drawer, and `EN / RO` switcher.
- `app/components/motion/MotionPrimitives.tsx`: `MotionProvider`, `ScrollProgressBar`, `Reveal`, `StaggerContainer`, `StaggerItem`.
- `app/components/sections/`:
  - `HeroSection.tsx`: Two-column split hero with centered editorial copy and circular portrait.
  - `RfqDemoSection.tsx`: Centered 90-second RFQ demo preview opening a full lightbox modal.
  - `TestimonialSection.tsx`: Homepage Florin interview preview (localized EN/RO posters, modal playback) with centered quote and case study CTA.
  - `ServicesSection.tsx`: Three centered service cards with reserved `aspect-[16/10]` SVG animation slots and horizontal tablet layout.
  - `WorkShowcaseSection.tsx`: Typographic tabbed showcase (`Florin Gold Gym`, `TechVector`, `Kaizen`), unified `#141413` zero-layout-shift stage, centered navigators, and full-window image lightbox modal.
  - `ProcessSection.tsx`: Three centered steps with large numbers directly on `#F4F2ED`.
  - `Footer.tsx`: Minimalist single-CTA contact block with bottom copyright, inline copy-email button, and LinkedIn link.
  - `FlorinCaseStudyView.tsx`: Shared bilingual case study view preserving the cardboard-pass problem, zero-layout-shift interactive carousel, and centered testimonial video.

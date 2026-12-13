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
- `app/components/navigation/Navbar.tsx`: Fixed 72px light `#FAF9F6` navigation bar across all routes (including `/florin-gold-gym`) with `ScrollProgressBar`, `IntersectionObserver` active-section `layoutId` underline, animated mobile drawer, and `EN / RO` switcher.
- `app/components/motion/MotionPrimitives.tsx`: `MotionProvider` (`reducedMotion="user"`), `MECHANICAL_EASE`, `ScrollProgressBar`, `SplitHeadline` (masked word reveal with diacritic clearance), `Reveal`, `StaggerContainer`, `StaggerItem`.
- `app/components/sections/`:
  - `HeroSection.tsx`: Two-column split hero with centered editorial copy and circular portrait.
  - `RfqDemoSection.tsx`: Centered 90-second RFQ demo preview opening a full lightbox modal.
  - `TestimonialSection.tsx`: Homepage Florin interview preview (localized EN/RO posters, modal playback) with centered quote and case study CTA.
  - `ServicesSection.tsx` & `services/`: Three enlarged `4:3` service cards (`max-w-7xl`) with card-level hover activation and interactive inline SVGs:
    - `services/SvgPrimitives.tsx`: `VizStage` edge-fade wrapper, `ReticleLock` 4-corner bracket primitive, and `useActiveAnimation` visibility/reduced-motion hook.
    - `services/RfqPipelineViz.tsx`: Horizontal cursor-panned 6-node RFQ-to-ERP pipeline with branching signal pulses and node inspection.
    - `services/ProductionSystemViz.tsx`: 3D pointer-tilted desktop + mobile QR system diagram with paired focus dimming.
    - `services/PrivateRagViz.tsx`: 2.5D depth-sorted orbital document retrieval diagram with expanding query waves and citation lock vectors.
  - `WorkShowcaseSection.tsx`: Typographic tabbed showcase (`Florin Gold Gym`, `TechVector`, `Kaizen`) with `layoutId` underlines, unified `#141413` zero-layout-shift stage, centered navigators, and animated full-window image lightbox modal.
  - `ProcessSection.tsx`: Three staggered centered steps with large hover-accented numbers directly on `#F4F2ED`.
  - `Footer.tsx`: Minimalist single-CTA contact block with `SplitHeadline`, bottom copyright, inline copy-email button, and LinkedIn link.
  - `FlorinCaseStudyView.tsx`: Shared bilingual case study view with `SplitHeadline`, `Reveal` / `StaggerContainer` entrances, `layoutId` carousel tab switcher, zero-layout-shift stage, and centered testimonial video.

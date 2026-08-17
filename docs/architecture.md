# Architecture Documentation

This document describes the high-level architecture and structure of the personal portfolio website.

## Technical Stack
*   **Framework**: Next.js (App Router)
*   **Library**: React
*   **Styling**: Tailwind CSS
*   **Language**: TypeScript

## Project Structure
The website is structured using Next.js App Router, split between the main English homepage, the Romanian localized homepage (`/ro`), dedicated case study sub-routes (`/florin-gold-gym` and `/ro/florin-gold-gym`), modular UI sections, and type configurations.

```mermaid
graph TD
    A[app/ Root] --> B[EN Homepage Route: app/page.tsx]
    A --> C[RO Homepage Route: app/ro/page.tsx]
    A --> D[EN Case Study: app/florin-gold-gym/page.tsx]
    A --> E[RO Case Study: app/ro/florin-gold-gym/page.tsx]
    A --> F[Layout: app/layout.tsx]
    A --> G[Components: app/components/]
    A --> H[Data: app/data/index.ts]
    A --> I[Types: app/types/index.ts]
```

### Key Directories & Files

*   **`app/layout.tsx`**: Defines the global HTML wrapper, meta tags, and global CSS imports.
*   **`app/page.tsx`**: Serves as the main coordinator for the English landing page sections.
*   **`app/ro/page.tsx`**: Serves as the coordinator for the Romanian landing page sections.
*   **`app/florin-gold-gym/page.tsx`**: Dedicated English case study page with gym-themed dark styling, interactive carousel, and English testimonial video (`/interviu_engleza.mp4`).
*   **`app/ro/florin-gold-gym/page.tsx`**: Dedicated Romanian case study page with full Romanian copy, translated carousel slides, and Romanian testimonial video (`/interviu_romana.mp4`).
*   **`app/components/navigation/`**: Navigation items:
    *   `Navbar.tsx`: Minimalist, transparent client-side navbar with a responsive mobile drawer menu, language detection (`usePathname`), localized anchor links, and a persistent `EN | RO` language switcher.
*   **`app/components/sections/`**: Modular layout blocks supporting `lang="en" | "ro"`:
    *   `HeroSection.tsx`: Responsive 3-column split layout with fixed container widths on smaller screens for aspect ratio preservation.
    *   `ServicesSection.tsx`: Houses the three consulting pillars with centered contents.
    *   `TechVectorSection.tsx`: Showcases custom AI RAG capabilities and interactive slide gallery.
    *   `GymSection.tsx`: Highlights the mission-critical check-in & payment suite with direct case study link.
    *   `KaizenSection.tsx`: Details startup lessons and business consultation values.
    *   `PhoneMockup.tsx`: Sleek, dark distraction-free phone UI mockup displaying Kaizen screen metrics.
    *   `Footer.tsx`: Cleaned contact footer with standardized contact mail and bilingual copyright.
*   **`app/data/index.ts`**: Static copywriting data, subtitles, tags, and mockup details.
*   **`app/types/index.ts`**: TypeScript type safety definitions.

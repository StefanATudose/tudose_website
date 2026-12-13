# Section Styling & Copy Guide

Design and copywriting standards enforced across all landing page sections and case study pages.

## 1. Visual Tokens & Surface Alternation

- Primary canvas: `#FAF9F6`
- Alternate surface band: `#F4F2ED`
- Hairline borders: `#E6E3DC` (`1px solid`, used for `border-t` section separation and flat card borders)
- Primary ink: `#141413` (headlines, solid primary buttons, active tabs, media stage backdrop)
- Body copy ink: `#2E2D2A`
- Secondary metadata ink: `#52504C`

Alternate `#FAF9F6` and `#F4F2ED` across adjacent sections so transitions feel calm and cohesive.

## 2. Layout & Responsive Standards

- Outer container: `max-w-7xl mx-auto px-5 sm:px-6 lg:px-8` in every section.
- Inner constraints: `max-w-5xl`, `max-w-4xl`, or `max-w-3xl` to maintain generous whitespace on desktop.
- Section spacing: `py-20 sm:py-24 lg:py-28` with `scroll-mt-24` on anchored sections.
- Tablet (768px) and mobile (390px): avoid cramped 3-column grids at `md:` (use `lg:grid-cols-3` for 3-column desktop layouts, single-column or horizontal cards on tablet, and place visuals above text when stacking split showcases).
- Interactive media stages must preserve fixed dimensions (`aspect-[16/10]` or fixed responsive height) across tab/view switches so layout shift remains `0px`.

## 3. Controls & UI Constraints

- Corner radius: `rounded-md` (4px to 6px) for all buttons, tabs, cards, and media frames. Avoid `rounded-full` on buttons, tabs, badges, or indicators.
- Button hierarchy (two styles max):
  - Primary solid: `bg-[#141413] hover:bg-[#2B2A28] text-[#FAF9F6] rounded-md`
  - Secondary outline: `border border-[#141413] text-[#141413] hover:bg-[#141413] hover:text-[#FAF9F6] rounded-md`
- Navigation tabs: clean typographic tabs with `border-b-2 border-[#141413]` active underline rather than heavy nested gray boxes.
- No decorative gradients, radial blur orbs, glowing box shadows, eyebrow kickers above section headlines, or bouncy spring animations.

## 4. Copywriting Standards

- Keep text blocks short (2 to 3 lines max), direct, and scannable.
- Avoid em-dashes, en-dashes, rhetorical contrast formulas, mid-sentence bolding, stacked single-sentence paragraphs, and generic marketing buzzwords.
- Use `{new Date().getFullYear()}` for dynamic year references.
- Reflect real engagement terms: free consultation, transparent upfront fixed project pricing, separate upfront pricing for scope additions, periodic updates, and production deployment/handoff without transferring reusable IP.

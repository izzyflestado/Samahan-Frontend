# Linear Essential Integrations – replica

A front-end replica of Linear's Essential Integrations page and its integration detail pages, built with Next.js (App Router), TypeScript and Tailwind CSS.

## Running the project

Requirements: Node.js 20 or newer, npm.

```bash
npm install
npm run dev      # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Lint:

```bash
npm run lint
```

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Navbar, breadcrumb, heading and six integration cards |
| `/integrations/<slug>` | Detail page for `github`, `origin`, `slack`, `gitlab`, `figma`, `intercom` |
| any other slug | 404 |

## Project structure

```
├── app/
│   ├── layout.tsx                 root layout, metadata, Navbar
│   ├── page.tsx                   main page (intro + card grid)
│   ├── globals.css                design tokens, font, global styles
│   ├── favicon.ico                favicon (older browsers)
│   ├── icon.svg                   favicon (modern browsers)
│   ├── apple-icon.png             iOS home screen icon
│   └── integrations/
│       └── [slug]/
│           └── page.tsx           shared detail page template
├── components/
│   ├── Navbar.tsx                 sticky header and navigation
│   ├── Breadcrumb.tsx             breadcrumb used on both pages
│   ├── PageIntro.tsx              main page breadcrumb and h1
│   ├── IntegrationGrid.tsx        card list layout
│   ├── IntegrationCard.tsx        one card, one link
│   ├── icons/
│   │   └── ChevronIcon.tsx        shared arrow icon
│   └── detail/
│       ├── Gallery.tsx            image row, captions, arrows
│       ├── Lightbox.tsx           enlarged image dialog
│       ├── useImageZoom.ts        grow/shrink animation logic
│       ├── ContentBlocks.tsx      headings, paragraphs, lists, quotes, video
│       ├── InlineText.tsx         links and inline code inside text
│       └── DetailSidebar.tsx      logo, facts, Add to Linear
├── data/
│   ├── integrations.ts            card content and link builder
│   └── integrationDetails.ts      detail page content
├── public/
│   ├── fonts/                     Inter Variable
│   ├── logos/                     card and detail page logos
│   ├── images/<slug>/             gallery images (1.png, 2.png, ...)
│   └── videos/<slug>/             content videos
└── reference/
    ├── main-page/                 main page screenshots
    ├── details-page/              detail page screenshots
    └── measurements.md            exported measurements
```

All sizes, colors and spacing come from tokens in `app/globals.css`; components use the matching Tailwind classes (for example `text-muted`, `px-page`, `max-w-grid`).

## Viewport widths tested

I didn't only check fixed breakpoints. I resized the browser continuously from about 320px up to full desktop width (MacBook Air 13", about 1470px) and back, in Brave, and compared each range against the reference screenshots and the live page. While dragging, I watched that:

- the side margins, heading size and card gaps grow and shrink smoothly, with no jumps
- the navbar switches to the hamburger menu at the right point
- the cards go from 3 to 2 to 1 columns with no overlap, clipped text or sideways scroll
- detail page titles wrap like Linear's (1, 2 or 3 balanced lines)
- the detail sidebar stacks above the gallery on mobile and sticks on desktop

## Known issues and unfinished parts

- Navbar links, the hamburger menu, "Log in", "Sign up" and "Add to Linear" are not wired up (out of scope).
- Inline links in the detail text and the "Docs" / "Email Linear" links point to `#` until real URLs are provided.

## AI use

I used an AI coding assistant (Kiro) as a pair programmer, with me in charge of direction and review. I worked in small, reviewable steps: one feature at a time, checked in the browser, then committed. I never generated the whole thing in one go.

How I used it:

- **Planning before coding:** I planned the project myself before starting: the stack (Next.js, TypeScript, Tailwind), the folder structure, the step-by-step work order, the rules for the AI, and how I would take measurements. I then used the AI inside that plan. For larger features it proposed an implementation plan first, I answered its open questions, and only then approved the code.
- **Turning my measurements into code:** for accuracy, I ran a script on the live page to export its computed measurements (sizes, colors, spacing, font weights) into `reference/measurements.md`. I also checked individual elements with CSS Peeper and the browser inspector, then gave it the exact values. It translated them into Tailwind classes and design tokens.
- **Design tokens and one source of truth:** I had it move every color, size and spacing value into tokens in `globals.css` and remove duplicated values, so the components contain no hardcoded pixels or hex colors.
- **Responsive math:** it helped me write the `clamp()` formulas so margins and font sizes scale smoothly between the ranges I chose.
- **Explaining the why:** I asked it to explain behavior I needed to understand and defend, for example how balanced title wrapping works, why the first zoom animation blocked clicks, and why fluid layouts beat fixed pixel layouts.
- **Cleanup and structure:** a final pass to remove unused files, split the gallery into smaller pieces and share repeated code.

### What I reviewed or changed

I reviewed every step in the browser against the screenshots and the live page, and sent corrections back until it matched. Things I caught and changed:

- **Navbar:** set the exact wordmark size and 94px side margins, 72px height, 32px link and button heights, the hover pill color, the 17px divider gaps and colors, and the Sign up size (13px text). I caught the margin breaking twice and had it fixed.
- **Responsive behavior:** chose when the hamburger appears and how the margin and heading shrink. I asked for smooth scaling instead of jumps, and a fixed 23px margin on phones.
- **Typography:** switched to the real "Inter Variable" font with the right fallbacks, and set the heading letter spacing (−1.056px), the breadcrumb size and the separator color.
- **Cards:** gave the card sizes, colors, hover states and full descriptions. I tuned the card width and gaps pixel by pixel, aligned the arrow circle to the text, and made the description cut off at the right place.
- **Links:** removed the links to linear.app so the cards open the local detail pages, and updated the brief.
- **Sticky navbar:** made the navbar stick and removed the overscroll bounce.
- **Detail pages:**
  - wrote the page structure (breadcrumb, gallery, sidebar facts, text sections, video) and supplied all the page text, captions and images
  - fixed the title wrapping, the sidebar width and the category text size
  - set the check icon size and color, and the divider and code block colors
  - matched the mobile layout to Linear's (fewer sidebar facts, smaller peeking images)
- **Gallery:**
  - added the arrows, the disabled cursor and the hover circle
  - caught the zoom animation showing the other images on top, and that it blocked clicks
  - asked for an interruptible zoom with easing
  - stopped images from being cropped
- **Code quality:** pushed for tokens over hardcoded values, clearer naming, a single source of truth, and a final cleanup pass.

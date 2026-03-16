# High-Level Architecture

This project is a single-page portfolio built with Next.js App Router. The implementation has two layers:

- A behavior-heavy hero system that uses scroll position to drive a canvas image sequence and synchronized text overlays.
- A stack of conventional content sections rendered below the hero.

## Rendering Flow

```mermaid
flowchart TD
    A["src/app/layout.tsx"] --> B["src/app/page.tsx"]
    B --> C["ScrollyCanvas"]
    B --> D["Projects"]
    B --> E["WhatIDo"]
    B --> F["Arsenal"]
    B --> G["AboutMe"]
    B --> H["Experience"]
    B --> I["FooterCTA"]

    C --> J["useScroll()"]
    C --> K["public/sequence frames"]
    C --> L["drawFrame(index)"]
    C --> M["Overlay"]

    M --> N["overlayContent"]
    C --> O["lib/scrolly.ts"]
    D --> P["data/site.ts"]
    E --> P
    F --> P
    G --> P
    H --> P
    I --> P
```

## Design-Independent System

- Page composition: one route, multiple independent sections.
- Hero engine: one motion value (`scrollYProgress`) controls multiple layers.
- Section rendering: arrays of content are mapped into cards, tags, bullets, and links.
- Styling strategy: Tailwind classes define the current art direction, but the structure is reusable.
- Asset strategy: heavyweight motion assets live in `public/sequence`; content imagery lives in `public/projects`.

# Feature Breakdown

## Hero Section

- Files:
  - `src/components/ScrollyCanvas.tsx`
  - `src/components/Overlay.tsx`
  - `src/lib/scrolly.ts`
  - `public/sequence/*`
- How it works:
  - A `500vh` wrapper creates scroll distance.
  - A sticky fullscreen canvas stays pinned to the viewport.
  - Scroll progress is converted into a frame index.
  - The selected PNG frame is drawn onto the canvas.
  - Overlay text uses the same scroll progress to fade and translate in sync.
- Pattern to reuse:
  - `scroll progress -> visual state`
  - one controller, multiple outputs
- Keep if you want the same behavior:
  - sticky container
  - image sequence preload
  - shared scroll motion value
- Safe to redesign:
  - the sequence art
  - the text
  - exact timing ranges
  - typography and alignment

## Navigation

- There is no navigation system.
- This is a pure one-page composition.
- Safe to add your own without affecting the core architecture.

## Cards and Grids

- Files:
  - `src/components/Projects.tsx`
  - `src/components/WhatIDo.tsx`
  - `src/components/Experience.tsx`
- How they work:
  - arrays from `src/data/site.ts` are mapped into repeated card UI
  - hover states are handled by Tailwind classes and Framer Motion wrappers
- Pattern to reuse:
  - `content array -> repeated UI component`
- Keep:
  - data-driven rendering
  - section shells
- Safe to redesign:
  - card visuals
  - spacing
  - icon style
  - imagery

## Scrolling Effects

- Files:
  - `src/components/ScrollyCanvas.tsx`
  - `src/components/Overlay.tsx`
  - `src/lib/scrolly.ts`
- How they work:
  - Framer Motion `useScroll`
  - `useMotionValueEvent` for frame scrubbing
  - `useTransform` for overlay movement and opacity
- Pattern to reuse:
  - one scroll signal driving layered outputs
- Risk:
  - changing frame count or sequence naming breaks the hero

## Transitions

- Files: most content sections
- How they work:
  - `initial`
  - `whileInView`
  - `viewport`
  - `transition`
- Pattern to reuse:
  - section-local reveal animation
- Safe to redesign:
  - easing
  - direction
  - delay
  - scale/blur treatment

## Buttons

- Files:
  - `src/components/FooterCTA.tsx`
- How they work:
  - client-side click handlers for mailto and resume download
- Pattern to reuse:
  - call-to-action shell + action callback
- Safe to redesign:
  - visuals and button wording
- Be careful:
  - keep side effects in client components only

## Forms

- No form system exists in this project.

## Footer

- Files:
  - `src/components/FooterCTA.tsx`
- How it works:
  - CTA copy
  - action buttons
  - social links
  - animated glow background
- Pattern to reuse:
  - final conversion block

## Custom UI Patterns

- scroll-scrubbed hero sequence
- synchronized overlay captions
- marquee tech rows
- timeline card
- abstract profile graphic

# Reusable Patterns

## Logic

- `src/components/ScrollyCanvas.tsx`
- `src/components/Overlay.tsx`
- `src/lib/scrolly.ts`

## Layout

- `src/app/page.tsx`
- section wrappers inside each component

## Styling

- Tailwind classes in each component
- `src/app/globals.css` only sets global theme/body basics

## Animation

- Framer Motion across sections
- scroll-linked hero transforms
- marquee animation in `Arsenal`

## Content/Data

- `src/data/site.ts`

## State Management

- No external state library
- local React state only
- Framer Motion motion values act as the main interaction state

# What To Keep vs What To Redesign

## Preserve

- page composition order
- hero behavior contract
- shared scroll-driven motion model
- data-driven repeated sections

## Replace

- all copy
- all color choices
- imagery
- icons
- card styling
- spacing system
- typography

## Purely Cosmetic

- backgrounds
- gradients
- glow effects
- borders
- shadows
- font choices

## Structural

- `src/app/page.tsx`
- `src/components/ScrollyCanvas.tsx`
- `src/components/Overlay.tsx`
- `src/lib/scrolly.ts`
- `public/sequence`

## Risky To Change

- `FRAME_COUNT`
- frame naming pattern
- sticky hero height without retuning animation timing
- overlay timing ranges without re-testing the scroll feel

# File Map

| File/Folder | Purpose | Depends on | Safe to modify? | Notes |
|---|---|---|---|---|
| `src/app/layout.tsx` | root shell, font setup | Next App Router | Yes | simple wrapper |
| `src/app/page.tsx` | section composition | all sections | Be careful | controls flow |
| `src/app/globals.css` | global body/theme | Tailwind | Yes | very small |
| `src/data/site.ts` | content layer | section components | Yes | best place to swap content |
| `src/lib/scrolly.ts` | hero behavior constants/helpers | hero components | Be careful | structural hero config |
| `src/components/ScrollyCanvas.tsx` | canvas hero engine | Framer Motion, `public/sequence`, `Overlay`, `lib/scrolly` | Be careful | core custom behavior |
| `src/components/Overlay.tsx` | hero text overlay | Framer Motion, `data/site`, `lib/scrolly` | Be careful | tied to hero pacing |
| `src/components/Projects.tsx` | project cards | `data/site`, `next/image` | Yes | reusable grid pattern |
| `src/components/WhatIDo.tsx` | services/features cards | `data/site`, Framer Motion | Yes | reusable feature grid |
| `src/components/Arsenal.tsx` | scrolling tech chips | `data/site`, Framer Motion, icons | Be careful | looping layout trick |
| `src/components/AboutMe.tsx` | bio section | `data/site`, Framer Motion | Yes | visuals are cosmetic |
| `src/components/Experience.tsx` | timeline card | `data/site`, Framer Motion | Yes | reusable timeline pattern |
| `src/components/FooterCTA.tsx` | CTA + socials | `data/site`, Framer Motion | Be careful | client-side actions |
| `public/projects` | project imagery | `Projects.tsx` | Yes | swap freely |
| `public/sequence` | hero frames | `ScrollyCanvas.tsx` | No | sequence contract must match |

# Rewrite Plan

1. Clone the behavior
- Keep section order.
- Keep the hero engine intact.
- Keep scroll-linked overlay timing.

2. Strip branding and visual identity
- Remove current copy from `src/data/site.ts`.
- Replace colors and icon mappings.
- Replace card class styling.

3. Replace typography, colors, spacing
- Introduce your own design tokens.
- Normalize repeated card shells.
- Adjust spacing scale consistently.

4. Swap imagery/assets
- Replace project images.
- Replace hero sequence frames.
- Replace profile illustration or portrait treatment.

5. Adapt components into a new design language
- Keep component boundaries.
- Keep data contracts.
- Redesign wrappers, surfaces, hover states, and typography.

# Learning Checklist

## Plain-English Summary

The site is built like a small one-page app. Most of it is standard React sections with animation on entry. The advanced part is the hero: instead of video, it preloads a stack of PNG frames and draws them onto a canvas based on how far you have scrolled. The text overlays are synchronized to the same scroll progress, which is what makes the site feel cinematic.

## Core Concepts To Learn

- Next.js App Router composition
- Framer Motion scroll-linked state
- canvas image sequence rendering
- sticky scrollytelling layout
- data-driven UI sections
- reveal-on-scroll animation
- separating content from presentation

## Checklist For Turning It Into Your Own Version

- keep the hero engine if you want the same cinematic behavior
- move all content into data first
- replace every visual token after the behavior is stable
- swap assets only after frame loading works
- preserve structure, not styling
- test the scroll pacing after every major visual change

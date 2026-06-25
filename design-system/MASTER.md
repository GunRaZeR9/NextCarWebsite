# NextCar Cluj — Design System MASTER Reference
**Version:** 1.0  
**Generated:** 2026-05-16  
**Stack:** Angular 19 SSR · GSAP · Lenis  
**Style:** Premium Minimalism — Dark Theme · Gold Accents  

---

## Table of Contents
1. [Color System](#1-color-system)
2. [Typography Scale](#2-typography-scale)
3. [Spacing Scale](#3-spacing-scale)
4. [Shadow Tokens](#4-shadow-tokens)
5. [Border Radius Tokens](#5-border-radius-tokens)
6. [Animation Timing Tokens](#6-animation-timing-tokens)
7. [Breakpoints](#7-breakpoints)
8. [Component Patterns](#8-component-patterns)
9. [Icon System](#9-icon-system)
10. [Image Handling](#10-image-handling)
11. [SCSS Token Files](#11-scss-token-files)
12. [Z-Index Scale](#12-z-index-scale)
13. [Grid System](#13-grid-system)
14. [Accessibility](#14-accessibility)

---

## 1. Color System

### 1.1 Design Rationale
The palette is built around a near-black canvas (`#0A0A0C`) that communicates exclusivity, with a warm gold primary (`#C8A95A`) that evokes automotive prestige. Surface layers are slightly elevated in brightness to create subtle depth without breaking the dark aesthetic. All interactive elements use gold to maintain a clear visual hierarchy.

### 1.2 Token Reference

| Token | Hex | RGB | Usage | Contrast on bg |
|---|---|---|---|---|
| `--color-primary` | `#C8A95A` | rgb(200, 169, 90) | CTAs, active states, gold accents, borders on focus | 5.8:1 on `--color-bg` |
| `--color-primary-dark` | `#A8893A` | rgb(168, 137, 58) | Hover state for primary, pressed buttons | 4.2:1 on `--color-bg` |
| `--color-primary-light` | `#DEC87A` | rgb(222, 200, 122) | Tinted backgrounds, subtle highlights | 7.1:1 on `--color-bg` |
| `--color-primary-alpha-10` | `rgba(200,169,90,0.10)` | — | Card hover glow, input focus ring bg | — |
| `--color-primary-alpha-20` | `rgba(200,169,90,0.20)` | — | Active chip background | — |
| `--color-bg` | `#0A0A0C` | rgb(10, 10, 12) | Page background, outermost layer | Base |
| `--color-surface` | `#141418` | rgb(20, 20, 24) | Card backgrounds, panels, drawers | — |
| `--color-surface-2` | `#1E1E24` | rgb(30, 30, 36) | Elevated cards, modals, dropdowns | — |
| `--color-surface-3` | `#262630` | rgb(38, 38, 48) | Tooltips, topmost overlays | — |
| `--color-border` | `#2A2A32` | rgb(42, 42, 50) | Default borders, dividers | — |
| `--color-border-strong` | `#3A3A46` | rgb(58, 58, 70) | Hover borders, input borders | — |
| `--color-text-primary` | `#F5F5F7` | rgb(245, 245, 247) | Headings, body text, primary labels | 18.1:1 on `--color-bg` |
| `--color-text-secondary` | `#C4C4CC` | rgb(196, 196, 204) | Subheadings, secondary labels | 11.3:1 on `--color-bg` |
| `--color-text-muted` | `#8E8E9A` | rgb(142, 142, 154) | Metadata, captions, placeholders | 5.1:1 on `--color-bg` |
| `--color-text-disabled` | `#4A4A56` | rgb(74, 74, 86) | Disabled inputs and labels | — |
| `--color-accent` | `#E8F4FD` | rgb(232, 244, 253) | Financing badge, info highlight text | — |
| `--color-accent-bg` | `rgba(232,244,253,0.08)` | — | Financing chip background | — |
| `--color-success` | `#22C55E` | rgb(34, 197, 94) | "In stoc" badge, availability indicator | 5.9:1 on `--color-surface` |
| `--color-success-bg` | `rgba(34,197,94,0.10)` | — | Success badge background | — |
| `--color-error` | `#EF4444` | rgb(239, 68, 68) | Error states, validation messages | 4.5:1 on `--color-surface` |
| `--color-error-bg` | `rgba(239,68,68,0.10)` | — | Error input background | — |
| `--color-warning` | `#F59E0B` | rgb(245, 158, 11) | Warning banners, TVA deductibil badge | — |
| `--color-overlay` | `rgba(10,10,12,0.85)` | — | Lightbox backdrop, modal overlay | — |
| `--color-navbar-solid` | `rgba(10,10,12,0.95)` | — | Navbar after scroll (with backdrop-filter) | — |

### 1.3 Color Usage Rules
- **Never** use `--color-primary` as a text color on white — it fails WCAG AA. Use on dark surfaces only.
- **Primary gold on `--color-bg`:** 5.8:1 — passes WCAG AA for large text (18px+) and UI components. Use `--color-primary-light` if smaller text needs the accent color.
- All body text must use `--color-text-primary` or `--color-text-secondary` — never raw `#fff`.
- Surface layering order (bottom to top): `--color-bg` → `--color-surface` → `--color-surface-2` → `--color-surface-3`.

---

## 2. Typography Scale

### 2.1 Font Stack
```scss
--font-heading: 'Syne', sans-serif;
--font-body:    'Inter', sans-serif;
--font-mono:    'JetBrains Mono', monospace;
```

**Google Fonts import (add to `<head>`):**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

**Load only needed weights** to minimize render-blocking. Syne 700/800 for hero, 600 for H2–H3, 500 for H4–H6. Inter 400/500 for body. JetBrains Mono 400/500 for prices and specs.

### 2.2 Type Scale (Desktop → Mobile)

| Token | Element | Font | Size (desktop) | Size (mobile) | Weight | Line-height | Letter-spacing | Color |
|---|---|---|---|---|---|---|---|---|
| `--text-hero` | Hero H1 | Syne | 72px / 4.5rem | 40px / 2.5rem | 800 | 1.05 | -0.03em | `--color-text-primary` |
| `--text-h1` | Section H1 | Syne | 56px / 3.5rem | 36px / 2.25rem | 700 | 1.1 | -0.02em | `--color-text-primary` |
| `--text-h2` | Section heading | Syne | 40px / 2.5rem | 28px / 1.75rem | 700 | 1.15 | -0.015em | `--color-text-primary` |
| `--text-h3` | Card heading | Syne | 28px / 1.75rem | 22px / 1.375rem | 600 | 1.2 | -0.01em | `--color-text-primary` |
| `--text-h4` | Sub-section | Syne | 22px / 1.375rem | 18px / 1.125rem | 600 | 1.25 | -0.005em | `--color-text-primary` |
| `--text-h5` | Label heading | Syne | 18px / 1.125rem | 16px / 1rem | 600 | 1.3 | 0 | `--color-text-secondary` |
| `--text-h6` | Overline | Syne | 12px / 0.75rem | 12px / 0.75rem | 600 | 1.4 | 0.12em | `--color-text-muted` |
| `--text-body-lg` | Lead paragraph | Inter | 18px / 1.125rem | 16px / 1rem | 400 | 1.7 | 0 | `--color-text-primary` |
| `--text-body` | Body text | Inter | 16px / 1rem | 15px / 0.9375rem | 400 | 1.65 | 0 | `--color-text-primary` |
| `--text-body-sm` | Caption, meta | Inter | 14px / 0.875rem | 13px / 0.8125rem | 400 | 1.6 | 0 | `--color-text-muted` |
| `--text-caption` | Micro label | Inter | 12px / 0.75rem | 12px / 0.75rem | 500 | 1.5 | 0.04em | `--color-text-muted` |
| `--text-price-lg` | Main price | JetBrains Mono | 36px / 2.25rem | 28px / 1.75rem | 600 | 1.1 | -0.02em | `--color-text-primary` |
| `--text-price` | Card price | JetBrains Mono | 24px / 1.5rem | 22px / 1.375rem | 500 | 1.2 | -0.01em | `--color-text-primary` |
| `--text-price-sm` | Monthly rate | JetBrains Mono | 16px / 1rem | 15px / 0.9375rem | 400 | 1.4 | 0 | `--color-text-muted` |
| `--text-spec` | Spec value | JetBrains Mono | 14px / 0.875rem | 13px / 0.8125rem | 500 | 1.4 | 0 | `--color-text-secondary` |
| `--text-label` | Input labels | Inter | 13px / 0.8125rem | 13px / 0.8125rem | 500 | 1.4 | 0.02em | `--color-text-muted` |
| `--text-btn` | Button text | Inter | 14px / 0.875rem | 14px / 0.875rem | 600 | 1 | 0.04em | — |
| `--text-nav` | Nav links | Inter | 14px / 0.875rem | — | 500 | 1 | 0.02em | `--color-text-secondary` |
| `--text-overline` | Section overline | Syne | 11px / 0.6875rem | 11px / 0.6875rem | 600 | 1 | 0.15em | `--color-primary` |

### 2.3 SCSS Typography Mixins
```scss
// _typography.scss

@mixin text-hero {
  font-family: var(--font-heading);
  font-size: clamp(40px, 6vw, 72px);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: var(--color-text-primary);
}

@mixin text-h1 {
  font-family: var(--font-heading);
  font-size: clamp(36px, 4.5vw, 56px);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

@mixin text-h2 {
  font-family: var(--font-heading);
  font-size: clamp(28px, 3.5vw, 40px);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.015em;
}

@mixin text-price {
  font-family: var(--font-mono);
  font-weight: 500;
  letter-spacing: -0.01em;
}

@mixin overline {
  font-family: var(--font-heading);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--color-primary);
}
```

---

## 3. Spacing Scale

**Base unit: 4px.** All spacing values are multiples of 4px. This aligns with the 8-point grid at 2x intervals and allows granular 4px steps when needed.

| Token | Value | Pixels | Common Use |
|---|---|---|---|
| `--space-1` | 0.25rem | 4px | Icon gap, tight badge padding |
| `--space-2` | 0.5rem | 8px | Icon-to-text gap, small internal padding |
| `--space-3` | 0.75rem | 12px | Button vertical padding (sm), tag padding |
| `--space-4` | 1rem | 16px | Default element padding, card gap |
| `--space-5` | 1.25rem | 20px | Input padding, list item gap |
| `--space-6` | 1.5rem | 24px | Card padding, form field gap |
| `--space-8` | 2rem | 32px | Section inner gap, group padding |
| `--space-10` | 2.5rem | 40px | Card grid gap, sub-section margin |
| `--space-12` | 3rem | 48px | Section vertical padding (mobile) |
| `--space-16` | 4rem | 64px | Section padding (tablet) |
| `--space-20` | 5rem | 80px | Section padding (desktop) |
| `--space-24` | 6rem | 96px | Hero vertical padding |
| `--space-32` | 8rem | 128px | Between major page sections |
| `--space-container` | min(90vw, 1280px) | — | Max container width |
| `--space-container-pad` | clamp(16px, 5vw, 80px) | — | Container horizontal padding |

### Section Vertical Rhythm
```scss
// Standard section wrapper
.section {
  padding-block: clamp(var(--space-12), 8vw, var(--space-32));
}

// Tight section (e.g., brand carousel)
.section--tight {
  padding-block: clamp(var(--space-8), 4vw, var(--space-16));
}

// Hero override
.hero {
  min-height: 100svh;
  padding-block: clamp(var(--space-24), 10vw, 160px);
}
```

---

## 4. Shadow Tokens

All shadows use a warm-tinted dark, consistent with the gold/dark aesthetic. Never pure black shadows.

| Token | Value | Use |
|---|---|---|
| `--shadow-xs` | `0 1px 3px rgba(0,0,0,0.4)` | Tooltip, small badge |
| `--shadow-sm` | `0 2px 8px rgba(0,0,0,0.5)` | Dropdown, select popup |
| `--shadow-md` | `0 4px 20px rgba(0,0,0,0.6)` | Cards (default state) |
| `--shadow-lg` | `0 8px 40px rgba(0,0,0,0.7)` | Modal, lightbox |
| `--shadow-xl` | `0 16px 64px rgba(0,0,0,0.8)` | Full-screen overlays |
| `--shadow-gold-sm` | `0 0 0 1px rgba(200,169,90,0.3), 0 4px 20px rgba(200,169,90,0.08)` | Car card on hover |
| `--shadow-gold-md` | `0 0 0 1px rgba(200,169,90,0.5), 0 8px 32px rgba(200,169,90,0.15)` | Active filter chip, focused input |
| `--shadow-gold-glow` | `0 0 40px rgba(200,169,90,0.20)` | Hero CTA button hover |
| `--shadow-inner` | `inset 0 1px 3px rgba(0,0,0,0.5)` | Pressed button state, inset input |

---

## 5. Border Radius Tokens

| Token | Value | Use |
|---|---|---|
| `--radius-xs` | 2px | Badge corner clipping |
| `--radius-sm` | 4px | Chips, tags, small inputs |
| `--radius-md` | 8px | Buttons, inputs (default) |
| `--radius-lg` | 12px | Cards, panels |
| `--radius-xl` | 16px | Large modals, filter sidebar |
| `--radius-2xl` | 24px | Gallery overlay, lightbox |
| `--radius-full` | 9999px | Pills, avatar, toggle |

---

## 6. Animation Timing Tokens

### 6.1 Duration Tokens
| Token | Value | Use |
|---|---|---|
| `--dur-instant` | 80ms | State change feedback (button press) |
| `--dur-fast` | 150ms | Hover transitions, icon swaps |
| `--dur-normal` | 250ms | Most UI transitions (dropdowns, chips) |
| `--dur-medium` | 400ms | Filter panel expand/collapse |
| `--dur-slow` | 600ms | Card stagger animations |
| `--dur-page` | 300ms | Route enter/exit fade |
| `--dur-hero` | 800ms | Hero text reveal |
| `--dur-lightbox` | 350ms | Gallery lightbox open/close |

### 6.2 Easing Tokens
| Token | Value | Use |
|---|---|---|
| `--ease-linear` | `linear` | Progress bars |
| `--ease-out` | `cubic-bezier(0.25, 0, 0.25, 1)` | Elements entering the view |
| `--ease-in` | `cubic-bezier(0.75, 0, 1, 1)` | Elements leaving the view |
| `--ease-inout` | `cubic-bezier(0.45, 0, 0.55, 1)` | Balanced transitions |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Card hover lift, modal pop-in |
| `--ease-expo-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Hero reveals, page transitions |

### 6.3 GSAP Presets Reference
```typescript
// motion.service.ts — global GSAP defaults
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

// Respect prefers-reduced-motion
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReduced) {
  gsap.globalTimeline.timeScale(1000); // Effectively instant
}

// Standard card stagger
export const cardStaggerPreset = {
  from: { opacity: 0, y: 40 },
  to: {
    opacity: 1,
    y: 0,
    duration: 0.6,
    ease: 'power2.out',
    stagger: 0.08,
  },
};

// Hero word split reveal
export const heroRevealPreset = {
  from: { opacity: 0, y: '110%', rotationX: -30 },
  duration: 0.8,
  ease: 'power2.out',
  stagger: 0.04,
};

// Page transition (router)
export const pageEnterPreset = {
  from: { opacity: 0, y: 12 },
  to: { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' },
};

export const pageExitPreset = {
  to: { opacity: 0, y: -8, duration: 0.2, ease: 'power2.in' },
};
```

### 6.4 Lenis Configuration
```typescript
// In motion.service.ts
import Lenis from 'lenis';

export function initLenis(): Lenis {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.8,
    touchMultiplier: 1.5,
    infinite: false,
  });

  function raf(time: number) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);
  return lenis;
}
```

### 6.5 Navbar Scroll Behavior
```typescript
// navbar.component.ts
scrolled = false;

ngAfterViewInit() {
  fromEvent(window, 'scroll')
    .pipe(
      map(() => window.scrollY > 80),
      distinctUntilChanged(),
      takeUntilDestroyed(this.destroyRef),
    )
    .subscribe(scrolled => this.scrolled = scrolled);
}
```
```scss
// navbar.component.scss
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  z-index: var(--z-navbar);
  padding: 20px var(--space-container-pad);
  transition: background var(--dur-normal) var(--ease-out),
              padding var(--dur-normal) var(--ease-out),
              backdrop-filter var(--dur-normal) var(--ease-out);

  &.scrolled {
    background: var(--color-navbar-solid);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    padding: 12px var(--space-container-pad);
    border-bottom: 1px solid var(--color-border);
  }
}
```

---

## 7. Breakpoints

| Name | Min-width | Target devices | Container max-width |
|---|---|---|---|
| `xs` | 375px | Small phones (iPhone SE) | 100% |
| `sm` | 480px | Large phones | 100% |
| `md` | 768px | Tablets, large phones landscape | 720px |
| `lg` | 1024px | Small laptops, iPad Pro | 960px |
| `xl` | 1280px | Desktop | 1200px |
| `2xl` | 1440px | Wide desktop | 1280px |
| `3xl` | 1920px | Large monitors | 1440px |

### SCSS Mixin
```scss
// _breakpoints.scss
$breakpoints: (
  xs:  375px,
  sm:  480px,
  md:  768px,
  lg:  1024px,
  xl:  1280px,
  2xl: 1440px,
  3xl: 1920px,
);

@mixin bp($name) {
  @media (min-width: map-get($breakpoints, $name)) {
    @content;
  }
}

// Usage:
// .hero { font-size: 40px; @include bp(xl) { font-size: 72px; } }
```

**Mobile-first always.** Write base styles for 375px, then layer up with `@include bp(md)`, `@include bp(xl)`.

---

## 8. Component Patterns

### 8.1 Buttons

#### Primary Button (Gold Fill)
```scss
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 12px 28px;
  background: var(--color-primary);
  color: #0A0A0C;                  // Dark text on gold for contrast
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: background var(--dur-fast) var(--ease-out),
              box-shadow var(--dur-fast) var(--ease-out),
              transform var(--dur-fast) var(--ease-spring);

  &:hover {
    background: var(--color-primary-light);
    box-shadow: var(--shadow-gold-glow);
    transform: translateY(-1px);
  }

  &:active {
    background: var(--color-primary-dark);
    transform: translateY(0);
    box-shadow: var(--shadow-inner);
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 3px;
  }
}
```

#### Outline Button (Gold Border)
```scss
.btn-outline {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 11px 27px;              // 1px less for border
  background: transparent;
  color: var(--color-primary);
  border: 1px solid var(--color-primary);
  border-radius: var(--radius-md);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all var(--dur-fast) var(--ease-out);

  &:hover {
    background: var(--color-primary);
    color: #0A0A0C;
    box-shadow: var(--shadow-gold-glow);
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 3px;
  }
}
```

#### Ghost Button (Text only)
```scss
.btn-ghost {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 8px 12px;
  background: transparent;
  color: var(--color-text-muted);
  border: none;
  border-radius: var(--radius-sm);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: color var(--dur-fast), background var(--dur-fast);

  &:hover {
    color: var(--color-text-primary);
    background: var(--color-surface-2);
  }
}
```

#### Button Sizes
```scss
.btn--sm { padding: 8px 20px; font-size: 13px; }
.btn--md { padding: 12px 28px; font-size: 14px; }   // default
.btn--lg { padding: 16px 36px; font-size: 15px; }
.btn--xl { padding: 18px 44px; font-size: 16px; }   // hero CTA
```

### 8.2 Inputs & Form Fields

```scss
.input-field {
  width: 100%;
  padding: 12px 16px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
  font-family: var(--font-body);
  font-size: 15px;
  transition: border-color var(--dur-fast) var(--ease-out),
              box-shadow var(--dur-fast) var(--ease-out);

  &::placeholder { color: var(--color-text-disabled); }

  &:hover {
    border-color: var(--color-border-strong);
  }

  &:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: var(--shadow-gold-md);
    background: var(--color-surface-2);
  }

  &.error {
    border-color: var(--color-error);
    background: var(--color-error-bg);
  }
}

.input-label {
  display: block;
  margin-bottom: var(--space-2);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: var(--color-text-muted);
  text-transform: uppercase;
}

.input-error-msg {
  margin-top: var(--space-1);
  font-size: 12px;
  color: var(--color-error);
}

// Select dropdown
select.input-field {
  appearance: none;
  background-image: url("data:image/svg+xml,..."); // chevron-down icon
  background-repeat: no-repeat;
  background-position: right 14px center;
  padding-right: 40px;
  cursor: pointer;
}
```

### 8.3 Car Card Component

```scss
// car-card.component.scss
.car-card {
  position: relative;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  transition: transform var(--dur-normal) var(--ease-spring),
              border-color var(--dur-normal) var(--ease-out),
              box-shadow var(--dur-normal) var(--ease-out);

  &:hover {
    transform: translateY(-4px);
    border-color: rgba(200, 169, 90, 0.4);
    box-shadow: var(--shadow-gold-sm);
  }

  // Cover image container
  &__image-wrap {
    position: relative;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background: var(--color-surface-2);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform var(--dur-slow) var(--ease-out);
    }
  }

  &:hover &__image-wrap img {
    transform: scale(1.04);
  }

  // Brand badge — top-left overlay
  &__brand-badge {
    position: absolute;
    top: 12px;
    left: 12px;
    padding: 4px 10px;
    background: var(--color-primary);
    color: #0A0A0C;
    font-family: var(--font-heading);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    border-radius: var(--radius-sm);
    z-index: 2;
  }

  // Body section
  &__body {
    padding: var(--space-4) var(--space-5);
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  // Model name
  &__title {
    font-family: var(--font-heading);
    font-size: 18px;
    font-weight: 600;
    color: var(--color-text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  // Price row
  &__price-row {
    display: flex;
    align-items: baseline;
    gap: var(--space-3);
  }

  &__price {
    font-family: var(--font-mono);
    font-size: 22px;
    font-weight: 500;
    color: var(--color-text-primary);
    letter-spacing: -0.01em;
  }

  &__monthly {
    font-family: var(--font-mono);
    font-size: 13px;
    color: var(--color-text-muted);
  }

  // Spec row — transmission, fuel, km, year
  &__specs {
    display: flex;
    gap: var(--space-4);
    flex-wrap: wrap;
  }

  &__spec-item {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 13px;
    color: var(--color-text-muted);

    lucide-icon, svg {
      width: 14px;
      height: 14px;
      flex-shrink: 0;
      color: var(--color-text-disabled);
    }
  }

  // CTA footer
  &__footer {
    padding: var(--space-3) var(--space-5) var(--space-4);
    border-top: 1px solid var(--color-border);
    display: flex;
    justify-content: flex-end;
  }

  // Gold glow on hover — pseudo-element
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: var(--radius-lg);
    opacity: 0;
    box-shadow: inset 0 0 0 1px rgba(200, 169, 90, 0.4);
    transition: opacity var(--dur-normal) var(--ease-out);
    pointer-events: none;
  }

  &:hover::after {
    opacity: 1;
  }
}
```

**Angular Component Structure:**
```typescript
// car-card.component.ts
@Component({
  selector: 'app-car-card',
  templateUrl: './car-card.component.html',
  styleUrls: ['./car-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CarCardComponent {
  @Input({ required: true }) car!: Car;
  @Input() loading = false;         // skeleton state

  formatPrice(price: number, currency: string): string {
    return new Intl.NumberFormat('ro-RO', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(price);
  }
}
```

**Template structure:**
```html
<!-- car-card.component.html -->
<article class="car-card" [attr.aria-label]="car.brand + ' ' + car.model">
  <a [routerLink]="['/auto-stoc', car.slug]" class="car-card__image-wrap">
    <img [ngSrc]="coverImageUrl" [alt]="car.brand + ' ' + car.model"
         width="400" height="225" priority="false" loading="lazy">
    <span class="car-card__brand-badge">{{ car.brand }}</span>
  </a>

  <div class="car-card__body">
    <h3 class="car-card__title">{{ car.model }}</h3>

    <div class="car-card__price-row">
      <span class="car-card__price">{{ formatPrice(car.price, car.currency) }}</span>
      <span class="car-card__monthly" *ngIf="car.monthlyRate">
        ~{{ formatPrice(car.monthlyRate, 'EUR') }}/lună
      </span>
    </div>

    <div class="car-card__specs">
      <span class="car-card__spec-item">
        <lucide-icon name="gauge" />{{ car.km | number:'1.0-0' }} km
      </span>
      <span class="car-card__spec-item">
        <lucide-icon name="calendar" />{{ car.year }}
      </span>
      <span class="car-card__spec-item">
        <lucide-icon name="fuel" />{{ car.fuelType }}
      </span>
      <span class="car-card__spec-item">
        <lucide-icon name="settings-2" />{{ car.transmission }}
      </span>
    </div>
  </div>

  <div class="car-card__footer">
    <a [routerLink]="['/auto-stoc', car.slug]" class="btn-outline btn--sm">
      Detalii
    </a>
  </div>
</article>
```

### 8.4 Badges & Chips

```scss
// Status badge
.badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border-radius: var(--radius-full);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;

  &--success {
    background: var(--color-success-bg);
    color: var(--color-success);
    border: 1px solid rgba(34, 197, 94, 0.2);
  }

  &--gold {
    background: var(--color-primary-alpha-10);
    color: var(--color-primary);
    border: 1px solid rgba(200, 169, 90, 0.2);
  }

  &--accent {
    background: var(--color-accent-bg);
    color: var(--color-accent);
    border: 1px solid rgba(232, 244, 253, 0.15);
  }

  &--error {
    background: var(--color-error-bg);
    color: var(--color-error);
    border: 1px solid rgba(239, 68, 68, 0.2);
  }
}

// Filter chip
.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-muted);
  cursor: pointer;
  transition: all var(--dur-fast) var(--ease-out);
  user-select: none;

  &:hover {
    border-color: var(--color-border-strong);
    color: var(--color-text-primary);
  }

  &.active {
    background: var(--color-primary-alpha-20);
    border-color: var(--color-primary);
    color: var(--color-primary);
    box-shadow: var(--shadow-gold-md);
  }
}
```

### 8.5 Section Overline + Heading Pattern

Used consistently before every major page section.
```html
<div class="section-header">
  <span class="overline">De ce noi</span>
  <h2 class="section-title">De ce să ne alegi pe noi?</h2>
  <p class="section-subtitle">Peste 10 ani de experiență în piața auto din Cluj.</p>
</div>
```
```scss
.section-header {
  text-align: center;
  max-width: 600px;
  margin: 0 auto var(--space-12);
}
.overline { @include overline; display: block; margin-bottom: var(--space-3); }
.section-title { @include text-h2; margin-bottom: var(--space-4); }
.section-subtitle { font-size: 17px; color: var(--color-text-muted); line-height: 1.65; }
```

### 8.6 Skeleton Loader

```scss
.skeleton {
  background: linear-gradient(
    90deg,
    var(--color-surface) 0%,
    var(--color-surface-2) 50%,
    var(--color-surface) 100%
  );
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.5s ease-in-out infinite;
  border-radius: var(--radius-sm);
}

@keyframes skeleton-shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

// Respect reduced motion
@media (prefers-reduced-motion: reduce) {
  .skeleton { animation: none; background: var(--color-surface-2); }
}
```

### 8.7 Divider

```scss
.divider {
  height: 1px;
  background: var(--color-border);
  margin-block: var(--space-8);

  &--gold {
    background: linear-gradient(
      90deg,
      transparent 0%,
      var(--color-primary) 50%,
      transparent 100%
    );
    height: 1px;
    opacity: 0.3;
  }
}
```

---

## 9. Icon System

**Library:** Lucide Angular (`lucide-angular`)

### 9.1 Installation
```bash
npm install lucide-angular
```
```typescript
// In app.config.ts (standalone)
import { LucideAngularModule, Car, Gauge, Fuel, Calendar, Settings2, Phone, Mail, MapPin, ChevronDown, ChevronRight, X, Check, Upload, Trash2, Edit, Eye, ArrowRight } from 'lucide-angular';

providers: [
  importProvidersFrom(
    LucideAngularModule.pick({ Car, Gauge, Fuel, Calendar, Settings2, Phone, Mail, MapPin, ChevronDown, ChevronRight, X, Check, Upload, Trash2, Edit, Eye, ArrowRight })
  )
]
```

### 9.2 Icon Size Tokens
```scss
--icon-xs:  12px;
--icon-sm:  14px;
--icon-md:  16px;  // default
--icon-lg:  20px;
--icon-xl:  24px;
--icon-2xl: 32px;
```

### 9.3 Usage in Templates
```html
<!-- Default size (16px) -->
<lucide-icon name="car" [size]="16" />

<!-- Colored icon -->
<lucide-icon name="gauge" [size]="14" class="icon-muted" />
```
```scss
.icon-muted { color: var(--color-text-muted); }
.icon-primary { color: var(--color-primary); }
.icon-success { color: var(--color-success); }
.icon-error { color: var(--color-error); }
```

### 9.4 Icon Reference Map

| Purpose | Icon name | Size | Color |
|---|---|---|---|
| KM / Odometer | `gauge` | 14px | `--color-text-muted` |
| Fuel type | `fuel` | 14px | `--color-text-muted` |
| Year | `calendar` | 14px | `--color-text-muted` |
| Transmission | `settings-2` | 14px | `--color-text-muted` |
| Horsepower | `zap` | 14px | `--color-primary` |
| Engine | `wrench` | 14px | `--color-text-muted` |
| Phone | `phone` | 20px | `--color-primary` |
| Email | `mail` | 20px | `--color-primary` |
| Location | `map-pin` | 20px | `--color-primary` |
| Car listing | `car` | 24px | `--color-primary` |
| Close / X | `x` | 20px | `--color-text-muted` |
| Check | `check` | 16px | `--color-success` |
| Arrow right | `arrow-right` | 16px | `--color-primary` |
| Upload | `upload-cloud` | 24px | `--color-text-muted` |
| Edit | `pencil` | 16px | `--color-text-muted` |
| Delete | `trash-2` | 16px | `--color-error` |
| View | `eye` | 16px | `--color-text-muted` |
| Dashboard | `layout-dashboard` | 20px | `--color-text-secondary` |
| Menu | `menu` | 24px | `--color-text-primary` |
| Chevron | `chevron-down` | 16px | `--color-text-muted` |
| Financing | `credit-card` | 20px | `--color-accent` |

---

## 10. Image Handling

### 10.1 Aspect Ratios
| Context | Ratio | Notes |
|---|---|---|
| Car card cover | 16:9 | All listing cards standardized |
| Car detail hero | 16:9 | Main gallery first image |
| Car gallery thumbs | 4:3 | Thumbnail grid below main image |
| Brand logo | 3:1 | Fixed height 40px, auto width |
| Hero background | 21:9 | Subtle overlay, not critical |

### 10.2 Format & Optimization
- All car images served as **WebP** (converted by NestJS `sharp` on upload).
- Max upload size: **5MB raw**. After conversion: target **< 800KB per image**.
- Thumbnail sizes generated server-side: `800w`, `1200w`, `1600w`.
- Use `srcset` with Angular `NgOptimizedImage` directive.

```html
<!-- Angular NgOptimizedImage -->
<img ngSrc="/uploads/cars/bmw-x6-m/cover.webp"
     [width]="800" [height]="450"
     sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
     alt="BMW X6 M — 2020 — 144,336 km"
     loading="lazy">
```

### 10.3 Lazy Loading Strategy
- **LCP images** (hero, first car card visible above fold): `loading="eager"` + `fetchpriority="high"`
- **Below-fold images**: `loading="lazy"` (default)
- Gallery images: Load first 3 eagerly, rest lazily with IntersectionObserver.

### 10.4 Placeholder / Skeleton
```html
<!-- While image loads, show skeleton -->
<div class="car-card__image-wrap">
  <div class="skeleton" style="position:absolute;inset:0" *ngIf="!imageLoaded"></div>
  <img (load)="imageLoaded = true" [class.opacity-0]="!imageLoaded" ... >
</div>
```

### 10.5 Alt Text Convention
Pattern: `{Brand} {Model} — {Year} — {KM} km`  
Example: `BMW X6 M — 2020 — 144,336 km`

---

## 11. SCSS Token Files

### File Structure
```
frontend/src/styles/
├── tokens/
│   ├── _colors.scss         ← All color custom properties
│   ├── _typography.scss     ← Font stacks, scale mixins
│   ├── _spacing.scss        ← Space scale + container tokens
│   ├── _shadows.scss        ← Shadow tokens
│   ├── _radius.scss         ← Border radius tokens
│   ├── _animation.scss      ← Duration + easing tokens
│   ├── _breakpoints.scss    ← Breakpoint map + bp() mixin
│   └── _z-index.scss        ← Z-index scale
├── components/
│   ├── _buttons.scss
│   ├── _inputs.scss
│   ├── _cards.scss
│   ├── _badges.scss
│   └── _skeleton.scss
├── layout/
│   ├── _navbar.scss
│   ├── _footer.scss
│   └── _grid.scss
└── styles.scss              ← Main entry — imports all tokens + Google Fonts
```

### `styles.scss` (main entry)
```scss
// Google Fonts
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');

// Design tokens
@use 'tokens/colors';
@use 'tokens/typography';
@use 'tokens/spacing';
@use 'tokens/shadows';
@use 'tokens/radius';
@use 'tokens/animation';
@use 'tokens/breakpoints';
@use 'tokens/z-index';

// Global reset + base
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html {
  font-size: 16px;
  scroll-behavior: auto; // Let Lenis handle this
  -webkit-text-size-adjust: 100%;
}

body {
  font-family: var(--font-body);
  font-size: var(--text-body);
  color: var(--color-text-primary);
  background: var(--color-bg);
  line-height: 1.65;
  overflow-x: hidden;
}

a { color: inherit; text-decoration: none; }
img, video { display: block; max-width: 100%; }
button { font-family: inherit; cursor: pointer; }
input, textarea, select { font-family: inherit; }
```

### `_colors.scss`
```scss
:root {
  // Primary
  --color-primary:           #C8A95A;
  --color-primary-dark:      #A8893A;
  --color-primary-light:     #DEC87A;
  --color-primary-alpha-10:  rgba(200, 169, 90, 0.10);
  --color-primary-alpha-20:  rgba(200, 169, 90, 0.20);

  // Backgrounds
  --color-bg:        #0A0A0C;
  --color-surface:   #141418;
  --color-surface-2: #1E1E24;
  --color-surface-3: #262630;

  // Borders
  --color-border:        #2A2A32;
  --color-border-strong: #3A3A46;

  // Text
  --color-text-primary:   #F5F5F7;
  --color-text-secondary: #C4C4CC;
  --color-text-muted:     #8E8E9A;
  --color-text-disabled:  #4A4A56;

  // Semantic
  --color-accent:      #E8F4FD;
  --color-accent-bg:   rgba(232, 244, 253, 0.08);
  --color-success:     #22C55E;
  --color-success-bg:  rgba(34, 197, 94, 0.10);
  --color-error:       #EF4444;
  --color-error-bg:    rgba(239, 68, 68, 0.10);
  --color-warning:     #F59E0B;

  // Overlays
  --color-overlay:       rgba(10, 10, 12, 0.85);
  --color-navbar-solid:  rgba(10, 10, 12, 0.95);
}
```

### `_z-index.scss`
(See section 12 below for the full scale.)

---

## 12. Z-Index Scale

| Token | Value | Element |
|---|---|---|
| `--z-base` | 0 | Default stacking context |
| `--z-raised` | 10 | Floating labels, card overlays |
| `--z-dropdown` | 100 | Filter dropdowns, select menus |
| `--z-sticky` | 200 | Sticky filter sidebar |
| `--z-navbar` | 500 | Navbar (always visible) |
| `--z-lightbox` | 800 | Image gallery lightbox |
| `--z-modal` | 900 | Dialog modals, confirm |
| `--z-toast` | 950 | Notification toasts |
| `--z-tooltip` | 1000 | Tooltips (topmost) |

```scss
// _z-index.scss
:root {
  --z-base:     0;
  --z-raised:   10;
  --z-dropdown: 100;
  --z-sticky:   200;
  --z-navbar:   500;
  --z-lightbox: 800;
  --z-modal:    900;
  --z-toast:    950;
  --z-tooltip:  1000;
}
```

---

## 13. Grid System

### Page Container
```scss
.container {
  width: 100%;
  max-width: var(--space-container);
  margin-inline: auto;
  padding-inline: var(--space-container-pad);
}
```

### Car Grid
```scss
.car-grid {
  display: grid;
  grid-template-columns: 1fr;          // mobile: 1 col
  gap: var(--space-6);

  @include bp(md) {
    grid-template-columns: repeat(2, 1fr);   // tablet: 2 col
    gap: var(--space-8);
  }

  @include bp(xl) {
    grid-template-columns: repeat(3, 1fr);   // desktop: 3 col
  }

  @include bp(2xl) {
    grid-template-columns: repeat(4, 1fr);   // wide: 4 col (listings page)
  }
}
```

### Feature Cards Grid (Why Us section)
```scss
.features-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);

  @include bp(sm) { grid-template-columns: repeat(2, 1fr); }
  @include bp(lg) { grid-template-columns: repeat(4, 1fr); }
}
```

### Sidebar + Content Layout (Cars page)
```scss
.cars-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);

  @include bp(lg) {
    grid-template-columns: 280px 1fr;
  }
}
```

---

## 14. Accessibility

### 14.1 Focus Management
Every interactive element must have a visible focus style. Never `outline: none` without a replacement.

```scss
// Global focus style (add to styles.scss)
:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
  border-radius: var(--radius-xs);
}

// Remove outline for mouse users only
:focus:not(:focus-visible) {
  outline: none;
}
```

### 14.2 Motion Safety
```scss
// All transition/animation blocks must check this
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

In `motion.service.ts`:
```typescript
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReduced) {
  gsap.globalTimeline.timeScale(1000);
  // Do not init Lenis — allow native scroll
}
```

### 14.3 ARIA Patterns
- Car cards: `<article>` with `aria-label="{brand} {model}"`
- Lightbox: `role="dialog"`, `aria-modal="true"`, `aria-label="Galerie foto {brand} {model}"`
- Filter panel: `role="search"`, `aria-label="Filtrează mașini"`
- Nav toggle: `aria-expanded`, `aria-controls="main-nav"`
- Loading state: `aria-busy="true"` on the grid container

### 14.4 Color Contrast Checklist
| Foreground | Background | Ratio | Pass AA |
|---|---|---|---|
| `--color-text-primary` on `--color-bg` | `#F5F5F7` on `#0A0A0C` | 18.1:1 | AA/AAA |
| `--color-primary` on `--color-bg` | `#C8A95A` on `#0A0A0C` | 5.8:1 | AA (large text, UI) |
| `#0A0A0C` on `--color-primary` | Dark on gold (button text) | 5.8:1 | AA |
| `--color-text-muted` on `--color-bg` | `#8E8E9A` on `#0A0A0C` | 5.1:1 | AA |
| `--color-success` on `--color-surface` | `#22C55E` on `#141418` | 5.9:1 | AA |

---

*Design System v1.0 — NextCar Cluj — 2026-05-16*  
*Next review: after Phase 3 frontend implementation*

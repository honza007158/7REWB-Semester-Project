---
name: ExchangeHub
description: A field guide that makes the Erasmus+ exchange journey clear and actionable.
colors:
  field-ink: "#08090c"
  field-panel: "#111216"
  field-raised: "#14151a"
  field-paper: "#f3f3f4"
  field-muted: "#a4a5ad"
  field-rule: "#ffffff20"
  field-faint: "#777982"
  ember-vermilion: "#ff6548"
  ember-apricot: "#ffad52"
  ember-berry: "#d74691"
typography:
  display:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "clamp(2.8rem, 6vw, 5rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Barlow, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Barlow, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 600
rounded:
  sm: "0.4rem"
  md: "0.5rem"
  lg: "0.65rem"
  xl: "0.75rem"
spacing:
  sm: "0.65rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
components:
  button-primary:
    textColor: "{colors.field-ink}"
    rounded: "{rounded.md}"
    padding: "1rem 1.2rem"
  input:
    backgroundColor: "{colors.field-panel}"
    textColor: "{colors.field-paper}"
    rounded: "{rounded.sm}"
---

# Design System: ExchangeHub

## Overview

**Creative North Star: "The Exchange Field Manual"**

ExchangeHub should feel like a practical guide for a consequential journey, not a generic university brochure. A dark editorial canvas, concise chapter labels, fine rules, and orderly numbers make the path from programme discovery to application legible. Barlow Condensed gives headings a purposeful, signposted voice; Barlow keeps longer reading and form tasks calm.

The Emberglass accent is a deliberate route marker: its warm vermilion-to-apricot-to-berry sweep signals the primary action and a few moments of navigation emphasis. It sits against quiet, near-black surfaces so the action reads clearly without turning every page into a gradient display. Keep information, data, and body text on solid surfaces.

**Key Characteristics:**
- Editorial field-guide hierarchy with numbered navigation.
- Dark, layered surfaces and fine, low-contrast rules.
- Emberglass reserved for primary actions and selective route markers.
- Clear, compact content with responsive stacking and visible keyboard focus.

## Colors

Near-black and cool-neutral surfaces carry the content; Emberglass supplies the single expressive accent family. The gradient authority is `linear-gradient(132deg, #ff6548 0%, #ffad52 48%, #d74691 100%)`, sourced exclusively from `ONLY READ FROM THIS\nice-gradient-options.html`.

### Primary
- **Ember Vermilion**: The leading Emberglass stop; use for selected controls and solid accent details.
- **Ember Apricot**: The brightest Emberglass stop; use for links, labels, focus outlines, and legible accent details on dark surfaces.
- **Ember Berry**: The final Emberglass stop; keep it within the accent gradient rather than using it as a new independent accent system.
- **Emberglass**: Use the exact gradient above for primary calls to action and restrained route markers, never for small text.

### Neutral
- **Field Ink**: The page canvas and darkest structural surface.
- **Field Panel**: The default surface for cards, forms, dialogs, and accordion content.
- **Field Raised**: A subtle step above the panel for active or emphasized component states.
- **Field Paper**: Primary text and high-contrast content on dark surfaces.
- **Field Muted**: Supporting copy and secondary information.
- **Field Rule**: Fine separators and component borders.
- **Field Faint**: Quiet counters and breadcrumb separators; do not use for essential body copy.

**The Single Accent Family Rule.** Keep Emberglass as the only expressive accent family. Do not introduce unrelated bright colors for decoration or status styling.

## Typography

**Display Font:** Barlow Condensed (with sans-serif fallback)  
**Body Font:** Barlow (with sans-serif fallback)  
**Label/Mono Font:** Barlow with tabular numerals where numeric alignment matters.

**Character:** The condensed display face makes headings feel like chapter titles; the open, neutral body face supports scanning and longer reading without competing for attention.

### Hierarchy
- **Display** (700, `clamp(2.8rem, 6vw, 5rem)`, 1.02 line-height): Main page headings. Homepage carousel headlines may grow to `clamp(3.2rem, 6.6vw, 6rem)`.
- **Headline** (700, `clamp(2rem, 3.4vw, 3rem)`, 1.02 line-height): Major section headings.
- **Title** (700, `clamp(1.5rem, 2.5vw, 2rem)`): Card, dialog, and component titles.
- **Body** (400, `1.05rem`, 1.6 line-height): Reading copy, labels, and instructions; paragraphs and list items are kept to about 72ch.
- **Label** (600, `0.85-0.9rem`): Navigation, table headings, and compact metadata; use uppercase sparingly for table headers.

**The Chapter Heading Rule.** Use Barlow Condensed for headings and keep body copy in Barlow; do not use display typography for long-form text.

## Layout

The site uses a centered content rail capped at 1240px, with generous vertical section spacing and a restrained two-column grid where it helps users compare or choose. The homepage pairs its hero with a route index on wider screens; below Bootstrap's 992px breakpoint, the index stacks beneath the hero. At 768px, section headings and welcome content become single-column; at 576px, page gutters tighten and programme rows reflow. Keep reading measure near 68-72ch and avoid horizontal overflow.

## Elevation & Depth

Depth is primarily tonal, not shadow-driven: separate the ink canvas, panel, and raised surfaces with subtle luminance shifts and hairline borders. A soft shadow appears only on hover for the primary route action; it is a response to interaction, not a default card treatment.

**The Flat-at-Rest Rule.** Keep cards and panels visually quiet at rest. Reserve lift and shadow for a clear interactive response.

## Shapes

Use gently rounded corners, not pill-shaped containers: buttons and fields use 0.4rem, route actions 0.5rem, cards 0.65rem, and the homepage hero 0.75rem. Thin borders define panels and section divisions; avoid heavy outlines. Keep the hero's nested inner frame and the rounded carousel slides as a distinctive, restrained container detail.

## Components

### Buttons
- **Shape:** Compact, gently rounded corners (0.4rem); the homepage route action uses a slightly softer 0.5rem radius.
- **Primary:** Emberglass gradient, Field Ink text, and confident semibold weight; the route action uses roomy 1rem by 1.2rem padding.
- **Hover / Focus:** Lift primary route actions slightly on hover. Use a visible 2px Ember Apricot focus outline with a 3px offset for keyboard users.
- **Secondary / Ghost:** Dark raised surface or transparent background with a quiet border; hover shifts the border toward Ember Apricot without adding a competing accent.
- **Motion:** Short, restrained state transitions; reduce motion when the system preference requests it.

### Cards / Containers
- **Corner Style:** Soft corners (0.65rem).
- **Background:** Field Panel against Field Ink, with Field Rule borders.
- **Shadow Strategy:** Flat at rest; see Elevation & Depth.
- **Internal Padding:** Bootstrap spacing, commonly 1-2rem depending on content.

### Inputs / Fields
- **Style:** Field Panel fill, Field Paper text, muted placeholder, and a quiet light border; compactly rounded (0.4rem).
- **Focus:** Ember Apricot border and a restrained translucent focus ring.
- **Error / Disabled:** Keep validation feedback distinct and readable; disabled controls use a muted dark surface and muted text.

### Navigation
- **Style:** A compact dark rail with a bottom rule and Barlow branding. Links carry two-digit chapter numbers; the current or hovered route gets a short Emberglass underline.
- **Mobile:** Let the existing Bootstrap navigation collapse, with full-width, touch-friendly link rows.

### Tabs
- **Style:** Quiet outlined tabs with a Field Panel active state and a clear Ember Apricot focus ring.
- **Mobile:** Reflow into two columns; reduce the content panel padding to 1rem to preserve reading width.

### Field Guide Index
The homepage route index is the signature navigation pattern: numbered links make the existing programme, partner, and application steps feel sequential. Keep its rows separated by fine rules and make the application action the most visually prominent gradient element.

## Do's and Don'ts

### Do:
- **Do** use the exact Emberglass gradient and source it only from `ONLY READ FROM THIS\nice-gradient-options.html`.
- **Do** use solid, contrast-checked surfaces beneath text and data.
- **Do** preserve clear focus indication and respect reduced-motion preferences.
- **Do** use chapter numbers and tabular numerals when they improve scanning.

### Don't:
- **Don't** use the Emberglass gradient for small text or dense data.
- **Don't** introduce unrelated saturated accent families.
- **Don't** add default shadows to every card or panel.
- **Don't** replace the site's existing content or task flows with decorative UI.

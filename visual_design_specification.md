# Ignite The Room: Visual Design & CRO Specification

This document provides a production-ready, comprehensive visual design specification to convert the **Ignite The Room Landing Page Strategy** into a high-converting, premium web page. It is structured to serve as a direct guide for a frontend developer, complete with design tokens, layout parameters, typography details, animations, and component-level guidelines.

---

## 1. Global Design Tokens (Design System)

These variables form the foundation of the visual identity. Implement these using CSS Custom Properties in a root styling file (e.g., `variables.css` or `index.css`).

### Brand Color Palette
```css
:root {
  /* Brand Accents & Action Colors (High-contrast Coral/Crimson) */
  --color-primary: #e11d48;         /* Rose 600 - Main Brand CTA & Accent */
  --color-primary-hover: #be123c;   /* Rose 700 - Hover state for primary actions */
  --color-primary-tint: #ffe4e6;    /* Rose 100 - Soft background alert/badge tint */
  --color-primary-dark: #9f1239;    /* Rose 800 - Deep gradient stops */

  /* Neutral Dark / Slate Palette (Modern, Sleek, Accessible Text/Backgrounds) */
  --color-slate-50: #f8fafc;        /* Slate 50 - Standard light background block */
  --color-slate-100: #f1f5f9;       /* Slate 100 - Border subtle / secondary light backgrounds */
  --color-slate-200: #e2e8f0;       /* Slate 200 - Borders, inactive indicators */
  --color-slate-400: #94a3b8;       /* Slate 400 - Muted metadata text */
  --color-slate-500: #64748b;       /* Slate 500 - Secondary body/meta text */
  --color-slate-600: #475569;       /* Slate 600 - Standard body text */
  --color-slate-700: #334155;       /* Slate 700 - Accent body / subheading text */
  --color-slate-800: #1e293b;       /* Slate 800 - Card backgrounds (Dark Theme) */
  --color-slate-900: #0f172a;       /* Slate 900 - Dark theme background / main headings */
  --color-slate-950: #090d16;       /* Slate 950 - Footer background */

  /* Semantic Colors */
  --color-success: #10b981;         /* Emerald 500 - Guarantees & trust signals */
  --color-success-bg: #d1fae5;      /* Emerald 100 - Guarantee background pills */
  --color-warning: #f59e0b;         /* Amber 500 - Rating stars */
  --color-white: #ffffff;
  
  /* Drop Shadows & Blur */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.08);
  --shadow-xl: 0 20px 25px -5px rgba(15, 23, 42, 0.05), 0 8px 10px -6px rgba(15, 23, 42, 0.05);
  --blur-glass: blur(12px);
}
```

### Typography System
Import Google Fonts: `Outfit` (Headings) and `Inter` (Body & Actions).
*   **Font Heading**: `'Outfit', -apple-system, BlinkMacSystemFont, sans-serif;`
*   **Font Body**: `'Inter', -apple-system, BlinkMacSystemFont, sans-serif;`

| Token Name | Desktop Size | Mobile Size | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--font-h1` | `3.75rem` (60px) | `2.25rem` (36px) | `800` (Extra Bold) | `1.15` | `-0.02em` |
| `--font-h2` | `2.50rem` (40px) | `1.75rem` (28px) | `700` (Bold) | `1.25` | `-0.01em` |
| `--font-h3` | `1.50rem` (24px) | `1.25rem` (20px) | `600` (Semi-Bold) | `1.30` | `0` |
| `--font-body-lg` | `1.25rem` (20px) | `1.125rem` (18px) | `400` (Regular) | `1.60` | `0` |
| `--font-body` | `1.00rem` (16px) | `1.00rem` (16px) | `400` (Regular) | `1.50` | `0` |
| `--font-meta` | `0.875rem` (14px) | `0.875rem` (14px) | `500` (Medium) | `1.40` | `0.02em` |
| `--font-cta` | `1.00rem` (16px) | `1.00rem` (16px) | `600` (Semi-Bold) | `1.00` | `0.01em` |

### Spacing & Containers
*   **Container Width**: `1280px` max-width (`padding-left: 1.5rem; padding-right: 1.5rem; margin: 0 auto;`)
*   **Desktop Section Spacing**: `6rem` (96px) padding top/bottom.
*   **Mobile Section Spacing**: `3.5rem` (56px) padding top/bottom.

---

## 2. Section-by-Section Design Specification

### 1. Navigation (Sticky Banner)
A high-converting sticky header that remains locked to the viewport on scroll. Reduces conversion friction by offering enrollment options at all times.

*   **Layout**: Flexbox row with `justify-content: space-between` and `align-items: center`.
*   **Visual Hierarchy**:
    1.  **Logo**: Left side. High contrast, clear brand identifier.
    2.  **Primary CTA Button**: Right side. Vibrant rose background, solid contrast. Dominates.
    3.  **Nav Links**: Centered, lower weight, low-contrast slate gray.
*   **Typography**:
    *   Logo: `Outfit`, Bold (`700`), `1.25rem` (20px).
    *   Links: `Inter`, Medium (`500`), `0.9375rem` (15px).
    *   CTA Button: `Inter`, Semi-Bold (`600`), `0.875rem` (14px).
*   **Spacing & Dimensions**:
    *   Height: `72px` fixed.
    *   Padding (Desktop): `0px 2rem` | Padding (Mobile): `0px 1rem`.
    *   Nav Link Gap: `2rem` (32px).
*   **Colors**:
    *   Background: `rgba(255, 255, 255, 0.8)` with `backdrop-filter: var(--blur-glass)`.
    *   Border Bottom: `1px solid rgba(226, 232, 240, 0.8)`.
    *   Nav Links: `var(--color-slate-800)` (Hover: `var(--color-primary)`).
    *   CTA Button: Background `var(--color-primary)` (Hover: `var(--color-primary-hover)`), Text `var(--color-white)`.
*   **Animations**:
    *   Link Hovers: Smooth transitions on color changes (`transition: color 0.2s ease-in-out`).
    *   Sticky Reveal: Transition box shadow (`box-shadow: var(--shadow-sm)`) when scroll Y offset is > 50px.
*   **Mobile Behavior**:
    *   Nav Links: Hide completely.
    *   Hamburger Icon: Render on the right of the container. Triggers a full-screen or slide-out overlay menu.
    *   Sticky CTA: Maintain CTA visibility on mobile (slightly smaller width) next to the hamburger button.
*   **Component Breakdown**:
    *   `<header class="sticky-nav">`: Fixed wrapper.
    *   `<div class="nav-container">`: Content box.
    *   `<a class="nav-logo">`: Logo text or graphic.
    *   `<nav class="nav-menu">`: Navigation links wrapper.
    *   `<a class="btn-primary btn-sm">`: Primary CTA action.
    *   `<button class="hamburger-toggle">`: Mobil navigation toggle.

---

### 2. Hero Section
The main entry point designed to deliver benefits, category authority, and remove primary purchasing anxiety.

*   **Layout**: 
    *   **Desktop**: 2-Column CSS Grid (`grid-template-columns: 1.1fr 0.9fr; gap: 4rem; align-items: center;`). Left Column: Value Copy & Actions. Right Column: High-fidelity image of active facilitator with floating glassmorphism UI overlays.
*   **Visual Hierarchy**:
    1.  **Headline**: Large, extra bold Outfit typography.
    2.  **Dual CTAs**: Bold primary Rose button, secondary bordered ghost button.
    3.  **Category Badge**: Small tag positioned above the headline.
    4.  **Guarantee Pill**: Medium-weight green-tinted text placed under the CTA buttons.
*   **Typography**:
    *   Category Badge: `Inter`, Semi-Bold (`600`), `0.875rem` (14px).
    *   Headline: `Outfit`, Extra-Bold (`800`), `3.75rem` (60px), line-height `1.15`.
    *   Subheading: `Inter`, Regular (`400`), `1.25rem` (20px), line-height `1.6`.
    *   CTA Buttons: `Inter`, Semi-Bold (`600`), `1.0rem` (16px).
    *   Guarantee Text: `Inter`, Medium (`500`), `0.875rem` (14px).
*   **Spacing**:
    *   Vertical Padding: `6rem` (96px) top/bottom.
    *   Gap (Badge to Headline): `1rem` (16px).
    *   Gap (Headline to Subhead): `1.25rem` (20px).
    *   Gap (Subhead to CTAs): `2.5rem` (40px).
    *   Gap (CTAs to Guarantee): `1.25rem` (20px).
*   **Colors**:
    *   Background: Radial gradient (`radial-gradient(circle at top right, #fff, var(--color-slate-50), var(--color-slate-100))`).
    *   Category Badge: Background `var(--color-primary-tint)`, text `var(--color-primary)`.
    *   Headline: `var(--color-slate-900)`.
    *   Subheading: `var(--color-slate-600)`.
    *   Primary CTA: Background `var(--color-primary)` (Hover: `var(--color-primary-hover)`), Text `var(--color-white)`.
    *   Secondary CTA: Border `2px solid var(--color-slate-200)`, text `var(--color-slate-700)` (Hover background `var(--color-slate-100)`).
    *   Guarantee Icon & Text: Text `var(--color-success)`.
*   **Animations**:
    *   Entrance: Staggered animation using CSS keyframes:
        ```css
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        ```
        Apply fade-in delay offsets to badge (0ms), headline (100ms), subhead (200ms), CTAs (300ms).
*   **Mobile Behavior**:
    *   Grid collapses to a single-column layout (Text content on top, image below).
    *   Headline sizing: decrease to `2.25rem` (36px).
    *   CTA buttons stack vertically (`width: 100%`) to optimize thumb tap targets.
*   **Component Breakdown**:
    *   `<section class="hero">`
    *   `<div class="hero-content">`
    *   `<span class="badge">`
    *   `<h1>Stop Winging It. Start Leading With Confidence.</h1>`
    *   `<p class="hero-subheading">`
    *   `<div class="cta-group">`
    *   `<div class="guarantee-line">`
    *   `<div class="hero-visual">` (Image container with floating structural card graphics)

---

### 3. Social Proof Section
Establishes trust immediately via high-converting numerical proof stacking and clean organizational endorsement.

*   **Layout**:
    *   **Stat Grid (Top)**: Flexbox row with 3 columns, `justify-content: space-around`.
    *   **Logo Grid (Bottom)**: Flexbox row wrap or CSS Grid (6 columns) with `align-items: center; justify-content: center;`.
*   **Visual Hierarchy**:
    1.  **Pillar Numbers**: Extra large numbers in a pastel accent color.
    2.  **Client Logos**: Rendered uniformly in grayscale to not draw attention away from primary content.
*   **Typography**:
    *   Pillar Numbers: `Outfit`, Bold (`700`), `3.5rem` (56px).
    *   Pillar Labels: `Inter`, Semi-Bold (`600`), `0.875rem` (14px), uppercase, tracking `0.05em`.
*   **Spacing**:
    *   Vertical Padding: `4rem` (64px) top/bottom.
    *   Gap (Stats to Logos): `3rem` (48px).
    *   Gap between logos: `3.5rem` (56px) on desktop.
*   **Colors**:
    *   Background: Deep slate `var(--color-slate-900)`.
    *   Pillar Numbers: `#fda4af` (Rose 300 - soft coral).
    *   Pillar Labels: `var(--color-slate-400)`.
    *   Client Logos: `opacity: 0.45; filter: grayscale(100%) brightness(200%)` (Hover: `opacity: 1.0; filter: none; transition: all 0.3s ease`).
*   **Animations**:
    *   Logos Hover: Soft opacity fade-in.
    *   Counter script triggers numerical increase on element intersection.
*   **Mobile Behavior**:
    *   Stats Grid: Collapses to vertical layout or 2x2 grid. Vertical stack with `2rem` gaps is preferred for reading comfort.
    *   Logo Grid: Horizontal scrolling marquee (infinite CSS transition loop) or 3x2 grid structure.
*   **Component Breakdown**:
    *   `<section class="social-proof">`
    *   `<div class="stats-wrapper">`
    *   `<div class="stat-item">` (Number + Label)
    *   `<div class="logos-wrapper">`
    *   `<img class="client-logo">`

---

### 4. Problem Section (The "Why You're Here")
Validates user doubts and issues using highly structured situation cards that foster empathy.

*   **Layout**: Centered header layout at the top. 3-column CSS grid below (`grid-template-columns: repeat(3, 1fr); gap: 2rem;`).
*   **Visual Hierarchy**:
    1.  **Card Index Numbers**: Extremely large backdrop numerals in a light tint.
    2.  **Card Headline**: Bold font, directly beneath the number.
    3.  **Card Body**: Muted text weight.
*   **Typography**:
    *   Section Title: `Outfit`, Bold (`700`), `2.5rem` (40px).
    *   Card Backdrop Number: `Outfit`, Extra-Bold (`800`), `5rem` (80px).
    *   Card Title: `Outfit`, Semi-Bold (`600`), `1.25rem` (20px).
    *   Card Body: `Inter`, Regular (`400`), `1.0rem` (16px), line-height `1.55`.
*   **Spacing**:
    *   Vertical Padding: `6rem` (96px).
    *   Card Padding: `2.5rem` (40px) padding on all sides.
    *   Gap between Header and Grid: `3.5rem` (56px).
*   **Colors**:
    *   Background: White `var(--color-white)`.
    *   Card Background: `var(--color-slate-50)` with custom border `1px solid var(--color-slate-100)`.
    *   Card Backdrop Number: `var(--color-primary-tint)` (soft rose).
    *   Card Title: `var(--color-slate-800)`.
    *   Card Body: `var(--color-slate-600)`.
*   **Animations**:
    *   Card Hover:
        ```css
        .problem-card:hover {
          transform: translateY(-5px);
          border-color: var(--color-primary-tint);
          box-shadow: var(--shadow-xl);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        ```
*   **Mobile Behavior**:
    *   Grid collapses to a 1-column stack.
    *   Card padding decreases to `1.75rem` (28px).
*   **Component Breakdown**:
    *   `<section class="problems-section">`
    *   `<div class="section-header">`
    *   `<div class="problems-grid">`
    *   `<div class="problem-card">`
    *   `<span class="backdrop-num">`
    *   `<h3>Card Title</h3>`
    *   `<p class="card-desc">`

---

### 5. Solution Positioning
Reframes customer mindset: shifts blame away from lacking enthusiasm towards lacking organizational frameworks.

*   **Layout**: Full-width statement block. Centered text layout with structural accent dividers on top and bottom.
*   **Visual Hierarchy**:
    1.  **Main Quote**: The core comparison statement (Lack Passion vs. Lack Structure).
    2.  **"STRUCTURE" Highlight Pill**: The word "STRUCTURE" is wrapped in a high-visibility structural text pill.
*   **Typography**:
    *   Main Quote: `Outfit`, Bold Italic (`700i`), `2.25rem` (36px), line-height `1.45`.
    *   Pill Highlight: `Outfit`, Extra-Bold (`800`), `2.5rem` (40px), uppercase, tracking `0.08em`.
*   **Spacing**:
    *   Vertical Padding: `5rem` (80px) top/bottom.
    *   Container Width: `900px` max-width.
*   **Colors**:
    *   Background: Linear gradient overlay `linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)`.
    *   Main Quote Text: `var(--color-white)`.
    *   Pill Highlight: Background `var(--color-white)`, text `var(--color-primary)`.
*   **Animations**:
    *   Scroll entrance: Scroll-revealed scale-up element (`transform: scale(0.95) -> scale(1)` with opacity fade-in).
*   **Mobile Behavior**:
    *   Main Quote: size down to `1.75rem` (28px).
    *   Container padding: `3rem 1.5rem`.
*   **Component Breakdown**:
    *   `<section class="solution-callout">`
    *   `<div class="quote-container">`
    *   `<blockquote class="quote-text">`
    *   `<span class="highlight-pill">STRUCTURE</span>`

---

### 6. "What You Get" Section
Visually demonstrates the tangible and intangible assets included in the curriculum.

*   **Layout**: 3-column CSS Grid (`grid-template-columns: repeat(3, 1fr); gap: 2rem;`).
*   **Visual Hierarchy**:
    1.  **Card Icons**: Circular icons containing unique brand indicators.
    2.  **Feature Title & Count**: High contrast bold text.
*   **Typography**:
    *   Section Headline: `Outfit`, Bold (`700`), `2.5rem` (40px).
    *   Card Title: `Outfit`, Semi-Bold (`600`), `1.25rem` (20px).
    *   Card Description: `Inter`, Regular (`400`), `0.9375rem` (15px), line-height `1.5`.
*   **Spacing**:
    *   Vertical Padding: `6rem` (96px).
    *   Grid Gap: `2rem` (32px).
    *   Card Padding: `2.25rem` (36px).
*   **Colors**:
    *   Background: White `var(--color-white)`.
    *   Card Background: `var(--color-white)` with border `1px solid var(--color-slate-200)`.
    *   Icon Pill: Background `var(--color-primary-tint)`, SVG icon color `var(--color-primary)`.
    *   Card Titles: `var(--color-slate-900)`.
    *   Card Body: `var(--color-slate-600)`.
*   **Animations**:
    *   Hover Transition: Standard card translateY translate lift, box shadow expansion, and icon container scale dynamic transition:
        ```css
        .feature-card:hover .icon-pill {
          transform: scale(1.1) rotate(5deg);
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        ```
*   **Mobile Behavior**:
    *   Grid collapses into a clean 1-column layout.
    *   Card layout changes from vertical alignments to horizontal list elements (Icon on left, text to the right) to reduce vertical screen occupancy.
*   **Component Breakdown**:
    *   `<section class="features-section">`
    *   `<div class="section-header">`
    *   `<div class="features-grid">`
    *   `<div class="feature-card">`
    *   `<div class="icon-pill">`
    *   `<h3>Feature Title</h3>`
    *   `<p class="feature-desc">`

---

### 7. Curriculum Section (Expandable Modules)
Deep visual deep-dive of the course content. Utilizes interactive dropdown blocks to maintain visual cleanliness.

*   **Layout**: Stacked vertical accordion items centered inside an `800px` max-width container.
*   **Visual Hierarchy**:
    1.  **Trigger Row**: Large module title, module number highlight, and indicator chevron (all on one level).
    2.  **Expanded Panel**: Left side handles module details, right side handles individual lessons.
*   **Typography**:
    *   Module Number: `Inter`, Bold (`700`), `1.0rem` (16px).
    *   Module Title: `Outfit`, Semi-Bold (`600`), `1.25rem` (20px).
    *   Module Subhead: `Inter`, Semi-Bold (`600`), `0.9375rem` (15px).
    *   Lesson Items: `Inter`, Regular (`400`), `0.9375rem` (15px).
*   **Spacing**:
    *   Vertical Padding: `6rem` (96px).
    *   Accordion Gap: `1rem` (16px) spacing between items.
    *   Inside Panel Padding: `2rem` (32px) top/bottom, `2.5rem` (40px) left/right.
*   **Colors**:
    *   Background: Light background `var(--color-slate-50)`.
    *   Accordion Item: Background `var(--color-white)`, border `1px solid var(--color-slate-200)`.
    *   Active/Open Accordion Border: `1px solid var(--color-primary-tint)`.
    *   Chevron Icon: `var(--color-slate-500)`.
    *   Active Title Color: `var(--color-primary)`.
*   **Animations**:
    *   Accordion Panel Reveal: CSS grid template layout auto-expansion ensures performance:
        ```css
        .accordion-panel {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.3s ease-out;
        }
        .accordion-item.is-open .accordion-panel {
          grid-template-rows: 1fr;
        }
        .accordion-content {
          overflow: hidden;
        }
        ```
    *   Chevron Rotate: `180deg` transition when active.
*   **Mobile Behavior**:
    *   Left/Right expanded columns collapse into a single vertical block.
    *   Module title text size: downscale to `1.125rem` (18px).
*   **Component Breakdown**:
    *   `<section class="curriculum">`
    *   `<div class="accordion-group">`
    *   `<div class="accordion-item">`
    *   `<button class="accordion-trigger">`
    *   `<span class="module-num">`
    *   `<h4 class="module-title">`
    *   `<svg class="chevron-icon">`
    *   `<div class="accordion-panel">`
    *   `<div class="accordion-content">` (Flex grid containing summary details and lesson lists)

---

### 8. Testimonials Section
Social proof showcasing results from actual students.

*   **Layout**: 3-column Grid (`grid-template-columns: repeat(3, 1fr); gap: 2rem;`).
*   **Visual Hierarchy**:
    1.  **Star Rating**: Small rows of yellow icons at the top of the card.
    2.  **Quote Text**: Stylized and bold italicized content.
    3.  **Student Identity**: Rounded avatar graphic, bold name, muted role.
*   **Typography**:
    *   Quote Body: `Inter`, Regular (`400`), Italic, `1.0rem` (16px), line-height `1.6`.
    *   Student Name: `Outfit`, Semi-Bold (`600`), `0.9375rem` (15px).
    *   Student Title: `Inter`, Regular (`400`), `0.875rem` (14px).
*   **Spacing**:
    *   Vertical Padding: `6rem` (96px).
    *   Card Padding: `2rem` (32px).
    *   Gap (Stars to Quote): `1rem` (16px).
    *   Gap (Quote to Identity): `1.5rem` (24px).
*   **Colors**:
    *   Background: White `var(--color-white)`.
    *   Card Background: `var(--color-slate-50)` with border `1px solid var(--color-slate-100)`.
    *   Stars: `var(--color-warning)`.
    *   Student Name: `var(--color-slate-900)`.
    *   Student Title: `var(--color-slate-500)`.
*   **Animations**:
    *   Hover Transition: Standard card scale (`1.02` scaling) and shadow box offset adjustments.
*   **Mobile Behavior**:
    *   Transform the 3-column layout into a swipeable carousel slider using horizontal CSS scroll snapping:
        ```css
        .testimonials-grid-mobile {
          display: flex;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          gap: 1.5rem;
        }
        .testimonial-card-mobile {
          flex: 0 0 85%;
          scroll-snap-align: start;
        }
        ```
*   **Component Breakdown**:
    *   `<section class="testimonials">`
    *   `<div class="testimonials-grid">`
    *   `<div class="testimonial-card">`
    *   `<div class="stars-row">`
    *   `<blockquote class="testimonial-quote">`
    *   `<div class="student-profile">`
    *   `<img class="student-avatar">`
    *   `<div class="student-details">` (Name + Title)

---

### 9. FAQ Section (Accordion)
Address buyer hesitation systematically prior to checkout interaction.

*   **Layout**: Centered, column layout inside a narrow `800px` container. Stacked accordion panels.
*   **Visual Hierarchy**:
    1.  **Question trigger**: Semi-bold text.
    2.  **Expand Indicator**: Clean dynamic `+` / `-` toggle.
*   **Typography**:
    *   Question Title: `Outfit`, Semi-Bold (`600`), `1.125rem` (18px).
    *   Answer Text: `Inter`, Regular (`400`), `1.0rem` (16px), line-height `1.6`.
*   **Spacing**:
    *   Vertical Padding: `6rem` (96px) top/bottom.
    *   Accordion Gap: `0.75rem` (12px).
    *   Inside Padding: `1.5rem 2rem`.
*   **Colors**:
    *   Background: Light gray `var(--color-slate-50)`.
    *   FAQ Item: Background `var(--color-white)`, border `1px solid var(--color-slate-200)`.
    *   Open FAQ Border: `1px solid var(--color-primary-tint)`.
    *   Answer Text: `var(--color-slate-600)`.
*   **Animations**:
    *   Height Animation: Grid layout auto height reveal (same as Curriculum).
    *   Toggle Icon Animation: Transition rotate effects for the cross indicators (`+` turns to `x`).
*   **Mobile Behavior**:
    *   Inside Padding: Reduce to `1.25rem` (20px) all sides.
    *   Header title text size: `1.0rem` (16px).
*   **Component Breakdown**:
    *   `<section class="faq">`
    *   `<div class="faq-container">`
    *   `<div class="faq-item">`
    *   `<button class="faq-trigger">`
    *   `<div class="faq-panel">`
    *   `<p class="faq-answer">`

---

### 10. Pricing Section (Three Tiers)
Choice architecture utilizing price anchoring. Features the middle card as the primary target.

*   **Layout**: 3-column CSS Grid.
    *   **Desktop**: Grid template columns `repeat(3, 1fr)`.
    *   **Tier 2 (Featured)**: Elevated height, top tag overlay, highlighted border lines.
*   **Visual Hierarchy**:
    1.  **Featured Card (Tier 2)**: Dominates visually through a white container contrasting against a dark slate section background.
    2.  **Tier Pricing Display**: Dominant extra bold numerals.
    3.  **CTA Action Buttons**: High contrast rose button on Tier 2; secondary buttons on Tier 1 and Tier 3.
*   **Typography**:
    *   Tier Name: `Outfit`, Semi-Bold (`600`), `1.125rem` (18px), uppercase, tracking `0.05em`.
    *   Price Numeral: `Outfit`, Extra-Bold (`800`), `3.5rem` (56px).
    *   Crossed-Out Original Price: `Inter`, Regular (`400`), `1.25rem` (20px), line-through.
    *   Features List: `Inter`, Regular (`400`), `0.9375rem` (15px).
*   **Spacing**:
    *   Vertical Padding: `7rem` (112px).
    *   Grid Gap: `2rem` (32px).
    *   Standard Card Padding: `2.5rem` (40px).
    *   Featured Card Padding: `3rem` (48px).
*   **Colors**:
    *   Section Background: Slate dark `var(--color-slate-900)`.
    *   Standard Cards (1 & 3): Background `var(--color-slate-800)`, border `1px solid var(--color-slate-700)`, text colors white/muted gray.
    *   Featured Card (Tier 2): Background `var(--color-white)`, border `2px solid var(--color-primary)`, text colors dark slate `var(--color-slate-900)`.
    *   Crossed-Out Price (Tier 2): `var(--color-slate-400)`.
    *   Checkmarks: `var(--color-success)`.
    *   Tier 2 CTA Button: Background `var(--color-primary)` (Hover: `var(--color-primary-hover)`), text `var(--color-white)`.
    *   Tier 1 & 3 CTA Buttons: Background `var(--color-slate-700)` (Hover: `var(--color-slate-600)`), text `var(--color-white)`.
*   **Animations**:
    *   Featured Card Border: Subtle breathing glow box-shadow transition:
        ```css
        @keyframes subtleGlow {
          0% { box-shadow: 0 0 15px rgba(225, 29, 72, 0.15); }
          50% { box-shadow: 0 0 25px rgba(225, 29, 72, 0.3); }
          100% { box-shadow: 0 0 15px rgba(225, 29, 72, 0.15); }
        }
        .pricing-card--featured {
          animation: subtleGlow 4s infinite ease-in-out;
        }
        ```
*   **Mobile Behavior**:
    *   Grid collapses into a vertical stack.
    *   Order of presentation remains Tier 1 -> Tier 2 -> Tier 3. Add visual spacer columns to isolate the Tier 2 card and preserve its highlight layout.
*   **Component Breakdown**:
    *   `<section class="pricing">`
    *   `<div class="pricing-grid">`
    *   `<div class="pricing-card">`
    *   `<div class="pricing-card pricing-card--featured">`
    *   `<span class="popular-tag">MOST POPULAR</span>`
    *   `<h4 class="tier-name">`
    *   `<div class="price-display">` (Original Price + Actual Price)
    *   `<ul class="features-list">` (Check icons + Feature strings)
    *   `<a class="btn-primary btn-block">`

---

### 11. Final CTA Section
Re-displays risk reversals, value markers, and offers a final conversion pathway before footer descent.

*   **Layout**: Centered, single-column block layout.
*   **Visual Hierarchy**:
    1.  **Action Button**: Large primary action block.
    2.  **Headline**: Bold Outfit typographic structure.
    3.  **Trust Badges**: Horizontal list of badges underneath the CTA.
*   **Typography**:
    *   Headline: `Outfit`, Bold (`700`), `3.0rem` (48px), line-height `1.2`.
    *   CTA Button: `Inter`, Semi-Bold (`600`), `1.125rem` (18px).
    *   Trust Badges: `Inter`, Medium (`500`), `0.9375rem` (15px).
*   **Spacing**:
    *   Vertical Padding: `6rem` (96px).
    *   Gap (Headline to CTA): `2.5rem` (40px).
    *   Gap (CTA to Badges): `1.75rem` (28px).
*   **Colors**:
    *   Background: Warm rose-tint gradient `linear-gradient(180deg, var(--color-white) 0%, var(--color-primary-tint) 100%)`.
    *   Headline Text: `var(--color-slate-900)`.
    *   CTA Button: Background `var(--color-primary)` (Hover: `var(--color-primary-hover)`), text `var(--color-white)`.
    *   Trust Badges: Text `var(--color-slate-700)`, Checkmarks `var(--color-success)`.
*   **Animations**:
    *   CTA pulse interaction or standard button hover transitions.
*   **Mobile Behavior**:
    *   Headline sizes down to `2.0rem` (32px).
    *   CTA Button matches full container width.
    *   Trust Badges wrap and align vertically on smaller screens.
*   **Component Breakdown**:
    *   `<section class="final-cta">`
    *   `<div class="final-cta-container">`
    *   `<h2>Stop Winging It. Start Leading.</h2>`
    *   `<a class="btn-primary btn-lg">`
    *   `<div class="trust-pill-group">`

---

### 12. Footer
Professional finish detailing course links, site-map directory structures, and necessary policy compliance info.

*   **Layout**: 
    *   **Desktop**: 4-column Grid layout (`grid-template-columns: 2fr 1fr 1fr 1fr; gap: 3rem;`). Left Column: Branding, text descriptor, copyright text. Remaining Columns: Navigation links organized by category.
*   **Visual Hierarchy**:
    1.  **Logo/Tagline**: Dominates the left quadrant.
    2.  **Navigation Columns**: Clean links with lower contrast slate.
*   **Typography**:
    *   Logo/Brand: `Outfit`, Bold (`700`), `1.25rem` (20px).
    *   Column Heading: `Inter`, Semi-Bold (`600`), `0.875rem` (14px), uppercase, tracking `0.05em`.
    *   Footer Links: `Inter`, Regular (`400`), `0.875rem` (14px).
    *   Copyright Note: `Inter`, Regular (`400`), `0.8125rem` (13px).
*   **Spacing**:
    *   Vertical Padding: `4rem` (64px) top, `2rem` (32px) bottom.
    *   Gap: Column widths adjust based on text sizes.
*   **Colors**:
    *   Background: Deep dark slate `var(--color-slate-950)`.
    *   Link Heading text: `var(--color-white)`.
    *   Link Texts: `var(--color-slate-400)` (Hover text color: `var(--color-primary)`).
    *   Copyright Text: `var(--color-slate-500)`.
    *   Border Divider: Top line `1px solid var(--color-slate-900)`.
*   **Animations**:
    *   Link hover transitions.
*   **Mobile Behavior**:
    *   Grid collapses into a vertical column structure.
    *   Aligns text left, stacks directories vertically.
*   **Component Breakdown**:
    *   `<footer class="site-footer">`
    *   `<div class="footer-grid">`
    *   `<div class="footer-info">` (Logo, copyright, tag)
    *   `<div class="footer-links-col">` (Heading, list links)
    *   `<div class="footer-bottom">` (Copyright details)

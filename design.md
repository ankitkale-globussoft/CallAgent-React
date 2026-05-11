---
name: Premium Med-Tech Glassmorphism
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#434655'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#4b566a'
  on-tertiary: '#ffffff'
  tertiary-container: '#636e83'
  on-tertiary-container: '#ecf1ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#d8e3fb'
  tertiary-fixed-dim: '#bcc7de'
  on-tertiary-fixed: '#111c2d'
  on-tertiary-fixed-variant: '#3c475a'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: 0em
  body-lg:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: 0em
  body-md:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  mono-data:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: -0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 2.5rem
  xl: 4rem
  gutter: 1.5rem
  margin-mobile: 1rem
  margin-desktop: 2.5rem
---

## Brand & Style

This design system is built upon the concept of **"Medical Glassmorphism"**—a sophisticated evolution of traditional healthcare interfaces that prioritizes clarity, transparency, and technical precision. The brand personality is authoritative yet innovative, evoking the feeling of a high-end surgical suite or a premium diagnostic laboratory. 

The aesthetic leverages semi-transparent surfaces, ultra-refined borders, and high-precision typography to create a sense of depth without the clutter of heavy shadows. By replacing harsh blacks with deep medical navies and utilizing a "Clinical White" base, the UI feels sterile but welcoming, embodying the future of enterprise medical technology. It targets healthcare professionals and researchers who require data-density paired with extreme legibility and a sense of calm reliability.

## Colors

The palette is anchored in **Clinical White (#FFFFFF)** and **Soft Slate (#F8FAFC)** to provide a hygienic, low-fatigue environment. 

- **Primary (Medical Blue):** #2563EB is used for primary actions, progress indicators, and active states. It represents trust and technical stability.
- **Secondary (Emerald Success):** #10B981 is reserved for positive clinical outcomes, system health, and validation.
- **Typography (Deep Navy):** Avoid #000000. Use **#0F172A** for primary headings and **#475569** for secondary body text to maintain a premium, softer contrast.
- **Glass Accents:** Use white-tinted semi-transparent layers over the soft slate background to create the "Glassmorphism" effect, reinforced by 1px solid white borders at 40-60% opacity.

## Typography

This design system exclusively uses **Space Grotesk** to bridge the gap between technical/scientific aesthetics and human readability. 

The type scale is generous to ensure rapid scanning of patient data and medical records. Headings utilize tighter letter spacing and heavier weights to feel "engineered." Labels and data points should use the `label-caps` or `mono-data` styles to distinguish system-generated values from user-entered content. All text must utilize the Deep Navy palette for optimal contrast ratios on light slate backgrounds.

## Layout & Spacing

The layout follows a **Fixed-Fluid Hybrid Grid**. Content is housed in a centered container with a maximum width of 1440px for desktop, while internal dashboards utilize a 12-column fluid grid.

- **Rhythm:** A 4px baseline grid ensures technical alignment.
- **Negative Space:** Use "Refined Spacing"—larger margins (`lg`, `xl`) between major sections to reduce cognitive load during complex medical tasks.
- **Responsive Behavior:** On mobile, margins shrink to 16px (`margin-mobile`), and 12-column layouts reflow into a single column. On tablet, a 24px (`gutter`) gap is maintained between cards to preserve the airy, glass-like aesthetic.

## Elevation & Depth

Depth is achieved through **Tonal Stacking** and **Backdrop Blurs** rather than traditional drop shadows.

1.  **Level 0 (Base):** Soft Slate (#F8FAFC) background.
2.  **Level 1 (Cards):** Pure White (#FFFFFF) with a very subtle, diffused shadow: `0 4px 20px rgba(15, 23, 42, 0.04)`.
3.  **Level 2 (Modals/Overlays):** Glassmorphic surface using `backdrop-filter: blur(12px)` and a background of `rgba(255, 255, 255, 0.8)`. 
4.  **Level 3 (Interactive):** Elements like active buttons or focused inputs gain a 1px "Medical Blue" inner stroke to signify state, rather than increasing shadow depth.

Borders on glass elements should be 1px solid white to simulate the edge of a lens.

## Shapes

The design system employs **Rounded (0.5rem)** corners as the standard for all primary containers and UI elements. This strike a balance between the "sharpness" of scientific tools and the "softness" of patient-facing care.

- **Small elements (Chips/Tags):** Use `rounded-lg` (1rem) to differentiate from data containers.
- **Inputs and Buttons:** Strictly 0.5rem (8px) to maintain a professional enterprise structural feel.
- **Iconography:** Use 2px stroke-based icons with slightly rounded caps to match the font geometry.

## Components

- **Buttons:** Primary buttons use a solid Medical Blue background with white text. Secondary buttons use a transparent background with a 1px Slate-200 border and Navy text. No heavy gradients.
- **Glass Cards:** The signature component. Feature a 1px semi-transparent white border, 12px backdrop blur, and #FFFFFF background at 70% opacity.
- **Input Fields:** Use a subtle Slate-100 fill. On focus, the background turns White, and a 2px Medical Blue border is applied.
- **Status Chips:** Small, uppercase labels with a soft background tint of the status color (e.g., Emerald-50 background with Emerald-700 text for "Success").
- **Data Tables:** Use Soft Slate header rows. Remove vertical dividers; use 1px horizontal Slate-50 lines for a clean, scientific list feel.
- **Medical Icons:** Custom line-art icons that mirror the "ink traps" found in Space Grotesk, ensuring a cohesive technical language.

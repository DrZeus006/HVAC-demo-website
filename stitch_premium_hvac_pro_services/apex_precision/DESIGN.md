---
name: Apex Precision
colors:
  surface: '#0f1128'
  surface-dim: '#0f1128'
  surface-bright: '#35374f'
  surface-container-lowest: '#0a0c22'
  surface-container-low: '#181a30'
  surface-container: '#1c1e34'
  surface-container-high: '#26283f'
  surface-container-highest: '#31334b'
  on-surface: '#e0e0ff'
  on-surface-variant: '#e1bfb2'
  inverse-surface: '#e0e0ff'
  inverse-on-surface: '#2d2f46'
  outline: '#a98a7e'
  outline-variant: '#594137'
  surface-tint: '#ffb596'
  primary: '#ffb596'
  on-primary: '#581e00'
  primary-container: '#f26411'
  on-primary-container: '#4d1900'
  inverse-primary: '#a33e00'
  secondary: '#c6c4df'
  on-secondary: '#2f2e43'
  secondary-container: '#47475d'
  on-secondary-container: '#b8b6d0'
  tertiary: '#c6c6c7'
  on-tertiary: '#2f3131'
  tertiary-container: '#909191'
  on-tertiary-container: '#282a2a'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdbcd'
  primary-fixed-dim: '#ffb596'
  on-primary-fixed: '#360f00'
  on-primary-fixed-variant: '#7c2e00'
  secondary-fixed: '#e2e0fc'
  secondary-fixed-dim: '#c6c4df'
  on-secondary-fixed: '#1a1a2e'
  on-secondary-fixed-variant: '#45455b'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#0f1128'
  on-background: '#e0e0ff'
  surface-variant: '#31334b'
typography:
  display:
    fontFamily: Oswald
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: 0.02em
  headline-lg:
    fontFamily: Oswald
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
  headline-lg-mobile:
    fontFamily: Oswald
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Oswald
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-bold:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.05em
  button:
    fontFamily: Oswald
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: 0.05em
spacing:
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  section-padding-desktop: 120px
  section-padding-mobile: 64px
  stack-gap: 32px
---

## Brand & Style
The design system is engineered to project authority and technical mastery within the HVAC industry. It targets homeowners and facility managers who prioritize reliability and rapid response. 

The aesthetic is **Modern Corporate with a High-Contrast edge**, utilizing a "Dark Mode First" approach for primary landing sections to establish a premium, professional atmosphere. The design relies on architectural structure, sharp precision, and intentional whitespace to communicate quality. Visual noise is eliminated in favor of heavy-weighted typography and a strict adherence to a grid-based, utilitarian layout that mirrors the precision of high-end mechanical engineering.

## Colors
The palette is designed for high-conversion lead generation through extreme visual hierarchy.

- **Primary (#e85d04):** A high-visibility Red-Orange reserved exclusively for action-oriented elements, alerts, and critical status indicators.
- **Surface/Secondary (#1a1a2e):** A deep Dark Charcoal used for primary backgrounds to create a sophisticated, masculine backdrop that makes white text and orange CTAs pop.
- **Content/Tertiary (#ffffff):** Pure white, used for high-readability body copy on dark backgrounds and as the surface color for service detail sections to maintain a clean, clinical feel.
- **Neutral (#33354d):** Used for borders, icons, and secondary text to provide depth without breaking the high-contrast aesthetic.

## Typography
The typography system uses a "Power and Precision" pairing. 

**Oswald** is the driver of authority; it is used for all headlines and primary navigation to evoke the look of technical manuals and industrial signage. All headlines should be set in Uppercase to maximize the impact of the condensed letterforms.

**Inter** provides the functional balance. It is used for all body copy and technical specifications to ensure maximum legibility and a modern, systematic feel. Use tighter tracking for headlines and generous line-height for body copy to prevent the dark background from making text feel "cramped."

## Layout & Spacing
The layout follows a **Rigid 12-Column Grid** system. 

- **Desktop:** 12 columns with 24px gutters. Use wide margins to center content, creating a focal point for lead-gen forms and value propositions.
- **Mobile:** 4 columns with 16px margins.
- **Philosophy:** Content should be grouped in "Blocks." Avoid fluid, organic placements. Use vertical rhythm to separate different service tiers. Large sections of whitespace (120px+) should be used between major service blocks to emphasize the premium nature of the brand.

## Elevation & Depth
This design system avoids traditional shadows in favor of **Tonal Layering and Hard Borders**.

- **Primary Depth:** Created by contrasting the #1a1a2e background with #33354d containers. 
- **Interactions:** Elements do not "float" with soft shadows; instead, they use 1px solid borders in #33354d or the primary orange to indicate state changes.
- **Separation:** Use distinct horizontal "slabs" of color (flipping between dark and white backgrounds) to define section transitions rather than using subtle gradients or shadows.

## Shapes
The shape language is **Strictly Geometric and Sharp (0px radius)**. 

This decision reinforces the brand pillars of "Precision" and "Authority." Every button, input field, card, and image container must have hard 90-degree corners. This evokes structural integrity and mechanical accuracy, distinguishing the site from "soft" consumer-grade tech apps.

## Components
- **Primary CTAs:** Solid #e85d04 background, white uppercase Oswald text, 0px border radius. On hover, the background should shift slightly darker.
- **Input Fields:** Dark #1a1a2e background with a 1px #33354d border. Focus state triggers a 2px #e85d04 border. Labels are Inter (Bold) in uppercase.
- **Service Cards:** White background when used on dark sections. Sharp corners, 1px light gray border. Use technical icons with thin, consistent stroke weights.
- **Trust Badges:** Monochrome (white or light gray) logos only to maintain the premium feel. Avoid colored third-party logos that clash with the primary orange.
- **Status Indicators:** Use the primary orange for "Emergency Service Available" or "Online Now" indicators to draw immediate visual attention.
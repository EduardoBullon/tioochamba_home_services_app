---
name: Reliable Service Framework
colors:
  surface: '#f9f9ff'
  surface-dim: '#cadaff'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f3ff'
  surface-container: '#e8edff'
  surface-container-high: '#e0e8ff'
  surface-container-highest: '#d7e2ff'
  on-surface: '#041b3c'
  on-surface-variant: '#434654'
  inverse-surface: '#1d3052'
  inverse-on-surface: '#edf0ff'
  outline: '#737685'
  outline-variant: '#c3c6d6'
  surface-tint: '#0c56d0'
  primary: '#003d9b'
  on-primary: '#ffffff'
  primary-container: '#0052cc'
  on-primary-container: '#c4d2ff'
  inverse-primary: '#b2c5ff'
  secondary: '#5c5f60'
  on-secondary: '#ffffff'
  secondary-container: '#dee0e2'
  on-secondary-container: '#606365'
  tertiary: '#7b2600'
  on-tertiary: '#ffffff'
  tertiary-container: '#a33500'
  on-tertiary-container: '#ffc6b2'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2ff'
  primary-fixed-dim: '#b2c5ff'
  on-primary-fixed: '#001848'
  on-primary-fixed-variant: '#0040a2'
  secondary-fixed: '#e1e2e4'
  secondary-fixed-dim: '#c5c6c8'
  on-secondary-fixed: '#191c1e'
  on-secondary-fixed-variant: '#444749'
  tertiary-fixed: '#ffdbcf'
  tertiary-fixed-dim: '#ffb59b'
  on-tertiary-fixed: '#380d00'
  on-tertiary-fixed-variant: '#812800'
  background: '#f9f9ff'
  on-background: '#041b3c'
  surface-variant: '#d7e2ff'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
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
    fontWeight: '600'
    lineHeight: 20px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-margin: 1rem
  stack-gap: 1rem
  inline-gap: 0.75rem
  section-padding: 1.5rem
  touch-target-min: 48px
---

## Brand & Style
The brand personality is rooted in reliability, neighborly assistance, and professional competence. This design system bridges the gap between digital convenience and physical labor, ensuring that both homeowners and service professionals feel a sense of security and clarity.

The UI style is **Corporate / Modern** with a **Tactile** edge. It avoids excessive decorative elements in favor of high-contrast interfaces and functional clarity. The "tactile" aspect is achieved through subtle depth and clear physical boundaries for interactive elements, ensuring the app feels responsive and easy to navigate even for users in high-stress situations or those who are less tech-savvy.

## Colors
The color palette is engineered for high legibility and psychological reassurance. 

- **Primary Blue (#0052CC):** Used for primary actions, branding, and active states. It communicates stability and institutional trust.
- **Success Green (#22C55E):** Reserved for completed jobs, payment confirmations, and verified professional badges.
- **Urgent Red (#EF4444):** Used strictly for emergency service requests, critical alerts, or "Job Cancelled" states.
- **Neutral Palette:** High-contrast slate and gray tones provide a solid foundation for text and structural dividers, ensuring a minimum contrast ratio of 4.5:1 for all functional text.

## Typography
This design system utilizes **Inter** for its exceptional readability on mobile screens and its neutral, utilitarian character. 

Hierarchy is established through weight and scale. Headlines use bold weights to anchor sections, while body text maintains a generous line height to prevent eye fatigue. Letter spacing is kept at default for body text but tightened slightly for large headlines to maintain a cohesive, professional look.

## Layout & Spacing
The layout follows a **Fluid Grid** model optimized for mobile viewport constraints. A 4-column grid is used for internal card structures, while the outer container maintains a strict 16px (1rem) margin.

Spacing follows an 8px (0.5rem) linear scale. This ensures vertical rhythm across job listings and profile pages. All interactive elements must adhere to a minimum touch target of 48x48px to accommodate users who may be on the move or working with their hands.

## Elevation & Depth
Visual hierarchy is conveyed through **Tonal Layers** combined with **Ambient Shadows**. 

The background uses a subtle off-white to reduce glare. "Tactile" cards sit on the base layer with a 1px soft border and a low-opacity, diffused shadow (0px 4px 12px rgba(0,0,0,0.08)). When a card is active or being "pressed," it should either lift slightly (increased shadow) or provide a subtle inner-shadow to mimic a physical depression, reinforcing the functional, tactile nature of the platform.

## Shapes
The shape language uses **Rounded** (Level 2) corners. This softens the professional aesthetic, making the app feel more approachable and modern without losing its structural integrity.

- Standard buttons and input fields: 0.5rem (8px).
- Job Cards and Profile Containers: 1rem (16px).
- Status Chips: Full pill (3rem) to distinguish them from interactive buttons.

## Components
- **Buttons:** Primary buttons use the Primary Blue with white text. They are full-width on mobile to ensure ease of reach. High-contrast outlines are used for secondary actions.
- **Tactile Cards:** Cards represent service categories or job postings. They feature high-contrast headings, a 1px border (#E1E4E8), and clear internal padding (16px).
- **Navigation Bars:** The bottom navigation bar is solid white with a 1px top border. Icons are paired with labels for maximum accessibility. The "Post a Job" action is highlighted as a centered, high-contrast button.
- **Input Fields:** Use a solid 1px border that thickens and changes to Primary Blue on focus. Labels are always visible above the field (not floating) to assist with cognitive load.
- **Service Status Chips:** Small, high-contrast badges used within cards (e.g., "In Progress," "Urgent") with background colors derived from the success and urgent palettes at 15% opacity for better text contrast.
- **Professional Profiles:** Circular avatars with a "Verified" success green checkmark badge overlapping the bottom-right edge.
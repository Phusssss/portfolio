# AutoTech Student Hub - Design System

## Overview

A modern, professional design system for automotive technology education platforms. Built with Science/Tech aesthetics, featuring deep blues, metallic steel tones, and high-contrast accents.

## Design Principles

1. **Technical Precision** - Clean lines, geometric shapes, precise spacing
2. **Automotive Heritage** - Metallic textures, industrial color palette
3. **Student-Friendly** - Approachable yet professional, accessible to all
4. **Performance-First** - Optimized for fast loading and smooth interactions

## Color Palette

### Primary - Deep Blue Tech
| Token | Hex | Usage |
|-------|-----|-------|
| primary-50 | #eef4ff | Light backgrounds, hover states |
| primary-100 | #d9e5ff | Badges, tags |
| primary-500 | #3366ff | Primary actions, links |
| primary-600 | #1a44f5 | Buttons, interactive elements |
| primary-700 | #1332e1 | Hover states |
| primary-950 | #141a57 | Dark mode accents |

### Steel/Metallic
| Token | Hex | Usage |
|-------|-----|-------|
| steel-100 | #eceef2 | Light borders, dividers |
| steel-300 | #b0b8c9 | Secondary text |
| steel-500 | #667491 | Muted text |
| steel-700 | #434d62 | Dark mode surfaces |
| steel-900 | #343a47 | Dark mode backgrounds |

### Accent - Warning/Action Orange
| Token | Hex | Usage |
|-------|-----|-------|
| accent-50 | #fff4ed | Light accent backgrounds |
| accent-500 | #fe5011 | CTAs, warnings, highlights |
| accent-600 | #ef3607 | Hover states |
| accent-700 | #c62508 | Dark mode accents |

## Typography

### Font Stack
- **Display**: Exo (headings, titles)
- **Body**: Roboto Mono (code, data, technical content)
- **Sans**: Inter (UI elements, form labels)

### Type Scale
| Name | Size | Line Height | Usage |
|------|------|-------------|-------|
| display-xl | 4rem | 1.1 | Hero headlines |
| display-lg | 3rem | 1.15 | Section titles |
| display-md | 2rem | 1.2 | Subsection titles |
| display-sm | 1.5rem | 1.3 | Card titles |
| body-lg | 1.125rem | 1.6 | Lead paragraphs |
| body | 1rem | 1.6 | Body text |
| body-sm | 0.875rem | 1.5 | Small text, captions |

## Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| space-1 | 0.25rem | Tight spacing |
| space-2 | 0.5rem | Small gaps |
| space-3 | 0.75rem | Component padding |
| space-4 | 1rem | Standard padding |
| space-6 | 1.5rem | Card padding |
| space-8 | 2rem | Section spacing |
| space-12 | 3rem | Large section spacing |
| space-16 | 4rem | Hero section spacing |

## Components

### Buttons
```html
<button class="btn btn-primary">Primary Action</button>
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-accent">Accent CTA</button>
```

### Cards
```html
<div class="card">
  <h3 class="font-display text-display-sm">Card Title</h3>
  <p>Card content with technical details</p>
</div>
```

### Badges
```html
<span class="badge badge-primary">Beginner</span>
<span class="badge badge-accent">New</span>
```

### Inputs
```html
<input type="text" class="input" placeholder="Search courses..." />
```

## Layout Patterns

### Grid System
```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <!-- Content cards -->
</div>
```

### Container
```html
<main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <!-- Page content -->
</main>
```

## Accessibility

### Requirements
- Minimum contrast ratio: 4.5:1 for normal text
- Focus visible states on all interactive elements
- Keyboard navigation support
- Screen reader compatible
- Reduced motion support

### ARIA Labels
```html
<button aria-label="Close dialog">×</button>
<nav aria-label="Main navigation">...</nav>
```

## Dark Mode

Toggle with `.dark` class on `<html>`:
```html
<html class="dark">
  <!-- Dark mode styles applied -->
</html>
```

## Anti-Patterns to Avoid

| Pattern | Why | Alternative |
|---------|-----|-------------|
| Purple gradients | AI-generated aesthetic | Use primary blue palette |
| Rounded everything | Loses hierarchy | Use consistent radius scale |
| Excessive shadows | Visual noise | Use subtle shadows |
| Emoji icons | Unprofessional | Use SVG icons (Lucide/Heroicons) |
| Lorem ipsum | Hides layout issues | Use realistic content |

## File Structure

```
theme/
├── autotech-theme.js    # Tailwind configuration
├── autotech-styles.css  # CSS variables and global styles
└── DESIGN-SYSTEM.md     # This documentation
```

## Usage

1. Copy `autotech-theme.js` to your Tailwind config
2. Import `autotech-styles.css` in your global styles
3. Use the color tokens and components as documented

## Google Fonts Import

```css
@import url('https://fonts.googleapis.com/css2?family=Exo:wght@300;400;500;600;700&family=Roboto+Mono:wght@300;400;500;700&family=Inter:wght@300;400;500;600;700&display=swap');
```

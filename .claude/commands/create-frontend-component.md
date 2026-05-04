# Create Frontend Component

Create a new reusable React component following CommerceCore / Ajio design system standards.

## Instructions

When asked to create a new frontend component, follow these rules precisely:

### 1. File Location & Naming
- Component file: `src/components/ComponentName.jsx`
- CSS file: `src/components/ComponentName.css`
- Use **PascalCase** for both filenames

### 2. Design System Rules (MANDATORY)
Always use the Ajio design tokens — **never hardcode colors, fonts, or spacing.**

#### Colors (use CSS variables)
```css
var(--color-primary)       /* #866528 — CTA buttons */
var(--color-brand)         /* #2C4152 — Logo, headings */
var(--color-accent)        /* #E31837 — Prices, badges */
var(--color-success)       /* #27AE60 — Discounts */
var(--color-text-primary)  /* #333333 */
var(--color-text-secondary)/* #666666 */
var(--color-bg)            /* #F5F5F5 */
var(--color-border)        /* #EBEBEB */
```

#### Typography (use CSS variables)
```css
var(--font-body)      /* 'Source Sans Pro' — all body text */
var(--font-heading)   /* 'Lora' — promotional headings only */
var(--font-size-*)    /* xs=11px, sm=12px, base=14px, lg=16px, xl=18px */
var(--font-weight-*)  /* normal=400, semibold=600, bold=700 */
```

#### Component Aesthetics
- **Buttons:** Flat (no border-radius), UPPERCASE text, letter-spacing 0.12em
- **Cards:** `border-radius: 0` (sharp corners), minimal shadow
- **Inputs:** Bottom-border only style (`border-bottom: 1px solid #ccc`), transparent background
- **Product brand text:** ALL CAPS, `var(--color-brand)`, `var(--font-size-sm)`

### 3. Component Template
```jsx
import './ComponentName.css';

/**
 * ComponentName Component
 *
 * Brief description of what this component does.
 *
 * Props:
 *  - propA: type — description
 *  - propB: type — description
 */
function ComponentName({ propA, propB }) {
  // Logic here

  return (
    <div className="component-name" id="component-name">
      {/* JSX here */}
    </div>
  );
}

export default ComponentName;
```

### 4. CSS Template
```css
/* ─── ComponentName ─────────────────────────────────────────────────────── */

.component-name {
  /* Base styles using CSS variables only */
  font-family: var(--font-body);
  color: var(--color-text-primary);
  background-color: var(--color-bg-white);
}

/* Responsive */
@media (max-width: 768px) {
  .component-name {
    /* Mobile adjustments */
  }
}
```

### 5. Required Practices
- Every interactive element needs a unique `id` attribute (e.g., `id="wishlist-btn-{product.id}"`)
- Handle loading and error states for any async data
- Use `aria-label`, `role`, and semantic HTML for accessibility
- No inline styles — use the CSS file
- No hardcoded color values — use CSS variables or import from `src/utils/theme.js`
- Import CSS at top of JSX file
- Always use functional components with hooks — no class components

### 6. Existing Reusable Components
Before creating new, check if these already exist:
| Component | File | Usage |
|---|---|---|
| `ProductCard` | `src/components/ProductCard.jsx` | Ajio-style product tile |
| `Navbar` | `src/components/Navbar.jsx` | Two-row nav with topbar |
| `Loader` | `src/components/Loader.jsx` | Loading spinner |
| `ProtectedRoute` | `src/components/ProtectedRoute.jsx` | Auth guard HOC |

### 7. After Creating
- Export and import in the parent page/component
- Add component to the Component Checklist in `CLAUDE.md` if it's a major new module

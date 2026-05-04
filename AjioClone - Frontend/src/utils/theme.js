/**
 * theme.js — CommerceCore / Ajio Design System Constants
 *
 * Single source of truth for all design tokens.
 * These mirror the CSS custom properties in `src/styles/global.css`.
 *
 * Usage:
 *   import { COLORS, FONT, SPACING } from '../utils/theme';
 *   <div style={{ color: COLORS.brandDark }}>...</div>
 */

// ─── Colors ───────────────────────────────────────────────────────────────────
export const COLORS = {
  // CTA / Primary action (Ajio olive-brown button)
  primary:        '#866528',
  primaryDark:    '#6f5321',
  primaryLight:   '#a07c38',

  // Brand identity (Ajio dark navy header/logo color)
  brandDark:      '#2C4152',
  brandMid:       '#3a5269',

  // Accent (Ajio red — prices, badges, offers)
  accent:         '#E31837',
  accentLight:    '#ff4d6d',

  // Success (discount labels, offer prices)
  success:        '#27AE60',
  successBg:      '#eafaf1',

  // Backgrounds
  bg:             '#F5F5F5',
  bgWhite:        '#FFFFFF',
  bgDark:         '#1a1a1a',
  surface:        '#FFFFFF',
  surfaceRaised:  '#F5F5F5',

  // Borders & Dividers
  border:         '#EBEBEB',
  borderLight:    '#F2F2F2',
  borderDark:     '#CCCCCC',

  // Text
  textPrimary:    '#333333',
  textSecondary:  '#666666',
  textMuted:      '#999999',
  textInverse:    '#FFFFFF',
  textBrand:      '#2C4152',

  // Status
  warning:        '#F5A623',
  warningBg:      '#FFF8EC',
  error:          '#E63946',
  errorBg:        '#ffe5e5',
  info:           '#457b9d',
  infoBg:         '#d4e8f5',

  // Announcement bar
  announcementBg: '#2C4152',
  announcementText: '#FFFFFF',

  // Search bar
  searchBorder:   '#CCCCCC',
  searchBg:       '#FFFFFF',

  // Overlay (modal backdrop)
  overlay:        'rgba(0, 0, 0, 0.5)',
};

// ─── Typography ───────────────────────────────────────────────────────────────
export const FONT = {
  // Font families
  body:           "'Source Sans Pro', 'Segoe UI', Arial, sans-serif",
  heading:        "'Lora', Georgia, 'Times New Roman', serif",
  mono:           "'Courier New', Courier, monospace",

  // Font sizes (in px)
  size: {
    xs:   '11px',
    sm:   '12px',
    base: '14px',
    md:   '15px',
    lg:   '16px',
    xl:   '18px',
    '2xl': '20px',
    '3xl': '24px',
    '4xl': '30px',
    '5xl': '36px',
  },

  // Font weights
  weight: {
    light:     300,
    normal:    400,
    medium:    500,
    semibold:  600,
    bold:      700,
    extrabold: 800,
  },

  // Line heights
  leading: {
    tight:   1.2,
    snug:    1.35,
    normal:  1.5,
    relaxed: 1.7,
  },

  // Letter spacing
  tracking: {
    tight:   '-0.02em',
    normal:  '0',
    wide:    '0.05em',
    wider:   '0.1em',
    widest:  '0.15em',
    caps:    '0.08em',    // Used for ALL CAPS nav links
  },
};

// ─── Spacing ─────────────────────────────────────────────────────────────────
export const SPACING = {
  px:   '1px',
  0.5:  '2px',
  1:    '4px',
  2:    '8px',
  3:    '12px',
  4:    '16px',
  5:    '20px',
  6:    '24px',
  8:    '32px',
  10:   '40px',
  12:   '48px',
  16:   '64px',
  20:   '80px',
  24:   '96px',
};

// ─── Border Radius ────────────────────────────────────────────────────────────
export const RADIUS = {
  none:   '0px',      // Ajio cards are sharp-cornered
  sm:     '2px',      // Very subtle rounding on badges
  md:     '4px',
  lg:     '6px',
  xl:     '8px',
  full:   '9999px',  // Pills, tags
};

// ─── Shadows ─────────────────────────────────────────────────────────────────
export const SHADOW = {
  none:     'none',
  xs:       '0 1px 2px rgba(0, 0, 0, 0.05)',
  sm:       '0 2px 8px rgba(0, 0, 0, 0.06)',
  md:       '0 4px 16px rgba(0, 0, 0, 0.08)',
  lg:       '0 8px 24px rgba(0, 0, 0, 0.10)',
  xl:       '0 16px 40px rgba(0, 0, 0, 0.12)',
  card:     '0 2px 8px rgba(0, 0, 0, 0.06)',
  modal:    '-4px 0 24px rgba(0, 0, 0, 0.12)',
  primary:  '0 4px 12px rgba(134, 101, 40, 0.25)',
};

// ─── Transitions ─────────────────────────────────────────────────────────────
export const TRANSITION = {
  fast:   '150ms ease',
  base:   '250ms ease',
  slow:   '400ms ease',
};

// ─── Layout ───────────────────────────────────────────────────────────────────
export const LAYOUT = {
  containerMax:   '1280px',
  navbarHeight:   '88px',   // Total: 32px top bar + 56px main nav
  topBarHeight:   '32px',
  mainNavHeight:  '56px',
  sidebarWidth:   '240px',
  cardMinWidth:   '200px',
  gridGap:        '1px',    // Ajio uses 1px gap between product grid items
};

// ─── Breakpoints ──────────────────────────────────────────────────────────────
export const BREAKPOINTS = {
  sm:   '480px',
  md:   '768px',
  lg:   '1024px',
  xl:   '1280px',
  '2xl': '1440px',
};

// ─── Z-Index ─────────────────────────────────────────────────────────────────
export const Z_INDEX = {
  hide:     -1,
  base:      0,
  raised:   10,
  dropdown: 100,
  sticky:   200,
  overlay:  500,
  modal:   1000,
  toast:   1100,
  tooltip: 1200,
};

// ─── Button Variants ─────────────────────────────────────────────────────────
export const BUTTON_VARIANTS = {
  primary: {
    background:   COLORS.primary,
    color:        COLORS.textInverse,
    border:       'none',
    borderRadius: RADIUS.none,
    padding:      '14px 24px',
    fontSize:     FONT.size.base,
    fontWeight:   FONT.weight.bold,
    letterSpacing: FONT.tracking.widest,
    textTransform: 'uppercase',
    cursor:       'pointer',
    transition:   TRANSITION.fast,
    width:        '100%',
  },
  primaryHover: {
    background:   COLORS.primaryDark,
  },
  secondary: {
    background:   'transparent',
    color:        COLORS.primary,
    border:       `1px solid ${COLORS.primary}`,
    borderRadius: RADIUS.none,
    padding:      '13px 24px',
    fontSize:     FONT.size.base,
    fontWeight:   FONT.weight.bold,
    letterSpacing: FONT.tracking.widest,
    textTransform: 'uppercase',
    cursor:       'pointer',
  },
  ghost: {
    background:   'transparent',
    color:        COLORS.textSecondary,
    border:       'none',
    padding:      '8px 16px',
    fontSize:     FONT.size.base,
    cursor:       'pointer',
  },
  wishlist: {
    background:   COLORS.bgWhite,
    color:        COLORS.textPrimary,
    border:       `1px solid ${COLORS.border}`,
    borderRadius: RADIUS.none,
    padding:      '13px 24px',
    fontSize:     FONT.size.base,
    fontWeight:   FONT.weight.bold,
    letterSpacing: FONT.tracking.widest,
    textTransform: 'uppercase',
    cursor:       'pointer',
  },
};

// ─── Input / Field Variants ──────────────────────────────────────────────────
export const INPUT_VARIANTS = {
  // Ajio's signature bottom-border-only input
  underline: {
    border:          'none',
    borderBottom:    `1px solid ${COLORS.borderDark}`,
    background:      'transparent',
    padding:         '8px 0',
    fontSize:        FONT.size.base,
    color:           COLORS.textPrimary,
    outline:         'none',
    width:           '100%',
    borderRadius:    RADIUS.none,
  },
  underlineFocus: {
    borderBottomColor: COLORS.textPrimary,
  },
  underlineError: {
    borderBottomColor: COLORS.error,
  },
  // Standard box input (search bar, filters)
  boxed: {
    border:         `1px solid ${COLORS.searchBorder}`,
    background:     COLORS.searchBg,
    padding:        '8px 12px',
    fontSize:       FONT.size.base,
    color:          COLORS.textPrimary,
    outline:        'none',
    width:          '100%',
    borderRadius:   RADIUS.none,
  },
};

// ─── Card Variants ────────────────────────────────────────────────────────────
export const CARD_VARIANTS = {
  // Ajio product card — sharp, clean, minimal
  product: {
    background:   COLORS.bgWhite,
    borderRadius: RADIUS.none,
    border:       `1px solid ${COLORS.borderLight}`,
    overflow:     'hidden',
    cursor:       'pointer',
    position:     'relative',
  },
  productHover: {
    boxShadow:    SHADOW.md,
  },
  // Info/UI cards (cart, checkout)
  ui: {
    background:   COLORS.bgWhite,
    borderRadius: RADIUS.md,
    border:       `1px solid ${COLORS.border}`,
    padding:      SPACING[6],
    boxShadow:    SHADOW.sm,
  },
};

// ─── Badge / Label Variants ──────────────────────────────────────────────────
export const BADGE_VARIANTS = {
  bestseller: {
    background:   '#2C4152',
    color:        '#FFFFFF',
    fontSize:     FONT.size.xs,
    fontWeight:   FONT.weight.bold,
    padding:      '2px 8px',
    letterSpacing: FONT.tracking.wide,
    textTransform: 'uppercase',
  },
  newArrival: {
    background:   COLORS.success,
    color:        '#FFFFFF',
    fontSize:     FONT.size.xs,
    fontWeight:   FONT.weight.bold,
    padding:      '2px 8px',
    letterSpacing: FONT.tracking.wide,
    textTransform: 'uppercase',
  },
  sale: {
    background:   COLORS.accent,
    color:        '#FFFFFF',
    fontSize:     FONT.size.xs,
    fontWeight:   FONT.weight.bold,
    padding:      '2px 8px',
    letterSpacing: FONT.tracking.wide,
    textTransform: 'uppercase',
  },
  discount: {
    color:        COLORS.success,
    fontSize:     FONT.size.sm,
    fontWeight:   FONT.weight.semibold,
  },
};

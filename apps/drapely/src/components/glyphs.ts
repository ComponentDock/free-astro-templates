/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them. This app needs circles (the search lens) and no
 * rects, so the circle branch of Glyph ships real geometry; the rect
 * branch is exercised by Glyph's own test with a literal of the same
 * shape (no icon package ships).
 */

/* ── Navbar island ────────────────────────────────────────────────────── */

/* chevron-down (the Home caret) */
export const chevronDownPaths: readonly string[] = ['m6 9 6 6 6-6']

/* search */
export const searchPaths: readonly string[] = ['m21 21-4.34-4.34']
export const searchCircles: readonly { cx: string; cy: string; r: string }[] = [
  {
    cx: '11',
    cy: '11',
    r: '8',
  },
]

/* heart (wishlist) */
export const heartPaths: readonly string[] = [
  'M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5',
]

/* shopping-bag */
export const shoppingBagPaths: readonly string[] = [
  'M16 10a4 4 0 0 1-8 0',
  'M3.103 6.034h17.794',
  'M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z',
]

/* menu (hamburger) */
export const menuPaths: readonly string[] = ['M4 5h16', 'M4 12h16', 'M4 19h16']

/* x (close) */
export const xPaths: readonly string[] = ['M18 6 6 18', 'm6 6 12 12']

/* ── Most Rated island ────────────────────────────────────────────────── */

/* chevron-left / chevron-right (carousel controls) */
export const chevronLeftPaths: readonly string[] = ['m15 18-6-6 6-6']
export const chevronRightPaths: readonly string[] = ['m9 18 6-6-6-6']

/* star (five-star rating rows) */
export const starPaths: readonly string[] = [
  'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z',
]

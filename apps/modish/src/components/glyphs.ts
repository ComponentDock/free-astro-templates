/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them (the credit-card icon's line element is folded into
 * equivalent "M … h …" path data because Icon.astro renders paths).
 *
 * This app needs: Menu / X / Search / User / ShoppingBag (the Navbar
 * island — Search and User carry circle bodies, live in island markup),
 * Lock / Gem / Truck (the static feature strip — Lock carries a rect,
 * Truck two circles), Heart / ShoppingBag (the static product cards) and
 * CreditCard (the footer payment marks — carries a rect).
 */

/** Navbar island (hamburger open/close). */
export const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16'] as const
export const xPaths = ['M18 6 6 18', 'm6 6 12 12'] as const

/** Navbar island search submit + account link (circle bodies). */
export const searchPaths = ['m21 21-4.34-4.34'] as const
export const searchCircles = [{ cx: '11', cy: '11', r: '8' }] as const

export const userPaths = ['M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2'] as const
export const userCircles = [{ cx: '12', cy: '7', r: '4' }] as const

/** Navbar island cart link. */
export const shoppingBagPaths = [
  'M16 10a4 4 0 0 1-8 0',
  'M3.103 6.034h17.794',
  'M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z',
] as const

/** Feature strip (static) — Lock carries a rect body. */
export const lockPaths = ['M7 11V7a5 5 0 0 1 10 0v4'] as const
export const lockRects = [{ x: '3', y: '11', width: '18', height: '11', rx: '2' }] as const

export const gemPaths = [
  'M10.5 3 8 9l4 13 4-13-2.5-6',
  'M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z',
  'M2 9h20',
] as const

export const truckPaths = [
  'M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2',
  'M15 18H9',
  'M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14',
] as const
export const truckCircles = [
  { cx: '17', cy: '18', r: '2' },
  { cx: '7', cy: '18', r: '2' },
] as const

/** Product-card hover actions (static). */
export const heartPaths = [
  'M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5',
] as const

/** Footer payment marks (static) — CreditCard carries a rect body. */
export const creditCardPaths = ['M2 10h20', 'M6 14h2'] as const
export const creditCardRects = [{ x: '2', y: '5', width: '20', height: '14', rx: '2' }] as const

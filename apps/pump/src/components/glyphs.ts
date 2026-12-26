/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them. This app needs circles (target, users, clock, award,
 * map-pin, search, sun) and a rect (mail), so every branch of Glyph.tsx and
 * Icon.astro ships real geometry. Brand glyphs (facebook / twitter /
 * instagram) are inline paths used by BrandIcon.
 */

/* ── Navbar + Hero islands ─────────────────────────────────────────────── */

/* menu (island) */
export const menuPaths: readonly string[] = ['M4 5h16', 'M4 12h16', 'M4 19h16']

/* x (island) */
export const xPaths: readonly string[] = ['M18 6 6 18', 'm6 6 12 12']

/* search (island) */
export const searchPaths: readonly string[] = ['m21 21-4.34-4.34']
export const searchCircles: readonly { cx: string; cy: string; r: string }[] = [
  {
    cx: '11',
    cy: '11',
    r: '8',
  },
]

/* moon (island) */
export const moonPaths: readonly string[] = [
  'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
]

/* sun (island) */
export const sunPaths: readonly string[] = [
  'M12 2v2',
  'M12 20v2',
  'm4.93 4.93 1.41 1.41',
  'm17.66 17.66 1.41 1.41',
  'M2 12h2',
  'M20 12h2',
  'm6.34 17.66-1.41 1.41',
  'm19.07 4.93-1.41 1.41',
]
export const sunCircles: readonly { cx: string; cy: string; r: string }[] = [
  {
    cx: '12',
    cy: '12',
    r: '4',
  },
]

/* chevronLeft (island) */
export const chevronLeftPaths: readonly string[] = ['m15 18-6-6 6-6']

/* chevronRight (island) */
export const chevronRightPaths: readonly string[] = ['m9 18 6-6-6-6']

/* target (static) */
export const targetCircles: readonly { cx: string; cy: string; r: string }[] = [
  {
    cx: '12',
    cy: '12',
    r: '10',
  },
  {
    cx: '12',
    cy: '12',
    r: '6',
  },
  {
    cx: '12',
    cy: '12',
    r: '2',
  },
]

/* dumbbell (static) */
export const dumbbellPaths: readonly string[] = [
  'M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z',
  'm2.5 21.5 1.4-1.4',
  'm20.1 3.9 1.4-1.4',
  'M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z',
  'm9.6 14.4 4.8-4.8',
]

/* trendingUp (static) */
export const trendingUpPaths: readonly string[] = ['M16 7h6v6', 'm22 7-8.5 8.5-5-5L2 17']

/* trophy (static) */
export const trophyPaths: readonly string[] = [
  'M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2',
  'M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2',
  'M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3',
  'M4 22h16',
  'M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z',
  'M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3',
]

/* users (static) */
export const usersPaths: readonly string[] = [
  'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
  'M16 3.128a4 4 0 0 1 0 7.744',
  'M22 21v-2a4 4 0 0 0-3-3.87',
]
export const usersCircles: readonly { cx: string; cy: string; r: string }[] = [
  {
    cx: '9',
    cy: '7',
    r: '4',
  },
]

/* heartPulse (static) */
export const heartPulsePaths: readonly string[] = [
  'M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5',
  'M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27',
]

/* flame (static) */
export const flamePaths: readonly string[] = [
  'M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4',
]

/* sparkles (static) */
export const sparklesPaths: readonly string[] = [
  'M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z',
  'M20 2v4',
  'M22 4h-4',
]
export const sparklesCircles: readonly { cx: string; cy: string; r: string }[] = [
  {
    cx: '4',
    cy: '20',
    r: '2',
  },
]

/* clock (static) */
export const clockPaths: readonly string[] = ['M12 6v6l4 2']
export const clockCircles: readonly { cx: string; cy: string; r: string }[] = [
  {
    cx: '12',
    cy: '12',
    r: '10',
  },
]

/* award (static) */
export const awardPaths: readonly string[] = [
  'm15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526',
]
export const awardCircles: readonly { cx: string; cy: string; r: string }[] = [
  {
    cx: '12',
    cy: '8',
    r: '6',
  },
]

/* check (static) */
export const checkPaths: readonly string[] = ['M20 6 9 17l-5-5']

/* star (static) */
export const starPaths: readonly string[] = [
  'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z',
]

/* mapPin (static) */
export const mapPinPaths: readonly string[] = [
  'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
]
export const mapPinCircles: readonly { cx: string; cy: string; r: string }[] = [
  {
    cx: '12',
    cy: '10',
    r: '3',
  },
]

/* phone (static) */
export const phonePaths: readonly string[] = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
]

/* mail (static) */
export const mailPaths: readonly string[] = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7']
export const mailRects: readonly {
  x: string
  y: string
  width: string
  height: string
  rx?: string
}[] = [
  {
    x: '2',
    y: '4',
    width: '20',
    height: '16',
    rx: '2',
  },
]

/* ── Brand glyphs (fill paths, BrandIcon) ──────────────────────────────── */
export const brandPaths = {
  facebook:
    'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  twitter:
    'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  instagram:
    'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
} as const

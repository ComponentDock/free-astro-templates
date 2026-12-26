/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them. The islands need circles (the sun core) and rects (the
 * mouse body); the static bands need circles (scissors / palette / sparkles /
 * map-pin) and rects (the mail body). Every glyph in this app renders through
 * the same path/circle/rect shape — no icon package ships.
 */

export type CircleGeom = { cx: string; cy: string; r: string; fill?: string }
export type RectGeom = { x: string; y: string; width: string; height: string; rx?: string }

/* ── Navbar island ─────────────────────────────────────────────── */

/* menu (hamburger) */
export const menuPaths: readonly string[] = ['M4 5h16', 'M4 12h16', 'M4 19h16']

/* x (close) */
export const xPaths: readonly string[] = ['M18 6 6 18', 'm6 6 12 12']

/* moon */
export const moonPaths: readonly string[] = [
  'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
]

/* sun (core circle + eight rays) */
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
export const sunCircles: readonly CircleGeom[] = [{ cx: '12', cy: '12', r: '4' }]

/* ── Hero + Testimonials islands (carousel chevrons) ───────────── */

/* chevron-left */
export const chevronLeftPaths: readonly string[] = ['m15 18-6-6 6-6']

/* chevron-right */
export const chevronRightPaths: readonly string[] = ['m9 18 6-6-6-6']

/* mouse (scroll indicator — rect body + wheel line) */
export const mousePaths: readonly string[] = ['M12 6v4']
export const mouseRects: readonly RectGeom[] = [
  { x: '5', y: '2', width: '14', height: '20', rx: '7' },
]

/* ── Testimonials island ───────────────────────────────────────── */

/* quote */
export const quotePaths: readonly string[] = [
  'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
  'M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
]

/* ── Services static band ──────────────────────────────────────── */

/* scissors (two blade paths + two finger rings) */
export const scissorsPaths: readonly string[] = [
  'M8.12 8.12 12 12',
  'M20 4 8.12 15.88',
  'M14.8 14.8 20 20',
]
export const scissorsCircles: readonly CircleGeom[] = [
  { cx: '6', cy: '6', r: '3' },
  { cx: '6', cy: '18', r: '3' },
]

/* palette (well path + four paint dots filled currentColor) */
export const palettePaths: readonly string[] = [
  'M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z',
]
export const paletteCircles: readonly CircleGeom[] = [
  { cx: '13.5', cy: '6.5', r: '.5', fill: 'currentColor' },
  { cx: '17.5', cy: '10.5', r: '.5', fill: 'currentColor' },
  { cx: '6.5', cy: '12.5', r: '.5', fill: 'currentColor' },
  { cx: '8.5', cy: '7.5', r: '.5', fill: 'currentColor' },
]

/* droplets */
export const dropletsPaths: readonly string[] = [
  'M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z',
  'M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97',
]

/* sparkles (main star + accent star + small circle) */
export const sparklesPaths: readonly string[] = [
  'M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z',
  'M20 2v4',
  'M22 4h-4',
]
export const sparklesCircles: readonly CircleGeom[] = [{ cx: '4', cy: '20', r: '2' }]

/* slice (single blade path) */
export const slicePaths: readonly string[] = [
  'M11 16.586V19a1 1 0 0 1 1 1H2L18.37 3.63a1 1 0 1 1 3 3l-9.663 9.663a1 1 0 0 1-1.414 0L8 14',
]

/* wand-sparkles (the "wand-2" alias in the reference) */
export const wandPaths: readonly string[] = [
  'm21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72',
  'm14 7 3 3',
  'M5 6v4',
  'M19 14v4',
  'M10 2v2',
  'M7 8H3',
  'M21 16h-4',
  'M11 3H9',
]

/* ── Footer static band ────────────────────────────────────────── */

/* map-pin (body path + lens circle) */
export const mapPinPaths: readonly string[] = [
  'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
]
export const mapPinCircles: readonly CircleGeom[] = [{ cx: '12', cy: '10', r: '3' }]

/* phone */
export const phonePaths: readonly string[] = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
]

/* mail (flap path + envelope rect) */
export const mailPaths: readonly string[] = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7']
export const mailRects: readonly RectGeom[] = [
  { x: '2', y: '4', width: '20', height: '16', rx: '2' },
]

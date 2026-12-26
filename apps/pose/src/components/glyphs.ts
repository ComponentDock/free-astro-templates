/**
 * glyphs — lucide geometry shared by the React island (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them. The island needs circles (the sparkles dot + the sun
 * lens), the static bands need circles (camera/users/map-pin/globe/user-plus
 * lenses) and rects (the mail envelope); lucide `line` nodes ship as their
 * equivalent paths (`M19 8v6`, `M22 11h-6`) so every glyph renders through
 * the same path/circle/rect shape. No icon package ships.
 */

export type CircleGeom = { cx: string; cy: string; r: string; fill?: string }
export type RectGeom = { x: string; y: string; width: string; height: string; rx?: string }

/* ── Navbar island ────────────────────────────────────────────────────── */

/* sparkles (the wordmark roundel) */
export const sparklesPaths: readonly string[] = [
  'M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z',
  'M20 2v4',
  'M22 4h-4',
]
export const sparklesCircles: readonly CircleGeom[] = [{ cx: '4', cy: '20', r: '2' }]

/* moon (dark-mode toggle, off state) */
export const moonPaths: readonly string[] = [
  'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
]

/* sun (dark-mode toggle, on state) */
export const sunCircles: readonly CircleGeom[] = [{ cx: '12', cy: '12', r: '4' }]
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

/* menu (hamburger) */
export const menuPaths: readonly string[] = ['M4 5h16', 'M4 12h16', 'M4 19h16']

/* x (close) */
export const xPaths: readonly string[] = ['M18 6 6 18', 'm6 6 12 12']

/* ── Static bands ─────────────────────────────────────────────────────── */

/* clapperboard (Fashion Shows) */
export const clapperboardPaths: readonly string[] = [
  'm12.296 3.464 3.02 3.956',
  'M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z',
  'M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  'm6.18 5.276 3.1 3.899',
]

/* landmark (Corporate Events) */
export const landmarkPaths: readonly string[] = [
  'M10 18v-7',
  'M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z',
  'M14 18v-7',
  'M18 18v-7',
  'M3 22h18',
  'M6 18v-7',
]

/* camera (Commercial Photo Shots) */
export const cameraPaths: readonly string[] = [
  'M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z',
]
export const cameraCircles: readonly CircleGeom[] = [{ cx: '12', cy: '13', r: '3' }]

/* users (Exhibitions/Trade Shows) */
export const usersPaths: readonly string[] = [
  'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
  'M16 3.128a4 4 0 0 1 0 7.744',
  'M22 21v-2a4 4 0 0 0-3-3.87',
]
export const usersCircles: readonly CircleGeom[] = [{ cx: '9', cy: '7', r: '4' }]

/* map-pin (Agency Details — Address, footer contact) */
export const mapPinPaths: readonly string[] = [
  'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
]
export const mapPinCircles: readonly CircleGeom[] = [{ cx: '12', cy: '10', r: '3' }]

/* phone (Agency Details — Phone, footer contact) */
export const phonePaths: readonly string[] = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
]

/* mail (Agency Details — Email, footer contact) */
export const mailPaths: readonly string[] = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7']
export const mailRects: readonly RectGeom[] = [
  { x: '2', y: '4', width: '20', height: '16', rx: '2' },
]

/* globe (Agency Details — Website) */
export const globePaths: readonly string[] = [
  'M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20',
  'M2 12h20',
]
export const globeCircles: readonly CircleGeom[] = [{ cx: '12', cy: '12', r: '10' }]

/* user-plus (Become A Model? block — lucide `line` nodes as paths) */
export const userPlusPaths: readonly string[] = [
  'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
  'M19 8v6',
  'M22 11h-6',
]
export const userPlusCircles: readonly CircleGeom[] = [{ cx: '9', cy: '7', r: '4' }]

/* graduation-cap (Model Courses block) */
export const graduationCapPaths: readonly string[] = [
  'M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z',
  'M22 10v6',
  'M6 12.5V16a6 3 0 0 0 12 0v-3.5',
]

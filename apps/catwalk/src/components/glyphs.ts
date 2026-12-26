/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them. The islands need circles (the search lens); the
 * static bands need circles (camera / map-pin / search lenses) and rects
 * (the briefcase, mail and video bodies). Every glyph in this app renders
 * through the same path/circle/rect shape — no icon package ships.
 */

export type CircleGeom = { cx: string; cy: string; r: string; fill?: string }
export type RectGeom = { x: string; y: string; width: string; height: string; rx?: string }

/* ── SearchBar + Services islands/bands ─────────────────────────── */

/* search */
export const searchPaths: readonly string[] = ['m21 21-4.34-4.34']
export const searchCircles: readonly CircleGeom[] = [{ cx: '11', cy: '11', r: '8' }]

/* ── Testimonials island ────────────────────────────────────────── */

/* chevron-left */
export const chevronLeftPaths: readonly string[] = ['m15 18-6-6 6-6']

/* chevron-right */
export const chevronRightPaths: readonly string[] = ['m9 18 6-6-6-6']

/* ── Hero + Services + About static bands ───────────────────────── */

/* arrow-right */
export const arrowRightPaths: readonly string[] = ['M5 12h14', 'm12 5 7 7-7 7']

/* handshake */
export const handshakePaths: readonly string[] = [
  'm11 17 2 2a1 1 0 1 0 3-3',
  'm14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4',
  'm21 3 1 11h-2',
  'M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3',
  'M3 4h8',
]

/* sparkles */
export const sparklesPaths: readonly string[] = [
  'M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z',
  'M20 2v4',
  'M22 4h-4',
]
export const sparklesCircles: readonly CircleGeom[] = [{ cx: '4', cy: '20', r: '2' }]

/* briefcase */
export const briefcasePaths: readonly string[] = ['M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16']
export const briefcaseRects: readonly RectGeom[] = [
  { x: '2', y: '6', width: '20', height: '14', rx: '2' },
]

/* shirt */
export const shirtPaths: readonly string[] = [
  'M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z',
]

/* camera */
export const cameraPaths: readonly string[] = [
  'M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z',
]
export const cameraCircles: readonly CircleGeom[] = [{ cx: '12', cy: '13', r: '3' }]

/* video */
export const videoPaths: readonly string[] = [
  'm16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5',
]
export const videoRects: readonly RectGeom[] = [
  { x: '2', y: '6', width: '14', height: '12', rx: '2' },
]

/* ── Footer static band ─────────────────────────────────────────── */

/* map-pin */
export const mapPinPaths: readonly string[] = [
  'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
]
export const mapPinCircles: readonly CircleGeom[] = [{ cx: '12', cy: '10', r: '3' }]

/* phone */
export const phonePaths: readonly string[] = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
]

/* mail */
export const mailPaths: readonly string[] = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7']
export const mailRects: readonly RectGeom[] = [
  { x: '2', y: '4', width: '20', height: '16', rx: '2' },
]

/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them — except the Package icon's `polyline` (points
 * "3.29 7 12 12 20.71 7"), which ships as its equivalent path
 * "M3.29 7L12 12 20.71 7" so the shared paths/circles/rects shape holds.
 * This app's islands need only Menu / X / ShoppingBag (paths-only), so the
 * circle and rect branches of Glyph.tsx are covered by the suite with
 * literal geometries (disclosed in the test), while the circle-carrying
 * glyphs (User, MapPin) and rect-carrying ones (Calendar, Mail) of this
 * design live in the static bands through `Icon.astro`.
 */

/* ── Navbar island (hamburger open/close + cart count) ─────────────────── */
export const menuPaths: readonly string[] = ['M4 5h16', 'M4 12h16', 'M4 19h16']

export const xPaths: readonly string[] = ['M18 6 6 18', 'm6 6 12 12']

export const shoppingBagPaths: readonly string[] = [
  'M16 10a4 4 0 0 1-8 0',
  'M3.103 6.034h17.794',
  'M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z',
]

/* ── Services band (static markup) ─────────────────────────────────────── */
export const rotateCcwPaths: readonly string[] = [
  'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8',
  'M3 3v5h5',
]

export const packagePaths: readonly string[] = [
  'M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z',
  'M12 22V12',
  'M3.29 7L12 12 20.71 7',
  'm7.5 4.27 9 5.15',
]

export const shieldCheckPaths: readonly string[] = [
  'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
  'm9 12 2 2 4-4',
]

/* ── Blog meta (static markup) ─────────────────────────────────────────── */
export const calendarPaths: readonly string[] = ['M8 2v3', 'M16 2v3', 'M3 9h18']
export const calendarRects: readonly {
  x: string
  y: string
  width: string
  height: string
  rx?: string
}[] = [{ x: '3', y: '3', width: '18', height: '18', rx: '2' }]

export const userPaths: readonly string[] = ['M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2']
export const userCircles: readonly { cx: string; cy: string; r: string }[] = [
  { cx: '12', cy: '7', r: '4' },
]

export const messageCirclePaths: readonly string[] = [
  'M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719',
]

/* ── Testimony band (static markup) ────────────────────────────────────── */
export const quotePaths: readonly string[] = [
  'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
  'M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
]

/* ── Footer contact rows (static markup) ───────────────────────────────── */
export const mapPinPaths: readonly string[] = [
  'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
]
export const mapPinCircles: readonly { cx: string; cy: string; r: string }[] = [
  { cx: '12', cy: '10', r: '3' },
]

export const phonePaths: readonly string[] = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
]

export const mailPaths: readonly string[] = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7']
export const mailRects: readonly {
  x: string
  y: string
  width: string
  height: string
  rx?: string
}[] = [{ x: '2', y: '4', width: '20', height: '16', rx: '2' }]

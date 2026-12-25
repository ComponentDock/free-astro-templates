/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them. This app's island needs only Menu / X (paths-only),
 * so the circle and rect branches of Glyph.tsx are covered by the suite
 * with literal geometries (disclosed in the test), while the circle-
 * carrying glyphs (Search, UserSearch, Smile, Ambulance, MapPin, Clock)
 * and rect-carrying ones (CalendarCheck, Mail) of this design live in the
 * static bands through `Icon.astro`.
 */

/* ── Navbar island (hamburger open/close) ─────────────────────────────── */
export const menuPaths: readonly string[] = ['M4 5h16', 'M4 12h16', 'M4 19h16']

/* ── Navbar island close glyph ──────────────────────────────────────────── */
export const xPaths: readonly string[] = ['M18 6 6 18', 'm6 6 12 12']

/* ── Utility bar (static markup) ────────────────────────────────────────── */
export const phonePaths: readonly string[] = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
]
export const searchPaths: readonly string[] = ['m21 21-4.34-4.34']
export const searchCircles: readonly { cx: string; cy: string; r: string }[] = [
  {
    cx: '11',
    cy: '11',
    r: '8',
  },
]

/* ── Quick-access feature bar tiles (static markup) ─────────────────────── */
export const buildingPaths: readonly string[] = [
  'M10 12h4',
  'M10 8h4',
  'M14 21v-3a2 2 0 0 0-4 0v3',
  'M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2',
  'M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16',
]
export const bookOpenPaths: readonly string[] = [
  'M12 5v16',
  'M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z',
]
export const userSearchPaths: readonly string[] = ['M10.3 15H7a4 4 0 0 0-4 4v2', 'm21 21-1.9-1.9']
export const userSearchCircles: readonly { cx: string; cy: string; r: string }[] = [
  {
    cx: '10',
    cy: '7',
    r: '4',
  },
  {
    cx: '17',
    cy: '17',
    r: '3',
  },
]
export const calendarCheckPaths: readonly string[] = [
  'M8 2v3',
  'M16 2v3',
  'M3 9h18',
  'm9 15 2 2 4-4',
]
export const calendarCheckRects: readonly {
  x: string
  y: string
  width: string
  height: string
  rx?: string
}[] = [
  {
    x: '3',
    y: '3',
    width: '18',
    height: '18',
    rx: '2',
  },
]

/* ── Department card roundels (static markup) ───────────────────────────── */
export const heartPulsePaths: readonly string[] = [
  'M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5',
  'M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27',
]
export const babyPaths: readonly string[] = [
  'M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5',
  'M15 12h.01',
  'M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1',
  'M9 12h.01',
]
export const bonePaths: readonly string[] = [
  'M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z',
]
export const brainPaths: readonly string[] = [
  'M12 18V5',
  'M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4',
  'M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5',
  'M17.997 5.125a4 4 0 0 1 2.526 5.77',
  'M18 18a4 4 0 0 0 2-7.464',
  'M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517',
  'M6 18a4 4 0 0 1-2-7.464',
  'M6.003 5.125a4 4 0 0 0-2.526 5.77',
]
export const smilePaths: readonly string[] = ['M15 10V9', 'M16.472 15a6 6 0 01-8.943 0', 'M9 10V9']
export const smileCircles: readonly { cx: string; cy: string; r: string }[] = [
  {
    cx: '12',
    cy: '12',
    r: '10',
  },
]
export const ambulancePaths: readonly string[] = [
  'M10 10H6',
  'M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2',
  'M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14',
  'M8 8v4',
  'M9 18h6',
]
export const ambulanceCircles: readonly { cx: string; cy: string; r: string }[] = [
  {
    cx: '17',
    cy: '18',
    r: '2',
  },
  {
    cx: '7',
    cy: '18',
    r: '2',
  },
]

/* ── Appointment + footer contact rows (static markup) ──────────────────── */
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
export const clockPaths: readonly string[] = ['M12 6v6l4 2']
export const clockCircles: readonly { cx: string; cy: string; r: string }[] = [
  {
    cx: '12',
    cy: '12',
    r: '10',
  },
]

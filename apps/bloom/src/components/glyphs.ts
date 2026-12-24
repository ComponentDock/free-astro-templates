/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them. This app's set carries BOTH circle geometry (the
 * CheckCircle2 ring in island markup, the Flower2 / MapPin / Clock bodies
 * in static markup) and rect geometry (the CalendarCheck body in island
 * markup, the Mail envelope in static markup) — all live in real markup
 * through the Icon.astro / Glyph.tsx branches.
 */

/** Navbar island (hamburger open/close). */
export const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16'] as const

export const xPaths = ['M18 6 6 18', 'm6 6 12 12'] as const

/** Appointment island submit — carries a rect body (the calendar). */
export const calendarCheckPaths = ['M8 2v3', 'M16 2v3', 'M3 9h18', 'm9 15 2 2 4-4'] as const
export const calendarCheckRects = [{ x: '3', y: '3', width: '18', height: '18', rx: '2' }] as const

/** Appointment island success — the check ring (circle body + stroke path). */
export const checkCirclePaths = ['m16 9-5.5 5.5L8 12'] as const
export const checkCircleCircles = [{ cx: '12', cy: '12', r: '10' }] as const

/** Footer brand roundel — Flower2 (circle body among the petal paths). */
export const flower2Paths = [
  'M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1',
  'M12 10v12',
  'M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z',
  'M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z',
] as const
export const flower2Circles = [{ cx: '12', cy: '8', r: '2' }] as const

/** Footer contact rows. */
export const mapPinPaths = [
  'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
] as const
export const mapPinCircles = [{ cx: '12', cy: '10', r: '3' }] as const

export const phonePaths = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
] as const

/** Mail — carries a rect body (the envelope). */
export const mailPaths = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'] as const
export const mailRects = [{ x: '2', y: '4', width: '20', height: '16', rx: '2' }] as const

/** Footer hours row — circle body (the clock face). */
export const clockPaths = ['M12 6v6l4 2'] as const
export const clockCircles = [{ cx: '12', cy: '12', r: '10' }] as const

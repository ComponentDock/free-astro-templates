/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them. This app's set carries BOTH circle geometry (the
 * Scissors handles, the Palette dots, the MapPin dot) and rect geometry (the
 * CalendarCheck body in island markup, the Mail envelope in static markup) —
 * all live in real markup through the Icon.astro / Glyph.tsx branches.
 */

/** Navbar island (hamburger open/close). */
export const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16'] as const

export const xPaths = ['M18 6 6 18', 'm6 6 12 12'] as const

/** Testimonials island (slider prev/next). */
export const chevronLeftPaths = ['m15 18-6-6 6-6'] as const

export const chevronRightPaths = ['m9 18 6-6-6-6'] as const

/** Testimonials island quote roundel. */
export const quotePaths = [
  'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
  'M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
] as const

/** Appointment island submit — carries a rect body (the calendar). */
export const calendarCheckPaths = ['M8 2v3', 'M16 2v3', 'M3 9h18', 'm9 15 2 2 4-4'] as const
export const calendarCheckRects = [{ x: '3', y: '3', width: '18', height: '18', rx: '2' }] as const

/** Appointment island success — the big check ring (paths only in lucide). */
export const checkCirclePaths = ['M21.801 10A10 10 0 1 1 17 3.335', 'm9 11 3 3L22 4'] as const

/** Services card 1 + footer brand roundel. */
export const scissorsPaths = ['M8.12 8.12 12 12', 'M20 4 8.12 15.88', 'M14.8 14.8 20 20'] as const
export const scissorsCircles = [
  { cx: '6', cy: '6', r: '3' },
  { cx: '6', cy: '18', r: '3' },
] as const

/** Services card 2. */
export const gemPaths = [
  'M10.5 3 8 9l4 13 4-13-2.5-6',
  'M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z',
  'M2 9h20',
] as const

/** Services card 3 — the palette dots are filled circles. */
export const palettePaths = [
  'M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z',
] as const
export const paletteCircles = [
  { cx: '13.5', cy: '6.5', r: '.5', fill: 'currentColor' },
  { cx: '17.5', cy: '10.5', r: '.5', fill: 'currentColor' },
  { cx: '6.5', cy: '12.5', r: '.5', fill: 'currentColor' },
  { cx: '8.5', cy: '7.5', r: '.5', fill: 'currentColor' },
] as const

/** Footer contact rows. */
export const mapPinPaths = [
  'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
] as const
export const mapPinCircles = [{ cx: '12', cy: '10', r: '3' }] as const

export const phonePaths = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
] as const

export const mailPaths = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'] as const
export const mailRects = [{ x: '2', y: '4', width: '20', height: '16', rx: '2' }] as const

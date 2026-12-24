/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them. This app's island set is Menu / X (the Navbar
 * drawer), Calendar (the appointment select — a rect body, live in island
 * markup) and Send (the newsletter submit, paths only); the static set
 * carries circle bodies (Stethoscope earpiece, Award medallion, User head,
 * MapPin pin) and rect bodies (CalendarDays / the Mail envelope), all
 * live in real markup through the Icon.astro branches.
 */

/** Navbar island (hamburger open/close). */
export const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16'] as const
export const xPaths = ['M18 6 6 18', 'm6 6 12 12'] as const

/** Appointment select adornment (island — rect body). */
export const calendarPaths = ['M8 2v3', 'M16 2v3', 'M3 9h18'] as const
export const calendarRects = [{ x: '3', y: '3', width: '18', height: '18', rx: '2' }] as const

/** Newsletter submit glyph (island). */
export const sendPaths = [
  'M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z',
  'm21.854 2.147-10.94 10.939',
] as const

/** Consultation play button (static). */
export const playPaths = [
  'M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z',
] as const

/** Choose-us features (static) — Stethoscope carries a circle body. */
export const stethoscopePaths = [
  'M11 2v2',
  'M5 2v2',
  'M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1',
  'M8 15a6 6 0 0 0 12 0v-3',
] as const
export const stethoscopeCircles = [{ cx: '20', cy: '10', r: '2' }] as const

/** Award medallion — circle body. */
export const awardPaths = [
  'm15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526',
] as const
export const awardCircles = [{ cx: '12', cy: '8', r: '6' }] as const

export const shieldCheckPaths = [
  'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
  'm9 12 2 2 4-4',
] as const

export const heartPulsePaths = [
  'M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5',
  'M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27',
] as const

/** Blog meta (static) — User carries a circle body, CalendarDays a rect. */
export const userPaths = ['M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2'] as const
export const userCircles = [{ cx: '12', cy: '7', r: '4' }] as const

export const calendarDaysPaths = [
  'M8 2v3',
  'M16 2v3',
  'M3 9h18',
  'M8 13h.01',
  'M12 13h.01',
  'M16 13h.01',
  'M8 17h.01',
  'M12 17h.01',
  'M16 17h.01',
] as const
export const calendarDaysRects = [{ x: '3', y: '3', width: '18', height: '18', rx: '2' }] as const

/** Footer contact rows (static) — MapPin carries a circle body. */
export const mapPinPaths = [
  'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
] as const
export const mapPinCircles = [{ cx: '12', cy: '10', r: '3' }] as const

export const phonePaths = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
] as const

/** Mail envelope — rect body. */
export const mailPaths = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'] as const
export const mailRects = [{ x: '2', y: '4', width: '20', height: '16', rx: '2' }] as const

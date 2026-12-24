/**
 * glyphs — lucide geometry shared by the React island (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them. This app's island set is Menu / X (the Navbar
 * drawer); the static set carries circle bodies (Palette dots, Scissors
 * rings, Sparkles star, CheckCircle2, Award medallion, User head, Clock
 * face, MapPin pin) and a rect body (CalendarDays / the Mail envelope),
 * all live in real markup through the Icon.astro branches.
 */

/** Navbar island (hamburger open/close). */
export const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16'] as const
export const xPaths = ['M18 6 6 18', 'm6 6 12 12'] as const

/** Services cards (static) — Palette carries four filled dots. */
export const palettePaths = [
  'M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z',
] as const
export const paletteCircles = [
  { cx: '13.5', cy: '6.5', r: '.5', fill: 'currentColor' },
  { cx: '17.5', cy: '10.5', r: '.5', fill: 'currentColor' },
  { cx: '6.5', cy: '12.5', r: '.5', fill: 'currentColor' },
  { cx: '8.5', cy: '7.5', r: '.5', fill: 'currentColor' },
] as const

export const scissorsPaths = ['M8.12 8.12 12 12', 'M20 4 8.12 15.88', 'M14.8 14.8 20 20'] as const
export const scissorsCircles = [
  { cx: '6', cy: '6', r: '3' },
  { cx: '6', cy: '18', r: '3' },
] as const

export const sparklesPaths = [
  'M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z',
  'M20 2v4',
  'M22 4h-4',
] as const
export const sparklesCircles = [{ cx: '4', cy: '20', r: '2' }] as const

/** Why-choose-us checklist (static) — CheckCircle2 (circle-check). */
export const circleCheckPaths = ['m16 9-5.5 5.5L8 12'] as const
export const circleCheckCircles = [{ cx: '12', cy: '12', r: '10' }] as const

/** Experts certificate strip (static) — Award medallion, circle body. */
export const awardPaths = [
  'm15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526',
] as const
export const awardCircles = [{ cx: '12', cy: '8', r: '6' }] as const

/** Blog meta (static) — CalendarDays ships a rect body. */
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

export const userPaths = ['M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2'] as const
export const userCircles = [{ cx: '12', cy: '7', r: '4' }] as const

/** Footer contact rows (static) — Clock face, Mail envelope, MapPin pin. */
export const clockPaths = ['M12 6v6l4 2'] as const
export const clockCircles = [{ cx: '12', cy: '12', r: '10' }] as const

export const mailPaths = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'] as const
export const mailRects = [{ x: '2', y: '4', width: '20', height: '16', rx: '2' }] as const

export const mapPinPaths = [
  'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
] as const
export const mapPinCircles = [{ cx: '12', cy: '10', r: '3' }] as const

export const phonePaths = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
] as const

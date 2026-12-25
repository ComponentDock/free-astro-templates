/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them. This app's set carries BOTH circle geometry (the User
 * head, the Eye pupil, the MapPin dot — all live in static markup) and rect
 * geometry (the CalendarDays frame and the Mail envelope in static markup)
 * — the island itself is paths-only (Menu / X).
 */

/* ── Navbar island (hamburger open/close) ─────────────────────────────── */
export const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16'] as const

export const xPaths = ['M18 6 6 18', 'm6 6 12 12'] as const

/* ── Hero CTA arrow (static markup) ───────────────────────────────────── */
export const arrowRightPaths = ['M5 12h14', 'm12 5 7 7-7 7'] as const

/* ── Testimonials band quote mark (static markup) ─────────────────────── */
export const quotePaths = [
  'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
  'M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
] as const

/* ── Blog card meta (static markup) ───────────────────────────────────── */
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

/* ── Shop hover actions (static markup) ───────────────────────────────── */
export const shoppingBagPaths = [
  'M16 10a4 4 0 0 1-8 0',
  'M3.103 6.034h17.794',
  'M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z',
] as const

export const eyePaths = [
  'M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0',
] as const
export const eyeCircles = [{ cx: '12', cy: '12', r: '3' }] as const

export const heartPaths = [
  'M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5',
] as const

/* ── Footer contact rows (static markup) ──────────────────────────────── */
export const mapPinPaths = [
  'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
] as const
export const mapPinCircles = [{ cx: '12', cy: '10', r: '3' }] as const

export const phonePaths = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
] as const

export const mailPaths = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'] as const
export const mailRects = [{ x: '2', y: '4', width: '20', height: '16', rx: '2' }] as const

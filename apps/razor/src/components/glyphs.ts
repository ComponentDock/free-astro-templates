/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them.
 */

export const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16'] as const

export const xPaths = ['M18 6 6 18', 'm6 6 12 12'] as const

export const playPaths = [
  'M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z',
] as const

export const quotePaths = [
  'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
  'M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
] as const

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

export const clockPaths = ['M12 6v6l4 2'] as const

export const clockCircles = [{ cx: '12', cy: '12', r: '10' }] as const

export const phonePaths = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
] as const

export const mapPinPaths = [
  'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
] as const

export const mapPinCircles = [{ cx: '12', cy: '10', r: '3' }] as const

export const mailPaths = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'] as const

export const mailRects = [{ x: '2', y: '4', width: '20', height: '16', rx: '2' }] as const

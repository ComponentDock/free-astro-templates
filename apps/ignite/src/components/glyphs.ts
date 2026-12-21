/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them.
 *
 * This app needs: Flame (navbar + footer mark), Menu / Moon / Sun / X /
 * Phone (navbar island), Users (groups island), ArrowRight / CalendarDays
 * / Clock (events band), Play / Mic / BookOpen (media band), Quote / Star
 * (testimonials), Mail / MapPin / Phone / Clock / Flame (footer).
 *
 * Lucide's `line` nodes fold into an `M … L …` path; nodes that only carry
 * a circle or a rect ship through the `circles` / `rects` branches (Sun,
 * Users, Clock, MapPin carry circles; CalendarDays, Mic, Mail carry rects).
 */

export const flamePaths = [
  'M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4',
] as const

export const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16'] as const

export const moonPaths = [
  'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
] as const

export const sunPaths = [
  'M12 2v2',
  'M12 20v2',
  'm4.93 4.93 1.41 1.41',
  'm17.66 17.66 1.41 1.41',
  'M2 12h2',
  'M20 12h2',
  'm6.34 17.66-1.41 1.41',
  'm19.07 4.93-1.41 1.41',
] as const

export const sunCircles = [
  {
    cx: '12',
    cy: '12',
    r: '4',
  },
] as const

export const xPaths = ['M18 6 6 18', 'm6 6 12 12'] as const

export const phonePaths = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
] as const

export const usersPaths = [
  'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
  'M16 3.128a4 4 0 0 1 0 7.744',
  'M22 21v-2a4 4 0 0 0-3-3.87',
] as const

export const usersCircles = [
  {
    cx: '9',
    cy: '7',
    r: '4',
  },
] as const

export const arrowRightPaths = ['M5 12h14', 'm12 5 7 7-7 7'] as const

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

export const calendarDaysRects = [
  {
    width: '18',
    height: '18',
    x: '3',
    y: '3',
    rx: '2',
  },
] as const

export const clockPaths = ['M12 6v6l4 2'] as const

export const clockCircles = [
  {
    cx: '12',
    cy: '12',
    r: '10',
  },
] as const

export const playPaths = [
  'M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z',
] as const

export const micPaths = ['M12 19v3', 'M19 10v2a7 7 0 0 1-14 0v-2'] as const

export const micRects = [
  {
    width: '6',
    height: '13',
    x: '9',
    y: '2',
    rx: '3',
  },
] as const

export const bookOpenPaths = [
  'M12 5v16',
  'M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z',
] as const

export const quotePaths = [
  'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
  'M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
] as const

export const starPaths = [
  'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z',
] as const

export const mailPaths = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'] as const

export const mailRects = [
  {
    width: '20',
    height: '16',
    x: '2',
    y: '4',
    rx: '2',
  },
] as const

export const mapPinPaths = [
  'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
] as const

export const mapPinCircles = [
  {
    cx: '12',
    cy: '10',
    r: '3',
  },
] as const

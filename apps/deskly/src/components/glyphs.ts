/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them.
 *
 * This app needs: Building2 (navbar + footer logo mark), Menu / Moon / Sun /
 * X (navbar island), Star (hero badge + testimonials), Play (hero "Watch
 * Demo"), ArrowRight (space cards), Armchair / Users / Building2 /
 * DoorOpen (space cards), Wifi / Coffee / Clock / Phone / CalendarDays /
 * Bike / ShowerHead / Printer (amenities), Zap / Users / PartyPopper +
 * CalendarClock (community events), Check (pricing island), Quote
 * (testimonials), MapPin / Phone / Mail (footer address), ChevronDown
 * (FAQ island).
 *
 * Lucide's `line` nodes fold into an `M … L …` path; nodes that only carry
 * a circle or a rect ship through the `circles` / `rects` branches (Clock,
 * Bike, Sun, Users, MapPin, CalendarDays, Printer, Mail).
 */

export const starPaths = [
  'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z',
] as const

export const playPaths = [
  'M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z',
] as const

export const arrowRightPaths = ['M5 12h14', 'm12 5 7 7-7 7'] as const

export const armchairPaths = [
  'M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3',
  'M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z',
  'M5 18v2',
  'M19 18v2',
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

export const building2Paths = [
  'M10 12h4',
  'M10 8h4',
  'M14 21v-3a2 2 0 0 0-4 0v3',
  'M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2',
  'M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16',
] as const

export const doorOpenPaths = [
  'M10 21H2',
  'M10 3H7a2 2 0 00-2 2v16',
  'M14 12h.01',
  'M19 21V5a2 2 0 00-1.675-1.974l-6.163-1.013A1 1 0 0010 3v18a1 1 0 001.124.992z',
  'M22 21h-3',
] as const

export const wifiPaths = [
  'M12 20h.01',
  'M2 8.82a15 15 0 0 1 20 0',
  'M5 12.859a10 10 0 0 1 14 0',
  'M8.5 16.429a5 5 0 0 1 7 0',
] as const

export const coffeePaths = [
  'M10 2v2',
  'M14 2v2',
  'M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1',
  'M6 2v2',
] as const

export const clockPaths = ['M12 6v6l4 2'] as const

export const clockCircles = [
  {
    cx: '12',
    cy: '12',
    r: '10',
  },
] as const

export const phonePaths = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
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

export const calendarDaysRects = [
  {
    x: '3',
    y: '3',
    width: '18',
    height: '18',
    rx: '2',
  },
] as const

export const bikePaths = ['M12 17.5V14l-3-3 4-3 2 3h2'] as const

export const bikeCircles = [
  {
    cx: '18.5',
    cy: '17.5',
    r: '3.5',
  },
  {
    cx: '5.5',
    cy: '17.5',
    r: '3.5',
  },
  {
    cx: '15',
    cy: '5',
    r: '1',
  },
] as const

export const showerHeadPaths = [
  'm4 4 2.5 2.5',
  'M13.5 6.5a4.95 4.95 0 0 0-7 7',
  'M15 5 5 15',
  'M14 17v.01',
  'M10 16v.01',
  'M13 13v.01',
  'M16 10v.01',
  'M11 20v.01',
  'M17 14v.01',
  'M20 11v.01',
] as const

export const printerPaths = [
  'M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2',
  'M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6',
] as const

export const printerRects = [
  {
    x: '6',
    y: '14',
    width: '12',
    height: '8',
    rx: '1',
  },
] as const

export const calendarClockPaths = [
  'M16 14v2.2l1.6 1',
  'M16 2v3',
  'M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338',
  'M3 9h5.859',
  'M8 2v3',
] as const

export const calendarClockCircles = [
  {
    cx: '16',
    cy: '16',
    r: '6',
  },
] as const

export const partyPopperPaths = [
  'M5.8 11.3 2 22l10.7-3.79',
  'M4 3h.01',
  'M22 8h.01',
  'M15 2h.01',
  'M22 20h.01',
  'm22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10',
  'm22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17',
  'm11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7',
  'M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z',
] as const

export const zapPaths = [
  'M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z',
] as const

export const quotePaths = [
  'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
  'M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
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

export const mailPaths = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'] as const

export const mailRects = [
  {
    x: '2',
    y: '4',
    width: '20',
    height: '16',
    rx: '2',
  },
] as const

export const checkPaths = ['M20 6 9 17l-5-5'] as const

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

export const chevronDownPaths = ['m6 9 6 6 6-6'] as const

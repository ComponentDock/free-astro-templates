/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules and are strings exactly as lucide writes
 * them; lines are folded into path data because Glyph and Icon render paths,
 * circles and rects only.
 *
 * This app needs: Truck (navbar + services + footer), Moon / Sun / Menu / X
 * (navbar), BadgeCheck / ArrowRight / Phone / ShieldCheck (hero + CTA +
 * quote sidebar), Route / Building2 / Boxes / Warehouse / Piano (services),
 * MapPin / Clock (service areas), Check (pricing + quote form), Quote /
 * ChevronLeft / ChevronRight (testimonials), CircleCheck (quote
 * confirmation), ChevronDown (FAQ) and Mail (footer).
 */
export const truckPaths = [
  'M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2',
  'M15 18H9',
  'M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14',
]
export const truckCircles = [
  { cx: '17', cy: '18', r: '2' },
  { cx: '7', cy: '18', r: '2' },
] as const
export const moonPaths = [
  'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
]
export const sunPaths = [
  'M12 2v2',
  'M12 20v2',
  'm4.93 4.93 1.41 1.41',
  'm17.66 17.66 1.41 1.41',
  'M2 12h2',
  'M20 12h2',
  'm6.34 17.66-1.41 1.41',
  'm19.07 4.93-1.41 1.41',
]
export const sunCircles = [{ cx: '12', cy: '12', r: '4' }] as const
export const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16']
export const xPaths = ['M18 6 6 18', 'm6 6 12 12']
export const badgeCheckPaths = [
  'M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z',
  'm16 9-5.5 5.5L8 12',
]
export const arrowRightPaths = ['M5 12h14', 'm12 5 7 7-7 7']
export const phonePaths = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
]
export const shieldCheckPaths = [
  'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
  'm9 12 2 2 4-4',
]
export const routeCircles = [
  { cx: '6', cy: '19', r: '3' },
  { cx: '18', cy: '5', r: '3' },
] as const
export const routePaths = ['M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15']
export const building2Paths = [
  'M10 12h4',
  'M10 8h4',
  'M14 21v-3a2 2 0 0 0-4 0v3',
  'M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2',
  'M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16',
]
export const boxesPaths = [
  'M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z',
  'm7 16.5-4.74-2.85',
  'm7 16.5 5-3',
  'M7 16.5v5.17',
  'M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z',
  'm17 16.5-5-3',
  'm17 16.5 4.74-2.85',
  'M17 16.5v5.17',
  'M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z',
  'M12 8 7.26 5.15',
  'm12 8 4.74-2.85',
  'M12 13.5V8',
]
export const warehousePaths = [
  'M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11',
  'M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z',
  'M6 13h12',
  'M6 17h12',
]
export const pianoPaths = [
  'M10 13v4',
  'M14 13v4',
  'M18 13v4',
  'M2 13h20',
  'M22 11.5A3.5 3.5 0 0018.5 8a3.52 3.52 0 01-3.173-2A7 7 0 002 9v10a2 2 0 002 2h16a2 2 0 002-2z',
  'M6 13v4',
]
export const clockCircles = [{ cx: '12', cy: '12', r: '10' }] as const
export const clockPaths = ['M12 6v6l4 2']
export const mapPinCircles = [{ cx: '12', cy: '10', r: '3' }] as const
export const mapPinPaths = [
  'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
]
export const checkPaths = ['M20 6 9 17l-5-5']
export const quotePaths = [
  'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
  'M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
]
export const chevronLeftPaths = ['m15 18-6-6 6-6']
export const chevronRightPaths = ['m9 18 6-6-6-6']
export const chevronDownPaths = ['m6 9 6 6 6-6']
export const circleCheckCircles = [{ cx: '12', cy: '12', r: '10' }] as const
export const circleCheckPaths = ['m16 9-5.5 5.5L8 12']
export const mailPaths = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7']
export const mailRects = [{ x: '2', y: '4', width: '20', height: '16', rx: '2' }] as const

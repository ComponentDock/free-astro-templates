/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them.
 *
 * This app needs: Menu / X / MapPin / Phone (navbar island), Quote
 * (testimonial island), Send (appointment island), Wrench (intro strip),
 * Droplet / Disc / BatteryCharging / Cog / Truck / Wrench / ChevronRight
 * (services band) and MapPin / Phone / Mail / Clock (footer).
 *
 * Lucide's `line` nodes fold into an `M … L …` path; nodes that only carry
 * a circle or a rect ship through the `circles` / `rects` branches (Disc is
 * circles-only; MapPin, Cog, Truck and Clock carry circles; Mail carries a
 * rect).
 */

export const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16'] as const

export const xPaths = ['M18 6 6 18', 'm6 6 12 12'] as const

export const mapPinPaths = [
  'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
] as const

export const mapPinCircles = [{ cx: '12', cy: '10', r: '3' }] as const

export const phonePaths = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
] as const

export const wrenchPaths = [
  'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z',
] as const

export const dropletPaths = [
  'M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z',
] as const

/** Disc is circles-only — lucide authors it with no path nodes. */
export const discCircles = [
  { cx: '12', cy: '12', r: '10' },
  { cx: '12', cy: '12', r: '2' },
] as const

export const batteryChargingPaths = [
  'm11 7-3 5h4l-3 5',
  'M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935',
  'M22 14v-4',
  'M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936',
] as const

export const cogPaths = [
  'M11 10.27 7 3.34',
  'm11 13.73-4 6.93',
  'M12 22v-2',
  'M12 2v2',
  'M14 12h8',
  'm17 20.66-1-1.73',
  'm17 3.34-1 1.73',
  'M2 12h2',
  'm20.66 17-1.73-1',
  'm20.66 7-1.73 1',
  'm3.34 17 1.73-1',
  'm3.34 7 1.73 1',
] as const

export const cogCircles = [
  { cx: '12', cy: '12', r: '2' },
  { cx: '12', cy: '12', r: '8' },
] as const

export const truckPaths = [
  'M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2',
  'M15 18H9',
  'M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14',
] as const

export const truckCircles = [
  { cx: '17', cy: '18', r: '2' },
  { cx: '7', cy: '18', r: '2' },
] as const

export const chevronRightPaths = ['m9 18 6-6-6-6'] as const

export const quotePaths = [
  'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
  'M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
] as const

export const sendPaths = [
  'M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z',
  'm21.854 2.147-10.94 10.939',
] as const

export const mailPaths = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'] as const

export const mailRects = [{ width: '20', height: '16', x: '2', y: '4', rx: '2' }] as const

export const clockPaths = ['M12 6v6l4 2'] as const

export const clockCircles = [{ cx: '12', cy: '12', r: '10' }] as const

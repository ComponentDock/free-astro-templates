/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them.
 */

export const clockPaths = ['M12 6v6l4 2'] as const
export const clockCircles = [{ cx: '12', cy: '12', r: '10' }] as const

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

export const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16'] as const

export const xPaths = ['M18 6 6 18', 'm6 6 12 12'] as const

export const calendarCheckPaths = ['M8 2v3', 'M16 2v3', 'M3 9h18', 'm9 15 2 2 4-4'] as const
export const calendarCheckRects = [{ x: '3', y: '3', width: '18', height: '18', rx: '2' }] as const

export const chevronLeftPaths = ['m15 18-6-6 6-6'] as const

export const chevronRightPaths = ['m9 18 6-6-6-6'] as const

export const usersPaths = [
  'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
  'M16 3.128a4 4 0 0 1 0 7.744',
  'M22 21v-2a4 4 0 0 0-3-3.87',
] as const
export const usersCircles = [{ cx: '9', cy: '7', r: '4' }] as const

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

export const zapPaths = [
  'M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z',
] as const

export const carPaths = [
  'M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2',
  'M9 17h6',
] as const
export const carCircles = [
  { cx: '7', cy: '17', r: '2' },
  { cx: '17', cy: '17', r: '2' },
] as const

export const thermometerPaths = ['M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z'] as const

export const gaugePaths = ['m12 14 4-4', 'M3.34 19a10 10 0 1 1 17.32 0'] as const

export const dropletPaths = [
  'M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z',
] as const

export const cpuPaths = [
  'M12 20v2',
  'M12 2v2',
  'M17 20v2',
  'M17 2v2',
  'M2 12h2',
  'M2 17h2',
  'M2 7h2',
  'M20 12h2',
  'M20 17h2',
  'M20 7h2',
  'M7 20v2',
  'M7 2v2',
] as const
export const cpuRects = [
  { x: '4', y: '4', width: '16', height: '16', rx: '2' },
  { x: '8', y: '8', width: '8', height: '8', rx: '1' },
] as const

export const batteryPaths = ['M 22 14 L 22 10'] as const
export const batteryRects = [{ x: '2', y: '6', width: '16', height: '12', rx: '2' }] as const

export const smilePaths = ['M15 10V9', 'M16.472 15a6 6 0 01-8.943 0', 'M9 10V9'] as const
export const smileCircles = [{ cx: '12', cy: '12', r: '10' }] as const

export const percentPaths = ['M19 5 L5 19'] as const
export const percentCircles = [
  { cx: '6.5', cy: '6.5', r: '2.5' },
  { cx: '17.5', cy: '17.5', r: '2.5' },
] as const

export const quotePaths = [
  'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
  'M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
] as const

export const starPaths = [
  'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z',
] as const

export const messageCirclePaths = [
  'M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719',
] as const

export const mailPaths = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'] as const
export const mailRects = [{ x: '2', y: '4', width: '20', height: '16', rx: '2' }] as const

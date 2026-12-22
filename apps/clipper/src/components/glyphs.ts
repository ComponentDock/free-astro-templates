/**
 * glyphs — lucide geometry shared by the React island (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them.
 */

export const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16'] as const

export const xPaths = ['M18 6 6 18', 'm6 6 12 12'] as const

export const phonePaths = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
] as const

export const mapPinPaths = [
  'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
] as const

export const mapPinCircles = [{ cx: '12', cy: '10', r: '3' }] as const

export const clockPaths = ['M12 6v6l4 2'] as const

export const clockCircles = [{ cx: '12', cy: '12', r: '10' }] as const

export const arrowLeftPaths = ['m12 19-7-7 7-7', 'M19 12H5'] as const

export const arrowRightPaths = ['M5 12h14', 'm12 5 7 7-7 7'] as const

export const scissorsPaths = ['M8.12 8.12 12 12', 'M20 4 8.12 15.88', 'M14.8 14.8 20 20'] as const

export const scissorsCircles = [
  { cx: '6', cy: '6', r: '3' },
  { cx: '6', cy: '18', r: '3' },
] as const

export const sprayCanPaths = [
  'M3 3h.01',
  'M7 5h.01',
  'M11 7h.01',
  'M3 7h.01',
  'M7 9h.01',
  'M3 11h.01',
  'm19 9 2 2v10c0 .6-.4 1-1 1h-6c-.6 0-1-.4-1-1V11l2-2',
  'm13 14 8-2',
  'm13 19 8-2',
] as const

export const sprayCanRects = [{ width: '4', height: '4', x: '15', y: '5' }] as const

export const dropletsPaths = [
  'M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z',
  'M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97',
] as const

export const sparklesPaths = [
  'M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z',
  'M20 2v4',
  'M22 4h-4',
] as const

export const sparklesCircles = [{ cx: '4', cy: '20', r: '2' }] as const

export const brushPaths = [
  'm11 10 3 3',
  'M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z',
  'M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031',
] as const

export const wavesPaths = [
  'M2 12q2.5 2 5 0t5 0 5 0 5 0',
  'M2 19q2.5 2 5 0t5 0 5 0 5 0',
  'M2 5q2.5 2 5 0t5 0 5 0 5 0',
] as const

export const playPaths = [
  'M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z',
] as const

export const mailPaths = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'] as const

export const mailRects = [{ width: '20', height: '16', x: '2', y: '4', rx: '2' }] as const

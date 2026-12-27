/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them; `line` elements are folded into path data because
 * Glyph and Icon render paths, circles and rects only.
 */

/** One SVG child: a path, or a rect/circle shape with its attributes. */
export type GlyphEntry =
  | { readonly d: string }
  | { readonly tag: 'rect' | 'circle'; readonly attrs: Readonly<Record<string, string>> }

/** lucide `moon` — 1 entries. */
export const moonPaths = [
  {
    d: 'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
  },
] as const

/** lucide `sun` — 9 entries. */
export const sunPaths = [
  { tag: 'circle', attrs: { cx: '12', cy: '12', r: '4' } },
  { d: 'M12 2v2' },
  { d: 'M12 20v2' },
  { d: 'm4.93 4.93 1.41 1.41' },
  { d: 'm17.66 17.66 1.41 1.41' },
  { d: 'M2 12h2' },
  { d: 'M20 12h2' },
  { d: 'm6.34 17.66-1.41 1.41' },
  { d: 'm19.07 4.93-1.41 1.41' },
] as const

/** lucide `sparkle` — 1 entries. */
export const sparklePaths = [
  {
    d: 'M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z',
  },
] as const

/** lucide `chevron-left` — 1 entries. */
export const chevronLeftPaths = [{ d: 'm15 18-6-6 6-6' }] as const

/** lucide `chevron-right` — 1 entries. */
export const chevronRightPaths = [{ d: 'm9 18 6-6-6-6' }] as const

/** lucide `arrow-up` — 2 entries. */
export const arrowUpPaths = [{ d: 'm5 12 7-7 7 7' }, { d: 'M12 19V5' }] as const

/** lucide `calendar` — 4 entries. */
export const calendarPaths = [
  { d: 'M8 2v3' },
  { d: 'M16 2v3' },
  { tag: 'rect', attrs: { x: '3', y: '3', width: '18', height: '18', rx: '2' } },
  { d: 'M3 9h18' },
] as const

/** lucide `user` — 2 entries. */
export const userPaths = [
  { d: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2' },
  { tag: 'circle', attrs: { cx: '12', cy: '7', r: '4' } },
] as const

/** lucide `message-circle` — 1 entries. */
export const messageCirclePaths = [
  {
    d: 'M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719',
  },
] as const

/** lucide `play` — 1 entries. */
export const playPaths = [
  { d: 'M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z' },
] as const

/** lucide `search` — 2 entries. */
export const searchPaths = [
  { d: 'm21 21-4.34-4.34' },
  { tag: 'circle', attrs: { cx: '11', cy: '11', r: '8' } },
] as const

/** lucide `folder` — 1 entries. */
export const folderPaths = [
  {
    d: 'M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z',
  },
] as const

/** lucide `tag` — 2 entries. */
export const tagPaths = [
  {
    d: 'M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z',
  },
  { tag: 'circle', attrs: { cx: '7.5', cy: '7.5', r: '.5' } },
] as const

/** lucide `share-2` — 5 entries. */
export const share2Paths = [
  { tag: 'circle', attrs: { cx: '18', cy: '5', r: '3' } },
  { tag: 'circle', attrs: { cx: '6', cy: '12', r: '3' } },
  { tag: 'circle', attrs: { cx: '18', cy: '19', r: '3' } },
  { d: 'M8.59 13.51L15.42 17.49' },
  { d: 'M15.41 6.51L8.59 10.49' },
] as const

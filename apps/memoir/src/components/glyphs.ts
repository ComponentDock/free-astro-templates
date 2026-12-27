/**
 * Icon geometry for this app — extracted from the reference repo's
 * lucide-react icon modules (v1.48.0, `node` arrays), no icon package
 * ships. Each entry is a path (`{ d }`) or a shape (`rect` / `circle`
 * with attributes), in the icon's own order. The islands render these
 * through `Glyph.tsx`; the static bands render them through `Icon.astro`.
 */

/** One SVG child: a path, or a rect/circle shape with its attributes. */
export type GlyphEntry =
  | { readonly d: string }
  | { readonly tag: 'rect' | 'circle'; readonly attrs: Readonly<Record<string, string>> }

/** lucide `menu` — 3 entries. */
export const menuPaths = [{ d: 'M4 5h16' }, { d: 'M4 12h16' }, { d: 'M4 19h16' }] as const

/** lucide `x` — 2 entries. */
export const xPaths = [{ d: 'M18 6 6 18' }, { d: 'm6 6 12 12' }] as const

/** lucide `send` — 2 entries. */
export const sendPaths = [
  {
    d: 'M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z',
  },
  { d: 'm21.854 2.147-10.94 10.939' },
] as const

/** lucide `heart` — 1 entries. */
export const heartPaths = [
  {
    d: 'M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5',
  },
] as const

/** lucide `chevron-left` — 1 entries. */
export const chevronLeftPaths = [{ d: 'm15 18-6-6 6-6' }] as const

/** lucide `chevron-right` — 1 entries. */
export const chevronRightPaths = [{ d: 'm9 18 6-6-6-6' }] as const

/** lucide `calendar` — 4 entries. */
export const calendarPaths = [
  { d: 'M8 2v3' },
  { d: 'M16 2v3' },
  { tag: 'rect', attrs: { x: '3', y: '3', width: '18', height: '18', rx: '2' } },
  { d: 'M3 9h18' },
] as const

/** lucide `folder` — 1 entries. */
export const folderPaths = [
  {
    d: 'M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z',
  },
] as const

/** lucide `message-circle` — 1 entries. */
export const messageCirclePaths = [
  {
    d: 'M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719',
  },
] as const

/** lucide `arrow-right` — 2 entries. */
export const arrowRightPaths = [{ d: 'M5 12h14' }, { d: 'm12 5 7 7-7 7' }] as const

/** lucide `search` — 2 entries. */
export const searchPaths = [
  { d: 'm21 21-4.34-4.34' },
  { tag: 'circle', attrs: { cx: '11', cy: '11', r: '8' } },
] as const

/** lucide `user` — 2 entries. */
export const userPaths = [
  { d: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2' },
  { tag: 'circle', attrs: { cx: '12', cy: '7', r: '4' } },
] as const

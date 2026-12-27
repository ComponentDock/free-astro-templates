/**
 * glyphs — lucide geometry for the React islands (rendered through Glyph).
 * Values are extracted from the reference repo's lucide-react icon modules
 * (v1.48.0) and are strings exactly as lucide writes them; `line` elements
 * are folded into path data because Glyph renders paths and circles only.
 * Every icon the islands use is declared here: cloud/menu/moon/search/sun/x
 * (Navbar), arrow-right/chevron-left/chevron-right (hero, carousels,
 * subscribe) and play (video section). The static bands carry no lucide
 * geometry — the footer's social marks ship as `BrandIcon.astro`.
 */

/** One SVG child: a path, or a circle shape with its attributes. */
export type GlyphEntry =
  | { readonly d: string }
  | { readonly tag: 'circle'; readonly attrs: Readonly<Record<string, string>> }

/** lucide `cloud` — 1 entry. */
export const cloudPaths = [{ d: 'M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z' }] as const

/** lucide `menu` — 3 entries. */
export const menuPaths = [{ d: 'M4 5h16' }, { d: 'M4 12h16' }, { d: 'M4 19h16' }] as const

/** lucide `moon` — 1 entry. */
export const moonPaths = [
  {
    d: 'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
  },
] as const

/** lucide `search` — 1 path + 1 circle. */
export const searchPaths = [
  { d: 'm21 21-4.34-4.34' },
  { tag: 'circle', attrs: { cx: '11', cy: '11', r: '8' } },
] as const

/** lucide `sun` — 1 circle + 8 entries. */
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

/** lucide `x` — 2 entries. */
export const xPaths = [{ d: 'M18 6 6 18' }, { d: 'm6 6 12 12' }] as const

/** lucide `arrow-right` — 2 entries. */
export const arrowRightPaths = [{ d: 'M5 12h14' }, { d: 'm12 5 7 7-7 7' }] as const

/** lucide `chevron-left` — 1 entry. */
export const chevronLeftPaths = [{ d: 'm15 18-6-6 6-6' }] as const

/** lucide `chevron-right` — 1 entry. */
export const chevronRightPaths = [{ d: 'm9 18 6-6-6-6' }] as const

/** lucide `play` — 1 entry. */
export const playPaths = [
  {
    d: 'M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z',
  },
] as const

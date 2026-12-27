/**
 * Icon geometry for this app — extracted from the reference repo's
 * lucide-react icon modules (v1.48.0, `node` arrays), no icon package
 * ships. Each entry is a path (`{ d }`) or a shape (`rect` / `circle`
 * with attributes), in the icon's own order. The islands render these
 * through `Glyph.tsx`; the static bands render them through
 * `Icon.astro`. The Instagram mark is NOT lucide (brand icon) — it is
 * the reference's inline SVG, shared by Gallery and Footer via
 * `SocialIcon.astro`.
 */

/** One SVG child: a path, or a rect/circle shape with its attributes. */
export type GlyphEntry =
  | { readonly d: string }
  | { readonly tag: 'rect' | 'circle'; readonly attrs: Readonly<Record<string, string>> }

/** lucide `flower-2` — 5 entries. */
export const flower2Paths = [
  {
    d: 'M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1',
  },
  { tag: 'circle', attrs: { cx: '12', cy: '8', r: '2' } },
  { d: 'M12 10v12' },
  { d: 'M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z' },
  { d: 'M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z' },
] as const

/** lucide `menu` — 3 entries. */
export const menuPaths = [{ d: 'M4 5h16' }, { d: 'M4 12h16' }, { d: 'M4 19h16' }] as const

/** lucide `x` — 2 entries. */
export const xPaths = [{ d: 'M18 6 6 18' }, { d: 'm6 6 12 12' }] as const

/** lucide `quote` — 2 entries. */
export const quotePaths = [
  {
    d: 'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
  },
  {
    d: 'M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
  },
] as const

/** lucide `chevron-left` — 1 entry. */
export const chevronLeftPaths = [{ d: 'm15 18-6-6 6-6' }] as const

/** lucide `chevron-right` — 1 entry. */
export const chevronRightPaths = [{ d: 'm9 18 6-6-6-6' }] as const

/** lucide `check-circle-2` — 2 entries. */
export const checkCircle2Paths = [
  { tag: 'circle', attrs: { cx: '12', cy: '12', r: '10' } },
  { d: 'm16 9-5.5 5.5L8 12' },
] as const

/** lucide `heart-pulse` — 2 entries. */
export const heartPulsePaths = [
  {
    d: 'M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5',
  },
  { d: 'M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27' },
] as const

/** lucide `brain` — 8 entries. */
export const brainPaths = [
  { d: 'M12 18V5' },
  { d: 'M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4' },
  { d: 'M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5' },
  { d: 'M17.997 5.125a4 4 0 0 1 2.526 5.77' },
  { d: 'M18 18a4 4 0 0 0 2-7.464' },
  { d: 'M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517' },
  { d: 'M6 18a4 4 0 0 1-2-7.464' },
  { d: 'M6.003 5.125a4 4 0 0 0-2.526 5.77' },
] as const

/** lucide `sparkles` — 4 entries. */
export const sparklesPaths = [
  {
    d: 'M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z',
  },
  { d: 'M20 2v4' },
  { d: 'M22 4h-4' },
  { tag: 'circle', attrs: { cx: '4', cy: '20', r: '2' } },
] as const

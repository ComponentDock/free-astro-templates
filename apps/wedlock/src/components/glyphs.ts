/**
 * Icon geometry for this app — extracted from the reference repo's
 * lucide-react icon modules (v1.48.0, `node` arrays), no icon package
 * ships. Each entry is either a path (`{ d }`) or a shape with attributes
 * (`rect` / `circle`), rendered by `Glyph.tsx` inside the React islands
 * and by `Icon.astro` in the static bands.
 */

/** One SVG child: a path, or a rect/circle shape with its attributes. */
export type GlyphEntry =
  | { readonly d: string }
  | { readonly tag: 'rect' | 'circle'; readonly attrs: Readonly<Record<string, string>> }

/** lucide `chevron-down` — the Pages dropdown caret. */
export const chevronDownPaths = [{ d: 'm6 9 6 6 6-6' }] as const

/** lucide `mail` — contact-row / footer envelope (path + rect). */
export const mailPaths = [
  { d: 'm22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7' },
  { tag: 'rect', attrs: { x: '2', y: '4', width: '20', height: '16', rx: '2' } },
] as const

/** lucide `phone` — contact-row / footer handset. */
export const phonePaths = [
  {
    d: 'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
  },
] as const

/** lucide `menu` — the hamburger. */
export const menuPaths = [{ d: 'M4 5h16' }, { d: 'M4 12h16' }, { d: 'M4 19h16' }] as const

/** lucide `x` — client-only drawer close mark. */
export const xPaths = [{ d: 'M18 6 6 18' }, { d: 'm6 6 12 12' }] as const

/** lucide `send` — the Subscribe button glyph. */
export const sendPaths = [
  {
    d: 'M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z',
  },
  { d: 'm21.854 2.147-10.94 10.939' },
] as const

/** lucide `play` — the hero Play button glyph. */
export const playPaths = [
  { d: 'M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z' },
] as const

/** lucide `heart` — Wedding Planning card. */
export const heartPaths = [
  {
    d: 'M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5',
  },
] as const

/** lucide `sparkles` — Event Styling card. */
export const sparklesPaths = [
  {
    d: 'M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z',
  },
  { d: 'M20 2v4' },
  { d: 'M22 4h-4' },
  { tag: 'circle', attrs: { cx: '4', cy: '20', r: '2' } },
] as const

/** lucide `camera` — Photography cards (services + get-ready) (path + circle). */
export const cameraPaths = [
  {
    d: 'M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z',
  },
  { tag: 'circle', attrs: { cx: '12', cy: '13', r: '3' } },
] as const

/** lucide `music` — Music & Dance / Music cards (path + 2 circles). */
export const musicPaths = [
  { d: 'M9 18V5l12-2v13' },
  { tag: 'circle', attrs: { cx: '6', cy: '18', r: '3' } },
  { tag: 'circle', attrs: { cx: '18', cy: '16', r: '3' } },
] as const

/** lucide `shirt` — The Dress item. */
export const shirtPaths = [
  {
    d: 'M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z',
  },
] as const

/** lucide `church` — The Venue item. */
export const churchPaths = [
  { d: 'M10 9h4' },
  { d: 'M12 7v5' },
  { d: 'M14 21v-3a2 2 0 0 0-4 0v3' },
  {
    d: 'm18 9 3.52 2.147a1 1 0 0 1 .48.854V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.999a1 1 0 0 1 .48-.854L6 9',
  },
  { d: 'M6 21V7a1 1 0 0 1 .376-.782l5-3.999a1 1 0 0 1 1.249.001l5 4A1 1 0 0 1 18 7v14' },
] as const

/** lucide `cake` — The Cake item. */
export const cakePaths = [
  { d: 'M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8' },
  { d: 'M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1' },
  { d: 'M2 21h20' },
  { d: 'M7 8v3' },
  { d: 'M12 8v3' },
  { d: 'M17 8v3' },
  { d: 'M7 4h.01' },
  { d: 'M12 4h.01' },
  { d: 'M17 4h.01' },
] as const

/** lucide `palmtree` — Honeymoon item. */
export const palmtreePaths = [
  { d: 'M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4' },
  { d: 'M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3' },
  {
    d: 'M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35',
  },
  { d: 'M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14' },
] as const

/** lucide `quote` — testimonial quote marks. */
export const quotePaths = [
  {
    d: 'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
  },
  {
    d: 'M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
  },
] as const

/** lucide `arrow-right` — "Read more" arrow. */
export const arrowRightPaths = [{ d: 'M5 12h14' }, { d: 'm12 5 7 7-7 7' }] as const

/** lucide `map-pin` — footer address pin (path + circle). */
export const mapPinPaths = [
  {
    d: 'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
  },
  { tag: 'circle', attrs: { cx: '12', cy: '10', r: '3' } },
] as const

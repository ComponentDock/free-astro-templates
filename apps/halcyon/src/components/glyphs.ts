/**
 * Icon geometry for this app — extracted from the reference repo's
 * lucide-react icon modules (v1.48.0, `node` arrays), no icon package ships.
 *
 * The islands need menu / x (the Navbar drawer); the static Features band
 * needs waves / flame / shirt / mountain. All geometries are pure path data,
 * so `Glyph.tsx` (islands) and `Icon.astro` (static bands) render the same
 * shapes from these shared arrays.
 */

/** lucide `menu` — the hamburger. */
export const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16'] as const

/** lucide `x` — the drawer close mark. */
export const xPaths = ['M18 6 6 18', 'm6 6 12 12'] as const

/** lucide `waves` (alias `waves-horizontal`) — Relaxing Massage. */
export const wavePaths = [
  'M2 12q2.5 2 5 0t5 0 5 0 5 0',
  'M2 19q2.5 2 5 0t5 0 5 0 5 0',
  'M2 5q2.5 2 5 0t5 0 5 0 5 0',
] as const

/** lucide `flame` — Candle. */
export const flamePaths = [
  'M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4',
] as const

/** lucide `shirt` — Bathrobe. */
export const shirtPaths = [
  'M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z',
] as const

/** lucide `mountain` — Hot Stones. */
export const mountainPaths = ['m8 3 4 8 5-5 5 15H2L8 3z'] as const

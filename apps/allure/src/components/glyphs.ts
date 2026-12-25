/**
 * glyphs — lucide geometry for the Navbar island (hamburger open/close).
 * Values are extracted from the reference repo's lucide-react icon modules
 * (v1.48.0) and are strings exactly as lucide writes them. This design's
 * islands ship only Menu / X (paths-only), so the circle and rect branches
 * of Glyph.tsx are covered by the suite with literal geometries (disclosed
 * in Glyph.test.tsx); the social marks are inline brand paths in
 * `BrandIcon.astro`.
 */

/* ── Navbar island (hamburger open/close) ─────────────────────────────── */
export const menuPaths: readonly string[] = ['M4 5h16', 'M4 12h16', 'M4 19h16']

export const xPaths: readonly string[] = ['M18 6 6 18', 'm6 6 12 12']

// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Build-output test: `.astro` files cannot be instrumented by the coverage
 * provider, so the static page is verified where it actually ships — in
 * `dist/` (see docs/verification.md). If the build has not run yet, this
 * test runs it first, so `npx vitest run` is self-contained.
 */
const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const repoRoot = path.resolve(appDir, '../..')
const distHtml = path.join(appDir, 'dist', 'index.html')

function buildOnce() {
  if (existsSync(distHtml)) return
  execFileSync(path.join(repoRoot, 'node_modules', '.bin', 'astro'), ['build'], {
    cwd: appDir,
    stdio: 'inherit',
    timeout: 180_000,
  })
}

/** lightningcss shortens repeated-triplet hex (#999999 → #999) in some
 *  contexts — accept either form when asserting a token. */
function hasHex(css: string, hex: string) {
  const short =
    hex.length === 7 &&
    hex[1] === hex[3] &&
    hex[3] === hex[5] &&
    hex[2] === hex[4] &&
    hex[4] === hex[6]
      ? `#${hex.slice(1, 3)}`
      : null
  return css.includes(hex) || (short !== null && css.includes(short))
}

/** Count occurrences in a normalised haystack. */
function count(haystack: string, needle: string) {
  return haystack.split(needle).length - 1
}

describe('build output (dist/index.html)', () => {
  let html = ''
  /** whitespace-normalised copy — for prose assertions */
  let flat = ''
  /** flat with `> ` / ` <` collapsed — for `>text</tag>` assertions
   *  (the .astro bands author their text on its own source line) */
  let tight = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    tight = flat.replace(/> +/g, '>').replace(/ +<\//g, '</')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a static page with the template title, description and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Trellis — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The single portfolio band (the footer is a `<footer>`).
    expect(html.match(/<section/g)).toHaveLength(1)
    // The reference design has no level-1 heading: the brand wordmark is
    // an anchor, the portfolio grid's heading is sr-only.
    expect(html.match(/<h1/g) ?? []).toHaveLength(0)
    // sr-only "Portfolio" + the footer's "Trellis".
    expect(html.match(/<h2/g)).toHaveLength(2)
    // "Connect with us" + "Navigation" (the other two footer columns
    // are heading-less in the reference).
    expect(html.match(/<h3/g)).toHaveLength(2)
    // Desktop navbar + the three footer columns (the mobile menu ships
    // only while open).
    expect(html.match(/<nav/g)).toHaveLength(4)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    // This design ships no webfont link (Bootstrap system stack).
    expect(count(html, 'fonts.googleapis.com')).toBe(0)
  })

  it('renders the static brand header with the compass mark and tagline', () => {
    expect(count(html, 'id="home"')).toBe(1)
    expect(count(tight, '>Architecture Agency</small>')).toBe(1)
    expect(count(flat, 'Trellis')).toBeGreaterThanOrEqual(1)
    // lucide Compass: circle + polygon in the bordered brand circle.
    expect(count(html, '<circle cx="12" cy="12" r="10"')).toBe(1)
    expect(count(html, '<polygon points="16.24 7.76')).toBe(1)
    expect(count(html, 'href="#home"')).toBe(21)
  })

  it('renders the static navbar links and the NavControls island shell', () => {
    for (const label of ['Home', 'About', 'Services', 'Blog', 'Contact']) {
      expect(count(flat, `>${label}</a>`)).toBeGreaterThanOrEqual(1)
    }
    // The desktop Portfolio link (the mobile copy ships only while open).
    expect(count(flat, '>Portfolio</a>')).toBe(1)
    expect(count(html, 'href="#portfolio"')).toBe(14) // desktop link + 12 cards + footer Work
    expect(count(html, 'href="#contact"')).toBe(2) // navbar + footer Press column
    // Island SSR: the toggle renders idle, the hamburger carries its
    // lucide Menu glyph, and the mobile menu ships closed.
    expect(count(tight, '>Dark mode</button>')).toBe(1)
    expect(count(tight, '>Light mode</button>')).toBe(0)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'id="mobile-menu"')).toBe(0)
    expect(count(html, 'aria-label="Mobile menu"')).toBe(0)
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
  })

  it('renders the portfolio grid with twelve seeded cards', () => {
    expect(count(html, 'id="portfolio"')).toBe(1)
    expect(count(tight, '>Portfolio</h2>')).toBe(1)
    for (let i = 1; i <= 12; i++) {
      expect(count(html, `src="https://picsum.photos/seed/trellis-${i}/640/480"`)).toBe(1)
      expect(count(html, `alt="Project ${i}"`)).toBe(1)
      expect(count(html, `aria-label="View Project ${i}"`)).toBe(1)
    }
    expect(html.match(/<img/g)).toHaveLength(12)
    expect(html.match(/alt=""/g) ?? []).toHaveLength(0)
    expect(count(html, 'loading="lazy"')).toBe(12)
    // The 50px search circle behind each overlay anchor (the three
    // footer social chips are `rounded-[5px]`, not `rounded-full`).
    expect(count(html, 'rounded-full bg-paper')).toBe(12)
    // One search glyph per card.
    expect(count(html, '<circle cx="11" cy="11" r="8"')).toBe(12)
    expect(count(html, 'h-[220px]')).toBe(12)
  })

  it('renders the footer columns, socials and credit', () => {
    expect(count(html, 'id="contact"')).toBe(1)
    expect(count(flat, 'far from the countries Vokalia and Consonantia')).toBe(1)
    expect(count(tight, '>Connect with us</h3>')).toBe(1)
    expect(count(tight, '>Navigation</h3>')).toBe(1)
    for (const label of ['X', 'Facebook', 'Instagram']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    // The three brand SVG paths ship once each.
    expect(count(html, 'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99')).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19L24 22.846')).toBe(1)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
    // The three link columns: Navigation + heading-less Press/Legal.
    expect(count(html, 'aria-label="Navigation links"')).toBe(1)
    expect(count(html, 'aria-label="Press links"')).toBe(1)
    expect(count(html, 'aria-label="Legal links"')).toBe(1)
    for (const label of ['Work', 'Press', 'Support', 'Procedure', 'Team', 'Careers']) {
      expect(count(flat, `>${label}</a>`)).toBe(1)
    }
    expect(count(tight, '>© 2026 Trellis. All rights reserved.</p>')).toBe(1)
    // The credit keeps its single space before the anchor.
    expect(count(html, 'More templates at <a')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
  })

  it('ships exactly one React island and twelve seeded photos', () => {
    // NavControls only — the brand header, desktop links, portfolio
    // grid and footer are static `.astro` markup.
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(count(html, 'client="load"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/')).toBe(12)
  })

  it('generates the trellis tokens, system sans stack and sage ramp', () => {
    expect(css).not.toBe('')
    // App palette: sage brand + brand-dark + ink + mist + paper + charcoal.
    expect(hasHex(css, '#8db1ab')).toBe(true)
    expect(hasHex(css, '#7b9c96')).toBe(true)
    expect(hasHex(css, '#212529')).toBe(true)
    expect(hasHex(css, '#6c757d')).toBe(true)
    expect(hasHex(css, '#f8f9fa')).toBe(true)
    expect(hasHex(css, '#141b25')).toBe(true)
    // The sage primary ramp replaces the shared indigo scale.
    expect(hasHex(css, '#f4f8f7')).toBe(true)
    expect(hasHex(css, '#e2eeec')).toBe(true)
    expect(hasHex(css, '#c5ddd9')).toBe(true)
    expect(hasHex(css, '#a4c7c1')).toBe(true)
    expect(hasHex(css, '#7ba39c')).toBe(true)
    expect(hasHex(css, '#6b9189')).toBe(true)
    expect(hasHex(css, '#5a7a73')).toBe(true)
    expect(hasHex(css, '#4a645e')).toBe(true)
    expect(hasHex(css, '#3b4f4a')).toBe(true)
    // Shared indigo base is gone (later @theme wins).
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design's own stack: the Bootstrap system sans on both axes.
    expect(css).toMatch(/--font-sans:\s*-apple-system/)
    expect(css).toMatch(/--font-display:\s*-apple-system/)
    // The brand hover/active rules and the class-based dark variant exist.
    expect(css).toContain('.hover\\:bg-brand:hover')
    expect(css).toContain('.hover\\:text-brand:hover')
    expect(css).toContain('.dark\\:bg-gray-950')
  })
})

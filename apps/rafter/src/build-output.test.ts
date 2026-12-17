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

  it('exports a light static page with the template title, description and landmarks', () => {
    // The design ships light by default (the reference is a light theme
    // and the island toggle starts in light mode).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toContain('<html lang="en" class="dark"')
    expect(html).toContain('<title>Rafter — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // Hero, furniture, projects, features, blog.
    expect(html.match(/<section/g)).toHaveLength(5)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // furniture, projects, features, blog, footer Newsletter.
    expect(html.match(/<h2/g)).toHaveLength(5)
    // furniture 3 + projects 4 + features 6 + blog 3 + footer quick links 1.
    expect(html.match(/<h3/g)).toHaveLength(17)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // Desktop navbar nav + the footer's quick-links nav (the mobile menu
    // ships only while open).
    expect(html.match(/<nav/g)).toHaveLength(2)
    expect(count(html, 'aria-label="Main navigation"')).toBe(1)
    expect(count(html, 'aria-label="Quick links"')).toBe(1)
    expect(count(html, 'aria-label="Mobile navigation"')).toBe(0)
    // This design ships the Heebo + Roboto webfont link (preconnect +
    // stylesheet).
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    // Section ids from the reference's anchor map.
    for (const id of ['home', 'about', 'projects', 'blog', 'contact']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
  })

  it('renders the navbar island with the wordmark, links and closed menu', () => {
    // Header wordmark + footer wordmark.
    expect(count(flat, '>Rafter</span>')).toBe(2)
    // Each nav label ships in the desktop navbar and the footer's quick
    // links (2× each).
    for (const [label, href] of [
      ['Home', '#home'],
      ['About', '#about'],
      ['Projects', '#projects'],
      ['Blog', '#blog'],
      ['Contact', '#contact'],
    ] as const) {
      expect(count(html, `href="${href}"`)).toBeGreaterThanOrEqual(1)
      expect(count(tight, `>${label}</a>`)).toBe(2)
    }
    // The island SSR starts in light mode (toggle offers the dark switch),
    // carries the lucide Moon glyph, the hamburger, and ships the mobile
    // menu closed.
    expect(count(html, 'aria-label="Switch to dark mode"')).toBe(1)
    expect(count(html, 'aria-label="Switch to light mode"')).toBe(0)
    expect(
      count(
        html,
        'd="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"',
      ),
    ).toBe(1)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    expect(count(html, 'aria-expanded="false"')).toBe(1)
  })

  it('renders the static hero with the h1 and the Get Started anchor', () => {
    expect(count(html, 'aria-label="Featured projects"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/rafter-hero/1920/1080"')).toBe(1)
    expect(count(flat, 'Architecture &amp; Interiors')).toBe(1)
    expect(count(flat, 'Precise concept design for stylish living')).toBe(1)
    expect(count(tight, '>Get Started</a>')).toBe(1)
    // ButtonLink class set resolved with the real tailwind-merge.
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 px-4 text-sm rounded-none border border-brand bg-brand text-white hover:bg-transparent hover:text-brand',
      ),
    ).toBe(1)
  })

  it('renders the furniture cards and the projects gallery', () => {
    // Furniture
    expect(count(html, 'id="about"')).toBe(1)
    expect(count(tight, '>Most Popular Furnitures</h2>')).toBe(1)
    expect(count(flat, 'Green Butter Sofa')).toBe(6) // 3 alts + 3 h3
    expect(count(flat, 'Hand-finished upholstery with solid hardwood frame.')).toBe(3)
    for (let i = 1; i <= 3; i++) {
      expect(count(html, `src="https://picsum.photos/seed/rafter-${i}/800/600"`)).toBe(1)
    }
    // Projects
    expect(count(html, 'id="projects"')).toBe(1)
    expect(count(tight, '>Alex Complex for esidence</h2>')).toBe(1)
    expect(count(flat, 'Alex Complex for residence')).toBe(8) // 4 alts + 4 h3
    expect(count(html, 'src="https://picsum.photos/seed/rafter-4/800/900"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/rafter-5/800/900"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/rafter-6/1200/900"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/rafter-7/800/900"')).toBe(1)
    // Every project card links to the contact anchor.
    expect(count(flat, 'href="#contact"')).toBe(6) // nav + 4 cards + footer
  })

  it('renders the six feature cards with their icon chips', () => {
    expect(count(tight, '>Some Features that Made us Unique</h2>')).toBe(1)
    for (const title of [
      'Expert Technicians',
      'Professional Service',
      'Great Support',
      'Technical Skills',
      'Highly Recommended',
      'Positive Reviews',
    ]) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    expect(count(flat, 'Usage of the Internet is becoming more common')).toBe(6)
    expect(
      count(
        flat,
        'flex h-14 w-14 shrink-0 items-center justify-center rounded-[10px] bg-brand text-charcoal',
      ),
    ).toBe(6)
    // lucide Wrench / BadgeCheck / Headphones / GraduationCap / Star /
    // ThumbsUp geometries (one card each; multi-path icons ship all of
    // their paths).
    expect(
      count(
        html,
        'd="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"',
      ),
    ).toBe(1)
    expect(count(html, 'd="m16 9-5.5 5.5L8 12"')).toBe(1)
    expect(
      count(
        html,
        'd="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"',
      ),
    ).toBe(1)
    expect(
      count(
        html,
        'd="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"',
      ),
    ).toBe(1)
    expect(count(html, 'd="M22 10v6"')).toBe(1)
    expect(count(html, 'd="M6 12.5V16a6 3 0 0 0 12 0v-3.5"')).toBe(1)
    expect(
      count(
        html,
        'd="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"',
      ),
    ).toBe(1)
    expect(
      count(
        html,
        'd="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"',
      ),
    ).toBe(1)
    expect(count(html, 'd="M7 10v12"')).toBe(1)
  })

  it('renders the blog post cards with meta and Read Details links', () => {
    expect(count(html, 'id="blog"')).toBe(1)
    expect(count(tight, '>Recent Posts from our blog</h2>')).toBe(1)
    expect(count(flat, '>Travel<')).toBe(3)
    expect(count(flat, '31st January, 2018')).toBe(3)
    expect(count(flat, 'Low Cost Advertising')).toBe(6) // 3 alts + 3 h3
    expect(count(tight, '>Read Details</a>')).toBe(3)
    // ButtonLink class set resolved with the real tailwind-merge.
    expect(
      count(
        flat,
        'h-10 px-4 text-sm mt-5 rounded-none border border-gray-200 bg-paper text-ink hover:border-brand hover:bg-brand hover:text-white',
      ),
    ).toBe(3)
    for (const i of [8, 9, 10]) {
      expect(count(html, `src="https://picsum.photos/seed/rafter-${i}/800/500"`)).toBe(1)
    }
  })

  it('renders the footer columns, socials and Component Dock credit', () => {
    expect(count(html, 'id="contact"')).toBe(1)
    expect(count(tight, '>Newsletter</h2>')).toBe(1)
    expect(count(flat, 'Stay updated with our latest trends.')).toBe(1)
    expect(count(flat, 'href="mailto:hello@rafter.studio"')).toBe(1)
    expect(count(flat, '>hello@rafter.studio</a>')).toBe(1)
    // lucide Mail geometry (path + rect) on the newsletter link.
    expect(count(html, 'd="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"')).toBe(1)
    expect(count(html, '<rect x="2" y="4" width="20" height="16" rx="2"')).toBe(1)
    expect(count(tight, '>Quick Links</h3>')).toBe(1)
    expect(count(flat, 'Do you want to be even more successful?')).toBe(1)
    expect(count(tight, '>© 2026 Rafter. All rights reserved.</')).toBe(1)
    // Copyright bar + Component Dock credit.
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    // Four socials with the inline brand paths.
    for (const label of ['X', 'Facebook', 'LinkedIn', 'Instagram']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19')).toBe(1)
    expect(count(html, 'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12')).toBe(1)
    expect(count(html, 'd="M20.45 20.45h-3.55v-5.57')).toBe(1)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
    // Anchor census: nav + footer quick links (+ hero CTA / project
    // cards / wordmarks where applicable).
    expect(count(html, 'href="#home"')).toBe(4) // wordmark ×2 + nav + quick link
    expect(count(html, 'href="#about"')).toBe(2) // nav + footer
    expect(count(html, 'href="#projects"')).toBe(3) // nav + hero CTA + quick link
    expect(count(html, 'href="#blog"')).toBe(5) // nav + 3 read-details + footer
  })

  it('ships exactly one React island and eleven photos', () => {
    // The Navbar (dark flip + mobile menu) is the only client:load
    // island; every other section is static markup.
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(count(html, 'client="load"')).toBe(1)
    // 1 hero + 3 furniture + 4 projects + 3 blog. The React reference
    // ships no loading attributes, so none are added here; all photos
    // live in static markup (no island images → no image preload link).
    expect(html.match(/<img/g)).toHaveLength(11)
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, 'https://picsum.photos/')).toBe(11)
    expect(count(html, '<link rel="preload" as="image"')).toBe(0)
    // The hero photo is decorative (overlay text sits on the gradient).
    expect(count(html, 'alt=""')).toBe(1)
  })

  it('generates the rafter yellow tokens, Roboto/Heebo stack and ramp', () => {
    expect(css).not.toBe('')
    // App palette: yellow brand + brand-dark + accent + ink/mist/paper/charcoal.
    expect(hasHex(css, '#faba00')).toBe(true)
    expect(hasHex(css, '#d89f00')).toBe(true)
    expect(hasHex(css, '#ffc93c')).toBe(true)
    expect(hasHex(css, '#222222')).toBe(true)
    expect(hasHex(css, '#777777')).toBe(true)
    expect(hasHex(css, '#f9f9ff')).toBe(true)
    // The yellow primary ramp replaces the shared scale.
    expect(hasHex(css, '#fffbea')).toBe(true)
    expect(hasHex(css, '#fff3c4')).toBe(true)
    expect(hasHex(css, '#ffd43d')).toBe(true)
    expect(hasHex(css, '#c28e00')).toBe(true)
    expect(hasHex(css, '#5c4400')).toBe(true)
    // Shared indigo base is gone (later @theme wins).
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design's own typefaces: Roboto (body) + Heebo (display)
    // (lightningcss normalises the quotes to double).
    expect(css).toMatch(/--font-sans:\s*"Roboto"/)
    expect(css).toMatch(/--font-display:\s*"Heebo"/)
    // The class-based dark variant exists for the reference's flips.
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
    // Hover states from the reference: transparent hero fill, yellow
    // hovers, and the image zoom on group hover.
    expect(css).toContain('.hover\\:bg-transparent:hover')
    expect(css).toContain('.hover\\:text-brand:hover')
    expect(css).toContain('group-hover\\:scale-105')
  })
})

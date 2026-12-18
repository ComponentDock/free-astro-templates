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
 *
 * Every assertion below was measured against the real `dist/` output with
 * scratch census scripts before this file was written.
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
    // and the island toggles start in light mode).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toContain('<html lang="en" class="dark"')
    expect(html).toContain('<title>Stratos — Cloud Platform Template</title>')
    expect(
      count(
        flat,
        'Stratos — a free cloud platform landing template with a navbar, dark hero with terminal mockup, stats band, six product features, testimonials, FAQ accordion, CTA, and footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, stats, features, testimonials, faq, cta.
    expect(html.match(/<section/g)).toHaveLength(6)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // features, testimonials, faq, cta.
    expect(html.match(/<h2/g)).toHaveLength(4)
    // features 6 + footer columns 3 + faq accordions 5.
    expect(html.match(/<h3/g)).toHaveLength(14)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // Desktop navbar nav + the footer's three column navs (the
    // reference ships no mobile menu).
    expect(html.match(/<nav/g)).toHaveLength(4)
    expect(count(html, 'aria-label="Main navigation"')).toBe(1)
    expect(count(html, 'aria-label="Mobile navigation"')).toBe(0)
    for (const label of ['Products', 'Developers', 'Company']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    // Three testimonial figures, each with its own blockquote.
    expect(html.match(/<figure/g)).toHaveLength(3)
    expect(html.match(/<blockquote/g)).toHaveLength(3)
    // The footer's three column lists (12 links).
    expect(html.match(/<ul/g)).toHaveLength(3)
    expect(count(tight, '<li>')).toBe(12)
    // Three seeded lazy avatars, no hero photo, no image preloads.
    expect(html.match(/<img/g)).toHaveLength(3)
    expect(count(html, 'src="https://picsum.photos/')).toBe(3)
    expect(count(html, 'loading="lazy"')).toBe(3)
    expect(count(html, 'loading="eager"')).toBe(0)
    expect(count(html, '<link rel="preload" as="image"')).toBe(0)
    for (const seed of ['stratos-1', 'stratos-2', 'stratos-3']) {
      expect(count(html, `seed/${seed}/96/96`)).toBe(1)
    }
    // One Google family in one stylesheet + both preconnects.
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, 'family=DM+Sans')).toBe(1)
    // Section ids from the reference's anchor map — every band the
    // navbar links carries its id.
    for (const id of ['home', 'services', 'faq', 'testimonials', 'cta', 'contact']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    // Anchor census: #home = navbar wordmark + 12 footer column links +
    // 3 bottom links + 3 socials = 19; #services = navbar Products +
    // hero secondary + CTA primary = 3; #cta = navbar Blog + navbar
    // CTA + hero primary = 3; #contact = navbar Contact + CTA
    // "Talk to Sales" = 2; #faq/#testimonials = navbar link only.
    expect(count(html, 'href="#home"')).toBe(19)
    expect(count(html, 'href="#services"')).toBe(3)
    expect(count(html, 'href="#cta"')).toBe(3)
    expect(count(html, 'href="#contact"')).toBe(2)
    expect(count(html, 'href="#faq"')).toBe(1)
    expect(count(html, 'href="#testimonials"')).toBe(1)
    expect(count(html, 'href="#contact')).toBe(2)
    expect(count(html, 'target="_blank"')).toBe(0)
    // Component Dock credit.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    // The credit's space ships (the {' '} expression before <a>).
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
  })

  it('renders the navbar island with the wordmark, links and closed dark toggle', () => {
    // Header wordmark (text directly in the anchor) + footer wordmark
    // (inside a <p>).
    expect(count(tight, '>Stratos</a>')).toBe(1)
    expect(count(tight, '>Stratos</p>')).toBe(1)
    // Desktop navbar links (no mobile menu ships). About, Blog and
    // Contact also occur in the footer columns; Products is an h3
    // there.
    expect(count(tight, '>Products</a>')).toBe(1)
    expect(count(tight, '>Pricing</a>')).toBe(1)
    expect(count(tight, '>About</a>')).toBe(2)
    expect(count(tight, '>Blog</a>')).toBe(2)
    expect(count(tight, '>Contact</a>')).toBe(2)
    expect(count(tight, '>Get Started Free</a>')).toBe(1)
    expect(count(flat, 'Get Started Free')).toBe(2)
    // The island SSR starts in light mode (toggle offers the dark
    // switch) and ships the Moon glyph; the Sun never ships.
    expect(count(html, 'aria-label="Switch to dark mode"')).toBe(1)
    expect(count(html, 'aria-label="Switch to light mode"')).toBe(0)
    expect(
      count(
        html,
        'd="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"',
      ),
    ).toBe(1)
    expect(count(html, 'd="M12 2v2"')).toBe(0)
    expect(count(html, '<circle cx="12" cy="12" r="4"')).toBe(0)
    // No hamburger and no mobile menu in this design.
    expect(count(html, 'aria-label="Open menu"')).toBe(0)
    // The Cloud tile geometry ships 2× (navbar + footer brand).
    expect(count(html, 'd="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"')).toBe(2)
    // The navbar CTA ships the ButtonLink class set resolved with the
    // real tailwind-merge (size sm, rounded-lg px-5).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-8 text-sm rounded-lg px-5',
      ),
    ).toBe(1)
  })

  it('renders the static hero with the badge, the h1, both CTAs, the stats and the terminal', () => {
    expect(count(flat, 'Trusted by 10,000+ developers worldwide')).toBe(1)
    expect(count(html, 'animate-ping')).toBe(1)
    // The h1 keeps the reference's span split with a plain space (the
    // {' '} expression before the gradient span).
    expect(count(flat, 'Deploy at the <span')).toBe(1)
    expect(count(flat, 'Deploy at the<span')).toBe(0)
    expect(count(flat, '>Speed of Light</span>')).toBe(1)
    expect(count(html, 'bg-clip-text')).toBe(1)
    expect(count(html, 'from-primary-400')).toBe(1)
    expect(count(html, 'to-accent-400')).toBe(1)
    expect(
      count(
        flat,
        'The developer-first cloud platform for deploying, scaling, and managing modern applications. Push your code and let Stratos handle the rest.',
      ),
    ).toBe(1)
    expect(count(flat, 'Start Deploying Free')).toBe(1)
    expect(count(flat, 'View Documentation')).toBe(1)
    // The four hero stats — the <50ms value ships HTML-escaped, twice
    // (the dl and the terminal's latency line).
    expect(count(flat, '&lt;50ms')).toBe(2)
    expect(count(tight, '>500K+<')).toBe(2)
    expect(count(tight, '>40+<')).toBe(2)
    expect(count(tight, '>99.99%<')).toBe(2)
    expect(count(tight, '>Global Latency<')).toBe(1)
    expect(count(tight, '>Deployments<')).toBe(2)
    expect(count(tight, '>Global Regions<')).toBe(2)
    expect(count(tight, '>Uptime SLA<')).toBe(2)
    // Terminal mockup: traffic-light dots, the zsh caption and the
    // key transcript lines.
    expect(count(html, 'bg-red-400')).toBe(1)
    expect(count(html, 'bg-yellow-400')).toBe(1)
    expect(count(html, 'bg-green-400')).toBe(1)
    expect(count(flat, 'stratos — zsh')).toBe(1)
    expect(count(flat, '$ stratos login')).toBe(1)
    expect(count(flat, 'Authenticated as hello@stratos.dev')).toBe(1)
    expect(count(flat, 'Detecting framework... React 19')).toBe(1)
    expect(count(flat, 'Deploying to 40 regions...')).toBe(1)
    expect(count(flat, 'Deployment successful!')).toBe(1)
    expect(count(flat, 'URL: https://myapp.stratos.app')).toBe(1)
    expect(count(flat, 'Latency: &lt;50ms globally')).toBe(1)
    expect(count(html, 'font-mono')).toBe(1)
    expect(count(html, 'text-green-400')).toBe(1)
    // ArrowRight geometry ships twice (hero primary + CTA white).
    expect(count(html, 'd="M5 12h14"')).toBe(2)
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(2)
    // Both blur orbs + the single hero <dl>.
    expect(count(html, 'blur-3xl')).toBe(2)
    expect(html.match(/<dl/g)).toHaveLength(1)
    // The two resolved static ButtonLink class sets (primary ×1,
    // bordered secondary ×1 — both keep the shared primary fill, as
    // the React reference renders them).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 rounded-lg bg-primary-600 px-8 py-4 text-base font-medium text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 focus-visible:ring-primary-500/40 h-10 rounded-lg border-2 border-white/15 px-8 py-4 text-base font-medium text-white transition-all hover:border-white/30 hover:bg-white/5',
      ),
    ).toBe(1)
  })

  it('renders the stats band with the four headline metrics', () => {
    expect(count(html, 'aria-label="Company statistics"')).toBe(1)
    expect(count(tight, '>Active Teams<')).toBe(1)
    expect(count(tight, '>Deployments<')).toBe(2)
    expect(count(tight, '>10K+<')).toBe(1)
  })

  it('renders the features band with six cards and their lucide geometries', () => {
    expect(count(tight, '>Everything You Need to Ship</h2>')).toBe(1)
    expect(
      count(
        flat,
        'From app hosting to managed databases, Stratos provides the complete infrastructure stack for modern development teams.',
      ),
    ).toBe(1)
    // The "Products" pill ships as a <p> (the footer column title is
    // the only <h3>Products</h3>).
    expect(count(tight, '>Products</p>')).toBe(1)
    expect(count(tight, '>Products</h3>')).toBe(1)
    for (const title of [
      'App Hosting',
      'Managed Databases',
      'Edge Functions',
      'Object Storage',
      'Container Registry',
      'Load Balancing',
    ]) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    // Rocket / Zap / HardDrive / Container / Scale paths + the
    // Database ellipse (the page's only <ellipse>).
    expect(count(html, 'd="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"')).toBe(1)
    expect(count(html, '<ellipse')).toBe(1)
    expect(
      count(
        html,
        'd="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"',
      ),
    ).toBe(1)
    expect(count(html, 'd="M21.946 12.013H2.054"')).toBe(1)
    expect(count(html, 'd="M14 19.8v-8.1"')).toBe(1)
    expect(count(html, 'd="m5 8 3 8a5 5 0 0 1-6 0zV7"')).toBe(1)
    expect(count(flat, 'Sub-50ms cold starts')).toBe(1)
  })

  it('renders the testimonials band with the three quote cards', () => {
    expect(count(tight, '>Loved by Developers</h2>')).toBe(1)
    expect(
      count(flat, 'See what engineering teams around the world say about building on Stratos.'),
    ).toBe(1)
    // Each name ships twice (the figcaption and the avatar alt).
    for (const name of ['Sarah Chen', 'Marcus Rodriguez', 'Aisha Patel']) {
      expect(count(flat, name)).toBe(2)
    }
    expect(count(html, 'alt="Portrait of ')).toBe(3)
    expect(count(flat, 'CTO, DataStream')).toBe(1)
    expect(count(flat, 'Lead Engineer, Fintech Labs')).toBe(1)
    expect(count(flat, 'VP Engineering, NovaTech')).toBe(1)
    // Curly-quoted blockquotes, one pair per card.
    expect(count(flat, '“')).toBe(3)
    expect(count(flat, '”')).toBe(3)
    expect(count(flat, 'Stratos cut our deployment time from 30 minutes to 30 seconds.')).toBe(1)
  })

  it('renders the FAQ island with none of the five answers open', () => {
    expect(count(tight, '>Frequently Asked Questions</h2>')).toBe(1)
    expect(count(tight, '>FAQ</p>')).toBe(1)
    expect(count(flat, 'Everything you need to know about Stratos')).toBe(1)
    for (const question of [
      'What frameworks and languages does Stratos support?',
      'How does pricing work?',
      'What is your uptime guarantee?',
      'Can I migrate from my current provider?',
      'How do you handle security and compliance?',
    ]) {
      expect(count(flat, question)).toBe(1)
    }
    // The accordion starts closed: five toggles, no answers in the HTML.
    expect(count(html, 'aria-expanded="false"')).toBe(5)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'SOC 2 Type II certified')).toBe(0)
    expect(count(html, 'd="m6 9 6 6 6-6"')).toBe(5)
  })

  it('renders the CTA band with both resolved ButtonLink class sets', () => {
    expect(count(html, 'aria-label="Start deploying"')).toBe(1)
    expect(count(tight, '>Ready to Ship Faster?</h2>')).toBe(1)
    expect(
      count(
        flat,
        'Join 10,000+ developers who deploy with confidence on Stratos. Start free, scale without limits.',
      ),
    ).toBe(1)
    expect(count(tight, '>Talk to Sales</a>')).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 rounded-lg bg-white px-8 py-4 text-base font-medium text-primary-700 shadow-lg transition-all hover:bg-gray-100 hover:shadow-xl',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 focus-visible:ring-primary-500/40 h-10 rounded-lg border-2 border-white/30 px-8 py-4 text-base font-medium text-white transition-all hover:border-white hover:bg-white/10',
      ),
    ).toBe(1)
  })

  it('renders the footer columns, socials and Component Dock credit', () => {
    expect(
      count(
        flat,
        'Deploy anything, scale everything. Stratos is the developer-first cloud platform for modern applications.',
      ),
    ).toBe(1)
    // Contact details: the phone number ships twice (href + text),
    // the email three times (terminal line + href + text).
    expect(count(flat, '(555) 456-7890')).toBe(2)
    expect(count(html, 'href="tel:(555) 456-7890"')).toBe(1)
    expect(count(flat, 'hello@stratos.dev')).toBe(3)
    expect(count(flat, '800 NW 6th Ave, Portland, OR 97209')).toBe(1)
    // Twelve column links (all → #home): Products / Developers /
    // Company. About, Blog and Contact also ship as navbar links.
    for (const link of [
      'Hosting',
      'Databases',
      'Edge Functions',
      'Object Storage',
      'Documentation',
      'API Reference',
      'CLI',
      'Status',
      'Careers',
    ]) {
      expect(count(tight, `>${link}</a>`)).toBe(1)
    }
    expect(count(tight, '>About</a>')).toBe(2)
    expect(count(tight, '>Blog</a>')).toBe(2)
    expect(count(tight, '>Contact</a>')).toBe(2)
    for (const title of ['Products', 'Developers', 'Company']) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    // Copyright bar + bottom links.
    expect(count(tight, '>© 2026 Stratos. All rights reserved.</')).toBe(1)
    expect(count(tight, '>Privacy Policy</a>')).toBe(1)
    expect(count(tight, '>Terms of Service</a>')).toBe(1)
    expect(count(tight, '>Style Guide</a>')).toBe(1)
    // Three socials with the inline filled brand paths (one each).
    for (const label of ['GitHub', 'Twitter', 'LinkedIn']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(
      count(
        html,
        'd="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577',
      ),
    ).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19L24 22.846')).toBe(1)
    expect(count(html, 'd="M20.447 20.452h-3.554v-5.569c0-1.328')).toBe(1)
    // Contact glyphs: Phone path, Mail rect, MapPin circle.
    expect(count(html, 'd="M13.832 16.568a1 1 0 0 0 1.213-.303')).toBe(1)
    expect(count(html, '<rect x="2" y="4" width="20" height="16" rx="2"')).toBe(1)
    expect(count(html, '<circle cx="12" cy="10" r="3"')).toBe(1)
    // The Cloud tile geometry also ships in the footer brand block.
    expect(count(html, 'd="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"')).toBe(2)
  })

  it('ships exactly two React islands', () => {
    // Navbar (dark flip) and Faq (accordion) are the only client:load
    // islands; every other band is static markup.
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'ssr client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Faq.')).toBe(1)
  })

  it('generates the indigo tokens, DM Sans stack and dark variants', () => {
    expect(css).not.toBe('')
    // The full indigo primary ramp (shared tokens.css stops at 700 —
    // the app block adds 800/900/950 for the hero gradient).
    for (const hex of [
      '#eef2ff',
      '#e0e7ff',
      '#c7d2fe',
      '#a5b4fc',
      '#818cf8',
      '#6366f1',
      '#4f46e5',
      '#4338ca',
      '#3730a3',
      '#312e81',
      '#1e1b4b',
    ]) {
      expect(hasHex(css, hex)).toBe(true)
    }
    // The sky accent stop of the hero's gradient text.
    expect(hasHex(css, '#38bdf8')).toBe(true)
    // The design's own typeface (lightningcss normalises the quotes to
    // double); the shared Inter default is gone.
    expect(css).toMatch(/--font-sans:\s*"?DM Sans/)
    expect(css).not.toMatch(/--font-sans:\s*"?Inter/)
    // The class-based dark variant exists for the reference's flips.
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
  })
})

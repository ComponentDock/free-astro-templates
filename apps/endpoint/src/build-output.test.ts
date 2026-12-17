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
    // and the island toggles start in light mode).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toContain('<html lang="en" class="dark"')
    expect(html).toContain('<title>Endpoint — Astro Template</title>')
    expect(
      count(
        flat,
        'Endpoint — a free API platform landing template with a hero, stats band, feature cards, testimonials, contact form, FAQ accordion, CTA band, and footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, stats band, features, testimonials, contact, faq, cta band.
    expect(html.match(/<section/g)).toHaveLength(7)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // features, testimonials, contact, faq, cta band.
    expect(html.match(/<h2/g)).toHaveLength(5)
    // features 6 + contact detail cards 4 + faq 5 + footer columns 3.
    expect(html.match(/<h3/g)).toHaveLength(18)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // Desktop navbar nav + the footer's three link-column navs (the
    // reference ships no mobile menu).
    expect(html.match(/<nav/g)).toHaveLength(4)
    expect(count(html, 'aria-label="Main navigation"')).toBe(1)
    expect(count(html, 'aria-label="Mobile navigation"')).toBe(0)
    for (const label of ['Products', 'Developers', 'Company']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    // The hero stats strip + the footer's three column lists.
    expect(html.match(/<dl/g)).toHaveLength(1)
    expect(html.match(/<dt/g)).toHaveLength(4)
    expect(html.match(/<dd/g)).toHaveLength(4)
    expect(html.match(/<ul/g)).toHaveLength(3)
    // tight `<li>` (the raw `<li` pattern also catches head `<link`s).
    expect(count(tight, '<li>')).toBe(12)
    // One testimonial figure (only the active quote SSRs) + the terminal.
    expect(html.match(/<figure/g)).toHaveLength(1)
    expect(html.match(/<blockquote/g)).toHaveLength(1)
    expect(html.match(/<pre/g)).toHaveLength(1)
    // This design ships no photos at all (the reference has none).
    expect(html.match(/<img/g) ?? []).toHaveLength(0)
    // Outfit via one Google Fonts stylesheet + both preconnects.
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, 'family=Outfit:wght@400;500;600;700;800')).toBe(1)
    // Section ids from the reference's anchor map.
    for (const id of ['home', 'services', 'testimonials', 'contact', 'faq']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    // Anchor census (no mobile menu ships): navbar wordmark + 12 footer
    // column links + 2 bottom links + 3 socials; navbar Products + hero
    // View Documentation; navbar Pricing; navbar About; navbar Blog +
    // navbar Contact + navbar CTA + hero CTA + both CTA-band buttons.
    expect(count(html, 'href="#home"')).toBe(18)
    expect(count(html, 'href="#services"')).toBe(2)
    expect(count(html, 'href="#faq"')).toBe(1)
    expect(count(html, 'href="#testimonials"')).toBe(1)
    expect(count(html, 'href="#contact"')).toBe(6)
    // Component Dock credit.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    // The credit's space ships (the `{' '}` expression before <a>).
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
  })

  it('renders the navbar island with the wordmark, links and closed dark toggle', () => {
    // Header wordmark (text directly in the anchor) + footer wordmark.
    expect(count(tight, '>Endpoint</a>')).toBe(1)
    // Desktop navbar links (no mobile menu ships). About / Blog /
    // Contact also occur in the footer's column links.
    expect(count(tight, '>Products</a>')).toBe(1)
    expect(count(tight, '>Pricing</a>')).toBe(1)
    expect(count(tight, '>About</a>')).toBe(2) // navbar + footer column
    expect(count(tight, '>Blog</a>')).toBe(2) // navbar + footer column
    expect(count(tight, '>Contact</a>')).toBe(2) // navbar + footer column
    expect(count(tight, '>Get API Key</a>')).toBe(1)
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
    expect(count(html, '<circle cx="12" cy="12" r="4">')).toBe(0)
    expect(count(html, 'd="M12 2v2"')).toBe(0)
    // No hamburger and no mobile menu in this design.
    expect(count(html, 'aria-label="Open menu"')).toBe(0)
    expect(count(html, 'd="M4 5h16"')).toBe(0)
    // Five FAQ toggles ship collapsed; nothing is open on first render.
    expect(count(html, 'aria-expanded="false"')).toBe(5)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    // The Get API Key CTA ships the ButtonLink class set resolved with
    // the real tailwind-merge (size sm, rounded-full).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-8 text-sm rounded-full px-5',
      ),
    ).toBe(1)
  })

  it('renders the static hero with the h1, both CTAs, stats and terminal', () => {
    expect(count(flat, 'Trusted by 1M+ developers worldwide')).toBe(1)
    expect(
      count(
        flat,
        'Ship Better APIs <span class="text-primary-600 dark:text-primary-400">Faster</span>',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'The complete API infrastructure platform. Build, deploy, and scale production-ready APIs',
      ),
    ).toBe(1)
    // Both CTA labels: hero primary + CTA band; the outline once.
    expect(count(tight, '>Get Free API Key</a>')).toBe(2)
    expect(count(tight, '>View Documentation</a>')).toBe(1)
    // The two resolved static ButtonLink class sets (primary ×2, the
    // hero outline once).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 rounded-full px-8 py-3 text-base',
      ),
    ).toBe(2)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-10 rounded-full px-8 py-3 text-base',
      ),
    ).toBe(1)
    // Hero stats strip: four figures + four labels ("99.999%" and
    // "API Calls/mo" repeat once in the stats band, hence flat = 2).
    expect(count(tight, '>1M+<')).toBe(2)
    expect(count(tight, '>50B+<')).toBe(2)
    expect(count(tight, '>99.999%<')).toBe(2)
    expect(count(tight, '>200+<')).toBe(2)
    expect(count(flat, 'API Calls/mo')).toBe(2)
    // hero dt + stats band p + footer column title + footer nav label.
    expect(count(flat, 'Developers')).toBe(4)
    // Terminal: aria-label, traffic lights, title and the CLI lines.
    expect(count(html, 'aria-label="Terminal"')).toBe(1)
    expect(count(html, '<span class="h-3 w-3 rounded-full bg-red-500"')).toBe(1)
    expect(count(html, '<span class="h-3 w-3 rounded-full bg-yellow-500"')).toBe(1)
    expect(count(html, '<span class="h-3 w-3 rounded-full bg-green-500"')).toBe(1)
    expect(count(flat, 'endpoint — zsh')).toBe(1)
    expect(count(flat, '# Install the Endpoint CLI')).toBe(1)
    expect(count(flat, '$ npm install -g @endpoint/cli')).toBe(1)
    expect(count(flat, '$ endpoint deploy --prod')).toBe(1)
    expect(count(flat, '✓ Deployed to https://api.example.com')).toBe(1)
    expect(count(flat, '$ curl https://api.example.com/v1/health')).toBe(1)
    // Astro escapes the quotes in the JSON output line.
    expect(
      count(flat, '{ &quot;status&quot;: &quot;ok&quot;, &quot;latency&quot;: &quot;2ms&quot; }'),
    ).toBe(1)
    expect(count(flat, '"status"')).toBe(0)
    expect(count(html, '<code class="block whitespace-pre text-emerald-400">')).toBe(4)
    expect(count(html, '<code class="block whitespace-pre text-gray-200">')).toBe(4)
    expect(count(html, '<code class="block whitespace-pre text-gray-500">')).toBe(4)
  })

  it('renders the stats band and the six feature cards', () => {
    expect(count(html, 'aria-label="Platform metrics"')).toBe(1)
    for (const value of ['1M+', '50B+', '99.999%', '200+']) {
      expect(count(flat, `>${value}<`)).toBeGreaterThanOrEqual(1)
    }
    expect(count(tight, '>Trusted by 1M+ developers worldwide</p>')).toBe(1)
    expect(count(flat, 'Everything You Need to Ship APIs')).toBe(1)
    for (const title of [
      'Rate Limiting',
      'Analytics Dashboard',
      'Webhook Management',
      'SDK Generation',
    ]) {
      expect(count(flat, title)).toBe(1)
    }
    // "API Gateway" also occurs in the footer Products column and the
    // FAQ question; "Authentication" also occurs in the footer column.
    expect(count(flat, 'API Gateway')).toBe(3)
    expect(count(flat, 'Authentication')).toBe(2)
    for (const blurb of [
      'Route, transform, and secure API traffic with a high-performance gateway.',
      'Protect your APIs with intelligent rate limiting.',
      'API key management, OAuth 2.0, JWT validation, and RBAC built in.',
      'Real-time metrics on latency, throughput, errors, and usage patterns.',
      'Reliable webhook delivery with automatic retries, event filtering, and delivery logs.',
      'Auto-generate type-safe client SDKs in 20+ languages from your API spec.',
    ]) {
      expect(count(flat, blurb)).toBe(1)
    }
    // lucide Network (3 rects + 2 paths) / Gauge / ShieldCheck /
    // BarChart3 / Webhook / Code2 geometries.
    expect(count(html, '<rect x="16" y="16" width="6" height="6" rx="1">')).toBe(1)
    expect(count(html, '<rect x="2" y="16" width="6" height="6" rx="1">')).toBe(1)
    expect(count(html, '<rect x="9" y="2" width="6" height="6" rx="1">')).toBe(1)
    expect(count(html, 'd="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"')).toBe(1)
    expect(count(html, 'd="M3.34 19a10 10 0 1 1 17.32 0"')).toBe(1)
    expect(count(html, 'd="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01')).toBe(1)
    expect(count(html, 'd="M3 3v16a2 2 0 0 0 2 2h16"')).toBe(1)
    expect(
      count(html, 'd="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2"'),
    ).toBe(1)
    expect(count(html, 'd="m14.5 4-5 16"')).toBe(1)
  })

  it('renders the testimonials island with the first quote and the counter', () => {
    expect(count(flat, 'Trusted by Engineering Teams')).toBe(1)
    expect(count(flat, 'Hear from the developers and CTOs who rely on Endpoint')).toBe(1)
    expect(count(flat, 'Sarah Chen')).toBe(1)
    expect(count(flat, 'CTO, DataStream Inc.')).toBe(1)
    expect(count(flat, 'cut our API development time in half')).toBe(1)
    // Only the active quote SSRs — the other two ship in the island
    // chunk and are covered by the island tests.
    expect(count(flat, 'Marcus Rivera')).toBe(0)
    expect(count(flat, 'Priya Sharma')).toBe(0)
    // The counter renders with React's text separators.
    expect(count(html, '1<!-- --> / <!-- -->3')).toBe(1)
    expect(count(html, 'aria-label="Previous testimonial"')).toBe(1)
    expect(count(html, 'aria-label="Next testimonial"')).toBe(1)
    expect(count(html, 'd="m12 19-7-7 7-7"')).toBe(1)
    expect(count(html, 'd="M19 12H5"')).toBe(1)
    expect(count(html, 'd="M5 12h14"')).toBe(1) // ArrowRight (hero CTA band has none)
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(1)
    // lucide Quote — two paths, one figure.
    expect(
      count(
        html,
        'd="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"',
      ),
    ).toBe(1)
    expect(count(html, '“')).toBe(1)
    expect(count(html, '”')).toBe(1)
  })

  it('renders the contact island with the form, detail cards and empty state', () => {
    expect(count(flat, 'Start Building Today')).toBe(1)
    expect(count(flat, 'Sign up for a free API key and start building in minutes.')).toBe(1)
    for (const label of [
      'Full Name',
      'Email Address',
      'Phone Number',
      'Project Type',
      'Project Details',
    ]) {
      expect(count(flat, label)).toBe(1)
    }
    expect(count(flat, 'Send Message')).toBe(1)
    expect(count(html, '<input')).toBe(3)
    expect(count(html, '<select')).toBe(1)
    expect(count(html, '<textarea')).toBe(1)
    expect(count(flat, 'Select a project type')).toBe(1)
    // Empty state: no success panel and no error alerts in the SSR output.
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    // Four detail cards (the phone number and email also appear in the
    // footer's contact line, hence flat = 2).
    expect(count(flat, '(555) 678-9012')).toBe(2)
    expect(count(flat, 'hello@endpoint.dev')).toBe(2)
    expect(count(flat, '200 Congress Ave, Austin, TX 78701')).toBe(1)
    expect(count(flat, 'Sun: Closed')).toBe(1)
    expect(count(flat, 'Office Hours')).toBe(1)
    // The submit button ships Button's resolved class set (Button's
    // base carries the disabled: modifiers ButtonLink's does not).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 mt-6 w-full rounded-full px-6 py-3 text-base sm:w-auto',
      ),
    ).toBe(1)
    // lucide Phone / Mail / MapPin / Clock / Send geometries.
    expect(count(html, 'd="M13.832 16.568a1 1 0 0 0 1.213-.303')).toBe(1)
    expect(count(html, 'd="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"')).toBe(1)
    expect(count(html, '<rect x="2" y="4" width="20" height="16" rx="2">')).toBe(1)
    expect(count(html, 'd="M20 10c0 4.993-5.539 10.193-7.399 11.799')).toBe(1)
    expect(count(html, '<circle cx="12" cy="10" r="3">')).toBe(1)
    expect(count(html, '<circle cx="12" cy="12" r="10">')).toBe(1)
    expect(count(html, 'd="M12 6v6l4 2"')).toBe(1)
    expect(count(html, 'd="M14.536 21.686a.5.5 0 0 0 .937-.024')).toBe(1)
    expect(count(html, 'd="m21.854 2.147-10.94 10.939"')).toBe(1)
  })

  it('renders the faq island with all five questions collapsed', () => {
    expect(count(flat, 'Frequently Asked Questions')).toBe(1)
    expect(
      count(
        flat,
        'Everything you need to know about Endpoint and our API infrastructure platform.',
      ),
    ).toBe(1)
    for (const question of [
      'How quickly can I get started with Endpoint?',
      'What protocols does the API Gateway support?',
      'How does pricing scale with API volume?',
      'Can I import my existing API into Endpoint?',
      'What kind of support do you offer?',
    ]) {
      expect(count(flat, question)).toBe(1)
    }
    // The reference starts with none open: no answer ships, no panel is
    // expanded, nothing is hidden — the answers are covered by the
    // island tests instead.
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-expanded="false"')).toBe(5)
    expect(count(html, 'hidden=""')).toBe(0)
    expect(count(flat, 'make your first API call in under 5 minutes')).toBe(0)
    expect(count(flat, 'Endpoint supports REST, GraphQL, gRPC, and WebSocket protocols')).toBe(0)
    // lucide ChevronDown ×5, none rotated.
    expect(count(html, 'd="m6 9 6 6 6-6"')).toBe(5)
    expect(count(html, 'rotate-180')).toBe(0)
  })

  it('renders the CTA band and the footer columns, socials and Component Dock credit', () => {
    expect(count(html, 'aria-label="Call to action"')).toBe(1)
    expect(count(flat, 'Ready to Ship Better APIs?')).toBe(1)
    expect(count(flat, 'Join 1M+ developers building production-ready APIs with Endpoint.')).toBe(1)
    expect(count(tight, '>Talk to Sales</a>')).toBe(1)
    // The CTA band's outline class set resolved with the real
    // tailwind-merge (border-white/30 displaces border-gray-300).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border bg-transparent dark:text-gray-200 dark:hover:bg-gray-800 h-10 rounded-full border-white/30 px-8 py-3 text-base text-white hover:bg-white/10 dark:border-gray-600',
      ),
    ).toBe(1)
    // Footer brand block.
    expect(
      count(flat, 'Developer-first API infrastructure that helps teams ship better APIs faster.'),
    ).toBe(1)
    expect(count(flat, '(555) 678-9012 · hello@endpoint.dev')).toBe(1)
    // Column links (Products: API Gateway / Authentication asserted
    // above; Developers / Company here).
    for (const link of ['Documentation', 'SDKs', 'API Reference', 'Changelog', 'Careers']) {
      expect(count(tight, `>${link}</a>`)).toBe(1)
    }
    // Copyright bar + bottom links.
    expect(count(tight, '>© 2026 Endpoint. All rights reserved.</')).toBe(1)
    for (const link of ['Privacy Policy', 'Terms of Service']) {
      expect(count(tight, `>${link}</a>`)).toBe(1)
    }
    // Three socials with the inline filled brand paths (one each).
    for (const label of ['GitHub', 'X', 'LinkedIn']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'd="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385')).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406')).toBe(1)
    expect(count(html, 'd="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04')).toBe(1)
  })

  it('ships exactly four React islands and no photos', () => {
    // Navbar (dark flip), Testimonials (carousel), Contact (form
    // validation) and Faq (accordion) are the only client:load islands;
    // every other section is static markup.
    expect(html.match(/<astro-island/g)).toHaveLength(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, 'ssr client="load"')).toBe(4)
    expect(count(html, 'props="{}"')).toBe(4)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Testimonials.')).toBe(1)
    expect(count(html, '/_astro/Contact.')).toBe(1)
    expect(count(html, '/_astro/Faq.')).toBe(1)
    // The reference ships no photos, so none are added here.
    expect(count(html, '<img')).toBe(0)
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, 'src="https://picsum.photos/')).toBe(0)
    expect(count(html, '<link rel="preload" as="image"')).toBe(0)
    expect(count(html, 'alt=""')).toBe(0)
  })

  it('generates the Endpoint orange tokens, Outfit stack and dark variants', () => {
    expect(css).not.toBe('')
    // Orange primary ramp replaces the shared indigo scale.
    expect(hasHex(css, '#f97316')).toBe(true)
    expect(hasHex(css, '#ea580c')).toBe(true)
    expect(hasHex(css, '#fb923c')).toBe(true)
    expect(hasHex(css, '#c2410c')).toBe(true)
    expect(hasHex(css, '#fff7ed')).toBe(true)
    expect(hasHex(css, '#7c2d12')).toBe(true)
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design's own typeface: Outfit (lightningcss normalises the
    // quotes to double); the shared Inter default is gone.
    expect(css).toMatch(/--font-sans:\s*"Outfit"/)
    expect(css).not.toMatch(/--font-sans:\s*"Inter"/)
    // The class-based dark variant exists for the reference's flips.
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
  })
})

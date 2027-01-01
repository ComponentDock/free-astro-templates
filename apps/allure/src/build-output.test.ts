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
 * scratch census scripts (`allure-census.mjs` + `allure-census2.mjs` +
 * `allure-hrefs.mjs`) before this file was written.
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

/** Count occurrences in a normalised haystack. */
function count(haystack: string, needle: string) {
  return haystack.split(needle).length - 1
}

describe('build output (dist/index.html)', () => {
  let html = ''
  /** `<body …>`…`</body>` markup slice — for tag-count assertions */
  let bodyHtml = ''
  /** whitespace-normalised copy — for prose + attribute assertions */
  let flat = ''
  /** tag-stripped body text — for prose assertions */
  let text = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    bodyHtml = html.slice(html.indexOf('<body'), html.indexOf('</body>'))
    flat = html.replace(/\s+/g, ' ')
    const body = flat.slice(flat.indexOf('<body'))
    text = body
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&#x27;/g, "'")
      .replace(/&ldquo;/g, '"')
      .replace(/&rdquo;/g, '"')
      .replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a default-state document with the template title, description and landmarks', () => {
    // The page ships the reference's default state: light. There is no dark
    // toggle in this design, so there is no head theme script and no
    // storage read; the island loader + runtime polyfill are the only
    // inline scripts.
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(count(html, '<title>Allure — Model Agency</title>')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Allure — a free model agency template with a dark fixed header, social rail, full-screen hero slider, animated milestones, a filterable models grid, a model-of-the-week feature, a contact form, and a footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)

    // One Google Fonts request: Poppins (display) + Roboto (body), raw `&`.
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + the css2 link
    expect(count(html, '<link rel="preconnect"')).toBe(2)
    expect(
      count(
        html,
        '<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=Roboto:wght@400;500;700&display=swap"',
      ),
    ).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // only the island's Primary bar ships (drawer closed)
    expect(count(html, 'aria-label="Primary"')).toBe(1)

    expect(count(html, '<script')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)

    expect(
      count(
        html,
        '<body class="flex min-h-screen flex-col bg-white font-sans transition-colors dark:bg-gray-950">',
      ),
    ).toBe(1)
  })

  it('ships exactly six client:load islands in their SSR default state', () => {
    expect(count(html, '<astro-island')).toBe(6)
    expect(count(html, '</astro-island>')).toBe(6)
    expect(count(html, 'client="load"')).toBe(6)
    expect(count(html, 'props="{}"')).toBe(6) // no island takes props
    expect(count(html, 'component-export="default"')).toBe(6)
    for (const name of ['Navbar', 'Hero', 'Intro', 'Models', 'WeekModel', 'Contact']) {
      expect(count(html, `opts="{&quot;name&quot;:&quot;${name}&quot;`)).toBe(1)
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }

    // Navbar SSR default: drawer closed, menu button label-only on toggle.
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'aria-label="Mobile"')).toBe(0)

    // Hero SSR default: first slide only, indicator 01 current.
    expect(count(text, 'Show Stopper.')).toBe(1)
    expect(count(text, 'Runway Ready.')).toBe(0)
    expect(count(text, 'Jessica Smith. 22. Model.')).toBe(1)
    expect(count(html, 'aria-label="Go to slide 01"')).toBe(1)
    expect(count(html, 'aria-label="Go to slide 02"')).toBe(1)
    expect(count(html, 'aria-current="true"')).toBe(1)
    expect(count(html, 'aria-current="false"')).toBe(2)
    expect(count(text, 'Previous')).toBe(2) // hero + model-of-the-week boxes
    expect(count(text, 'Next')).toBe(2)

    // Intro SSR default: the final counter figures ship server-rendered.
    expect(count(html, '>173<')).toBe(1)
    expect(count(html, '>2190<')).toBe(1)
    expect(count(html, '>25<')).toBe(1)
    expect(count(html, 'id="counter-Models @ The Agency"')).toBe(1)
    expect(count(html, 'id="counter-Modeling Contracts"')).toBe(1)
    expect(count(html, 'id="counter-Model Recruitors"')).toBe(1)

    // Models SSR default: all nine tiles, "All" pressed.
    expect(count(html, 'aria-pressed="true"')).toBe(1)
    expect(count(html, 'aria-pressed="false"')).toBe(3)
    expect(count(html, 'aria-label="See all models"')).toBe(1)
    expect(count(html, '>All<')).toBe(1)
    expect(count(text, 'View Portfolio')).toBe(9)

    // WeekModel SSR default: first photo only, profile + stats present.
    expect(count(html, 'allure-week-1')).toBe(2) // img src + Astro's image preload
    expect(count(html, 'allure-week-2')).toBe(0)
    expect(count(text, 'Samantha Smith')).toBe(1)
    expect(count(text, 'View Full Profile')).toBe(1)
    expect(count(text, 'Bookings')).toBe(1)

    // Contact SSR default: the untouched form, no confirmation.
    expect(count(html, '<form')).toBe(1)
    expect(count(html, 'aria-label="Contact form"')).toBe(1)
    expect(count(html, 'noValidate')).toBe(0) // the reference relies on native `required`
    expect(count(bodyHtml, '<input')).toBe(2)
    expect(count(bodyHtml, '<textarea')).toBe(1)
    expect(count(bodyHtml, '<label')).toBe(3)
    expect(count(bodyHtml, 'sr-only')).toBe(3)
    expect(count(bodyHtml, 'required')).toBe(3)
    expect(count(html, 'placeholder="Name"')).toBe(1)
    expect(count(html, 'placeholder="E-mail"')).toBe(1)
    expect(count(html, 'placeholder="Message"')).toBe(1)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(text, 'Send Message')).toBe(1)
  })

  it('lays the bands out in the reference order with the reference section ids', () => {
    expect(count(html, '<section')).toBe(5)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'home',
      'about',
      'models',
      'contact',
    ])
    // The model-of-the-week band carries an aria-label instead of an id,
    // and the contact band carries both — as in the reference.
    expect(count(html, '<section aria-label="Model of the week"')).toBe(1)
    expect(count(html, '<section id="contact" aria-label="Contact"')).toBe(1)

    const markers = [
      'Show Stopper.',
      'Model Management',
      'full-service modeling agency',
      'See the Models',
      'Model of the week',
      'Samantha Smith',
      'Contact us',
      'text-tagline">Model Agency', // the footer tagline (the title also names the template)
      `© ${new Date().getFullYear()} Allure — Free Astro Template`,
      'More templates at',
    ]
    let previous = -1
    for (const marker of markers) {
      const position = flat.indexOf(marker)
      expect(position, `marker "${marker}" should appear after the previous one`).toBeGreaterThan(
        previous,
      )
      previous = position
    }

    expect([...flat.matchAll(/aria-label="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'Primary',
      'Open menu',
      'Social',
      'Facebook',
      'Twitter',
      'Instagram',
      'Go to slide 01',
      'Go to slide 02',
      'Go to slide 03',
      'See all models',
      'Model of the week',
      'Contact',
      'Contact form',
    ])

    expect(count(bodyHtml, '<h1')).toBe(1)
    expect(count(bodyHtml, '<h2')).toBe(4)
    expect(count(bodyHtml, '<h3')).toBe(5)
    expect(
      [...flat.matchAll(/<h1[^>]*>(.*?)<\/h1>/g)].map((m) => m[1]!.replace(/<[^>]+>/g, '')),
    ).toEqual(['Show Stopper.'])
  })

  it('ships the reference copy, seeded photos and the anchor map', () => {
    expect(count(text, 'Submit your portfolio')).toBe(1) // desktop CTA (drawer closed)
    expect(count(text, 'Model Management')).toBe(1)
    expect(count(text, 'full-service modeling agency')).toBe(1)
    expect(count(text, 'Models @ The Agency')).toBe(1)
    expect(count(text, 'Modeling Contracts')).toBe(1)
    expect(count(text, 'Model Recruitors')).toBe(1)
    expect(count(text, 'See the Models')).toBe(1)
    expect(count(text, 'View Portfolio')).toBe(9)
    expect(count(text, 'Model of the week')).toBe(1) // the rotated h2 (the band label is an aria-label)
    expect(count(text, 'View Full Profile')).toBe(1)
    expect(count(text, 'Bookings')).toBe(1)
    expect(count(text, 'Contact us')).toBe(1)
    expect(count(text, 'Send Message')).toBe(1)
    expect(count(text, 'Model Agency')).toBe(1)
    expect(count(text, `© ${new Date().getFullYear()} Allure — Free Astro Template`)).toBe(1)
    expect(count(text, '+34 5667 77833')).toBe(4)
    expect(count(text, '1095 Lodgeville Road')).toBe(1)
    expect(count(html, '>1.79m / 5&#x27;10&quot;<')).toBe(1) // the Height stat value

    // Headings: one oversized hero h1, four band h2s, five h3s (profile +
    // four office columns).
    expect(count(text, 'Show Stopper.')).toBe(1)

    // Photos: 11 <img> (hero + 9 models + week photo), 13 seeded refs
    // (Astro also preloads the two island-SSR'd photos), 9 lazy.
    expect(count(bodyHtml, '<img')).toBe(11)
    expect(count(html, 'picsum.photos/seed/allure-')).toBe(13)
    expect([...html.matchAll(/picsum\.photos\/seed\/allure-[a-z0-9-]+/g)].map((m) => m[0])).toEqual(
      [
        'picsum.photos/seed/allure-hero-1',
        'picsum.photos/seed/allure-hero-1',
        'picsum.photos/seed/allure-model-1',
        'picsum.photos/seed/allure-model-2',
        'picsum.photos/seed/allure-model-3',
        'picsum.photos/seed/allure-model-4',
        'picsum.photos/seed/allure-model-5',
        'picsum.photos/seed/allure-model-6',
        'picsum.photos/seed/allure-model-7',
        'picsum.photos/seed/allure-model-8',
        'picsum.photos/seed/allure-model-9',
        'picsum.photos/seed/allure-week-1',
        'picsum.photos/seed/allure-week-1',
      ],
    )
    expect(count(bodyHtml, 'loading="lazy"')).toBe(9) // the nine model tiles
    expect(count(html, 'rel="preload"')).toBe(2) // hero-1 + week-1 (island SSR images)
    expect(count(html, 'background-image')).toBe(0)
    expect(count(html, 'src="/')).toBe(0) // no local assets

    const hrefs: Record<string, number> = {}
    for (const match of flat.matchAll(/href="([^"]+)"/g)) {
      const href = match[1]!
      if (href.startsWith('/_astro/')) continue // hashed asset, not a page anchor
      hrefs[href] = (hrefs[href] ?? 0) + 1
    }
    expect(hrefs).toEqual({
      'https://fonts.googleapis.com': 1,
      'https://fonts.gstatic.com': 1,
      'https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=Roboto:wght@400;500;700&display=swap': 1,
      '#home': 5,
      '#about': 1,
      '#models': 11,
      '#news': 1, // the reference's own no-target quirk, kept as-is
      '#contact': 3,
      'https://picsum.photos/seed/allure-hero-1/1920/1080': 1,
      'https://picsum.photos/seed/allure-week-1/900/1100': 1,
      'https://www.componentdock.com/': 1,
    })
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)

    // Component Dock credit with the reference's space before the link.
    expect(count(html, 'More templates at <a')).toBe(1)
    expect(count(html, 'at<a')).toBe(0)
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
  })

  it('ships the reference icon geometry and entity profile', () => {
    const body = flat.slice(flat.indexOf('<body'))
    // Three brand marks (social rail) + the Navbar's Menu glyph; the design
    // ships no circle- or rect-carrying icons.
    expect(count(body, '<svg')).toBe(4)
    expect(count(body, '<path')).toBe(6)
    expect(count(body, '<circle')).toBe(0)
    expect(count(body, '<rect')).toBe(0)
    expect(count(body, 'fill="currentColor"')).toBe(3) // the three brand marks
    expect(count(body, 'aria-hidden="true"')).toBe(6) // 4 icons + 2 slider dividers

    expect(count(html, '&amp;')).toBe(0) // no `&` in prose or URLs needs escaping
    expect(count(html, '&quot;')).toBe(37) // six islands' opts JSON (6 each) + Height value
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(1) // the Height value's apostrophe
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1) // the raw fonts URL
  })

  it('compiles the reference palette into the built stylesheet', () => {
    expect(css.length).toBeGreaterThan(20_000)
    expect(count(css, '#690772')).toBeGreaterThanOrEqual(1) // brand purple
    expect(count(css, '#751b7e')).toBeGreaterThanOrEqual(1) // deep purple
    expect(count(css, '#5c0964')).toBeGreaterThanOrEqual(1) // brand hover
    expect(count(css, '#0b0208')).toBeGreaterThanOrEqual(1) // header bg
    expect(count(css, '#5b0857')).toBeGreaterThanOrEqual(1) // header border
    expect(count(css, '#121212')).toBeGreaterThanOrEqual(1) // ink
    expect(count(css, '#505050')).toBeGreaterThanOrEqual(1) // slider nav text
    expect(count(css, '#616161')).toBeGreaterThanOrEqual(1) // copyright
    expect(count(css, '#949494')).toBeGreaterThanOrEqual(1) // stat values
    expect(count(css, '#a4a4a4')).toBeGreaterThanOrEqual(1) // placeholders
    expect(count(css, '#cecfd1')).toBeGreaterThanOrEqual(1) // tagline
    expect(count(css, '#dcdce1')).toBeGreaterThanOrEqual(1) // dividers
    expect(count(css, '#faf3fb')).toBeGreaterThanOrEqual(1) // primary-50
    expect(count(css, '#3f0c45')).toBeGreaterThanOrEqual(1) // primary-900
    // The mist grey ships minified by the CSS transformer.
    expect(count(css, '--color-mist:#777')).toBe(1)
    // Poppins display + Roboto body.
    expect(count(css, '--font-sans:"Roboto"')).toBe(1)
    expect(count(css, '--font-display:"Poppins"')).toBe(1)
    // No shared indigo, no Inter.
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    // The class-based dark variant is compiled (the shared ui components
    // register `dark:` utilities) but nothing in the page toggles it.
    expect(count(css, ':where(.dark')).toBe(18)
  })
})

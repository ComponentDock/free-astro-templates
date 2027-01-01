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

  it('exports the static page with the template title, description and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>Hush — Retreat Template</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'contemplative retreat &amp; sanctuary template')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> — the footer carries no nav landmark.
    expect(html.match(/<nav[ >]/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // Nine sections; the testimonials and closing-CTA bands carry no id,
    // as in the reference.
    expect(html.match(/<section[ >]/g)).toHaveLength(9)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'rhythm',
      'about',
      'practices',
      'retreats',
      'spaces',
      'directors',
    ])
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(count(flat, 'Find Rest for Your Soul')).toBe(1)
    // 8 section headings (daily office, about, practices, retreats, spaces,
    // directors, testimonials, cta — the hero carries no h2).
    expect(html.match(/<h2[ >]/g)).toHaveLength(8)
    // 4 offices + 6 practices + 3 retreats + 4 spaces + 4 directors +
    // 4 footer columns.
    expect(html.match(/<h3[ >]/g)).toHaveLength(25)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'A Rhythm of Prayer',
      'A Place Set Apart',
      'Ancient Paths to the Present',
      'Step Away. Go Deeper.',
      '80 Acres of Sanctuary',
      'Companions for the Journey',
      'Transformed by Stillness',
      'Begin Your Journey Inward',
    ])
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      'Lauds',
      'Midday Prayer',
      'Vespers',
      'Compline',
      'Centering Prayer',
      'Lectio Divina',
      'Walking Meditation',
      'Labyrinth Walk',
      'Examen',
      'Silent Sitting',
      'Spring Silence Retreat',
      'Introduction to Contemplative Prayer',
      'Day of Rest',
      'The Chapel',
      'The Labyrinth',
      'Prayer Garden',
      'Forest Trails',
      'Sr. Margaret Anne, OSB',
      'Fr. David Brennan',
      'Dr. Sarah Chen',
      'Brother Thomas',
      'Experience',
      'Explore',
      'Connect',
      'Daily Office',
    ])
  })

  it('ships exactly one client:load island and no framework JS elsewhere', () => {
    // The reference's only interactive surface is the navbar.
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(count(html, 'client="load"')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(1)
    expect(count(html, 'component-export="default"')).toBe(1)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/client.')).toBe(1)
    // One opts JSON × 6 escaped quotes; no authored &quot; anywhere.
    expect(count(html, '&quot;')).toBe(6)
    // SSR states: no client-only output has run.
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'aria-expanded="false"')).toBe(1) // the closed hamburger
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'd="M4 5h16"')).toBe(1) // closed Menu ships
    expect(count(html, 'd="M18 6 6 18"')).toBe(0) // no X
    expect(count(html, 'M20.985 12.486a9 9 0')).toBe(2) // navbar Moon + the Compline card
    // The navbar ships unscrolled/transparent (dark class never set).
    expect(count(html, 'bg-white/95')).toBe(0)
    expect(count(flat, 'bg-transparent')).toBe(1)
    expect(count(flat, 'backdrop-blur-lg')).toBe(0)
    expect(count(flat, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(count(flat, 'aria-label="Toggle mobile menu"')).toBe(1)
    expect(count(flat, 'aria-label="Hush home"')).toBe(2) // navbar + footer brand
    // The drawer is not rendered until opened (the reference's conditional).
    expect(count(html, 'id="mobile-menu"')).toBe(0)
    // hush-theme lives only in the island bundle, never in the HTML.
    expect(count(html, 'hush-theme')).toBe(0)
  })

  it('contains every section of the reference in order with its content', () => {
    expect(count(flat, 'Skip to main content')).toBe(1)
    expect(count(tight, '>Hush<')).toBe(2) // navbar + footer brand
    expect(count(flat, 'A Sanctuary for the Soul')).toBe(2) // navbar + footer
    expect(count(flat, 'Book a Retreat')).toBe(2) // desktop pill + the closing CTA
    expect(count(flat, '>Retreats</a>')).toBe(2) // navbar desktop + footer Experience link
    expect(count(flat, 'Spiritual Direction')).toBe(4) // nav + footer + directors eyebrow + hero CTA
    expect(count(flat, 'Sacred Spaces')).toBe(3) // nav + footer + section eyebrow
    expect(count(flat, 'Resources')).toBe(2) // nav + footer Explore link
    expect(count(tight, '>Connect</a>')).toBe(1) // navbar desktop link
    expect(count(tight, '>Connect</h3>')).toBe(1) // footer column heading
    expect(count(flat, 'Find Rest for Your Soul')).toBe(1)
    expect(count(flat, 'Psalm 46:10')).toBe(1)
    expect(count(flat, 'Explore Retreats')).toBe(1)
    expect(count(flat, 'Begin Spiritual Direction')).toBe(1)
    expect(count(flat, 'Enter the Stillness')).toBe(1)
    expect(count(flat, 'animate-bounce')).toBe(1)
    // Daily office band
    expect(count(flat, 'A Rhythm of Prayer')).toBe(1)
    expect(count(flat, 'Daily Office')).toBe(3) // eyebrow + footer heading + footer Explore link
    expect(count(flat, '6:30 AM')).toBe(3) // card + footer strip + footer schedule
    expect(count(flat, '8:30 PM')).toBe(3)
    // About band
    expect(count(flat, 'A Place Set Apart')).toBe(1)
    expect(count(flat, 'Our Story')).toBe(2) // eyebrow + footer Explore link
    expect(count(flat, '35+')).toBe(1)
    expect(count(flat, '12,000+')).toBe(1)
    // Practices band
    expect(count(flat, 'Ancient Paths to the Present')).toBe(1)
    expect(count(flat, 'Centering Prayer')).toBe(2) // card + director specialty
    expect(count(flat, 'Lectio Divina')).toBe(2) // card + director specialty
    expect(count(flat, 'Silent Sitting')).toBe(1)
    // Retreats band
    expect(count(flat, 'Step Away. Go Deeper.')).toBe(1)
    expect(count(flat, 'Spring Silence Retreat')).toBe(1)
    expect(count(flat, 'Introduction to Contemplative Prayer')).toBe(1)
    expect(count(flat, 'Day of Rest')).toBe(1)
    expect(count(flat, '4 spots left')).toBe(1)
    expect(count(flat, 'Featured')).toBe(1)
    expect(count(flat, '$795')).toBe(1)
    expect(count(flat, '$495')).toBe(1)
    expect(count(flat, '$95')).toBe(1)
    expect(count(flat, '/ person')).toBe(3)
    expect(count(flat, 'Book This Retreat')).toBe(3)
    // Sacred spaces band
    expect(count(flat, '80 Acres of Sanctuary')).toBe(1)
    expect(count(flat, 'The Chapel')).toBe(1)
    expect(count(flat, 'Prayer Garden')).toBe(1)
    expect(count(flat, 'Forest Trails')).toBe(1)
    // Directors band
    expect(count(flat, 'Companions for the Journey')).toBe(1)
    expect(count(flat, 'Portrait of ')).toBe(4)
    expect(count(flat, 'Sr. Margaret Anne, OSB')).toBe(3) // h3 + alt + retreat leader
    expect(count(flat, 'Fr. David Brennan')).toBe(3)
    expect(count(flat, 'Dr. Sarah Chen')).toBe(2) // h3 + alt
    expect(count(flat, 'Brother Thomas')).toBe(2)
    // Testimonials band (static — no carousel)
    expect(count(flat, 'Transformed by Stillness')).toBe(1)
    expect(count(flat, 'Michael Torres')).toBe(1)
    expect(count(flat, 'Jennifer Walsh')).toBe(1)
    expect(count(flat, 'Ruth Alvarado')).toBe(1)
    expect(html.match(/<blockquote/g)).toHaveLength(3)
    expect(html.match(/<figcaption/g)).toHaveLength(3)
    // Closing CTA
    expect(count(flat, 'Begin Your Journey Inward')).toBe(1)
    expect(count(flat, 'Contact Us')).toBe(2) // closing CTA + footer Connect link
    // Footer
    expect(count(flat, 'Join Us in Prayer')).toBe(1)
    expect(count(flat, 'welcome@hushretreat.org')).toBe(1)
    expect(count(flat, '(555) 234-5678')).toBe(1)
    expect(count(flat, '1247 Monastery Road')).toBe(1)
    expect(count(flat, `© ${new Date().getFullYear()} Hush Retreat. All rights reserved.`)).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    // The credit keeps its authored inline space (Astro trims newline-only
    // whitespace between tags — see the sentient iteration's disclosure).
    expect(count(tight, '>More templates at <a')).toBe(1)
    expect(count(tight, '>More templates at<a')).toBe(0)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(html.match(/<ul[ >]/g)).toHaveLength(5)
    expect(html.match(/<li[ >]/g)).toHaveLength(19)
    expect(html.match(/<a[ >]/g)).toHaveLength(30)
    expect(html.match(/<button[ >]/g)).toHaveLength(2) // dark toggle + hamburger
  })

  it('ships the seeded photographs and only the reference anchors', () => {
    // The reference carries no lazy attribute on its images — faithful port.
    expect(count(html, '<img')).toBe(7) // hero + story + cta + 4 portraits
    expect(count(html, 'picsum.photos')).toBe(7)
    expect(count(html, 'picsum.photos/seed/hush-')).toBe(7)
    expect(count(html, 'hush-director-')).toBe(4)
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, 'loading="eager"')).toBe(0)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, '<picture')).toBe(0)
    // No dead anchors: the reference links real sections (the drawer is not
    // rendered, so its link copies do not ship).
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="#home"')).toBe(2) // navbar + footer brand
    expect(count(html, 'href="#rhythm"')).toBe(1) // the hero scroll cue
    expect(count(html, 'href="#retreats"')).toBe(8) // nav + hero + CTA band + footer ×4 + nav CTA
    expect(count(html, 'href="#spaces"')).toBe(5) // nav + footer ×4
    expect(count(html, 'href="#directors"')).toBe(2) // nav + hero
    expect(count(html, 'href="#connect"')).toBe(9) // nav + 3 retreat cards + CTA + footer ×4
    expect(count(html, 'href="#resources"')).toBe(1) // nav only — nothing carries the id
    expect(count(html, 'href="#main"')).toBe(1)
    expect(count(html, 'href="#about"')).toBe(0) // nothing links it, as in the reference
    expect(count(html, 'href="#practices"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
    expect(count(html, 'href="tel:')).toBe(0)
    // The credit link is the only external href.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
  })

  it('ships the entity census the reference renders', () => {
    // The meta description's ampersand only — every other band is plain.
    expect(count(html, '&amp;')).toBe(1)
    // Authored entities in the .astro bands: hero quote, three testimonial
    // quotes and the footer verse (5 open + 5 close).
    expect(count(html, '&ldquo;')).toBe(5)
    expect(count(html, '&rdquo;')).toBe(5)
    expect(count(html, '&rsquo;')).toBe(1) // the closing CTA's "you're"
    // Astro escapes the two literal apostrophes (God's hands, God's presence).
    expect(count(html, '&#39;')).toBe(2)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(flat, "'")).toBe(0)
    expect(count(html, '“')).toBe(0) // no raw smart quotes ship
    expect(count(html, '”')).toBe(0)
    // The fonts href keeps its raw ampersand and two preconnects.
    expect(count(html, '&amp;family=')).toBe(0)
    expect(count(html, '&family=')).toBe(1)
    expect(count(html, 'family=Cormorant+Garamond')).toBe(1)
    expect(count(html, 'family=Inter')).toBe(1)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, 'rel="preconnect"')).toBe(2)
  })

  it('ships the scroll-reveal wiring the reference animates with', () => {
    // 37 static Reveal.astro blocks (daily office 5 + about 6 + practices 7
    // + retreats 4 + spaces 5 + directors 5 + testimonials 4 + cta 1; the
    // hero and footer carry no reveal) + the `[data-reveal]` selector
    // inside the inlined page script = 38 hits.
    expect(count(html, 'data-reveal')).toBe(38)
    expect(count(html, 'translate-y-6 opacity-0')).toBe(37)
    expect(count(html, 'translate-y-0 opacity-100')).toBe(0)
    // Every authored delay ships with a space after the colon (static
    // styles); no block lands on a 100ms multiple of its step.
    expect(count(html, 'transition-delay:')).toBe(22)
    expect(count(html, 'transition-delay:100ms')).toBe(0)
    // The page script's selector (minified to backticks) — exactly one.
    expect(count(html, '[data-reveal]')).toBe(1)
  })

  it('ships the brand tokens and font pairing in the built stylesheet', () => {
    // The sage ramp is declared `static`, so it survives Tailwind's pruning.
    expect(count(css, '#4d5b4a')).toBeGreaterThanOrEqual(1) // primary-600
    expect(count(css, '#3f4a3d')).toBeGreaterThanOrEqual(1) // primary-700
    expect(count(css, '#2d332c')).toBeGreaterThanOrEqual(1) // primary-900 band
    expect(count(css, '#1d211c')).toBeGreaterThanOrEqual(1) // primary-950 scrim
    expect(count(css, '#e3e7e2')).toBeGreaterThanOrEqual(1) // primary-100
    // Warm stone neutrals (custom values, not Tailwind's defaults).
    expect(count(css, '#f3f1ec')).toBeGreaterThanOrEqual(1) // stone-100 bands
    expect(count(css, '#594d44')).toBeGreaterThanOrEqual(1) // stone-900 footer
    // The shared indigo default primary is fully pruned away.
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '#4338ca')).toBe(0)
    expect(count(css, '#eef2ff')).toBe(0)
    // The type pairing: Cormorant Garamond headings + Inter body.
    expect(count(css, 'Cormorant')).toBeGreaterThanOrEqual(1)
    expect(count(css, 'Inter')).toBeGreaterThanOrEqual(1)
    expect(count(css, '0 10px 15px')).toBeGreaterThanOrEqual(1) // shadow-soft
    // Class-based dark variant is active (the navbar toggles .dark).
    expect(count(css, '.dark')).toBeGreaterThan(0)
    // One Google Fonts link with the raw ampersand and two preconnects.
    expect(
      count(
        html,
        'family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600;700&display=swap',
      ),
    ).toBe(1)
  })

  it('inlines the reference icon geometry (no icon package)', () => {
    // The Mountain brand tile ships in the navbar island + the footer.
    expect(count(html, 'm8 3 4 8 5-5 5 15H2L8 3z')).toBe(2)
    // Moon ships twice (navbar + Compline card); the Sun center circle
    // ships once (Midday Prayer); the closed hamburger ships, no X.
    expect(count(html, 'M20.985 12.486a9 9 0')).toBe(2)
    expect(count(html, '<circle cx="12" cy="12" r="4"')).toBe(1)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    // Hero: arrow-right + the bouncing chevron cue.
    expect(count(html, 'm12 5 7 7-7 7')).toBe(1)
    expect(count(html, 'm6 9 6 6 6-6')).toBe(1)
    // Three testimonial quote glyphs.
    expect(count(html, 'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1')).toBe(3)
    // Practices: compass + circle-dot (twice: practices and spaces) + eye
    // and the two Pause rect bodies.
    expect(count(html, '<circle cx="12" cy="12" r="10"')).toBe(3)
    expect(count(html, '<rect width="5" height="18" x="14" y="3" rx="1">')).toBe(1)
    expect(count(html, '<rect width="18" height="18" x="3" y="3" rx="2">')).toBe(7) // calendar ×3 + calendar-check ×4
    // Geometry totals for the whole page.
    expect(html.match(/<svg/g)).toHaveLength(33)
    expect(html.match(/<circle/g)).toHaveLength(11)
    expect(html.match(/<rect/g)).toHaveLength(9)
  })
})

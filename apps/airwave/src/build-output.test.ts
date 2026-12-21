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
 * a scratch census script (`airwave-census.mjs` + `airwave-svgs.mjs`)
 * before this file was written.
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

  it('exports the dark-first static page with the template title, description and landmarks', () => {
    expect(html).toContain('<html lang="en" class="dark">')
    expect(html).toContain('<title>Airwave — Podcast</title>')
    // Dark is the DEFAULT: the root element ships the class (the inline head
    // script only removes it in the browser, from localStorage).
    expect(count(html, 'class="dark')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        flat,
        'a free podcast landing template with featured and recent episodes, host bio, sponsors',
      ),
    ).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> + the footer's three column <nav>s.
    expect(html.match(/<nav[ >]/g)).toHaveLength(4)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    expect(count(flat, 'Skip to content')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(1)
    // 9 <section> tags; seven carry ids (the featured band and the
    // testimonials band carry none, as in the reference).
    expect(html.match(/<section[ >]/g)).toHaveLength(9)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'episodes',
      'about',
      'sponsors',
      'newsletter',
      'faq',
      'contact',
    ])
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    const h1Texts = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h1Texts).toEqual(['Stories That Inspire Action'])
    // The eight h2s, in the reference's section order.
    expect(html.match(/<h2[ >]/g)).toHaveLength(8)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'Building a $100M Company with No Funding',
      'Recent Episodes',
      'Meet Your Host',
      'Proudly Supported By',
      'What Listeners Say',
      'Never Miss an Episode',
      'Frequently Asked Questions',
      'Let’s Connect',
    ])
    // 6 episode cards + 4 sponsor cards + 3 footer columns.
    expect(html.match(/<h3[ >]/g)).toHaveLength(13)
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      'Building a $100M Company with No Funding',
      'The Art of Product-Market Fit',
      'From Side Project to IPO',
      'Remote Teams That Actually Work',
      'The Future of AI in Business',
      'Scaling Culture at Hypergrowth',
      'LinearB',
      'Notion',
      'Vercel',
      'Lemon.io',
      'Podcast',
      'Follow',
      'More',
    ])
  })

  it('ships exactly eight client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(8)
    expect(count(html, 'client="load"')).toBe(8)
    expect(count(html, 'props="{}"')).toBe(8) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(8)
    // One named chunk per island (plus the shared React runtime chunks).
    for (const name of [
      'Preloader',
      'Navbar',
      'Testimonials',
      'Newsletter',
      'Faq',
      'Contact',
      'CookieConsent',
      'BackToTop',
    ]) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // Eight island opts/props JSONs × 6 quotes each = 48 (no authored
    // entity inside an island's props).
    expect(count(html, '&quot;')).toBe(48)
    // SSR states: the preloader overlay and the cookie dialog ship; every
    // other stateful output has not run.
    expect(count(flat, 'role="status"')).toBe(1) // the Preloader
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'role="dialog"')).toBe(1) // the cookie consent bar
    expect(count(flat, 'aria-label="Loading"')).toBe(1)
    // The hamburger ships closed, the drawer ships hidden in the DOM, four
    // of the five FAQ panels ship collapsed (item 1 starts OPEN in the
    // reference) and the active testimonial dot carries aria-current.
    expect(count(flat, 'aria-expanded="false"')).toBe(5) // menu button + 4 closed FAQ panels
    expect(count(flat, 'aria-expanded="true"')).toBe(1) // the first FAQ panel
    expect(count(flat, 'aria-current')).toBe(1)
    expect(count(flat, 'aria-live')).toBe(0)
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(html, 'M12 2v2')).toBe(1) // Sun ships (dark is default)
    expect(count(html, 'cx="12" cy="12" r="4"')).toBe(1) // the Sun's body
    expect(count(html, 'M20.985 12.486')).toBe(0) // no Moon while dark
    expect(count(html, 'M4 5h16')).toBe(1) // hamburger lines
    expect(count(html, 'M18 6 6 18')).toBe(0) // no X while closed
    expect(count(flat, 'Toggle dark mode')).toBe(1)
    expect(count(flat, 'Toggle mobile menu')).toBe(1)
    // The newsletter island ships its unvalidated shell (React SSR emits the
    // camel-cased `noValidate=""`), the contact form its four fields.
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(html, 'for="newsletter-email"')).toBe(1)
    expect(count(html, 'type="email"')).toBe(2) // newsletter + contact email
    expect(count(html, 'noValidate=""')).toBe(2)
    expect(count(flat, 'on the list')).toBe(0) // client-only state
    expect(count(flat, 'Please enter a valid email address.')).toBe(0)
    expect(count(flat, 'Message sent!')).toBe(0)
    for (const id of ['contact-name', 'contact-email', 'contact-subject', 'contact-message']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    // The FAQ ships its first panel open and the rest collapsed.
    expect(count(html, 'id="faq-panel-0" class="px-5 pb-5"')).toBe(1)
    expect(count(html, 'id="faq-panel-1" class="px-5 hidden"')).toBe(1)
    expect(count(html, 'id="faq-panel-4" class="px-5 hidden"')).toBe(1)
    // The back-to-top button ships hidden; the prevent-flash head script
    // ships inline (one reference to the storage key) and the cookie key
    // lives in the JS chunk.
    expect(count(html, 'pointer-events-none translate-y-4 opacity-0')).toBe(1)
    expect(count(html, "localStorage.getItem('airwave-dark')")).toBe(1)
    expect(count(html, 'airwave-dark')).toBe(1)
    expect(count(html, 'airwave-cookie-consent')).toBe(0)
    expect(count(flat, 'aria-label="5 out of 5 stars"')).toBe(1)
    expect(count(flat, 'aria-label="Play episode"')).toBe(7) // featured + 6 cards
    expect(count(flat, 'Go to testimonial')).toBe(6)
    // Testimonials ship page 1 of 6 only; the first FAQ answer ships open.
    expect(count(flat, 'Rachel Kim')).toBe(1)
    expect(count(flat, 'Marcus Thompson')).toBe(0)
    expect(count(flat, 'Jordan Blake')).toBe(0)
    expect(count(flat, 'We respond to every pitch within two weeks')).toBe(1)
  })

  it('contains every section of the reference in order with its content', () => {
    // Navbar island + footer brand
    expect(count(flat, 'Airwave home')).toBe(2)
    expect(count(tight, '>Airwave<')).toBe(2)
    expect(count(flat, 'Listen Now')).toBe(2) // desktop pill + drawer CTA
    expect(count(flat, 'New Episode Every Tuesday')).toBe(1)
    expect(count(flat, 'Inspire Action')).toBe(1)
    expect(count(flat, 'one conversation at a time.')).toBe(1)
    expect(count(flat, 'Listen Latest Episode')).toBe(1)
    expect(count(tight, '>Subscribe</a>')).toBe(1)
    expect(count(flat, 'Available on:')).toBe(1)
    for (const platform of ['Spotify', 'Apple Podcasts', 'Google Podcasts', 'YouTube']) {
      expect(count(tight, `>${platform}<`)).toBeGreaterThanOrEqual(1)
    }
    expect(count(flat, 'Episodes Published')).toBe(1)
    expect(count(flat, 'Total Downloads')).toBe(1)
    expect(count(flat, 'Countries Reached')).toBe(1)
    expect(count(flat, 'Average Rating')).toBe(1)
    // Featured episode band
    expect(count(tight, '>Latest Episode<')).toBe(1) // the eyebrow (not "Listen Latest Episode")
    expect(count(flat, 'EP. 247 · Feb 18, 2026 · 58 min')).toBe(1)
    expect(count(flat, 'Building a $100M Company with No Funding')).toBe(2) // h2 + card h3
    expect(count(flat, 'with Sarah Chen, Founder of TechFlow')).toBe(1)
    expect(count(flat, 'without a single dollar of venture funding')).toBe(1)
    expect(count(tight, '>Startup<')).toBe(1)
    expect(count(tight, '>Bootstrapping<')).toBe(1)
    expect(count(tight, '>Growth<')).toBe(1)
    // Recent episodes
    expect(count(flat, 'Recent Episodes')).toBe(1)
    expect(count(flat, 'data-testid="episode-card"')).toBe(6)
    expect(count(flat, 'The Art of Product-Market Fit')).toBe(1)
    expect(count(flat, 'Scaling Culture at Hypergrowth')).toBe(1)
    expect(count(flat, 'Tom Russo, CEO of RocketScale')).toBe(1)
    expect(count(tight, '>View All Episodes</a>')).toBe(1)
    // Host
    expect(count(flat, 'Meet Your Host')).toBe(1)
    expect(count(tight, '>Alex Morgan<')).toBe(1)
    expect(count(flat, 'two successful exits')).toBe(0) // reference wording kept verbatim
    expect(count(flat, 'Serial entrepreneur, angel investor, and storyteller.')).toBe(1)
    expect(count(flat, 'Every founder has a story worth sharing.')).toBe(1)
    // Sponsors
    expect(count(flat, 'Proudly Supported By')).toBe(1)
    expect(count(flat, 'These amazing companies make the show possible.')).toBe(1)
    expect(count(flat, 'data-testid="sponsor-card"')).toBe(4)
    for (const name of ['LinearB', 'Notion', 'Vercel', 'Lemon.io']) {
      expect(count(tight, `>${name}<`)).toBe(1) // the h3
    }
    expect(count(tight, '>Learn More</a>')).toBe(4)
    expect(count(flat, 'Want to sponsor the show?')).toBe(1)
    expect(count(tight, '>Get in touch</a>')).toBe(1)
    // Testimonials
    expect(count(flat, 'What Listeners Say')).toBe(1)
    expect(count(tight, '>Reviews<')).toBe(1)
    expect(count(flat, 'Founder, LaunchPad')).toBe(1)
    // The remaining five quotes are client-only state — the island SSRs
    // page 1 of 6.
    expect(count(flat, 'Listener since Season 1')).toBe(0)
    // Newsletter
    expect(count(flat, 'Never Miss an Episode')).toBe(1)
    expect(count(flat, 'Join 50,000+ subscribers. Unsubscribe anytime.')).toBe(1)
    // FAQ
    expect(count(flat, 'Frequently Asked Questions')).toBe(1)
    expect(count(flat, 'How do I book a guest on the show?')).toBe(1)
    expect(count(flat, 'Amazon Music')).toBe(1)
    // Contact
    expect(count(flat, 'Let’s Connect')).toBe(1)
    expect(count(flat, 'We read every message.')).toBe(1)
    expect(count(tight, '>Send Message</button>')).toBe(1)
    expect(count(flat, 'hello@airwave.fm')).toBe(2) // FAQ answer + the contact line
    expect(count(flat, 'Or email us directly at')).toBe(1)
    // Footer
    expect(
      count(flat, 'Real stories from founders, creators, and innovators building the future.'),
    ).toBe(1)
    expect(count(flat, 'New episodes every Tuesday.')).toBe(1)
    expect(count(tight, '>Podcast</h3>')).toBe(1)
    expect(count(tight, '>Follow</h3>')).toBe(1)
    expect(count(tight, '>More</h3>')).toBe(1)
    expect(count(tight, '>RSS Feed</a>')).toBe(1)
    expect(count(flat, '© 2026 Airwave. All rights reserved.')).toBe(1)
    expect(count(tight, '>Privacy Policy<')).toBe(1)
    expect(count(tight, '>Terms of Service<')).toBe(1)
    expect(count(tight, '>Style Guide<')).toBe(1)
  })

  it('ships the reference photography, anchors and entity profile', () => {
    // One seeded photo (the host portrait) — the reference authors exactly
    // one image, and it carries lazy loading.
    expect(count(html, '<img')).toBe(1)
    expect(count(html, 'picsum.photos')).toBe(1)
    expect(count(html, 'seed/airwave-host/600/750')).toBe(1)
    expect(count(html, 'loading="lazy"')).toBe(1)
    // No dead `#` anchors: every in-page link resolves to a shipped id.
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
    const anchors = [...html.matchAll(/href="#([\w-]+)"/g)].reduce<Record<string, number>>(
      (acc, match) => {
        const key = match[1] ?? ''
        acc[key] = (acc[key] ?? 0) + 1
        return acc
      },
      {},
    )
    expect(anchors).toEqual({
      main: 1, // skip link
      home: 10, // navbar brand + footer brand + 6 column links + 3 legal
      episodes: 13, // navbar (Episodes + Blog) ×2 copies + Listen Now ×2 + hero CTA + 4 platform pills + view-all + footer pill
      about: 2, // navbar desktop + drawer
      sponsors: 8, // navbar ×2 (desktop + drawer, two links each) + 4 "Learn More"
      newsletter: 5, // navbar desktop ×2 (Newsletter + Release Notes) + drawer ×2 + hero Subscribe
      contact: 3, // navbar desktop + drawer + "Get in touch"
    })
    // Entity profile: the source copy carries no ampersand at all.
    expect(count(html, '&amp;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
    expect(count(html, 'rel="preconnect"')).toBe(2)
    expect(count(html, 'family=Outfit:wght@300;400;500;600;700;800&display=swap')).toBe(1)
    // Curly quotes: the static Host blockquote ships the authored entity,
    // the island's React SSR decodes it to a literal character.
    expect(count(html, '&ldquo;')).toBe(1)
    expect(count(html, '&rdquo;')).toBe(1)
    expect(count(html, '“')).toBe(1)
    expect(count(html, '”')).toBe(1)
    // One authored apostrophe ships escaped — the contact textarea's
    // `what&#x27;s` placeholder (React SSR); the six raw quotes are the
    // inline head script's literals.
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(1)
    expect(count(html, "'")).toBe(6)
    // The credit line ships with the reference's inline space.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'More templates at <a')).toBe(1)
  })

  it('ships the reference scroll reveal on the static bands', () => {
    // 15 Reveal.astro blocks (episodes 7 + host 2 + sponsors 6) + the
    // selector inside the page script.
    expect(count(html, 'data-reveal')).toBe(16)
    // 15 static blocks + the islands' 7 SSR'd React Reveal wrappers
    // (testimonials 2 + newsletter 1 + FAQ 1 + contact 3); island internals
    // carry no data-reveal — the page script never touches hydrated DOM.
    expect(count(flat, 'translate-y-6 opacity-0')).toBe(22)
    expect(count(flat, 'translate-y-0 opacity-100')).toBe(0)
    // 9 authored static delays (episodes 5 + host 1 + sponsors 3; blocks
    // with delay 0 render no style) + the two island delays (testimonial
    // card, contact email line).
    expect(count(flat, 'transition-delay:')).toBe(11)
    expect(count(html, '[data-reveal]')).toBe(1)
  })

  it('ships the brand tokens and font pairing in the built stylesheet', () => {
    // The red primary and purple accent ramps ship `static`, so they
    // survive Tailwind's pruning even where no class references them.
    expect(count(css, '#dc2626')).toBeGreaterThanOrEqual(1) // primary 600
    expect(count(css, '#ef4444')).toBeGreaterThanOrEqual(1) // primary 500
    expect(count(css, '#7f1d1d')).toBeGreaterThanOrEqual(1) // primary 900
    expect(count(css, '#a855f7')).toBeGreaterThanOrEqual(1) // accent 500
    expect(count(css, '#9333ea')).toBeGreaterThanOrEqual(1) // accent 600
    // The shared indigo primary is fully re-declared away, exactly like
    // the React port's `@theme` block.
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4338ca')).toBe(0)
    expect(count(css, '#eef2ff')).toBe(0)
    // The single family in the sheet, the shared Inter body font gone.
    expect(count(css, 'Outfit')).toBeGreaterThanOrEqual(1)
    expect(count(css, 'Inter')).toBe(0)
    // Class-based dark variant is active (the document ships .dark).
    expect(count(css, '.dark')).toBeGreaterThan(0)
    // Geometry census: 35 inline svgs (14 static Icon.astro + 4 platform
    // marks + 17 island Glyph renders — the FAQ renders one chevron per
    // item), 65 paths, 5 circles (Radio ×3 + Sun + Users) and 5 rects
    // (Mic, Blocks, Mail, Google, YouTube). Every lucide geometry comes
    // from glyphs.ts.
    expect(count(html, '<svg')).toBe(35)
    expect(count(html, '<path')).toBe(65)
    expect(count(html, '<circle')).toBe(5)
    expect(count(html, '<rect')).toBe(5)
    // The five testimonial stars carry the red fill class.
    expect(count(html, 'fill-primary-500')).toBe(5)
  })
})

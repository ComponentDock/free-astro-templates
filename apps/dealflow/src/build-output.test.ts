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
 * a scratch census script before this file was written.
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
    expect(html).toContain('<title>Dealflow — CRM Template</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a sales CRM template')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> — the footer carries no nav landmark.
    expect(html.match(/<nav[ >]/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // home, features, testimonials, contact, faq — the CTA band carries
    // no id (6 sections total; the footer is a <footer>).
    expect(html.match(/<section[ >]/g)).toHaveLength(6)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'features',
      'testimonials',
      'contact',
      'faq',
    ])
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(count(flat, 'Close More Deals with')).toBe(1)
    expect(count(flat, 'AI-Powered CRM')).toBe(1)
    // 5 section headings + the 3 footer column headings.
    expect(html.match(/<h2[ >]/g)).toHaveLength(8)
    // 6 feature cards + 4 contact cards + 6 FAQ questions.
    expect(html.match(/<h3[ >]/g)).toHaveLength(16)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'Everything You Need to Sell Smarter',
      'Trusted by Sales Leaders',
      'Talk to Our Sales Team',
      'Frequently Asked Questions',
      'Ready to Close More Deals?',
      'Product',
      'Company',
      'Support',
    ])
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      'Pipeline Management',
      'Contact Management',
      'Email Automation',
      'Sales Analytics',
      'Team Collaboration',
      'AI Lead Scoring',
      'Phone',
      'Email',
      'Address',
      'Office Hours',
      'How long does it take to set up Dealflow?',
      'Can I import data from my existing CRM?',
      'What integrations does Dealflow support?',
      'Is my data secure with Dealflow?',
      'Do you offer a free trial?',
      'What kind of support is available?',
    ])
  })

  it('ships exactly six client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(6)
    expect(count(html, 'client="load"')).toBe(6)
    expect(count(html, 'props="{}"')).toBe(6)
    expect(count(html, 'component-export="default"')).toBe(6)
    // One named chunk per island (plus the shared React runtime chunk).
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Testimonials.')).toBe(1)
    expect(count(html, '/_astro/Faq.')).toBe(1)
    expect(count(html, '/_astro/Contact.')).toBe(1)
    expect(count(html, '/_astro/CookieBanner.')).toBe(1)
    expect(count(html, '/_astro/BackToTop.')).toBe(1)
    // Six opts JSONs × 6 escaped quotes each; no authored &quot; anywhere.
    expect(count(html, '&quot;')).toBe(36)
    // SSR states: no stateful output has run.
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'Request received!')).toBe(0)
    expect(count(flat, '14-day free trial')).toBe(0) // FAQ answers client-only
    expect(count(html, 'id="faq-answer-')).toBe(0)
    // The hamburger ships closed, the drawer hidden, light mode ships.
    expect(count(flat, 'aria-expanded="false"')).toBe(7) // hamburger + 6 FAQ triggers
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    expect(count(html, 'M20.985 12.486a9 9 0')).toBe(1) // Moon ships
    expect(count(html, 'cx="12" cy="12" r="4"')).toBe(0) // no Sun circle
    // Carousel SSRs slide 1 only; the contact form SSRs unsubmitted.
    expect(count(flat, 'Sarah Chen')).toBe(1)
    expect(count(flat, 'Marcus Johnson')).toBe(0)
    expect(count(html, 'noValidate=""')).toBe(1)
    // The cookie banner ships visible; the back-to-top ships absent.
    expect(count(flat, 'role="region"')).toBe(1)
    expect(count(flat, 'We use cookies')).toBe(1)
    expect(count(flat, 'Back to top')).toBe(0)
  })

  it('contains every section of the reference in order with its content', () => {
    // Navbar island
    expect(count(flat, 'Dealflow home')).toBe(2) // navbar + footer brand
    expect(count(flat, 'Start Free Trial')).toBe(4) // navbar ×2 + hero + CTA
    expect(count(flat, 'Book a Demo')).toBe(2) // hero + CTA
    expect(count(flat, 'Skip to main content')).toBe(1)
    // Hero
    expect(count(flat, 'Trusted by 10,000+ sales teams worldwide')).toBe(1)
    expect(count(flat, '10K+')).toBe(1)
    expect(count(flat, '50M+')).toBe(1)
    expect(count(flat, '99.9%')).toBe(1)
    expect(count(flat, '4.9/5')).toBe(1)
    expect(count(flat, '$2.4M')).toBe(1)
    expect(count(flat, '+24% this month')).toBe(1)
    expect(count(flat, 'Live Demo')).toBe(1)
    expect(count(flat, 'app.dealflow.app/dashboard')).toBe(1)
    expect(count(flat, 'Revenue Generated')).toBe(1)
    expect(count(flat, 'Closed Won')).toBe(1)
    // Features
    expect(count(flat, 'Everything You Need to Sell Smarter')).toBe(1)
    expect(count(flat, 'Pipeline Management')).toBe(1)
    expect(count(flat, 'AI Lead Scoring')).toBe(1)
    // Testimonials
    expect(count(flat, 'Trusted by Sales Leaders')).toBe(1)
    expect(count(flat, 'transformed our sales process')).toBe(1)
    expect(count(flat, 'VP of Sales, TechScale Inc.')).toBe(1)
    // Contact island
    expect(count(flat, 'Get In Touch')).toBe(1)
    expect(count(flat, 'Talk to Our Sales Team')).toBe(1)
    expect(count(flat, '(555) 234-5678')).toBe(2) // contact card + footer
    expect(count(flat, 'sales@dealflow.app')).toBe(2) // contact card + footer
    expect(count(flat, '350 Market Street')).toBe(1)
    expect(count(flat, 'San Francisco, CA 94105')).toBe(1)
    expect(count(flat, 'Mon - Fri: 8:00 AM - 6:00 PM PST')).toBe(1)
    expect(count(flat, '21-50 users')).toBe(2) // value attr + option text
    expect(count(flat, 'jane@company.com')).toBe(1)
    expect(count(flat, 'Request Demo')).toBe(1)
    // FAQ island
    expect(count(flat, 'Frequently Asked Questions')).toBe(1)
    expect(count(flat, 'Contact our support team')).toBe(1)
    // CTA band
    expect(count(flat, 'Ready to Close More Deals?')).toBe(1)
    // Footer
    expect(count(flat, '© 2026 Dealflow. All rights reserved.')).toBe(1)
    expect(count(flat, 'Privacy Policy')).toBe(1)
    expect(count(flat, 'Terms of Service')).toBe(1)
    expect(count(flat, 'Style Guide')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    // The credit keeps its authored inline space (Astro trims newline-only
    // whitespace between tags — see the sentient iteration's disclosure).
    expect(count(tight, '>More templates at <a')).toBe(1)
    expect(count(tight, '>More templates at<a')).toBe(0)
  })

  it('ships no photographs and only the reference anchors', () => {
    expect(count(html, '<img')).toBe(0)
    expect(count(html, 'picsum.photos')).toBe(0)
    expect(count(html, 'loading="lazy"')).toBe(0)
    // Dead footer/legal anchors (12 column links + 3 legal), the real
    // section anchors, and no external links.
    expect(count(html, 'href="#"')).toBe(15)
    expect(count(html, 'href="#contact"')).toBe(8) // nav ×2 + hero ×2 + CTA ×2
    expect(count(html, 'href="#features"')).toBe(2) // nav desktop + drawer
    expect(count(html, 'href="#home"')).toBe(2) // navbar + footer brand
    expect(count(html, 'href="#main"')).toBe(1)
    expect(count(html, 'href="#pricing"')).toBe(2)
    expect(count(html, 'href="#integrations"')).toBe(2)
    expect(count(html, 'href="#about"')).toBe(2)
    expect(count(html, 'href="#blog"')).toBe(2)
    // Nothing links the FAQ/testimonials sections (the reference does not).
    expect(count(html, 'href="#faq"')).toBe(0)
    expect(count(html, 'href="#testimonials"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
    expect(count(html, 'href="tel:')).toBe(0)
    // Entity census: the FAQ island's two apostrophes are React-escaped;
    // nothing else needs escaping.
    expect(count(html, '&amp;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(2)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&ldquo;')).toBe(0)
  })

  it('credits Component Dock in the footer', () => {
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
  })

  it('ships the brand tokens and font pairing in the built stylesheet', () => {
    // The blue ramp is declared `static`, so it survives Tailwind's pruning
    // even where no class references it.
    expect(count(css, '#2563eb')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#1d4ed8')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#60a5fa')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#1e40af')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#1e3a8a')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#172554')).toBeGreaterThanOrEqual(1)
    // The shared indigo default primary is fully re-declared away.
    expect(count(css, '#6366f1')).toBe(0)
    expect(css).toContain('Inter')
    expect(count(html, 'family=Inter:wght@300;400;500;600;700;800&display=swap')).toBe(1)
    expect(count(html, 'rel="preconnect"')).toBe(2)
    // Class-based dark variant is active (the navbar toggles .dark).
    expect(count(css, '.dark')).toBeGreaterThan(0)
  })

  it('inlines the reference icon geometry (no icon package)', () => {
    // The Workflow brand tile ships in the navbar island + footer.
    expect(count(html, 'M7 11v4a2 2 0 0 0 2 2h4')).toBe(2)
    // Mail's rect body (contact island) and the AI Lead Scoring dots.
    expect(count(html, 'width="20" height="16"')).toBe(1)
    expect(count(html, 'r=".5"')).toBe(4)
    expect(html.match(/<svg/g)).toHaveLength(22)
  })
})

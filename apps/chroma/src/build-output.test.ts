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

describe('build output (dist/index.html)', () => {
  let html = ''
  let flat = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    // Whitespace-normalised copy for text assertions: source line breaks
    // survive into the exported HTML, so match text against this.
    flat = html.replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a static page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Chroma — Studio Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Domine:wght@400;500;600;700')
    expect(html).toContain('family=Poppins:wght@400;500;600;700')
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
  })

  it('contains the navbar island shell (brand, section links, dark toggle)', () => {
    expect(flat).toContain('>Chroma Studio</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    expect(flat).toContain('aria-label="Switch to dark mode"')
    for (const [label, href] of [
      ['Home', '#home'],
      ['About', '#about'],
      ['Services', '#services'],
      ['Works', '#works'],
      ['Contact', '#contact'],
    ]) {
      expect(flat).toContain(`>${label}</a>`)
      expect(html).toContain(`href="${href}"`)
    }
  })

  it('renders the hero with headline, blurb, quick links and scroll down', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain(
      'Hello folks, we are <span class="text-primary-400">Chroma Studio.</span>',
    )
    expect(flat).toContain(
      'A creative studio crafting beautiful digital experiences for brands that want to stand out.',
    )
    expect(flat).toContain('border-2 border-primary-400 px-7 py-2.5 font-semibold')
    expect(flat).toContain('>Scroll Down')
    // lucide ChevronDown geometry.
    expect(flat).toContain('d="m6 9 6 6 6-6"')
  })

  it('renders who-we-are with the four process steps', () => {
    expect(flat).toContain('id="about"')
    expect(flat).toContain('>Who We Are</h2>')
    expect(flat).toContain(
      'We are a group of design driven individuals passionate about creating beautiful, functional digital products.',
    )
    for (const title of ['Define', 'Design', 'Build', 'Launch']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    for (const number of ['01', '02', '03', '04']) {
      expect(flat).toContain(`>${number}</div>`)
    }
  })

  it('renders what-we-do with six service cards and their icon geometry', () => {
    expect(flat).toContain('id="services"')
    expect(flat).toContain('>What We Do</h2>')
    for (const title of [
      'Brand Identity',
      'Illustration',
      'Web Design',
      'Product Strategy',
      'UI/UX Design',
      'Mobile Development',
    ]) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // Palette dots (4 filled circles), Brush, panels-top-left rect,
    // Lightbulb, Rocket, Smartphone rect.
    expect(flat).toContain('cx="13.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"')
    expect(flat.match(/fill="currentColor" stroke="none"/g)).toHaveLength(4)
    expect(flat).toContain('d="m11 10 3 3"')
    expect(flat).toContain('x="3" y="3" width="18" height="18" rx="2"')
    expect(flat).toContain('d="M9 18h6"')
    expect(flat).toContain('d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"')
    expect(flat).toContain('x="5" y="2" width="14" height="20" rx="2" ry="2"')
  })

  it('renders featured works with three project cards', () => {
    expect(flat).toContain('id="works"')
    expect(flat).toContain('>Featured Works</h2>')
    for (const title of ['Lamp', 'Salad', 'Orbit']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    expect(flat).toContain('https://picsum.photos/seed/chroma-work-1/600/400')
    expect(flat).toContain('https://picsum.photos/seed/chroma-work-2/600/400')
    expect(flat).toContain('https://picsum.photos/seed/chroma-work-3/600/400')
    expect(flat).toContain('aria-label="Project Link: Lamp"')
    expect(flat).toContain('aria-label="Project Link: Salad"')
    expect(flat).toContain('aria-label="Project Link: Orbit"')
    // lucide ArrowUpRight geometry.
    expect(flat).toContain('d="M7 7h10v10"')
    expect(flat).toContain('d="M7 17 17 7"')
  })

  it('renders the four stats', () => {
    for (const [value, label] of [
      ['129', 'Awards Received'],
      ['1507', 'Cups of Coffee'],
      ['108', 'Projects Completed'],
      ['103', 'Happy Clients'],
    ]) {
      expect(flat).toContain(`>${value}</div>`)
      expect(flat).toContain(`>${label}</div>`)
    }
  })

  it('renders the contact section with details, socials and photo', () => {
    expect(flat).toContain('id="contact"')
    expect(flat).toContain('>Contact Us</h2>')
    expect(flat).toContain('href="mailto:hello@chroma.studio"')
    expect(flat).toContain('hello@chroma.studio')
    expect(flat).toContain('href="tel:+191****3456"')
    expect(flat).toContain('+1 (917) 123 456')
    expect(flat).toContain('1600 Amphitheatre Parkway, Mountain View, CA')
    expect(flat).toContain('Follow Us')
    expect(flat).toContain('https://picsum.photos/seed/chroma-studio/640/480')
    expect(flat).toContain('alt="The Chroma Studio team at work"')
    // lucide Mail rect + Phone path + MapPin circle geometry.
    expect(flat).toContain('x="2" y="4" width="20" height="16" rx="2"')
    expect(flat).toContain('d="M13.832 16.568a1 1 0 0 0 1.213-.303')
    expect(flat).toContain('<circle cx="12" cy="10" r="3">')
  })

  it('ships exactly three social link groups (hero, contact, footer)', () => {
    // GitHub / X / LinkedIn in each of the three renders.
    expect(html.match(/aria-label="GitHub"/g)).toHaveLength(3)
    expect(html.match(/aria-label="X"/g)).toHaveLength(3)
    expect(html.match(/aria-label="LinkedIn"/g)).toHaveLength(3)
  })

  it('renders the footer with copyright, Astro stack and credit', () => {
    expect(flat).toContain(`© ${new Date().getFullYear()} Chroma Studio. All rights reserved.`)
    expect(flat).toContain('crafted with Astro and Tailwind CSS')
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
  })

  it('ships exactly one React island (Navbar — client:load)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(html.match(/client="load"/g)).toHaveLength(1)
    // Lazy image counts: three works photos + one studio photo.
    expect(html.match(/loading="lazy"/g)).toHaveLength(4)
    expect(html.match(/https:\/\/picsum\.photos\/seed\/chroma-/g)).toHaveLength(4)
  })

  it('generates the chroma tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Magenta primary ramp (brand) + teal accent + smoke + ink.
    expect(css).toContain('#cc147f')
    expect(css).toContain('#b31270')
    expect(css).toContain('#fceef7')
    expect(css).toContain('#26bfb5')
    expect(css).toContain('#7fdcd6')
    expect(css).toContain('#626262')
    expect(css).toContain('#0a0a0a')
    // Shared indigo #6366f1 must NOT ship (app's @theme redeclares the ramp).
    expect(css).not.toContain('#6366f1')
    // Fonts declared in @theme + loaded via Google Fonts.
    expect(css).toContain('Domine')
    expect(css).toContain('Poppins')
  })
})

// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Build-output test: `.astro` files cannot be instrumented by the coverage
 * provider, so the static page is verified where it actually ships — in
 * `dist/` (see docs/verification.md). If the build has not run yet, this test
 * runs it first, so `npx vitest run` is self-contained.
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
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a static page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Groomly — Pet Grooming &amp; Boarding Website Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the sticky header shell (brand, four anchors, Book Now, toggle)', () => {
    expect(html).toContain('>Groomly</a>')
    for (const anchor of ['#services', '#about', '#gallery', '#contact']) {
      expect(html).toContain(`href="${anchor}"`)
    }
    for (const label of ['Services', 'About', 'Gallery', 'Contact']) {
      expect(html).toMatch(new RegExp(`>${label}</a>`))
    }
    expect(html).toMatch(/>Book Now</)
    expect(html).toContain('href="#book"')
    expect(html).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with eyebrow, headline, lead copy, both CTAs and stats', () => {
    expect(html).toContain('id="home"')
    expect(html).toContain('Welcome to Groomly')
    expect(
      html.match(/<h1[^>]*>[\s\S]*?Where Every Pet Gets the Royal Treatment[\s\S]*?<\/h1>/),
    ).toBeTruthy()
    expect(html).toContain('they deserve the very best')
    expect(html).toContain('Book an Appointment')
    expect(html).toContain('href="#services"')
    expect(html).toContain('View Services')
    expect(html).toContain('10K+')
    expect(html).toContain('Happy Pets')
    expect(html).toContain('8+')
    expect(html).toContain('Years Experience')
    expect(html).toContain('4.9')
    expect(html).toContain('https://picsum.photos/seed/groomly-hero/1200/900')
  })

  it('renders six service cards with icons, durations and the View All CTA', () => {
    expect(html).toContain('id="services"')
    expect(html).toContain('What we offer')
    expect(html).toMatch(/>Our Services</)
    expect(html).toContain('all under one roof')
    const services = [
      'Full Grooming',
      'Bath &amp; Brush',
      'Daycare',
      'Overnight Boarding',
      'Nail Trim',
      'Puppy Package',
    ]
    for (const title of services) {
      expect(html).toContain(`>${title}<`)
    }
    for (const duration of [
      '2-3 hours',
      '1 hour',
      'Full day',
      'Per night',
      '15 minutes',
      '45 minutes',
    ]) {
      expect(html).toContain(duration)
    }
    expect(html.match(/>View All Services</)).toHaveLength(1)
    // Six lucide-style stroke icons (Scissors, Bath, Dog, Moon, Hand, Baby).
    expect(html.match(/stroke-linecap="round"/g)?.length ?? 0).toBeGreaterThanOrEqual(6)
  })

  it('renders the why-us section with its four feature cards and image', () => {
    expect(html).toContain('id="about"')
    expect(html).toContain('Why choose us')
    expect(html).toMatch(/>A Place Where Pets Come First</)
    expect(html).toContain('treated like family')
    for (const feature of [
      'Certified Staff',
      'Fear-Free Certified',
      'Premium Products',
      'Climate Controlled',
    ]) {
      expect(html).toContain(`>${feature}<`)
    }
    expect(html).toContain('https://picsum.photos/seed/groomly-why/800/600')
  })

  it('renders the gallery with six lazy-loaded photos', () => {
    expect(html).toContain('id="gallery"')
    expect(html).toContain('Our happy clients')
    expect(html).toMatch(/>Happy Pets Gallery</)
    for (let i = 1; i <= 6; i += 1) {
      expect(html).toContain(`https://picsum.photos/seed/groomly-${i}/600/600`)
    }
    expect(html.match(/loading="lazy"/g)).toHaveLength(6)
  })

  it('renders four testimonial quotes with their authors', () => {
    expect(html).toContain('Testimonials')
    expect(html).toMatch(/>What Pet Parents Say</)
    for (const name of ['Sarah Mitchell', 'Jessica Thompson', 'Michael Park', 'David Martinez']) {
      expect(html).toContain(name)
    }
    expect(html.match(/<figure/g)).toHaveLength(4)
    expect(html.match(/Golden retriever mom/)).toHaveLength(1)
  })

  it('renders the booking CTA with its heading and button', () => {
    expect(html).toContain('id="book"')
    expect(html).toMatch(/>Ready to Pamper Your Pet\?</)
    expect(html).toContain('royal treatment they deserve')
    expect(html.match(/Book an Appointment/g)?.length ?? 0).toBeGreaterThanOrEqual(2)
  })

  it('ships exactly one React island (the dark-mode toggle)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(html.match(/client="load"/g)).toHaveLength(1)
    expect(html).toContain('aria-label="Switch to dark mode"')
  })

  it('contains the footer contact details, columns, hours, socials and credit', () => {
    expect(html).toContain('id="contact"')
    expect(html).toContain('Austin&rsquo;s premier pet care facility')
    expect(html).toContain('Austin, TX 78701')
    expect(html).toContain('(512) 555-0147')
    expect(html).toContain('href="mailto:hello@groomly.com"')
    for (const heading of ['Services', 'Company', 'Support', 'Hours']) {
      expect(html).toMatch(new RegExp(`>${heading}</h4>`))
    }
    expect(html).toContain('Vaccination Policy')
    expect(html).toContain('Mon-Fri: 7:00 AM - 7:00 PM')
    expect(html).toContain('Sunday: 9:00 AM - 5:00 PM')
    expect(html).toMatch(/Copyright © \d{4} Groomly\. All rights reserved\./)
    expect(html).toContain('aria-label="GitHub"')
    expect(html).toContain('aria-label="X"')
    expect(html).toContain('aria-label="LinkedIn"')
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the pink primary scale, fonts and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local pink primary scale (redeclared after the shared tokens.css).
    for (const value of ['#fdf2f8', '#f472b6', '#db2777', '#be185d', '#831843']) {
      expect(css).toContain(value)
    }
    expect(css).toContain('--color-primary-600')
    // The shared indigo scale from tokens.css must be fully overridden.
    expect(css).not.toContain('#4f46e5')
    // Original fonts via Google Fonts (Poppins body, Lora headings).
    expect(css).toContain('Poppins')
    expect(css).toContain('Lora')
  })
})

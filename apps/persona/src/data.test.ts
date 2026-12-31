import { describe, expect, it } from 'vitest'
import {
  actionBarItems,
  brandName,
  brandTagline,
  clientSeeds,
  contactEmail,
  contactEmailLabel,
  contactInvalidMessage,
  contactLocation,
  contactMessageLabel,
  contactMessagePlaceholder,
  contactNameLabel,
  contactNamePlaceholder,
  contactPhone,
  contactSubmitLabel,
  contactSuccessMessage,
  contactTitle,
  experience,
  footerCredit,
  footerCreditUrl,
  footerCopyright,
  footerLinks,
  heroCtaHref,
  heroCtaLabel,
  heroHeadline,
  heroSeed,
  imgUrl,
  menuCloseLabel,
  menuOpenLabel,
  navLinks,
  projectCtaLabel,
  projects,
  projectsTitle,
  services,
  servicesTitle,
} from './data'

describe('data', () => {
  it('names the site and the chrome labels', () => {
    expect(brandName).toBe('Persona')
    expect(brandTagline).toBe('Personal Branding')
    expect(menuOpenLabel).toBe('Open menu')
    expect(menuCloseLabel).toBe('Close menu')
  })

  it('describes the uppercase dot-separated nav', () => {
    expect(navLinks.map((link) => link.label)).toEqual([
      'Home',
      'Services',
      'Projects',
      'Clients',
      'Experience',
      'Contact',
    ])
    for (const link of navLinks) {
      expect(link.href).toBe(`#${link.label.toLowerCase()}`)
    }
  })

  it('describes the hero', () => {
    expect(heroHeadline).toEqual(['Personal Website', 'WordPress', 'Themes'])
    expect(heroCtaLabel).toBe('Say hello')
    expect(heroCtaHref).toBe('#contact')
    expect(heroSeed).toBe('persona-1')
  })

  it('lists the five floating action-bar buttons', () => {
    expect(actionBarItems.map((item) => item.label)).toEqual([
      'Price',
      'Home',
      'Share',
      'Download',
      'Add to collection',
    ])
    expect(actionBarItems.map((item) => item.icon)).toEqual([
      'tag',
      'home',
      'share',
      'download',
      'plus',
    ])
  })

  it('lists three services with lucide icon keys', () => {
    expect(servicesTitle).toBe('Services')
    expect(services).toHaveLength(3)
    expect(services.map((service) => service.icon)).toEqual(['palette', 'pen', 'sparkles'])
    expect(services.map((service) => service.title)).toEqual([
      'Brand Identity',
      'Web Design',
      'Personal Branding',
    ])
  })

  it('numbers six projects 01–06', () => {
    expect(projectsTitle).toBe('Projects')
    expect(projectCtaLabel).toBe('Download template')
    expect(projects.map((project) => project.number)).toEqual(['01', '02', '03', '04', '05', '06'])
    expect(projects.map((project) => project.name)).toEqual([
      'Branding for Creatives',
      'Freelancer Portfolio',
      'Photography Site',
      'Agency Website',
      'Consultant Resume',
      'Artist Showcase',
    ])
    for (const [index, project] of projects.entries()) {
      expect(project.seed).toBe(`persona-project-${index + 1}`)
      expect(project.description.length).toBeGreaterThan(0)
    }
  })

  it('lists six client seeds', () => {
    expect(clientSeeds).toHaveLength(6)
    for (const [index, seed] of clientSeeds.entries()) {
      expect(seed).toBe(`persona-client-${index + 1}`)
    }
  })

  it('orders the experience timeline newest first', () => {
    expect(experience).toHaveLength(4)
    expect(experience[0]).toEqual({
      period: '2022 — Present',
      role: 'Independent Brand Consultant',
      company: 'Persona Studio',
    })
    for (const entry of experience) {
      expect(entry.period.length).toBeGreaterThan(0)
      expect(entry.company.length).toBeGreaterThan(0)
    }
  })

  it('describes the contact form copy and details', () => {
    expect(contactTitle).toBe('Contact')
    expect(contactNameLabel).toBe('Name')
    expect(contactNamePlaceholder).toBe('Your name')
    expect(contactEmailLabel).toBe('Email address')
    expect(contactMessageLabel).toBe('Message')
    expect(contactMessagePlaceholder).toBe('Tell me about your project...')
    expect(contactSubmitLabel).toBe('Send message')
    expect(contactInvalidMessage).toBe('Please fill in all fields with a valid email address.')
    expect(contactSuccessMessage).toBe('Thanks for your message — I will get back to you soon.')
    expect(contactEmail).toBe('hello@persona.example')
    expect(contactPhone).toBe('+1 (555) 013-2486')
    expect(contactLocation).toBe('San Francisco, CA')
  })

  it('maps the footer links to real section ids and credits Component Dock', () => {
    expect(footerLinks).toEqual([
      'Home',
      'Services',
      'Projects',
      'Clients',
      'Experience',
      'Contact',
    ])
    for (const link of footerLinks) {
      expect(`#${link.toLowerCase().replace(/\s+/g, '-')}`).toBe(
        navLinks.find((nav) => nav.label === link)!.href,
      )
    }
    expect(footerCopyright).toContain('© 2026')
    expect(footerCredit).toBe('Component Dock')
    expect(footerCreditUrl).toBe('https://www.componentdock.com/')
  })

  it('builds seeded picsum urls', () => {
    expect(imgUrl('persona-1', 1920, 1080)).toBe('https://picsum.photos/seed/persona-1/1920/1080')
    expect(imgUrl('persona-client-1', 160, 80)).toBe(
      'https://picsum.photos/seed/persona-client-1/160/80',
    )
  })
})

import { describe, expect, it } from 'vitest'
import {
  blogDropdown,
  brandName,
  brands,
  closeMenuLabel,
  componentDockName,
  componentDockUrl,
  contactLink,
  copyrightBrand,
  ctaLabel,
  creditLead,
  desktopNavLabel,
  emailInputId,
  emailLabel,
  emailPlaceholder,
  footerLinks,
  homeLinkLabel,
  imgUrl,
  mobileNavLabel,
  navLinks,
  newsletterBlurb,
  newsletterHeading,
  openMenuLabel,
  orders,
  pagesDropdown,
  services,
  slides,
  socials,
  subscribeLabel,
  testimonials,
  thanksMessage,
} from './data'

describe('data', () => {
  it('ships the brand, nav links, dropdowns and chrome labels', () => {
    expect(brandName).toBe('Feast')
    expect(homeLinkLabel).toBe('Feast home')
    expect(desktopNavLabel).toBe('Main navigation')
    expect(mobileNavLabel).toBe('Mobile navigation')
    expect(openMenuLabel).toBe('Open menu')
    expect(closeMenuLabel).toBe('Close menu')
    expect(ctaLabel).toBe('Custom Order')
    expect(navLinks.map((link) => link.label)).toEqual(['About', 'Services', 'Menu', 'Gallery'])
    expect(navLinks.map((link) => link.href)).toEqual(['#home', '#services', '#menu', '#gallery'])
    expect(blogDropdown.map((item) => `${item.label} ${item.href}`)).toEqual([
      'Blog #menu',
      'Single Post #menu',
    ])
    expect(pagesDropdown.map((item) => `${item.label} ${item.href}`)).toEqual(['Elements #gallery'])
    expect(contactLink).toEqual({ label: 'Contact', href: '#footer' })
  })

  it('builds seeded picsum URLs', () => {
    expect(imgUrl('feast-hero-1', 1920, 800)).toBe(
      'https://picsum.photos/seed/feast-hero-1/1920/800',
    )
  })

  it('ships three hero slides, the first rendering statically', () => {
    expect(slides).toHaveLength(3)
    expect(slides[0]!.heading).toBe('Food Catering\nService.')
    expect(slides[0]!.description).toContain('exceptional catering services')
    expect(slides[0]!.image).toContain('seed/feast-hero-1/1920/800')
    expect(slides[1]!.heading).toContain('Professional')
    expect(slides[2]!.heading).toContain('Delicious Menus')
    for (const slide of slides) expect(slide.image).toContain('picsum.photos/seed/')
  })

  it('ships six services with icons and shared copy', () => {
    expect(services.map((service) => service.title)).toEqual([
      'Birthday Catering',
      'Wedding Service',
      'Party Catering',
      'Event Catering',
      'Corporate Service',
      'Catering On Demand',
    ])
    expect(services.map((service) => service.icon)).toEqual([
      'gift',
      'cake',
      'party-popper',
      'calendar',
      'briefcase',
      'truck',
    ])
    for (const service of services) expect(service.description).toContain('Lorem ipsum')
  })

  it('ships six meal orders with prices and five ingredients each', () => {
    expect(orders).toHaveLength(6)
    expect(orders.map((order) => order.name)).toEqual([
      'Western Set Meal 01',
      'Western Set Meal 02',
      'Western Set Meal 03',
      'Eastern Set Meal 01',
      'Eastern Set Meal 02',
      'Eastern Set Meal 03',
    ])
    expect(orders.map((order) => order.price)).toEqual([
      '10.00',
      '12.00',
      '15.00',
      '11.00',
      '13.00',
      '14.00',
    ])
    for (const [index, order] of orders.entries()) {
      expect(order.items).toHaveLength(5)
      expect(order.image).toBe(`https://picsum.photos/seed/feast-meal-${index + 1}/400/300`)
    }
    expect(orders[5]!.items[0]).toBe('Sweet & Sour Pork')
  })

  it('ships three testimonials with avatars and quotes', () => {
    expect(testimonials).toHaveLength(3)
    expect(testimonials.map((t) => t.name)).toEqual([
      'Adame Nesane',
      'Adam Nahan',
      'Sarah Mitchell',
    ])
    expect(testimonials.map((t) => t.role)).toEqual([
      'Chief Customer',
      'Event Director',
      'Wedding Planner',
    ])
    for (const [index, t] of testimonials.entries()) {
      expect(t.avatar).toBe(`https://picsum.photos/seed/feast-avatar-${index + 1}/100/100`)
      expect(t.quote.length).toBeGreaterThan(40)
    }
  })

  it('ships eight brand placeholders', () => {
    expect(brands).toHaveLength(8)
    expect(brands[0]!.alt).toBe('Brand 1')
    expect(brands[7]!.seed).toBe('feast-brand-8')
    for (const brand of brands) expect(brand.seed).toMatch(/^feast-brand-\d$/)
  })

  it('ships four footer link columns and the newsletter copy', () => {
    expect(footerLinks.map((column) => column.title)).toEqual([
      'Top Products',
      'Quick Links',
      'Features',
      'Resources',
    ])
    for (const column of footerLinks) expect(column.links).toHaveLength(4)
    expect(newsletterHeading).toBe('Newsletter')
    expect(newsletterBlurb).toBe('You can trust us. We only send promo offers.')
    expect(emailLabel).toBe('Email address')
    expect(emailInputId).toBe('feast-newsletter-email')
    expect(emailPlaceholder).toBe('Your email address')
    expect(subscribeLabel).toBe('Subscribe')
    expect(thanksMessage).toBe('Thanks for subscribing!')
  })

  it('ships the credit copy and four social marks', () => {
    expect(copyrightBrand).toBe('Feast. All rights reserved.')
    expect(creditLead).toBe('More templates at')
    expect(componentDockName).toBe('Component Dock')
    expect(componentDockUrl).toBe('https://www.componentdock.com/')
    expect(socials.map((social) => social.label)).toEqual([
      'Facebook',
      'Twitter',
      'Dribbble',
      'Behance',
    ])
    for (const social of socials) expect(social.path.length).toBeGreaterThan(50)
  })
})

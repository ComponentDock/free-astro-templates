import { describe, expect, it } from 'vitest'
import {
  CIRCLES,
  COUNTERS,
  COOKIE,
  FAQS,
  FOOTER,
  HERO,
  MOBILE_CTA,
  NAV_LINKS,
  PEOPLE,
  POSTS,
  PRIVACY,
  PRIVACY_CALLOUT,
  SPY_IDS,
  TESTIMONIALS,
  TIERS,
} from './content'

/**
 * Content assertions: the copy lives in `content.ts` and is shared by the
 * static `.astro` bands (which the coverage provider cannot instrument), so
 * the reference order and counts are asserted here instead.
 */
describe('content', () => {
  it('ships the eight nav links, each pointing at a watched band', () => {
    expect(NAV_LINKS.map((link) => link.label)).toEqual([
      'Feed',
      'Circles',
      'People',
      'Privacy',
      'About',
      'Plans',
      'Blog',
      'Contact',
    ])
    for (const id of SPY_IDS) {
      expect(NAV_LINKS.some((link) => link.id === id)).toBe(true)
    }
    expect(NAV_LINKS.map((link) => link.href)).toEqual(NAV_LINKS.map((link) => `#${link.id}`))
  })

  it('keeps the hero: badge, three phrases, four stats, one figure', () => {
    expect(HERO.title).toBe('Share with the people')
    expect(HERO.phrases).toEqual(['you actually meant', 'who were there', 'who will care'])
    expect(HERO.stats.map((stat) => stat.value)).toEqual(['9 avg', '0', '100%', '2.8k'])
    expect(HERO.figure.src).toContain('picsum.photos/seed/closeknit-hero/')
  })

  it('keeps the four counters in reference order with their verbatim strings', () => {
    expect(
      COUNTERS.map(
        (counter) =>
          `${counter.value}${counter.suffix === '%' ? '%' : counter.suffix === '' ? '' : ` ${counter.suffix}`}`,
      ),
    ).toEqual(['9 avg', '100%', '0', '31 sec'])
    expect(COUNTERS.map((counter) => counter.label)).toEqual([
      'Average circle size',
      'Chronological feed',
      'Ads, ever',
      'Median export time',
    ])
  })

  it('keeps five posts in reference order with their badges and counts', () => {
    expect(
      POSTS.map((post) => [
        post.author,
        post.circle,
        post.time,
        post.badge ?? null,
        post.hearts,
        post.comments,
      ]),
    ).toEqual([
      ['Léa Moreau', 'Sunday Climbers', '2h', 'Photo', 24, 7],
      ['Idris Bello', 'Flat 3B', '5h', null, 5, 11],
      ['Hana Petrova', 'Book Club', 'Yesterday', 'Poll', 18, 22],
      ['Marcus Reid', 'Sunday Climbers', 'Yesterday', null, 12, 4],
      ['Nour Haddad', 'Extended Family', '2d', 'Photo', 63, 29],
    ])
    for (const post of POSTS) {
      if (post.image !== undefined) {
        expect(post.image).toContain('picsum.photos/seed/closeknit-post-')
      }
    }
  })

  it('keeps six circles in reference order', () => {
    expect(
      CIRCLES.map((circle) => [circle.name, circle.access, circle.members, circle.activity]),
    ).toEqual([
      ['Sunday Climbers', 'Private', 6, 'Active today'],
      ['Flat 3B', 'Private', 4, 'Active today'],
      ['Book Club', 'Invite only', 12, 'Active this week'],
      ['Extended Family', 'Private', 31, 'Active today'],
      ['Allotment Plot 14', 'Invite only', 8, 'Active this week'],
      ['Old Course Mates', 'Private', 17, 'Active this month'],
    ])
    for (const circle of CIRCLES) {
      expect(circle.image).toContain('picsum.photos/seed/closeknit-circle-')
    }
  })

  it('keeps four people with their handles and circle chips', () => {
    expect(PEOPLE.map((person) => [person.initials, person.name, person.handle])).toEqual([
      ['LM', 'Léa Moreau', '@lea'],
      ['IB', 'Idris Bello', '@idris'],
      ['HP', 'Hana Petrova', '@hana'],
      ['NH', 'Nour Haddad', '@nour'],
    ])
    expect(PEOPLE[0]!.circles).toEqual(['Sunday Climbers', 'Book Club'])
    expect(PEOPLE[1]!.circles).toEqual(['Flat 3B'])
  })

  it('keeps six privacy defaults with their four status strings', () => {
    expect(PRIVACY.map((item) => item.status)).toEqual([
      'On by default',
      'On by default',
      'On by default',
      'Permanently off',
      'Off by default',
      'Always available',
    ])
    expect(PRIVACY.map((item) => item.on)).toEqual([true, true, true, false, false, true])
    expect(PRIVACY_CALLOUT).toContain('targeted advertising')
  })

  it('keeps three tiers with monthly/yearly prices and derived features', () => {
    expect(TIERS.map((tier) => [tier.name, tier.monthly, tier.yearly])).toEqual([
      ['Free', 0, 0],
      ['Member', 5, 50],
      ['Family', 12, 120],
    ])
    expect(TIERS[0]!.features.map((feature) => feature.included)).toEqual([
      true,
      true,
      true,
      false,
      false,
    ])
    expect(TIERS[1]!.featured).toBe(true)
    expect(TIERS[0]!.ctaTone).toBe('secondary')
    expect(TIERS[1]!.ctaTone).toBe('primary')
  })

  it('keeps three testimonials and five FAQs', () => {
    expect(TESTIMONIALS.map((testimonial) => testimonial.name)).toEqual([
      'Nour Haddad',
      'Marcus Reid',
      'Idris Bello',
    ])
    expect(FAQS).toHaveLength(5)
    expect(FAQS[0]!.question).toBe('Can I make a post public?')
  })

  it('keeps the footer, mobile action bar and cookie copy', () => {
    expect(FOOTER.copyright).toBe('© 2026 Closeknit. All rights reserved.')
    expect(FOOTER.componentDock).toEqual({
      label: 'Component Dock',
      href: 'https://www.componentdock.com/',
    })
    expect(FOOTER.columns.map((column) => column.title)).toEqual(['Product', 'Company', 'Support'])
    expect(FOOTER.phoneHref).toBe('tel:5035550142')
    expect(FOOTER.email).toBe('hello@closeknit.app')
    expect(MOBILE_CTA.phoneHref).toBe('tel:5035550142')
    expect(MOBILE_CTA.tourHref).toBe('#contact')
    expect(COOKIE.decline).toBe('Decline')
    expect(COOKIE.accept).toBe('Accept All')
  })
})

import { describe, expect, it } from 'vitest'
import {
  brandName,
  currentPage,
  emailPlaceholder,
  emailLabel,
  footerAboutHeading,
  footerCategoryLinks,
  footerNavLinks,
  heroColumns,
  imgUrl,
  invalidEmailMessage,
  menuCloseLabel,
  menuOpenLabel,
  navLinks,
  paginationPages,
  recentPosts,
  retroPosts,
  searchCloseLabel,
  searchFieldLabel,
  searchPlaceholder,
  searchSubmitLabel,
  searchToggleLabel,
  socials,
  subscribeButtonLabel,
  subscribeDescription,
  subscribeHeading,
  successMessage,
} from './data'

describe('data', () => {
  it('names the site and the header labels', () => {
    expect(brandName).toBe('Tidbit')
    expect(menuOpenLabel).toBe('Open menu')
    expect(menuCloseLabel).toBe('Close menu')
    expect(searchToggleLabel).toBe('Open search')
    expect(searchCloseLabel).toBe('Close search')
    expect(searchFieldLabel).toBe('Search the site')
    expect(searchPlaceholder).toBe('Search...')
    expect(searchSubmitLabel).toBe('Submit search')
  })

  it('lists the six nav links', () => {
    expect([...navLinks]).toEqual(['Home', 'Politics', 'Tech', 'Entertainment', 'Travel', 'Sports'])
  })

  it('builds seeded picsum URLs', () => {
    expect(imgUrl('tidbit-hero-1', 600, 900)).toBe(
      'https://picsum.photos/seed/tidbit-hero-1/600/900',
    )
  })

  it('ships the asymmetric hero grid (2 + 1 tall + 2)', () => {
    expect(heroColumns).toHaveLength(3)
    expect(heroColumns[0]).toHaveLength(2)
    expect(heroColumns[1]).toHaveLength(1)
    expect(heroColumns[2]).toHaveLength(2)

    const middle = heroColumns[1]![0]!
    expect(middle.categories.map((category) => category.label)).toEqual(['Travel', 'Food'])
    expect(heroColumns[0]![0]!.categories).toHaveLength(0)
    expect(heroColumns[2]![0]!.categories).toHaveLength(0)
  })

  it('ships nine recent posts with authors, avatars and excerpts', () => {
    expect(recentPosts).toHaveLength(9)
    for (const post of recentPosts) {
      expect(post.author).toBe('Carrol Atkinson')
      expect(post.avatar).toMatch(/^tidbit-author-\d$/)
      expect(post.excerpt.length).toBeGreaterThan(0)
      expect(post.categories).toHaveLength(1)
    }
    expect(recentPosts[0]!.title).toBe('The AI magically removes moving objects from videos.')
  })

  it('ships the circular pagination with page 1 current', () => {
    expect([...paginationPages]).toEqual([1, 2, 3, 4, '…', 15])
    expect(currentPage).toBe(1)
  })

  it('ships four retro posts with dated category tags', () => {
    expect(retroPosts).toHaveLength(4)
    expect(retroPosts.map((post) => post.categories[0]!.label)).toEqual([
      'Travel',
      'Nature',
      'Sports',
      'Lifestyle',
    ])
    for (const post of retroPosts) {
      expect(post.date).toBe('February 12, 2019')
      expect(post.title).toBe('The 20 Biggest Fintech Companies In America 2019')
    }
  })

  it('ships the newsletter copy', () => {
    expect(subscribeHeading).toBe('Subscribe to our newsletter')
    expect(subscribeDescription.length).toBeGreaterThan(0)
    expect(emailPlaceholder).toBe('Enter your email address')
    expect(emailLabel).toBe('Email address')
    expect(subscribeButtonLabel).toBe('Subscribe')
    expect(invalidEmailMessage).toBe('Please enter a valid email address.')
    expect(successMessage).toBe('Thanks for subscribing! Please check your inbox.')
  })

  it('ships the footer columns and socials', () => {
    expect(footerAboutHeading).toBe('About Us')
    expect([...footerNavLinks]).toEqual(['About Us', 'Advertise', 'Careers', 'Subscribes'])
    expect([...footerCategoryLinks]).toEqual(['Travel', 'Lifestyle', 'Sports', 'Nature'])
    expect(socials.map((social) => social.label)).toEqual([
      'Facebook',
      'Twitter',
      'Instagram',
      'RSS',
      'Email',
    ])
    expect(socials.map((social) => social.name)).toEqual([
      'facebook',
      'twitter',
      'instagram',
      'rss',
      'envelope',
    ])
  })
})

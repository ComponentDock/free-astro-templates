import { describe, expect, it } from 'vitest'
import {
  bannerPosts,
  categoryPosts,
  contactRows,
  featuredPosts,
  feedPosts,
  footerAbout,
  imgUrl,
  listPosts,
  loadingMoreLabel,
  moreListPosts,
  navItems,
  newsletterErrorMessage,
  newsletterIntro,
  newsletterPlaceholder,
  newsletterSuccessMessage,
  popularTags,
  postIconRow,
  searchPlaceholder,
  sidebarCategories,
  sidebarSearchPlaceholder,
  siteName,
  socialLabels,
  socialNames,
} from './data'

describe('data', () => {
  it('builds deterministic seeded placeholder URLs', () => {
    expect(imgUrl('ledger-banner-1', 900, 810)).toBe(
      'https://picsum.photos/seed/ledger-banner-1/900/810',
    )
    expect(imgUrl('ledger-list-10', 470, 350)).toBe(
      'https://picsum.photos/seed/ledger-list-10/470/350',
    )
  })

  it('ships the chrome strings and the nav with its Pages dropdown', () => {
    expect(siteName).toBe('Ledger.')
    expect(searchPlaceholder).toBe('Search here')
    expect(sidebarSearchPlaceholder).toBe('Search Keyword')
    expect(newsletterPlaceholder).toBe('Enter email address')
    expect(newsletterErrorMessage).toBe('Please enter a valid email address')
    expect(newsletterSuccessMessage).toBe('Thanks for subscribing!')
    expect(navItems.map((item) => item.label)).toEqual([
      'Home',
      'Archive',
      'Category',
      'Contact',
      'Pages',
    ])
    expect(navItems.find((item) => item.label === 'Home')?.active).toBe(true)
    expect(navItems.find((item) => item.label === 'Pages')?.dropdown).toEqual([
      'Single blog',
      'elements',
    ])
    expect(socialNames).toEqual(['facebook', 'twitter', 'instagram'])
    expect(socialLabels.facebook).toBe('Facebook')
    expect(socialLabels.twitter).toBe('Twitter')
    expect(socialLabels.instagram).toBe('Instagram')
  })

  it('ships the banner and feature collections', () => {
    expect(bannerPosts).toHaveLength(2)
    expect(bannerPosts[0]?.seed).toBe('ledger-banner-1')
    expect(bannerPosts[0]?.width).toBe(900)
    expect(bannerPosts[1]?.seed).toBe('ledger-banner-2')
    expect(bannerPosts[1]?.height).toBe(810)
    expect(bannerPosts[0]?.meta).toBe('By Michal / March 30, 2019')
    expect(featuredPosts).toHaveLength(3)
    expect(featuredPosts[1]?.category).toBe('Art & illustration')
    expect(featuredPosts[2]?.seed).toBe('ledger-feature-3')
    expect(categoryPosts).toHaveLength(3)
    expect(categoryPosts.map((post) => post.pill)).toEqual([
      'abstract design',
      'illustration',
      'brand identity',
    ])
    expect(categoryPosts[2]?.seed).toBe('ledger-category-3')
  })

  it('ships both post-list batches with distinct seeds', () => {
    expect(listPosts).toHaveLength(5)
    expect(moreListPosts).toHaveLength(5)
    expect(listPosts[0]?.pill).toBe('Tours & travel')
    expect(moreListPosts[0]?.pill).toBe('photography')
    expect(loadingMoreLabel).toBe('LOADING MORE')
    const seeds = [...listPosts, ...moreListPosts].map((post) => post.seed)
    expect(new Set(seeds).size).toBe(10)
    expect(postIconRow).toEqual(['2 Comment', '0 Like', 'Share'])
  })

  it('ships the sidebar and footer content', () => {
    expect(feedPosts).toHaveLength(3)
    expect(feedPosts[0]?.seed).toBe('ledger-feed-1')
    expect(sidebarCategories).toHaveLength(6)
    expect(sidebarCategories[0]).toEqual({ name: 'Culture', count: 12 })
    expect(sidebarCategories[5]).toEqual({ name: 'Branding', count: 15 })
    expect(popularTags).toEqual(['Nature', 'business', 'tech', 'News', 'html'])
    expect(footerAbout).toContain('Realize that things will be hard at first')
    expect(newsletterIntro).toContain('Stay updated with our latest trends')
    expect(contactRows).toHaveLength(2)
    expect(contactRows[0]?.icon).toBe('home')
    expect(contactRows[1]?.icon).toBe('headphones')
    expect(contactRows[1]?.heading).toBe('+44 6532 986 652')
  })
})

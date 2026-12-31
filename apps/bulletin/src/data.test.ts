import { describe, expect, it } from 'vitest'
import {
  adWidgetLabel,
  bigAddLabel,
  brandEnd,
  brandStart,
  copyrightText,
  emailLabel,
  emailPlaceholder,
  footerNavLinks,
  headerAddSubtitle,
  headerAddTitle,
  heroSlides,
  imgUrl,
  invalidEmailMessage,
  menuCloseLabel,
  menuOpenLabel,
  navItems,
  newsPanes,
  newsTabs,
  newsTitle,
  nextSlideLabel,
  newsletterBlurb,
  newsletterTitle,
  playVideoLabel,
  previousSlideLabel,
  socials,
  subscribeLabel,
  successMessage,
  tickerHeadlines,
  tickerLabel,
  topNewsPosts,
  videoDate,
  videoSlides,
  videoTitle,
} from './data'

describe('data', () => {
  it('names the site and the chrome labels', () => {
    expect(brandStart).toBe('Bull')
    expect(brandEnd).toBe('etin')
    expect(`${brandStart}${brandEnd}`).toBe('Bulletin')
    expect(headerAddTitle).toBe('YOUR ADD HERE')
    expect(headerAddSubtitle).toBe('Insert your advertisement here')
    expect(menuOpenLabel).toBe('Open menu')
    expect(menuCloseLabel).toBe('Close menu')
  })

  it('lists the five desktop nav items with their megamenus', () => {
    expect(navItems.map((item) => item.label)).toEqual([
      'International',
      'Local News',
      'Pages',
      'Sport',
      'Lifestyle',
    ])
    expect(navItems[0]!.children).toEqual([
      'United Kingdom',
      'Germany',
      'France',
      'Italy',
      'Algeria',
      'Egypt',
    ])
    expect(navItems[1]!.children).toBeUndefined()
    expect(navItems[2]!.children).toEqual(['About Us', 'Contact'])
    expect(navItems[3]!.children).toBeUndefined()
    expect(navItems[4]!.children).toBeUndefined()
  })

  it('builds seeded picsum URLs', () => {
    expect(imgUrl('bulletin-hero-1', 800, 600)).toBe(
      'https://picsum.photos/seed/bulletin-hero-1/800/600',
    )
  })

  it('ships the breaking-news ticker copy', () => {
    expect(tickerLabel).toBe('Trending')
    expect(tickerHeadlines).toHaveLength(5)
    expect(tickerHeadlines[0]).toBe('Welcome to the Component Dock Family.')
    for (const headline of tickerHeadlines) expect(headline.length).toBeGreaterThan(0)
  })

  it('ships two hero slides of three posts each', () => {
    expect(heroSlides).toHaveLength(2)
    for (const slide of heroSlides) {
      expect(slide.posts).toHaveLength(3)
      for (const post of slide.posts) {
        expect(post.seed).toMatch(/^bulletin-hero-\d$/)
        expect(post.date).toBe('June 20, 2018')
      }
    }
    expect(heroSlides[0]!.posts.map((post) => post.title)).toEqual([
      'Traffic Problems in Time Square',
      'The best way to spend your holliday',
      'Sport results for the weekend games',
    ])
    expect(previousSlideLabel).toBe('Previous slide')
    expect(nextSlideLabel).toBe('Next slide')
  })

  it('ships the four news tabs and their panes', () => {
    expect(newsTitle).toBe('All the news')
    expect(newsTabs.map((tab) => tab.id)).toEqual(['latest', 'popular', 'international', 'local'])
    expect(newsTabs.map((tab) => tab.label)).toEqual([
      'Latest',
      'Popular',
      'International',
      'Local',
    ])
    for (const tab of newsTabs) {
      const pane = newsPanes[tab.id]
      expect(pane.large).toHaveLength(2)
      expect(pane.small).toHaveLength(6)
      for (const post of [...pane.large, ...pane.small]) {
        expect(post.date).toBe('June 20, 2018')
        expect(post.author.length).toBeGreaterThan(0)
        expect(post.title.length).toBeGreaterThan(0)
      }
    }
    expect(newsPanes.latest.large[0]!.seed).toBe('bulletin-latest-1')
    expect(newsPanes.popular.small[5]!.seed).toBe('bulletin-popular-8')
    expect(newsPanes.international.large[0]!.title).toBe(
      'European Union Agrees on New Climate Targets',
    )
    expect(newsPanes.local.large[0]!.seed).toBe('bulletin-local-1')
  })

  it('ships the sidebar newsletter copy', () => {
    expect(newsletterTitle).toBe('Subscribe to our newsletter')
    expect(newsletterBlurb).toContain('Subscribe to get the latest headlines')
    expect(emailLabel).toBe('Email address')
    expect(emailPlaceholder).toBe('Your E-mail')
    expect(subscribeLabel).toBe('Subscribe')
    expect(invalidEmailMessage).toBe('Please enter a valid email address.')
    expect(successMessage).toBe('Thanks for subscribing! Please check your inbox.')
    expect(adWidgetLabel).toBe('ADVERTISEMENT')
  })

  it('ships the featured video copy and its six cards', () => {
    expect(playVideoLabel).toBe('Play featured video')
    expect(videoDate).toBe('June 20, 2018')
    expect(videoTitle).toBe('Traffic Problems in Time Square')
    expect(videoSlides).toHaveLength(6)
    expect(videoSlides.map((post) => post.seed)).toEqual([
      'bulletin-video-1',
      'bulletin-video-2',
      'bulletin-video-3',
      'bulletin-video-4',
      'bulletin-video-5',
      'bulletin-video-6',
    ])
  })

  it('ships six top-news posts and the big add label', () => {
    expect(topNewsPosts).toHaveLength(6)
    expect(topNewsPosts[0]!.title).toBe('Election Night: Key Races Still Too Close to Call')
    expect(topNewsPosts[5]!.seed).toBe('bulletin-top-6')
    expect(bigAddLabel).toBe('YOUR AD HERE')
  })

  it('ships the footer links, socials and copyright line', () => {
    expect([...footerNavLinks]).toEqual(['Contact Us', 'Closed Captioning', 'Site Map'])
    expect(socials.map((social) => social.label)).toEqual([
      'Pinterest',
      'Facebook',
      'Twitter',
      'Dribbble',
      'Behance',
      'LinkedIn',
    ])
    expect(socials.map((social) => social.name)).toEqual([
      'pinterest',
      'facebook',
      'twitter',
      'dribbble',
      'behance',
      'linkedin',
    ])
    expect(copyrightText).toBe('All rights reserved | This template is made with')
  })
})

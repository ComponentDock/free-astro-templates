import { describe, expect, it } from 'vitest'
import {
  breakingNews,
  breakingNewsLabel,
  businessHeading,
  businessVideos,
  cardImage,
  channelAvatar,
  channels,
  contentSectionLabel,
  durationBadgeLabel,
  featuredHeading,
  featuredVideos,
  footerColumns,
  footerCopyright,
  footerLabel,
  footerNewsletterPlaceholder,
  footerNewsletterSubmitLabel,
  heroImage,
  heroSectionLabel,
  heroVideos,
  hotChannelsHeading,
  latestNews,
  latestNewsHeading,
  latestNewsSectionLabel,
  latestVideoHeading,
  latestVideoVideos,
  loginLabel,
  menuCloseLabel,
  menuOpenLabel,
  mobileNavLabel,
  mostViewedHeading,
  mostViewedVideos,
  navItems,
  navLabel,
  nextLabel,
  newsletterHeading,
  newsletterPlaceholder,
  newsletterSubmitLabel,
  playLabel,
  prevLabel,
  siteDescription,
  siteName,
  sidebarLabel,
  skipLabel,
  socialColorClass,
  socialLabel,
  socialLinks,
  socialPaths,
  sportHeading,
  sportVideos,
  subscribeLabel,
  thumbImage,
  topSearchLabel,
  topSocialLabel,
  trendingHeading,
  trendingSectionLabel,
  trendingVideos,
  type Channel,
  type NavItem,
  type SocialLink,
  type SocialName,
  type Video,
  type VideoMeta,
  documentTitle,
} from './data'

describe('data', () => {
  it('names the site and the document', () => {
    expect(siteName).toBe('Newsline')
    expect(documentTitle).toBe('Newsline — Blog & Magazine Template')
    expect(skipLabel).toBe('Skip to content')
    expect(siteDescription).toContain('blog & magazine template')
  })

  it('carries the top-header copy', () => {
    expect(breakingNewsLabel).toBe('Breaking News:')
    expect(breakingNews).toHaveLength(5)
    expect(topSocialLabel).toBe('Top social links')
    expect(topSearchLabel).toBe('Search site')
    expect(loginLabel).toBe('Login')
  })

  it('lists the five nav items with two dropdowns', () => {
    expect(navItems.map((item) => item.label)).toEqual([
      'Home',
      'Archives',
      'Pages',
      'Features',
      'Contact',
    ])
    expect(navLabel).toBe('Main')
    expect(mobileNavLabel).toBe('Mobile')
    expect(menuOpenLabel).toBe('Open menu')
    expect(menuCloseLabel).toBe('Close menu')
    const home = navItems.find((item) => item.label === 'Home')
    expect(home?.active).toBe(true)
    expect(home?.href).toBe('#')
    const withChildren: NavItem[] = navItems.filter((item) => item.children)
    expect(withChildren.map((item) => item.label)).toEqual(['Pages', 'Features'])
    for (const item of withChildren) {
      expect(item.children).toEqual([
        'Home',
        'Archive List',
        'Archive Grid',
        'Single Post',
        'Single Video Post',
        'Contact',
        'Typography',
        'Login',
      ])
    }
  })

  it('defines seven hero videos with meta and labels', () => {
    expect(heroSectionLabel).toBe('Featured video')
    expect(heroVideos).toHaveLength(7)
    expect(heroVideos[0]!.category).toBe('Sports')
    expect(heroVideos[0]!.duration).toBe('05.03')
    expect(playLabel(heroVideos[0]!.title)).toBe(`Play video: ${heroVideos[0]!.title}`)
    expect(durationBadgeLabel('05.03')).toBe('Duration 05.03')
    for (const video of heroVideos) {
      const meta: VideoMeta = video.meta
      expect(meta.comments.length).toBeGreaterThan(0)
      expect(meta.views.length).toBeGreaterThan(0)
      expect(meta.likes.length).toBeGreaterThan(0)
      expect(video.seed).toContain('newsline-')
    }
  })

  it('builds seeded placeholder image URLs', () => {
    expect(heroImage(heroVideos[0]!)).toBe('https://picsum.photos/seed/newsline-1/800/450')
    expect(thumbImage(heroVideos[1]!)).toBe('https://picsum.photos/seed/newsline-2/100/80')
    expect(cardImage(heroVideos[2]!)).toBe('https://picsum.photos/seed/newsline-3/350/220')
    expect(cardImage(heroVideos[2]!, 500, 280)).toBe(
      'https://picsum.photos/seed/newsline-3/500/280',
    )
    expect(cardImage(heroVideos[2]!, 140)).toBe('https://picsum.photos/seed/newsline-3/140/220')
  })

  it('defines the trending section', () => {
    expect(trendingSectionLabel).toBe('Trending videos')
    expect(trendingHeading).toBe('Trending Videos')
    expect(trendingVideos).toEqual([heroVideos[0]!, heroVideos[2]!, heroVideos[6]!])
  })

  it('defines the content blocks', () => {
    expect(contentSectionLabel).toBe('Video content')
    expect(prevLabel).toBe('Previous videos')
    expect(nextLabel).toBe('Next videos')
    expect(featuredHeading).toBe('Featured Videos')
    expect(sportHeading).toBe('Sport Videos')
    expect(businessHeading).toBe('Business Videos')
    expect(latestNewsHeading).toBe('Latest News')
    expect(latestNewsSectionLabel).toBe('Latest news')
    expect(featuredVideos).toHaveLength(4)
    expect(sportVideos).toHaveLength(4)
    expect(businessVideos).toHaveLength(4)
    expect(latestNews).toHaveLength(4)
    const ids = new Set(heroVideos.map((video) => video.id))
    for (const video of [...featuredVideos, ...sportVideos, ...businessVideos, ...latestNews]) {
      expect(ids.has(video.id)).toBe(true)
    }
  })

  it('defines the sidebar widgets', () => {
    expect(sidebarLabel).toBe('Sidebar')
    expect(latestVideoHeading).toBe('Latest Video')
    expect(latestVideoVideos).toEqual([heroVideos[4]!])
    expect(hotChannelsHeading).toBe('Hot Channels')
    expect(subscribeLabel).toBe('Subscribe')
    expect(newsletterHeading).toBe('Newsletter')
    expect(newsletterPlaceholder).toBe('Enter your email')
    expect(newsletterSubmitLabel).toBe('Subscribe')
    expect(mostViewedHeading).toBe('Most Viewed Playlist')
    expect(mostViewedVideos).toHaveLength(4)
    expect(channels).toHaveLength(3)
    for (const channel of channels) {
      expect(channel.name.length).toBeGreaterThan(0)
    }
    const first: Channel = channels[0]!
    expect(channelAvatar(first)).toBe('https://picsum.photos/seed/newsline-c1/60/60')
  })

  it('defines the footer copy and columns', () => {
    expect(footerLabel).toBe('Footer')
    expect(footerColumns).toHaveLength(3)
    expect(footerColumns[0]!.title).toBe('Latest Twister')
    expect(footerColumns[0]!.tweets).toHaveLength(3)
    expect(footerColumns[1]!.title).toBe('Sport Videos')
    expect(footerColumns[2]!.title).toBe('Our Address')
    expect(footerColumns[2]!.address).toBe('101 E 129th St, East Chicago, IN 46312, US')
    expect(footerColumns[2]!.phone).toBe('001-1234-88888')
    expect(footerColumns[2]!.email).toBe('info@newsline.example')
    expect(footerNewsletterPlaceholder).toBe('Enter your email')
    expect(footerNewsletterSubmitLabel).toBe('Subscribe')
    expect(footerCopyright).toBe('All rights reserved | This template is made with ♥ by Newsline')
  })

  it('defines the social links, brand colors and icon paths', () => {
    expect(socialLabel).toBe('Social links')
    expect(socialLinks).toHaveLength(5)
    expect(socialLinks.map((link) => link.label)).toEqual([
      'Facebook',
      'Twitter',
      'Google Plus',
      'Instagram',
      'LinkedIn',
    ])
    for (const link of socialLinks) {
      const typed: SocialLink = link
      expect(typed.href).toBe('#')
      expect(socialPaths[typed.name as SocialName].startsWith('M')).toBe(true)
      expect(socialColorClass[typed.name as SocialName]).toContain('bg-')
    }
    expect(Object.keys(socialPaths)).toEqual([
      'facebook',
      'twitter',
      'googleplus',
      'instagram',
      'linkedin',
    ])
  })

  it('keeps typed shapes intact', () => {
    const video: Video = heroVideos[0]!
    expect(typeof video.title).toBe('string')
    expect(Object.keys(video.meta).sort()).toEqual(['comments', 'likes', 'views'])
  })
})

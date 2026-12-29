export const brandName = 'Savor'

/* ── Header ──────────────────────────────────────────────────────────── */

/**
 * Nav anchors are normalized to the real section ids of the single page
 * (the source design links to inner pages that this recreation does not
 * ship): Home → hero, Recipes → blog feed, Dinner/Desserts → category
 * tiles. The Pages entry is a dropdown button on desktop and a plain
 * link in the mobile menu (→ About widget).
 */
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Recipes', href: '#blog' },
  { label: 'Dinner', href: '#categories' },
  { label: 'Desserts', href: '#categories' },
] as const

export const pagesDropdownLabel = 'Pages'
export const mobilePagesHref = '#about'
export const pagesDropdown = [
  { label: 'Categories Grid', href: '#categories' },
  { label: 'Categories List', href: '#categories' },
  { label: 'Single Post', href: '#blog' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#footer' },
] as const

export const socialLinks = [
  'facebook',
  'twitter',
  'pinterest',
  'instagram',
  'google-plus',
  'youtube',
] as const
export type SocialName = (typeof socialLinks)[number]

export const socialLabels: Record<SocialName, string> = {
  facebook: 'Facebook',
  twitter: 'Twitter',
  pinterest: 'Pinterest',
  instagram: 'Instagram',
  'google-plus': 'Google Plus',
  youtube: 'YouTube',
}

/** Inline SVG brand glyph paths (lucide dropped brand marks). */
export const brandPaths: Record<SocialName, string> = {
  facebook:
    'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
  twitter:
    'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  pinterest:
    'M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z',
  instagram:
    'M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.381.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.562-.479-.96-.899-1.381-.419-.419-.81-.689-1.379-.898-.42-.166-1.065-.359-2.221-.421-1.275-.045-1.65-.06-4.859-.06l-.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z',
  'google-plus':
    'M7.635 10.909v2.619h4.335c-.173 1.125-1.31 3.295-4.335 3.295-2.61 0-4.743-2.16-4.743-4.823 0-2.662 2.133-4.822 4.743-4.822 1.485 0 2.479.633 3.045 1.178l2.073-1.994C11.728 5.357 9.931 4.497 7.635 4.497 3.425 4.497 0 7.894 0 12s3.425 7.503 7.635 7.503c4.402 0 7.326-3.093 7.326-7.452 0-.501-.054-.883-.12-1.264L7.635 10.909zm16.365 0h-2.183V8.727h-2.183v2.182h-2.182v2.182h2.184v2.182h2.181v-2.182H24v-2.182z',
  youtube:
    'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
}

export const searchLabel = 'Search'
export const searchPlaceholder = 'Search'
export const subscribeButtonLabel = 'Subscribe'
export const menuToggleLabel = 'Open menu'
export const closeMenuLabel = 'Close menu'
export const mobileMenuLabel = 'Mobile menu'
export const dropdownToggleLabel = 'Toggle pages dropdown'
export const primaryNavLabel = 'Primary'

export const imgUrl = (seed: string, w: number, h: number): string =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`

/* ── Hero slider ─────────────────────────────────────────────────────── */

export interface HeroSlide {
  title: string
  day: string
  month: string
  category: string
  byline: string
  seed: string
}

export const heroSlides: readonly HeroSlide[] = [
  {
    title: 'Vegan White Peach Mug Cobbler With Cardamom',
    day: '08',
    month: 'Aug',
    category: 'Vegan Desserts',
    byline: 'by Admin · 3 min read · 20 Comment',
    seed: 'savor-hero-1',
  },
  {
    title: 'How to Make a Milkshake With Any Ice Cream, Any Toppings',
    day: '07',
    month: 'Aug',
    category: 'Desserts',
    byline: 'by Admin · 4 min read · 14 Comment',
    seed: 'savor-hero-2',
  },
  {
    title: 'Vintage Copper Preserve Pan with Brass Handles, Mid 19th Century',
    day: '06',
    month: 'Aug',
    category: 'Kitchen Finds',
    byline: 'by Admin · 2 min read · 9 Comment',
    seed: 'savor-hero-3',
  },
  {
    title: 'Marinated Lentil Salad with Zucchini and Tomatoes',
    day: '05',
    month: 'Aug',
    category: 'Vegan',
    byline: 'by Admin · 5 min read · 26 Comment',
    seed: 'savor-hero-4',
  },
]

export const heroLabel = 'Featured stories'
export const previousSlideLabel = 'Previous slide'
export const nextSlideLabel = 'Next slide'

/* ── Category tiles ──────────────────────────────────────────────────── */

export interface CategoryTile {
  name: string
  posts: string
  seed: string
}

export const categories: readonly CategoryTile[] = [
  { name: 'Dinner', posts: '128 Posts', seed: 'savor-cat-1' },
  { name: 'Desserts', posts: '96 Posts', seed: 'savor-cat-2' },
  { name: 'Vegan', posts: '74 Posts', seed: 'savor-cat-3' },
  { name: 'Breakfast', posts: '52 Posts', seed: 'savor-cat-4' },
]

export const categoriesLabel = 'Categories'

/* ── Blog grid ───────────────────────────────────────────────────────── */

export type PostVariant = 'standard' | 'plain' | 'small'

export interface BlogPost {
  title: string
  date: string
  category: string
  excerpt: string
  byline: string
  variant: PostVariant
  seed: string
}

export const blogPosts: readonly BlogPost[] = [
  {
    title: 'The Absolute Best Way to Cook Steak Perfectly, According to Wayyy Too Many Tests',
    date: 'Aug 08, 2018',
    category: 'Dinner',
    excerpt:
      'Salted, rested, and seared hard — after dozens of tests, this is the method we keep coming back to.',
    byline: 'by Admin',
    variant: 'standard',
    seed: 'savor-post-1',
  },
  {
    title: 'The Best Weeknight Baked Potatoes, 3 Creative Ways',
    date: 'Aug 07, 2018',
    category: 'Dinner',
    excerpt:
      'Crispy skins, fluffy insides, and three toppings that turn a humble potato into dinner.',
    byline: 'by Admin',
    variant: 'plain',
    seed: 'savor-post-2',
  },
  {
    title: 'This Summer Snacking Cake Is the Sweetest Excuse to Turn On the Oven',
    date: 'Aug 06, 2018',
    category: 'Desserts',
    excerpt:
      'One bowl, no mixer, and a mountain of ripe summer fruit — this snacking cake disappears fast.',
    byline: 'by Admin',
    variant: 'standard',
    seed: 'savor-post-3',
  },
  {
    title: 'This 2-Ingredient Spread Makes Any Egg Sandwich So Much Better',
    date: 'Aug 05, 2018',
    category: 'Breakfast',
    excerpt: 'Butter whipped with honey — that is the whole trick, and it changes everything.',
    byline: 'by Admin',
    variant: 'small',
    seed: 'savor-post-4',
  },
  {
    title: '17 Perfect Gifts for Your Vegan Friend Because Sometimes Tofu Is Not Enough',
    date: 'Aug 04, 2018',
    category: 'Vegan',
    excerpt:
      'From smoked paprika to a really good cast-iron pan, seventeen gifts any plant-based cook will love.',
    byline: 'by Admin',
    variant: 'standard',
    seed: 'savor-post-5',
  },
  {
    title: 'A 5-Minute Peach Mug Cobbler That Just So Happens to Be Vegan',
    date: 'Aug 03, 2018',
    category: 'Desserts',
    excerpt: 'Peaches, oats, and five minutes in the microwave — dessert has never been faster.',
    byline: 'by Admin',
    variant: 'small',
    seed: 'savor-post-6',
  },
]

export const blogLabel = 'Blog posts'
export const shareLabel = 'Share this post'
export const loadMoreLabel = 'Load More'

/* ── Sidebar ─────────────────────────────────────────────────────────── */

export const aboutHeading = 'About Me'
export const aboutBlurb = 'Hi every one! I’m Lena Mollein.'
export const aboutPhotoAlt = 'Portrait of Lena Mollein, the Savor author'

export const followHeading = 'Follow'
export const featuredHeading = 'Featured Posts'
export const featuredLarge = {
  title: 'The Best Grass Stain Remover Is Already In Your Pantry',
  date: 'Aug 08, 2018',
  seed: 'savor-featured-large',
}
export const featuredList = [
  {
    title: 'Fresh Herb Polenta with Parsnip Chips and Maple Butter',
    date: 'Aug 06, 2018',
    seed: 'savor-featured-1',
  },
  {
    title: 'The Best Weeknight Baked Potatoes, 3 Creative Ways',
    date: 'Aug 05, 2018',
    seed: 'savor-featured-2',
  },
  {
    title: 'This 2-Ingredient Spread Makes Any Egg Sandwich So Much Better',
    date: 'Aug 04, 2018',
    seed: 'savor-featured-3',
  },
  {
    title: 'A 5-Minute Peach Mug Cobbler That Just So Happens to Be Vegan',
    date: 'Aug 03, 2018',
    seed: 'savor-featured-4',
  },
] as const

export const categoriesHeading = 'Categories'
export const sidebarCategories = [
  { name: 'Dinner', count: '128' },
  { name: 'Desserts', count: '96' },
  { name: 'Vegan', count: '74' },
  { name: 'Breakfast', count: '52' },
] as const

export const subscribeHeading = 'Subscribe'
export const subscribeText = 'Get the latest recipes and stories delivered straight to your inbox.'
export const subscribePlaceholder = 'Enter your email'
export const subscribeSuccess = 'Thanks for subscribing!'

/* ── Footer ──────────────────────────────────────────────────────────── */

export const instagramHeading = 'Instagram'
export const instagramHandle = '@savorblog'
export const instagramFollowers = '128k Followers'
export const instagramTiles = Array.from({ length: 6 }, (_, i) => `savor-ig-${i + 1}`)

export const footerCopyright = 'All rights reserved.'
export const componentDockName = 'Component Dock'
export const componentDockUrl = 'https://www.componentdock.com/'

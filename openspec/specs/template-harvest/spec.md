# Template: Harvest (Farm & Organic Shop Website — Hero, Benefits, About, Farm-to-Table, Produce, Products, Newsletter, Practices, Testimonials, Contact, News, Trust Badges)

## Purpose

Harvest is a single-page farm and organic-shop website template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Farmie" website design (see TEMPLATES.md), built under a different
name with the monorepo stack: Astro (static output) + Tailwind CSS 4 +
TypeScript, with React islands only where the design genuinely needs
behaviour (dark-mode toggle, newsletter form, contact form).

The original is a green-and-white agricultural landing page: a hero
with a farm headline, four benefit blocks, an about story, a
"farm to table" process strip, produce category cards, product cards
with prices, a newsletter band, farming practices, testimonials, a
contact form, news posts, trust badges, and a multi-column footer.
Harvest recreates that structure section-for-section with matching
layout, colors, typography, and content types (no source assets
copied).

## Design reference (replication findings)

- **Original:** "Farmie" — agriculture/farm shop website template
  (source link recorded in TEMPLATES.md).
- **Live demo DOM analyzed:** the preview portal's rendered page plus
  its stylesheet; the TEMPLATES.md screenshot
  (`farmie-free-template.jpg`) is the visual reference.
- **Section order (1:1):**
  1. Navbar: brand wordmark "harvest" (`harv<span>est</span>`) + links
     Home, About, Pages, Shop, News, Contact (hover = brand `#77b122`)
     - cart link "Your Cart (2)" with a cart icon + dark-mode toggle.
  2. Hero (`#top`, paper background): h1 "The hearth of the farm is
     the true center of our universe." + supporting copy + "Shop Now"
     (filled) and "Learn More" (outlined) pill CTAs + farm photo.
  3. Benefits (`#benefits`): four icon blocks — Best Services,
     Farm Experiences, 100% Natural, Farm Equipment.
  4. About (`#about`, paper background): h2 "Let Us Tell You Our
     Story" + two paragraphs + "Read More" pill button + image.
  5. Farm-to-table (`#farm-to-table`, paper background): h2 "From
     Farm To Your Table" + four numbered steps: Grow, Harvest,
     Quality Check, Deliver.
  6. Services (`#services`): h2 "Our Produce Is Mainstay For Us" +
     four category cards (image + icon circle): Fruit & Vegetable,
     Meat & Eggs, Milk & Cheese, Rice & Corn.
  7. Products (`#products`, paper background): h2 "Our Product Are
     Highest Quality" + four product cards with prices ($17.99,
     $9.99, $59.99, $19.99 with $29.99 struck-through and a "Sale"
     flame badge) + "Go to Store" buttons.
  8. Newsletter (`#newsletter`, brand-green band): h2 "Our Produce Is
     Mainstay For Us" + supporting copy + email input + "Subscribe"
     button.
  9. Practices (`#practices`): h2 "Farming Practices To Preserve
     Land & Water" + six image cards with an overlaid icon circle:
     Chicken Farmed For Meat, Pig Farm Management, Beef Cattle
     Farming, Improved Rice Cultivation, Soil Improvement
     Techniques, Intensive Fruit Farming.
  10. Testimonials (`#testimonials`, paper background): h2 "What Our
      Customers Say" + three quote cards with avatar + author: Mrs
      Lara Sullivan (Customer), Ajoy Das (Client), Akash Khan
      (Customer).
  11. Contact (`#contact`): h2 "Get In Touch With Us" + form (Your
      Name, Your Email, Subject, Message textarea) + "Send Message"
      button; h2 "Contact Details" + address (120 Raymond Rd, New
      York), phone +84 223 9000, email info.deercreative@gmail.com.
  12. News (`#news`, paper background): h2 "From Our Farm News" + four
      posts (calendar meta "Post on 18 Aug 2018 / <author>", title,
      excerpt, "Read more").
  13. Trust badges (`#badges`, paper background): h2 "Our
      Certifications & Guarantees" + five badges: USDA Organic,
      Non-GMO, Fair Trade, Eco-Friendly, Quality Assured.
  14. Footer (night `#303030` background): About Us blurb + address
      (120 Raymond Rd, New York · info.deercreative@gmail.com ·
      +84 223 9000), Quick Link column, Recent News column, Stay
      Connected social icons, copyright line + Component Dock credit.
- **Design tokens extracted from the reference stylesheet:**
  - Brand color: **#77b122** (green) — primary buttons, icon circles,
    link hover, sale badge; button hover `#5c8a1a`.
  - On-brand text tone: **#e8f5d5** (muted).
  - Light section background: **#f8f9fa** (`bg-gray` bands).
  - Footer / dark button background: **#303030**.
  - Font: **"Karla"** (400/700, body + headings) via Google Fonts.
  - Buttons: filled green or outlined pill (rounded-full) for primary
    actions; section alternation white/gray; two full-bleed
    image-overlay bands (newsletter, testimonials) simplified to flat
    brand/paper backgrounds.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/harvest-<n>/<w>/<h>`); icons → inline SVG
  (lucide icon geometry: ShoppingCart, Award, Tractor, Leaf, Sprout,
  Apple, Beef, Milk, Wheat, Flame, Send, MapPin, Phone, Mail,
  CalendarDays, BadgeCheck, Recycle) — no icon package in static
  markup; brand social icons → inline SVG; Karla via Google Fonts in
  `index.astro`; footer credit = Component Dock (source attribution
  not copied).

Harvest lives in `apps/harvest`. Pages are `.astro` files (zero JS by
default). Three React islands ship because the design genuinely needs
behaviour: `ThemeToggle` (dark-mode class flip on `<html>`),
`NewsletterForm` (email input that clears on submit without
navigating), and `ContactForm` (controlled fields that reset on
submit). Every other section is static markup rendered as `.astro`
components mirroring the reference's section tree. The
green/paper/night tokens and the Karla stack live in the app's
`@theme` (app-local tokens); the shared indigo primary scale from
`packages/ui/tokens.css` remains untouched.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"harvest", links to the page's sections, a cart link, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Harvest page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "harvest" and links to
  Home, About, Pages, Shop, News, and Contact
- **AND** the navbar SHALL show a cart link labelled "Your Cart (2)"
  with a cart icon
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a hero with a level-1 heading, supporting
copy, two CTA buttons, and a farm image.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading matching "The hearth of
  the farm is the true center of our universe."
- **AND** it SHALL show a supporting paragraph and the "Shop Now" and
  "Learn More" buttons linking to the products and about sections
- **AND** it SHALL render a farm image with an empty alt attribute

### Requirement: Benefits section

The system SHALL render a benefits section with four blocks: Best
Services, Farm Experiences, 100% Natural, and Farm Equipment.

#### Scenario: Benefit blocks

- **GIVEN** the page is rendered
- **WHEN** the benefits section is displayed
- **THEN** it SHALL show the four benefit titles, each with an icon
  and copy

### Requirement: About section

The system SHALL render an about section titled "Let Us Tell You Our
Story" with an image, descriptive copy, and a "Read More" button.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "Let Us Tell You Our Story"
- **AND** it SHALL show an image, copy, and a "Read More" button
  linking to the farm-to-table section

### Requirement: Farm-to-table section

The system SHALL render a "From Farm To Your Table" section with four
steps: Grow, Harvest, Quality Check, and Deliver.

#### Scenario: Process steps

- **GIVEN** the page is rendered
- **WHEN** the farm-to-table section is displayed
- **THEN** it SHALL show the heading "From Farm To Your Table"
- **AND** it SHALL show the four steps in order with their numbers

### Requirement: Services section

The system SHALL render a services section titled "Our Produce Is
Mainstay For Us" with four category cards: Fruit & Vegetable, Meat &
Eggs, Milk & Cheese, and Rice & Corn.

#### Scenario: Category cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Produce Is Mainstay For Us"
- **AND** it SHALL show the four category cards with titles, images
  and icons

### Requirement: Products section

The system SHALL render a products section titled "Our Product Are
Highest Quality" with four product cards, each showing a name, a
price, and a "Go to Store" button; one card SHALL carry a sale badge
with the original price struck through.

#### Scenario: Product cards

- **GIVEN** the page is rendered
- **WHEN** the products section is displayed
- **THEN** it SHALL show the heading "Our Product Are Highest Quality"
- **AND** it SHALL show four product cards with prices
- **AND** it SHALL show exactly one "Sale" badge with the original
  price struck through

### Requirement: Newsletter section

The system SHALL render a newsletter section with a heading, supporting
copy, an email input, and a "Subscribe" button.

#### Scenario: Newsletter signup

- **GIVEN** the page is rendered
- **WHEN** the newsletter section is displayed
- **THEN** it SHALL show a newsletter heading and an email input with
  a "Subscribe" button

#### Scenario: Newsletter island behaviour

- **GIVEN** the newsletter island is hydrated
- **WHEN** the user submits the form with an email
- **THEN** the page SHALL NOT navigate away
- **AND** the email input SHALL be cleared

### Requirement: Farming practices section

The system SHALL render a "Farming Practices To Preserve Land & Water"
section with six practice items.

#### Scenario: Practice items

- **GIVEN** the page is rendered
- **WHEN** the farming practices section is displayed
- **THEN** it SHALL show the heading "Farming Practices To Preserve
  Land & Water"
- **AND** it SHALL show the six practice items with titles

### Requirement: Testimonials section

The system SHALL render a testimonials section with three quotes from
named customers.

#### Scenario: Testimonial quotes

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show three testimonial quotes with customer names
  and roles

### Requirement: Contact section

The system SHALL render a contact section titled "Get In Touch With
Us" with a contact form (submit button) and contact details.

#### Scenario: Contact form

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show the heading "Get In Touch With Us"
- **AND** it SHALL show a contact form with the four labeled fields
  and a submit button
- **AND** it SHALL show the heading "Contact Details" with the
  address, phone and email entries

#### Scenario: Contact island behaviour

- **GIVEN** the contact island is hydrated
- **WHEN** the user fills the fields and submits
- **THEN** the page SHALL NOT navigate away
- **AND** all four fields SHALL be cleared

### Requirement: News section

The system SHALL render a news section with four posts, each with
meta text, a title, an excerpt, and a "Read more" link.

#### Scenario: News posts

- **GIVEN** the page is rendered
- **WHEN** the news section is displayed
- **THEN** it SHALL show the heading "From Our Farm News"
- **AND** it SHALL show four news posts with meta text and titles

### Requirement: Trust badges section

The system SHALL render an "Our Certifications & Guarantees" section
with five badges (USDA Organic, Non-GMO, Fair Trade, Eco-Friendly,
Quality Assured).

#### Scenario: Badge list

- **GIVEN** the page is rendered
- **WHEN** the trust badges section is displayed
- **THEN** it SHALL show the heading "Our Certifications &
  Guarantees"
- **AND** it SHALL show the five badge names

### Requirement: Footer

The system SHALL render a footer with an about blurb and address,
quick links, recent news, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "About Us" blurb with the address block
- **AND** it SHALL show Quick Link, Recent News, and Stay Connected
  columns with social links
- **AND** it SHALL show a copyright line naming Harvest with the
  current year

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner,
main, and contentinfo landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Harvest app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  the sections in the main landmark, and the Footer in the
  contentinfo landmark
- **AND** the document title SHALL be "Harvest — Farm & Organic Shop
  Website Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not
source content: it SHALL NOT change the footer's own layout or copy
beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/harvest/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/harvest/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit/PR text
- [x] Navigation bar — the navbar SHALL show the site name "harvest", the section links, the cart link and a dark-mode toggle
- [x] Hero section — it SHALL contain a level-1 heading matching "The hearth of the farm is the true center of our universe."
- [x] Benefits section — it SHALL show the four benefit titles, each with an icon and copy
- [x] About section — it SHALL show the heading "Let Us Tell You Our Story"
- [x] Farm-to-table section — it SHALL show the heading "From Farm To Your Table"
- [x] Services section — it SHALL show the heading "Our Produce Is Mainstay For Us"
- [x] Products section — it SHALL show the heading "Our Product Are Highest Quality"
- [x] Newsletter section — it SHALL show a newsletter heading and an email input with a "Subscribe" button
- [x] Farming practices section — it SHALL show the heading "Farming Practices To Preserve Land & Water"
- [x] Testimonials section — it SHALL show three testimonial quotes with customer names
- [x] Contact section — it SHALL show the heading "Get In Touch With Us"
- [x] News section — it SHALL show four news posts with meta text and titles
- [x] Trust badges section — it SHALL show the heading "Our Certifications & Guarantees"
- [x] Footer — it SHALL show the about blurb with address, quick links, recent news and social links
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, the sections in the main landmark, and the Footer in the contentinfo landmark

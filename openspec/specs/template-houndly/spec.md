# Template: Houndly (Dog Care Website — Hero, Welcome, Vet Highlights, Pricing, FAQ, Testimonials, Blog, Services, Contact)

## Purpose

Houndly is a single-page dog-care website template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Doglife" website design (see TEMPLATES.md), built under a different
name with the monorepo stack: Astro (static output) + Tailwind CSS 4 +
TypeScript, with React islands only where the design genuinely needs
behaviour (dark-mode toggle, FAQ accordion, contact form, newsletter
form).

The original is a warm burgundy-and-white dog-care landing: a light
hero with "We Love Dogs", a welcome block, two highlight columns
("Happy Pets", "Modern Equipment") with green-check feature lists, a
vet intro ("Meet Jean Smith Our Dog Veterenarian"), a three-tier
pricing table, an FAQ accordion, customer testimonials, a blog row,
six service cards, a contact form + info block, and a burgundy footer.
Houndly recreates that structure section-for-section with matching
layout, colors, typography, and content types (no source assets
copied).

## Design reference (replication findings)

- **Original:** "Doglife" — dog care website template (source link
  recorded in TEMPLATES.md).
- **Live demo DOM analyzed:** the preview portal's rendered page (HTTP
  200) plus its `css/style.css`; the TEMPLATES.md screenshot
  (`doglife-free-template.jpg`) is the visual reference.
- **Section order (1:1):**
  1. Navbar: brand wordmark "houndly" (`hound<span>ly</span>`) + links
     Home, About, Doctor, Pricing, Blog, Services, Contact (hover =
     brand `#9c2c2c`) + dark-mode toggle.
  2. Hero (`#top`, paper background): h1 "We Love Dogs" (Vollkorn
     serif) + blind-text paragraph + burgundy pill "Get In Touch" CTA +
     dog photo.
  3. Welcome (`#about`): h2 "Welcome To Our Website" + copy + "Read
     More" pill button + image.
  4. Highlights (`#doctor`, paper background): "Happy Pets" and
     "Modern Equipment" columns, each with a five-item feature
     checklist (green `#71bc42` check circles) and an image; then the
     vet intro: portrait image + h2 "Meet Jean Smith Our Dog
     Veterenarian" + two paragraphs.
  5. Pricing (`#pricing`): h2 "Pricing Table" + 3 columns: Basic
     $50/year (burgundy), Premium $100/year (dark `#212529`),
     Professional $200/year (burgundy) — each with 5 feature lines and
     a black "Buy Now" pill button.
  6. FAQ (`#faq`): h2 "Frequently Ask Questions" + accordion (circle
     toggle, burgundy fill when open) with 4 lorem questions.
  7. Testimonials (`#testimonials`, paper background): h2 "Happy
     Customers" + 4 white quote cards (Vollkorn italic) with avatar +
     author: Ricky Fisher, Ken Davis, Mellisa Griffin, Robert Steward.
  8. Blog (`#blog`): h2 "Houndly Blog" + 4 post cards (calendar-meta
     date "April 17, 2019", title, excerpt, "Read more").
  9. Services (`#services`, paper background): h2 "Our Services" +
     subtitle + 6 paw-icon cards: Dog Checkup, Dog Dermatology, For
     Strong Teeth, Dog First Aid, Dog Dryer, Expert Veterinarian.
  10. Contact (`#contact`): h2 "Contact Form" + form (first name,
      last name, email, subject, message textarea) + "Send Message"
      button; h2 "Contact Us" + address (Melbourne St, South Birbane
      4101 Austraila), phone +(000) 123 4567 89, email
      info@yourdomain.com.
  11. Footer (burgundy `#9c2c2c` background): "About Us" blurb, "Quick
      Links" (About Us, Doctor, Services, Testimonials, Contact Us),
      "Follow Us" social icons, "Subscribe Newsletter" input + Send
      button, copyright line + Component Dock credit.
- **Design tokens extracted from the reference stylesheet:**
  - Brand color: **#9c2c2c** (burgundy) — navbar hover, pill buttons,
    accordion open circle, footer background; button hover black.
  - On-brand text tones: **#f3d9d9** (muted), **#7a2020** (strong).
  - Feature-check accent: **#71bc42** (green, `ul-check.success`).
  - Light section background: **#f8f9fa**.
  - Premium plan background: **#212529** (dark).
  - Fonts: **"Open Sans"** (body) and **"Vollkorn"** serif (display
    headings + testimonial quotes) via Google Fonts.
  - Buttons: radius pill (30px) for primary actions; contact submit
    radius 5-6px; forms height 43px inputs with focus border brand.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/houndly-<n>/<w>/<h>`); icons → inline SVG (lucide
  icon geometry: PawPrint, Check, ChevronDown, CalendarDays,
  ArrowRight, MapPin, Phone, Mail) — no icon package in static markup;
  brand social icons → inline SVG; Open Sans + Vollkorn via Google
  Fonts in `index.astro`; footer credit = Component Dock (source
  attribution not copied).

Houndly lives in `apps/houndly`. Pages are `.astro` files (zero JS by
default). Four React islands ship because the design genuinely needs
behaviour: `ThemeToggle` (dark-mode class flip on `<html>`),
`FaqAccordion` (expand/collapse state), `ContactForm` (controlled
fields that reset on submit without navigating), and
`NewsletterForm` (email input that clears on submit). Every other
section is static markup rendered as `.astro` components mirroring the
reference's section tree. The burgundy/paper/night/mint tokens and the
Open Sans/Vollkorn stacks live in the app's `@theme` (app-local
tokens); the shared indigo primary scale from
`packages/ui/tokens.css` remains untouched.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"houndly", links to the page's sections, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Houndly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "houndly" and links to
  Home, About, Doctor, Pricing, Blog, Services, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a hero with a level-1 heading, supporting
copy, a primary CTA button, and a dog image.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading matching "We Love Dogs"
- **AND** it SHALL show a supporting paragraph and a "Get In Touch"
  button linking to the contact section
- **AND** it SHALL render a dog image with an empty alt attribute

### Requirement: Welcome section

The system SHALL render a welcome section titled "Welcome To Our
Website" with an image, descriptive copy, and a "Read More" button.

#### Scenario: Welcome content

- **GIVEN** the page is rendered
- **WHEN** the welcome section is displayed
- **THEN** it SHALL contain the heading "Welcome To Our Website"
- **AND** it SHALL show an image, copy, and a "Read More" button

### Requirement: Highlights section

The system SHALL render a highlights section with the columns "Happy
Pets" and "Modern Equipment", each with a feature checklist and an
image, followed by a vet intro block "Meet Jean Smith Our Dog
Veterenarian".

#### Scenario: Highlight columns

- **GIVEN** the page is rendered
- **WHEN** the highlights section is displayed
- **THEN** it SHALL show the headings "Happy Pets" and "Modern
  Equipment"
- **AND** each column SHALL show a feature checklist and an image

#### Scenario: Vet intro

- **GIVEN** the page is rendered
- **WHEN** the highlights section is displayed
- **THEN** it SHALL show the heading "Meet Jean Smith Our Dog
  Veterenarian"
- **AND** it SHALL show a portrait image and descriptive copy

### Requirement: Pricing section

The system SHALL render a "Pricing Table" section with three plans:
Basic, Premium, and Professional, each with a price, feature list, and
a "Buy Now" button.

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Pricing Table"
- **AND** it SHALL show the Basic, Premium, and Professional plans
  with their prices
- **AND** each plan SHALL show a feature list and a "Buy Now" button

### Requirement: FAQ accordion

The system SHALL render a "Frequently Ask Questions" section with at
least three expandable question items; opening one question reveals
its answer.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL show the heading "Frequently Ask Questions"
- **AND** it SHALL show at least three question items with answers

#### Scenario: Accordion expand and collapse

- **GIVEN** the FAQ accordion is displayed
- **WHEN** the user activates a question
- **THEN** its answer SHALL become visible and the toggle SHALL
  reflect the open state
- **AND** activating the same question again SHALL hide the answer

### Requirement: Testimonials section

The system SHALL render a "Happy Customers" section with testimonial
cards (photo, name, quote).

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Happy Customers"
- **AND** it SHALL show testimonial cards with the names Ricky Fisher,
  Ken Davis, Mellisa Griffin, and Robert Steward

### Requirement: Blog section

The system SHALL render a "Houndly Blog" section with four blog
entries, each with an image, meta text, title, excerpt, and a "Read
more" button.

#### Scenario: Blog entries

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Houndly Blog"
- **AND** it SHALL show four blog entries with title, excerpt, and a
  "Read more" button

### Requirement: Services section

The system SHALL render an "Our Services" section with six service
blocks: Dog Checkup, Dog Dermatology, For Strong Teeth, Dog First Aid,
Dog Dryer, and Expert Veterinarian.

#### Scenario: Service blocks

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services"
- **AND** it SHALL show the six service blocks, each with an icon and
  a title

### Requirement: Contact section

The system SHALL render a contact section with a "Contact Form"
(First Name, Last Name, Email, Subject, Message fields with a submit
button) and a "Contact Us" block with address, phone, and email
details.

#### Scenario: Contact form

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show the heading "Contact Form"
- **AND** it SHALL show First Name, Last Name, Email, Subject, and
  Message fields with a submit button

#### Scenario: Contact details

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show the heading "Contact Us"
- **AND** it SHALL show address, phone, and email details

#### Scenario: Submitting the contact form

- **GIVEN** the contact form is displayed
- **WHEN** the user fills the fields and submits the form
- **THEN** the form SHALL submit without a page reload and the fields
  SHALL be cleared

### Requirement: Footer

The system SHALL render a footer with an about blurb, "Quick Links",
"Follow Us" social links, a "Subscribe Newsletter" form, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "About Us" blurb, a "Quick Links" column,
  a "Follow Us" column with social links, and a "Subscribe
  Newsletter" input with a Send button
- **AND** it SHALL show a copyright line naming Houndly

#### Scenario: Subscribing to the newsletter

- **GIVEN** the newsletter form is displayed
- **WHEN** the user types an email and presses Send
- **THEN** the form SHALL submit without a page reload and the input
  SHALL be cleared

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Houndly page is built
- **WHEN** the exported HTML is inspected
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the
  contentinfo landmark
- **AND** the document title SHALL be "Houndly — Dog Care Website
  Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that
publishes this template — with a visible link to
`https://www.componentdock.com/` in the site footer (binding rule 5).
The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/houndly/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit text; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/houndly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [ ] Navigation bar — the navbar SHALL show the site name "houndly" and links to Home, About, Doctor, Pricing, Blog, Services, Contact, plus a dark-mode toggle
- [ ] Hero section — it SHALL contain a level-1 heading matching "We Love Dogs", a "Get In Touch" CTA, and a dog image
- [ ] Welcome section — it SHALL contain the heading "Welcome To Our Website" with a "Read More" button
- [ ] Highlights section — it SHALL contain the headings "Happy Pets", "Modern Equipment", and "Meet Jean Smith Our Dog Veterenarian"
- [ ] Pricing section — it SHALL contain the heading "Pricing Table" and the plans "Basic", "Premium", "Professional"
- [ ] FAQ accordion — it SHALL contain the heading "Frequently Ask Questions" with expandable questions; expanding a question reveals its answer
- [ ] Testimonials section — it SHALL contain the heading "Happy Customers" and the four authors
- [ ] Blog section — it SHALL contain the heading "Houndly Blog" with four entries and "Read more" buttons
- [ ] Services section — it SHALL contain the heading "Our Services" and the six services
- [ ] Contact section — it SHALL contain the headings "Contact Form" and "Contact Us" with labeled fields and a "Send Message" button; submitting clears the fields
- [ ] Footer — it SHALL show the "About Us" blurb, "Quick Links", "Follow Us", and a "Subscribe Newsletter" input with a Send button that clears on submit
- [ ] Page composition — the exported HTML SHALL compose banner/main/contentinfo landmarks with the title "Houndly — Dog Care Website Template"

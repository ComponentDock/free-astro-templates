# Template: Barkly (Dog Care Landing — Hero, Love & Care Rows, Trainers, Pricing, FAQ, Testimonials, Gallery, Blog, Services, Contact)

## Purpose

Barkly is a single-page dog-care landing template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Dogger" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with React islands only where the design genuinely
needs behaviour (dark-mode toggle, FAQ accordion, contact form,
newsletter form).

The original is a clean, sage-green dog-care landing: a light hero with a
dog illustration, a "Love & Care" alternating feature rows block, an
about section, a trainers row on a brand-green background, a three-tier
pricing table, an FAQ accordion, customer testimonials with green quote
cards, a photo gallery, a blog row, six service cards, a contact form,
and a dark footer. Barkly recreates that structure section-for-section
with matching layout, colors, typography, and content types (no source
assets copied).

## Design reference (replication findings)

- **Original:** "Dogger" — dog website template (source link recorded in
  TEMPLATES.md).
- **Live demo DOM analyzed:** the preview portal's rendered page (HTTP
  200; full rendered DOM + main stylesheet extracted). The TEMPLATES.md
  screenshot (`dogger-free-template.jpg`) is the visual reference; the
  design below is reconstructed from the DOM structure and CSS tokens.
- **Section order (1:1):**
  1. Sticky navbar: brand "barkly" (wordmark `bark<span>ly</span>`) +
     links Home, About, Trainers, Pricing, FAQ, Testimonials, Gallery,
     Blog, Services, Contact (hover = brand `#a2c0be`) + dark-mode toggle.
  2. Hero (`#top`): h1 "We Care For Your Dog" + subtitle "We always try
     to provide your dog the best services." + dog photo on the right.
  3. Welcome block: paw icon + h2 "Welcome to Barkly Pet Care" +
     blind-text paragraph; then 3 alternating image/text rows: "Love &
     Care", "Fearsome", "Beautiful" — each with an image, h3, paragraph,
     and a "Read More" brand button.
  4. About (`#about`): h2 "About Us" + lead paragraph + muted paragraph +
     video thumbnail image with a brand play badge.
  5. Trainers (`#trainers`, brand background): h2 "Our Trainers" +
     3 trainer cards: Jessica White, Valerie Elash, Alicia Jones.
  6. Pricing (`#pricing`): h2 "Pricing Table" + 3 brand-green columns:
     Basic $47, Premium $250, Professional $850 — each with 5 feature
     lines and a "Buy Now" button.
  7. FAQ (`#faq`): h2 "Frequently Ask Questions" + accordion (circle
     toggle, brand fill when open) with 4 questions: "Should I stop
     letting my dog sleep with me at night?", "Is it okay to dress up
     your dog?", "Why do dogs like belly rubs so much?", "Is a warm dry
     nose a sign of illness in dogs?".
  8. Testimonials (`#testimonials`, paper background): h2 "Happy
     Customers" + 4 brand-green blockquote cards (Vollkorn italic) from
     Ricky Fisher, Ken Davis, Mellisa Griffin, Robert Steward.
  9. Gallery (`#gallery`): h2 "Photo Gallery" + 6 photos.
  10. Blog (`#blog`): h2 "Barkly Blog" + 4 post cards (post-meta date
      "April 17, 2019", h3 title, excerpt, "Read more").
  11. Services (`#services`, paper background): h2 "Our Services" + 6
      service cards: Dog Checkup, Dog Dermatology, For Strong Teeth, Dog
      First Aid, Dog Dryer, Expert Veterinarian.
  12. Contact (`#contact`): h2 "Contact Form" + form (first name, last
      name, email, subject, message textarea) + "Send Message" button;
      h2 "Contact Us" + address (Melbourne St, South Birbane 4101
      Austraila), phone +(000) 123 4567 89, email info@yourdomain.com.
  13. Footer (bg `#333333`): "About Us" blurb, "Quick Links" (About Us,
      Trainers, Services, Testimonials, Contact Us), "Follow Us" social
      icons, "Subscribe Newsletter" input + Send button, copyright line
      + Component Dock credit.
- **Design tokens extracted from the reference stylesheet:**
  - Brand color: **#a2c0be** (sage green) — navbar hover, hero-adjacent
    buttons, accordion open circle, testimonial blockquote bg, trainers +
    pricing section bg, focus borders.
  - On-brand text: body `#567876`, headings `#405a58`.
  - Light section background: **#f8f9fa**.
  - Footer: **#333333** background, white headings, white/50 body.
  - Fonts: **"Open Sans"** (body + headings) via Google Fonts;
    **"Vollkorn"** serif italic for testimonial blockquotes.
  - Buttons: radius 30px pill for primary actions, radius 5-6px for form
    submit; primary brand bg → hover black.
  - Forms: height 43px inputs, radius 5px, focus border brand; contact
    form fields border transparent on paper background.
  - Section padding: `2.5em 0` mobile / `5em 0` desktop.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/barkly-<n>/<w>/<h>`); icons → inline SVG (lucide
  icon geometry: PawPrint, Play, ChevronDown, CalendarDays, Stethoscope,
  Sparkles, ShieldCheck, HeartPulse, Wind, Syringe, ArrowRight, MapPin,
  Phone, Mail) — no icon package in static markup; brand social icons →
  inline SVG; Open Sans + Vollkorn via Google Fonts in `index.astro`;
  footer credit = Component Dock (source attribution not copied).

Barkly lives in `apps/barkly`. Pages are `.astro` files (zero JS by
default). Four React islands ship because the design genuinely needs
behaviour: `ThemeToggle` (dark-mode class flip on `<html>`),
`FaqAccordion` (expand/collapse state), `ContactForm` (controlled fields
that reset on submit without navigating), and `NewsletterForm` (email
input that clears on submit). Every other section is static markup
rendered as `.astro` components mirroring the reference's section tree.
The sage/paper/night tokens and the Open Sans/Vollkorn stacks live in the
app's `@theme` (app-local tokens); the shared indigo primary scale from
`packages/ui/tokens.css` remains untouched.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "barkly",
links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Barkly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "barkly" and links to Home,
  About, Trainers, Pricing, FAQ, Testimonials, Gallery, Blog, Services,
  and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a hero with a level-1 heading, a subtitle, and a
dog image.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "We Care For Your Dog"
- **AND** it SHALL show the subtitle "We always try to provide your dog
  the best services."
- **AND** it SHALL render a dog image with an empty alt attribute

### Requirement: Welcome and feature rows

The system SHALL render a welcome block with a heading and three
alternating image/text feature rows, each with a heading, paragraph, and
a "Read More" button.

#### Scenario: Welcome content

- **GIVEN** the page is rendered
- **WHEN** the welcome section is displayed
- **THEN** it SHALL contain a heading "Welcome to Barkly Pet Care"
- **AND** it SHALL show the feature rows "Love & Care", "Fearsome", and
  "Beautiful"
- **AND** each feature row SHALL have a "Read More" button

### Requirement: About section

The system SHALL render an about section with a heading, lead paragraph,
muted paragraph, and a video thumbnail image.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "About Us"
- **AND** it SHALL show an image and the paragraphs

### Requirement: Trainers section

The system SHALL render a trainers section on the brand background with
a heading and three trainer cards, each with a photo and a name.

#### Scenario: Trainers content

- **GIVEN** the page is rendered
- **WHEN** the trainers section is displayed
- **THEN** it SHALL contain a heading "Our Trainers"
- **AND** it SHALL show the trainers "Jessica White", "Valerie Elash",
  and "Alicia Jones"

### Requirement: Pricing section

The system SHALL render a pricing section with a heading and three
pricing cards, each with a plan name, price, feature list, and a "Buy
Now" button.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Pricing Table"
- **AND** it SHALL show the plans "Basic", "Premium", and "Professional"
  with their prices
- **AND** each plan SHALL have a "Buy Now" button

### Requirement: FAQ accordion

The system SHALL render an FAQ section with a heading and an accordion of
questions; opening one question reveals its answer.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Ask Questions"
- **AND** it SHALL list the four dog-care questions

#### Scenario: Accordion expand and collapse

- **GIVEN** the FAQ accordion is displayed
- **WHEN** the user activates a question
- **THEN** its answer SHALL become visible and the toggle SHALL reflect
  the open state
- **AND** activating the same question again SHALL hide the answer

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and four
quote cards, each with a quote and an author name.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Happy Customers"
- **AND** it SHALL show quotes attributed to "Ricky Fisher", "Ken
  Davis", "Mellisa Griffin", and "Robert Steward"

### Requirement: Gallery section

The system SHALL render a gallery section with a heading and six photos.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL contain a heading "Photo Gallery"
- **AND** it SHALL render six images

### Requirement: Blog section

The system SHALL render a blog section with a heading and four post
cards, each with a date, title, excerpt, and a "Read more" button.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Barkly Blog"
- **AND** it SHALL show the post "5 Things You Need To Know About Dog
  Massage" with a "Read more" button

### Requirement: Services section

The system SHALL render a services section with a heading and six
service cards, each with an icon, a title, and a short description.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Our Services"
- **AND** it SHALL show the services "Dog Checkup", "Dog Dermatology",
  "For Strong Teeth", "Dog First Aid", "Dog Dryer", and "Expert
  Veterinarian"

### Requirement: Contact section

The system SHALL render a contact section with a heading, a working form
(first name, last name, email, subject, message, submit), and contact
details.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain the headings "Contact Form" and "Contact Us"
- **AND** it SHALL render labeled fields for first name, last name,
  email, subject, and message
- **AND** it SHALL show a "Send Message" submit button and contact
  details (address, phone, email)

#### Scenario: Submitting the contact form

- **GIVEN** the contact form is displayed
- **WHEN** the user fills the fields and submits the form
- **THEN** the form SHALL submit without a page reload and the fields
  SHALL be cleared

### Requirement: Footer

The system SHALL render a footer with an about blurb, quick links,
social icons, a newsletter subscribe input with a Send button, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "About Us" blurb, a "Quick Links" column, a
  "Follow Us" column with social links, and a "Subscribe Newsletter"
  input with a Send button
- **AND** it SHALL show a copyright line

#### Scenario: Subscribing to the newsletter

- **GIVEN** the newsletter form is displayed
- **WHEN** the user types an email and presses Send
- **THEN** the form SHALL submit without a page reload and the input
  SHALL be cleared

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Barkly page is built
- **WHEN** the exported HTML is inspected
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Barkly — Dog Care Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (binding rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/barkly/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/barkly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [ ] Navigation bar — the navbar SHALL show the site name "barkly" and links to Home, About, Trainers, Pricing, FAQ, Testimonials, Gallery, Blog, Services, Contact, plus a dark-mode toggle
- [ ] Hero section — it SHALL contain a level-1 heading "We Care For Your Dog"
- [ ] Welcome and feature rows — it SHALL contain a heading "Welcome to Barkly Pet Care" and the rows "Love & Care", "Fearsome", "Beautiful"
- [ ] About section — it SHALL contain a heading "About Us"
- [ ] Trainers section — it SHALL contain a heading "Our Trainers" and the trainers "Jessica White", "Valerie Elash", "Alicia Jones"
- [ ] Pricing section — it SHALL contain a heading "Pricing Table" and the plans "Basic", "Premium", "Professional"
- [ ] FAQ accordion — it SHALL contain a heading "Frequently Ask Questions" and the four questions; expanding a question reveals its answer
- [ ] Testimonials section — it SHALL contain a heading "Happy Customers" and the four authors
- [ ] Gallery section — it SHALL contain a heading "Photo Gallery" and six images
- [ ] Blog section — it SHALL contain a heading "Barkly Blog" and the post "5 Things You Need To Know About Dog Massage" with a "Read more" button
- [ ] Services section — it SHALL contain a heading "Our Services" and the six services
- [ ] Contact section — it SHALL contain the headings "Contact Form" and "Contact Us" with labeled fields and a "Send Message" button; submitting clears the fields
- [ ] Footer — it SHALL show the "About Us" blurb, a "Quick Links" column, a "Follow Us" column, and a "Subscribe Newsletter" input with a Send button that clears on submit
- [ ] Page composition — the exported HTML SHALL compose banner/main/contentinfo landmarks with the title "Barkly — Dog Care Template"

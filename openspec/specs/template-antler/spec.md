# Template: Antler (Blog Template)

## Purpose

Antler is a single-page personal-blog website template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib free "Moose" website template design
(source: https://colorlib.com/wp/template/moose/), built under a DIFFERENT
name (Antler — a moose's antler, evoking the source's animal namesake, per
the monorepo naming mandate), with the monorepo stack: Astro (static output)

- Tailwind CSS 4 + TypeScript, with two React islands for the mobile navbar
  menu and the newsletter form.

## Design reference (replication findings)

- **Original:** ColorLib "Moose" — a minimalist personal blog / digital-news
  theme: a subtle white navbar (lowercase wordmark left, Home / Articles /
  About / Contact right), a white hero dominated by a HUGE 16vw wordmark
  (with a mid-word span rendered as a hollow outline), a two-line intro
  (headline left, small author card right), then 6 full-width alternating
  blog rows (image left / text right on white, image right / text left on a
  dark `#313b44` band), a centered "View all articles" link, a light-gray
  newsletter band, a dark 3-column footer, and a black copyright bar.
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/antler` (app source + `src/index.css` tokens),
  ported section-for-section. **Secondary reference:** the live preview
  `https://preview.colorlib.com/theme/moose/` and the TEMPLATES.md
  screenshot (`moose-colorlib-template.jpg`). The demo brands itself
  "Moose"; the recreation keeps the assigned name **Antler**.
- **Visual design (from the reference port + the source stylesheet):**
  clean, minimalist personal blog on white. Navbar sits over the hero
  (transparent bg on desktop: black wordmark, nav links #000 weight 500
  with hairline `border-left` separators, active item **#588da8**, hover
  **#313b44**; on mobile the navbar flips to a solid black bg with white
  links + "Menu" burger). Hero (white): giant wordmark "A<span>nt</span>ler"
  — font-size **16vw**, weight 900, color #313b44, with the mid-word "nt"
  span hollowed (`color: transparent` + 1px `-webkit-text-stroke:
#313b44`); below it an 8/4 grid: h2 intro headline (weight 300) + 18px
  intro paragraph on the left, author card on the right (70px circular
  photo, name h3 18px bold #313b44, short bio 16px). Blog list: **6
  full-width alternating rows** — white rows with the image on the LEFT,
  dark rows (background #313b44, muted text rgba(255,255,255,.5), white
  title + author name) with the image on the RIGHT (`md:order-last`); each
  row: cover image column + text block (`px-4 py-10 md:px-10`) with
  `p.meta` (12px uppercase weight 500, links #588da8, calendar / user /
  comment icons + "Sept. 27, 2020", "Admin"-style author, "3"), h2 title
  (45px weight 800, #313b44, white on dark rows), author row: 60px circular
  avatar + name (16px bold) + uppercase role (12px ls 1px **#588da8**).
  After the rows: centered "View all articles" link (24px weight 500) +
  chevron-right icon. Newsletter band (`bg-soft`, centered): h2 "Subscribe
  to our Newsletter", fused form: email input (50px, border 1px #313b44,
  radius 5px 0 0 5px, text #588da8, focus border #588da8) + "Subscribe"
  button (bg **#313b44**, white, radius 0 5px 5px 0) as one rounded unit.
  Footer (bg **#141b25**, white text): 3 columns — logo "Antler" + blurb +
  3 social circles (40×40, bg **#588da8**, white twitter/facebook/instagram
  glyphs); "Info" links (Blog, Career, Team, Team) each with a chevron-right;
  "Have a Questions?" contact list (map-marker address, phone, email). Black
  copyright bar: "Copyright © {year} All rights reserved | This template is
  made with ♥ by Antler" — recreation keeps the wording, the credit names
  Antler, and the Component Dock credit line sits below (chrome, not source
  copy).
- **Design tokens (from the React reference `src/index.css`, which measured
  them from the original stylesheet):** accent slate blue **`#588da8`**
  (meta links, active nav item, role text, footer social circle bg,
  subscribe input text + focus border), ink dark slate **`#313b44`** (hero
  wordmark, blog titles, dark article rows, Subscribe button, nav hover),
  footer bg **`#141b25`**, copyright bar / mobile navbar **`#000`**, light
  band **`#f8f9fa`**, plus a full primary scale (50 `#eef1f3` … 900
  `#121619`, 600 `#313b44`, 700 `#262d34`) so the shared Button renders
  the ink Subscribe button; font **Poppins** (Google Fonts, 200–900), body
  white, text `#212529`, line-height 1.7.
- **Recreation decisions (carried over from the React reference):** photos →
  seeded picsum placeholders (`picsum.photos/seed/antler-<n>/<w>/<h>` — the
  hero avatar, 6 blog covers `antler-1/2/3/5/6/7` (the source skips "4"),
  and 4 author avatars `antler-a1..a4`, 11 unique seeds / 13 `<img>` tags);
  icons → lucide-react geometry rendered inside the Navbar island
  (Menu) and inlined as SVG in the static bands (Calendar, User,
  MessageCircle, ChevronRight ×5, MapPin, Phone, Mail, Heart), plus 3 inline
  SVG brand glyphs (`viewBox="0 0 24 24"`, `fill="currentColor"`); fonts
  via Google Fonts `<link>`; no assets copied; no carousel (the source's
  jQuery/Bootstrap/Owl stack is dropped — static page).
- **Astro interactivity policy (this repo):** everything ships as static
  `.astro` markup except **exactly TWO React islands, both `client:load`:
  `Navbar`** (the "Menu" burger + mobile link list need live state) and
  **`Newsletter`** (email validation → `role="alert"` / `role="status"`
  swap — a validation demo). Hero, BlogList and Footer are static `.astro`
  with zero JS; BrandIcon is a static `.astro` twin (no island uses it).
- **Anchor normalization (documented deviation):** the reference's links
  target `#`; the port targets the wrapper `id="top"` everywhere — 0
  `href="#"`, 0 `href="/"`, 0 dead targets (volt/tome precedent).
- **Coverage rule (Astro-specific):** `.astro` files cannot be instrumented
  by the coverage provider — they are verified instead by `npx astro check`
  (clean) and by `src/build-output.test.ts`, which asserts the exported
  HTML carries the required sections, the exact island profile and the
  Component Dock footer link.

## Requirements

### Requirement: Navbar

The system SHALL render a navbar with the site wordmark on the left and
Home / Articles / About / Contact links on the right, as a React island
with a working mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Antler page is rendered
- **WHEN** the navbar is displayed
- **THEN** it SHALL show the lowercase site name "antler" as the brand on
  the left
- **AND** it SHALL show links Home, Articles, About, and Contact on the
  right, with Home active
- **AND** the nav links SHALL be dark (#000), weight 500, with hairline
  left separators between them
- **AND** the active link SHALL be the brand slate blue #588da8

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered on a narrow viewport
- **WHEN** the user presses the "Menu" burger
- **THEN** the mobile link list SHALL expand with `aria-expanded="true"`
  over a solid black navbar with white links
- **AND** pressing the burger again or choosing a link SHALL close it

### Requirement: Hero with giant wordmark and author card

The system SHALL render a white hero with a huge outlined-part wordmark, an
intro headline + paragraph, and a small author card.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show the wordmark "Antler" at very large size (16vw,
  weight 900, color #313b44) centered as the page's h1
- **AND** the mid-word two-letter span "nt" of the wordmark SHALL be hollow
  (transparent fill with a 1px #313b44 text stroke)
- **AND** below the wordmark an intro headline (light weight) and an 18px
  intro paragraph SHALL be shown on the left
- **AND** a small author card SHALL be shown on the right with a circular
  photo, the author name (18px bold #313b44), and a short bio

### Requirement: Alternating blog list

The system SHALL render six full-width blog rows alternating between a
white variant (image left) and a dark `#313b44` variant (image right).

#### Scenario: Blog rows content

- **GIVEN** the page is rendered
- **WHEN** the blog list section is displayed
- **THEN** it SHALL show six blog rows, each split into a cover image
  column and a text column
- **AND** the rows SHALL alternate: white rows with the image on the LEFT,
  dark rows (background #313b44) with the image on the RIGHT
- **AND** each row SHALL show meta (date, author, comment count in 12px
  uppercase, slate blue #588da8), a large 45px/800 title, and an author
  block (circular avatar, name, uppercase role in #588da8)
- **AND** on dark rows the title and author name SHALL be white
- **AND** after the rows a centered "View all articles" link (24px weight 500) with a chevron-right icon SHALL be shown

### Requirement: Newsletter band

The system SHALL render a light-gray newsletter band with a heading and a
subscribe form (email input + Subscribe button fused into one rounded unit),
as a React island with working validation.

#### Scenario: Newsletter content

- **GIVEN** the page is rendered
- **WHEN** the newsletter section is displayed
- **THEN** it SHALL show the centered heading "Subscribe to our Newsletter"
  on a light-gray background
- **AND** it SHALL show an email input (50px, 1px #313b44 border, left-
  rounded 5px, slate-blue text) and a "Subscribe" button (background
  #313b44, white text, right-rounded 5px) side by side as one unit
- **AND** submitting an invalid email SHALL show a per-field error and
  block submission
- **AND** submitting a valid email SHALL show a success message and clear
  the input

### Requirement: Footer

The system SHALL render a dark 3-column footer (about + socials, Info
links, contact block) and a black copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** the footer SHALL have a dark background #141b25 with white text
- **AND** the first column SHALL show the logo, a blurb, and three circular
  social links (slate blue #588da8 background) for twitter, facebook, and
  instagram
- **AND** the second column SHALL show the heading "Info" with links Blog,
  Career, Team, and Team, each with a chevron-right icon
- **AND** the third column SHALL show "Have a Questions?" with an address,
  a phone number, and an email
- **AND** below the footer a black bar SHALL show "Copyright © {year} All
  rights reserved | This template is made with ♥ by Antler"

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Antler app is built and served from `dist/`
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar, hero, blog list, newsletter
  band, footer, and copyright bar in the expected order
- **AND** the document title SHALL be "Antler — Blog Template"
- **AND** the export SHALL ship exactly two `client="load"` islands
  (Navbar, Newsletter) with collapsed SSR state

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (README binding rule). The credit is chrome, not source content:
it SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/antler/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/antler/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npx openspec validate --specs` passes for this spec
- [ ] Full gate (`npm run gate`) passes: `astro check` clean + `eslint .`
      0 errors + `npm run build` + `npx vitest run` all pass with 100%
      coverage thresholds met
- [ ] Section order matches the reference 1:1 (navbar, hero wordmark +
      intro + author card, 6 alternating blog rows + view-all link,
      newsletter, footer, copyright bar)
- [ ] Design tokens in `@theme`: accent `#588da8`, ink `#313b44`, footer bg
      `#141b25`, soft `#f8f9fa`, black `#000`, full primary scale
- [ ] Font: Poppins (weights 200–900) via Google Fonts `<link>`
- [ ] Navbar island: transparent over hero on desktop (black text, hairline
      link separators, active #588da8); black bg + white links + "Menu"
      burger with aria-expanded on mobile
- [ ] Hero: wordmark "Antler" 16vw/900/#313b44 with a hollow mid-word
      "nt" span (1px stroke), light-weight intro headline + 18px
      paragraph left, 70px circular avatar author card right
- [ ] Blog list: 6 alternating rows (white/image-left, #313b44/image-right),
      meta (12px uppercase #588da8), 45px/800 titles (white on dark rows),
      author block with circular avatar + name + uppercase #588da8 role;
      centered 24px "View all articles" + chevron-right
- [ ] Newsletter island: bg-soft band, "Subscribe to our Newsletter", fused
      input (radius 5px 0 0 5px, border #313b44) + Subscribe button (bg
      #313b44, radius 0 5px 5px 0), validated with error + success states
- [ ] Footer: #141b25, logo + blurb + 3 circular #588da8 social links,
      "Info" links with chevron-right, "Have a Questions?" contact block
- [ ] Copyright bar: black, centered "Copyright © {year} All rights
      reserved | This template is made with ♥ by Antler"
- [ ] Placeholder images seeded (`picsum.photos/seed/antler-<n>/<w>/<h>`);
      no copied assets
- [ ] `build-output.test.ts` asserts the export: title, section order,
      2 islands collapsed, 13 images / 11 unique seeds, `#top` anchors,
      and the Component Dock footer link
- [ ] `TEMPLATES.md` updated by the implementer (`[~]` → `[x]` on line 276
      "Moose")
- [ ] README status counts regenerated after bookkeeping
- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit

# Ktisma Capital Group — website reference

Written for whoever edits this site next, including Claude in a future session. It describes how
the site is put together so a change can be made without re-reading every file.

Plain HTML, CSS and JavaScript. No build step, no dependencies, no framework. Every page is a
standalone `.html` file at the top level that links the same stylesheet.

---

## 1. Pages

| File | Nav label | What it is |
| --- | --- | --- |
| `index.html` | Overview | Home page. Hero with two buttons, return profile, sponsor stats, the six icons, FAQ |
| `about.html` | About us | The firm, the two partners (K and M), how we work, what we look for |
| `investments.html` | Investments | Portfolio stats, six property cards with target IRR and submarket, how a market is chosen |
| `syndication.html` | Syndication | What a syndication is, the eight-step deal lifecycle, the waterfall, risk questions |
| `contact.html` | Contact | Email / phone / office cards, what happens after you reach out, who can invest |

**There is no form and no JavaScript-driven widget anywhere.** Every page ends with a navy `.cta`
band, and all of them point at `contact.html` (except the Contact page's own band, which points at
`investments.html`). A qualification quiz and lead form used to sit in the home page hero; it was
removed, along with `js/config.js` and `js/quiz.js`. Recover it from git history if it is ever
wanted back: `git show 0d70c17:js/quiz.js`.

### Navigation

The nav lives in the `.topbar` of each page's `<header>`, and is repeated as `.foot-nav` in the
footer. **It is duplicated in all five files** — there is no include mechanism. Adding or renaming a
page means editing the `<ul class="nav">` and `<ul class="foot-nav">` blocks in every page.

Mark the current page with `aria-current="page"` on its own link. That attribute is what draws the
gold underline; there is no separate "active" class.

---

## 2. Brand tokens

All styling is in `css/styles.css`, in numbered sections listed at the top of the file. Colors and
fonts are tokens in the `:root` block. Change them there, never inline.

### Colors

| Token | Value | Used for |
| --- | --- | --- |
| `--navy` | `#0E1F3B` | Text, hero background, primary buttons, CTA band |
| `--navy-deep` | `#08162B` | Footer background |
| `--gold` | `#B08A4A` | Accents, stat rules, card top edge, progress bar, step numbers |
| `--gold-light` | `#C9A55F` | Gold on navy backgrounds, nav underline |
| `--gold-deep` | `#9C7A3C` | Focus outlines on light backgrounds |
| `--gold-ink` | `#7A5C2B` | Small gold text on light backgrounds, FAQ markers, pills |
| `--ivory` | `#F7F3E9` | Page background |
| `--card` | `#ffffff` | Card and panel background |
| `--muted` | `#5B6273` | Secondary text |
| `--line` | `#D9D2C3` | Hairlines and borders |
| `--error` | `#B3261E` | Form errors |

`#C9CFDB` is the muted text color on navy (hero `.sub`, nav links, CTA lead). `#AEB6C6` and
`#D8DCE6` are the footer body and footer link colors. These are literals, not tokens.

### Fonts

Both load from Google Fonts in each page's `<head>`.

- **Cormorant Garamond** (`--serif`): `h1`, CTA headings, step numbers.
- **Hanken Grotesk** (`--sans`): `h2`, `h3`, figures, body text, buttons, everything else.

### Focus

`:focus-visible` draws a 3px outline in `--focus`, which defaults to `--gold-deep` and is
redefined to `--gold-light` inside `.topbar`, `footer` and `.cta` so it stays visible on navy.
Keep that pattern for any new dark section.

---

## 3. Layout

- Content width: `.wrap`, max `70rem`, with `1.25rem` side padding.
- Mobile first. Base styles are the phone layout; every `@media` is `min-width` except one
  narrow-phone nav tweak at `max-width: 26rem`.
- Breakpoints in use: `30rem` (form fields side by side), `40rem` (stats and icons in three
  columns), `44rem` (contact cards in three), `46rem` (property cards in two), `48rem` (two-column
  grid, partner bios), `52rem` (steps in two columns), `60rem` (home hero in two columns), `64rem`
  (six icons in one row), `70rem` (property cards in three).

---

## 4. Components

| Class | What it is |
| --- | --- |
| `.wrap` | Centered content column |
| `.nav` / `.foot-nav` | Header and footer navigation lists |
| `.hero` | Navy header block. Add `.hero--page` for the shorter inner-page version |
| `.page-head` | Eyebrow + `h1` + `.sub` inside an inner-page hero |
| `.eyebrow` | Small uppercase gold label above an `h1` |
| `.courses` | The decorative bands under every hero |
| `.panel` | Same treatment as `.card` but for content: used by properties, partners, contact |
| `.btn` | Primary button: navy, turns gold on hover |
| `.btn--gold` | Gold fill, for a button on navy (hero and CTA band) |
| `.btn--ghost` | Outlined, the quieter second action on navy |
| `.hero-actions` | The button row in the home page hero |
| `.stats` / `.stat` | A row of large figures with labels, each with a gold left rule |
| `.caps` | The six-icon row in "What we do" |
| `.prose` | A 42rem text column with paragraph spacing |
| `.block-head` | Section `h2` + `.lead` wrapper |
| `.grid-2` | Two equal columns from `48rem` up |
| `.props` / `.prop` | Property card grid. Each `.prop` is also a `.panel` |
| `.prop-figs` | The three-figure `dl` inside a property card (IRR, multiple, hold) |
| `.pill` | Small uppercase status chip (Realized, Under construction, …) |
| `.people` / `.person` | Partner bios, two across |
| `.portrait` | Navy 4:3 box holding the monogram as a photo placeholder |
| `.role` | Small uppercase gold job title |
| `.facts` | Gold-ruled list of credentials in a bio |
| `.contact-grid` / `.contact-card` | The three ways to reach us |
| `.steps` | Numbered process list. Numbers come from a CSS counter — do not type them |
| `.note` | Gold-ruled grey box for disclaimers and editor instructions |
| `.cta` | Navy closing band with a gold button |
| `details` / `summary` | An FAQ item (plus/minus marker) |

### Motion

One animation: the bands under the hero rise into place on load. Switched off under
`prefers-reduced-motion: reduce`, which also disables transitions and smooth scrolling.

---

## 5. Adding a page

1. Copy `contact.html` — it is the simplest inner page.
2. Change `<title>`, `<meta name="description">`, the commented `og:title`, the `.eyebrow`, the
   `h1` and the `.sub`.
3. Add the page to `<ul class="nav">` and `<ul class="foot-nav">` in **all** pages, and move
   `aria-current="page"` to the right link on each.
4. Build the body from `section.block > .wrap > .block-head` plus the components above. Consecutive
   `section.block` siblings get a hairline between them automatically.
5. End with the `.cta` band.
6. Keep `<script src="js/site.js"></script>` before `</body>` so the footer year fills in.

`js/site.js` is the only script, and every page loads it. Nothing on the site depends on
JavaScript to render.

---

## 6. JavaScript

| File | Loaded on | What it does |
| --- | --- | --- |
| `js/site.js` | every page | Fills `#year` in the footer. Nothing else |

The navigation needs no JavaScript — it wraps onto a second line on narrow screens rather than
collapsing into a menu button.

Section 6 of the stylesheet still carries form styling (`form`, `label`, `input`, `.field-error`,
`.consent`) even though no page has a form, because `.btn` lives there and a contact form added
later will be styled on arrival. Section 5 was the quiz card and is gone; the sections after it keep
their original numbers.

---

## 7. Brand assets

| Folder | Contents | Notes |
| --- | --- | --- |
| `assets/logo/` | `ktisma-logo-on-dark.svg`, `ktisma-logo-on-light.svg`, `ktisma-monogram-on-dark.svg` | Use the on-dark file on navy, on-light on ivory or white. Header and footer use on-dark. The monogram is the portrait placeholder on `about.html` |
| `assets/icons/` | Six sub-brand icons (SVG), each in color and `-reversed` | Color versions are used on the page; reversed are for dark backgrounds |
| `assets/favicon/` | `favicon.ico`, `favicon.svg`, PNG sizes, Apple and Android icons, `site.webmanifest` | Linked from the `<head>` of every page |
| `assets/social/` | `og-image-1200x630.png` | Shown when the site is shared. Switched off until you add your domain — see section 9 |

The full brand kit (logo variants, business cards, color palette, print files) is in
`ktisma-brand-kit/`.

**Logo rules.** Keep clear space of about a fifth of the logo's height around it, and do not show
the full logo smaller than about 180px wide. Header logo height is set in `.logo`.

---

## 8. Files

```
index.html            Home: hero, return profile, sponsor, icons, FAQ
about.html            About us: the firm, the partners, how we work
investments.html      Investments: portfolio stats, property cards, market criteria
syndication.html      Syndication: what it is, how a deal works, the waterfall
contact.html          Contact: email, phone, office, what happens next
README.md             Running locally and deploying
WEBSITE.md            This document
css/styles.css        All styling; brand tokens in the :root block at the top
js/site.js            Footer year (all pages; the only script on the site)
assets/logo/          Logo and monogram (SVG)
assets/icons/         The six sub-brand icons (SVG)
assets/favicon/       Favicons, app icons and the web manifest
assets/social/        Social sharing image
ktisma-brand-kit/     Full brand kit: print files, business cards, palette
```

---

## 9. Before launch

Everything in `[square brackets]` is a placeholder that must be replaced. The brackets are
deliberate so nothing fake ships by accident.

| Where | What to replace |
| --- | --- |
| `index.html` | Headline market and IRR, the hero sub-heading, return profile figures, sponsor track record, FAQ answers, footer disclaimer |
| `about.html` | Both partners' names, biographies and credentials; firm stats; the monogram placeholders in `.portrait` (a 4:3 crop fits) |
| `investments.html` | Property names, submarkets, unit counts, dates and every return figure |
| `syndication.html` | Preferred return, profit split, sponsor co-investment, fees, capital-call and tax answers |
| `contact.html` | Email, phone and address, plus the matching `mailto:` and `tel:` links |
| all pages | Footer legal disclaimer, Terms and Privacy links |
| each `<head>` | The commented social-sharing block: replace `YOUR-DOMAIN` and remove the comment markers |

**Compliance.** `investments.html` shows prior performance next to a live offering, and
`syndication.html` describes the economics of a deal. Have securities counsel review both pages,
and the footer disclaimer, before the site goes live. Only publish figures you can document.

---

## 10. Running and deploying

Open `index.html` in a browser, or from this folder run `python -m http.server 8000` and visit
<http://localhost:8000>.

Deploys on Cloudflare Pages with framework preset **None**, an empty build command and an empty
output directory. See `README.md`.

---

## 11. Conventions

- No build step, no dependencies, no framework. Keep it that way.
- Tokens over literals. New colors go in `:root`.
- New CSS goes in a new numbered section at the end of `styles.css`, and the section is added to
  the contents list at the top of the file. Existing sections are not renumbered.
- Mobile first, `min-width` media queries.
- Semantic HTML: real `<nav>`, `<section>`, `<article>`, `<dl>` and heading order. Decorative
  images get `alt=""`, decorative blocks get `aria-hidden="true"`.
- One `h1` per page, in `.page-head`.
- Inline `style` attributes are used in exactly two places as spacing one-offs. Do not add more.

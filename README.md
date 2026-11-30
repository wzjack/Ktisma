# Ktisma Capital Group website

A simple static site: plain HTML, CSS and JavaScript. No build step and no dependencies.

## What is where

```
index.html          Home page: hero, return profile, sponsor track record, what we do, FAQ
about.html          About us: the firm, the two partners, how we work
investments.html    Investments: portfolio figures and the property cards
syndication.html    Syndication: what it is, how a deal works, how profits are split
contact.html        Contact: email, phone, office, what happens next
WEBSITE.md          How the site is built: brand tokens, components, how to add a page
css/styles.css      All the styling. Brand colors and fonts are at the top (the :root block)
js/site.js          Small things every page needs (the footer year)
assets/
  logo/             Logo files (SVG): on-dark, on-light and the monogram
  icons/            The six sub-brand icons (SVG), in color and reversed for dark backgrounds
  favicon/          Favicons, app icons and site.webmanifest
  social/           Image shown when the site is shared (1200 x 630)
```

There is no form anywhere on the site: every page funnels to the Contact page, where the email
address and phone number are. Navigation is written out in every page, so adding or renaming a page
means editing the `nav` and `foot-nav` lists in all five files. `WEBSITE.md` has the details.

## Run it on your computer

Open `index.html` in a browser. Links between pages work from the file system too. Or, from this folder, run `python3 -m http.server 8000` and visit http://localhost:8000

## Deploy on Cloudflare Pages

1. Put these files in your Git repo with `index.html` at the top level of the repo.
2. In Cloudflare, go to Workers & Pages, then Create, then Pages, then Connect to Git, and pick the repo.
3. Build settings: Framework preset **None**, Build command **empty**, Build output directory **empty**.
4. Save and Deploy. After that, every push to the main branch updates the live site.

## Common changes

| To change | Edit |
| --- | --- |
| Headline, hero buttons, FAQ, footer disclaimer | `index.html` |
| Partner names and biographies | `about.html` |
| Properties, submarkets and return figures | `investments.html` |
| Deal terms: preferred return, profit split, fees | `syndication.html` |
| Email, phone and office address | `contact.html` |
| Navigation links | the `nav` and `foot-nav` lists in all five `.html` files |
| Brand colors and fonts | `:root` block at the top of `css/styles.css` |
| Logo and icons | the files in `assets/` (keep the file names, or update the paths in `index.html`) |
| Social sharing image | in the `<head>` of each page, turn on the commented "Social sharing" block and replace YOUR-DOMAIN |

## Brand

Navy `#0E1F3B`, Gold `#B08A4A`, Light gold `#C9A55F` (gold on navy), Ivory `#F7F3E9`.
Fonts: Cormorant Garamond for the page headlines, Hanken Grotesk for everything else. Both load from Google Fonts.

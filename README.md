# RedDent — Static Site (cloned from Framer)

A pixel-faithful, dependency-free static clone of the RedDent Framer project
(https://modern-size-547651.framer.app), built with hand-written HTML/CSS/JS.

## Structure

```
index.html              Home
about/ contact/ 404.html
service/                Listing + 7 service detail pages
doctors/                "Our Doctor" page + Dr. Habib Ur Rehman's profile
blog/                   Listing + 9 blog post pages
assets/                 All images, SVGs, and videos (downloaded from the Framer project)
css/site.css            Design tokens, typography presets, nav, footer, buttons, animations
css/pages.css           Home page + shared section components
css/inner.css           Inner pages (about, contact, listings, details)
js/site.js              Scroll animations, mobile drawer, dropdown, tabs, lightbox, load-more
data/                   CMS content exported from Framer (services, doctors, blog)
build/ + build.mjs      Static site generator (templates per page)
serve.mjs               Local dev server
screenshot.mjs          Full-page screenshot helper (Puppeteer)
```

## Usage

```bash
node serve.mjs          # serve at http://localhost:3000
node build.mjs          # regenerate all 24 HTML pages from data/ + build/ templates
node screenshot.mjs http://localhost:3000 [label] [width]
```

To edit content (e.g. a blog post), change the JSON in `data/` or the templates
in `build/pages/` and re-run `node build.mjs`.

## Design system

- Breakpoints: desktop ≥1360px, tablet 810–1359.98px, phone ≤809.98px
- Colors: primary `rgb(13,27,21)`, accent lime `rgb(209,252,113)`, light bg `rgb(245,244,247)`
- Type: Bricolage Grotesque (headings, 500) + Inter (body) via Google Fonts
- All tokens are CSS custom properties in `css/site.css`

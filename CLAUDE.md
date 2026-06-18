# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

DETSARK is a static single-page fashion e-commerce website for a Sri Lankan clothing brand ("Determine. Stark."). It is a pure HTML/CSS/JS project — no build tool, no package manager, no framework.

## Running the Site

Open `index.html` directly in a browser, or serve it with any static file server:

```bash
# Python
python -m http.server 8080

# Node (npx)
npx serve .
```

There are no build, lint, or test commands — the project has no `package.json`.

## Architecture

Three files, no dependencies beyond CDN-loaded assets:

| File | Role |
|------|------|
| `index.html` | Full page markup — all sections are inline (preloader, nav, hero, collections, products, promo, about, testimonials, newsletter, contact, footer, cart sidebar) |
| `styles.css` | All styling — CSS custom properties on `:root` define the design tokens (colours, fonts, transitions) |
| `script.js` | All interactivity — vanilla JS, `'use strict'`, no modules |

### CSS design tokens (`styles.css:4-24`)
Gold (`--gold`, `--gold2`, `--accent`) and near-black (`--black`, `--dark`, `--dark2`) are the brand palette. `--font-head` is Playfair Display (serif); `--font-body` is Inter (sans-serif). `--radius` is `0px` — the brand uses sharp, square corners throughout.

### JS architecture (`script.js`)
State lives in a single `cartState = { items: [] }` object (in-memory only, no localStorage persistence). Key subsystems:

- **Preloader** — removed via `classList.add('hidden')` after 2 900 ms on `window.load`
- **Hero slider** — manual `goToSlide(index)` with `setInterval` auto-advance (5 500 ms); `resetAutoSlide()` called on any manual interaction
- **Product filter** — `data-category` attribute on each `.product-card` holds space-separated category tokens; filter buttons toggle `.hidden` class
- **Cart** — `addToCart / adjustQty / removeItem / renderCart` pattern; `renderCart` rebuilds the DOM from `cartState` on every mutation
- **Scroll animations** — `IntersectionObserver` adds `.visible` to `.fade-up` elements with a staggered 60 ms delay per entry
- **Active nav** — second `IntersectionObserver` on `section[id]` elements syncs the `.active` class on nav links

### Product data
Products live entirely in HTML markup (`index.html:203-368`). Each `.quick-add` button carries `data-id`, `data-name`, and `data-price` attributes that `script.js` reads to populate the cart. To add a product, add a `.product-card` block with the appropriate `data-category` value(s).

## External Dependencies (CDN)
- Google Fonts: Playfair Display + Inter
- Font Awesome 6.5.0 (icons)
- Unsplash (product/hero images — hardcoded URLs)
- randomuser.me (testimonial avatar images)

No payment processing or backend is wired up; the checkout button and contact/newsletter forms are UI-only.

## Git Workflow

After completing any meaningful piece of work, commit and push to GitHub so no progress is ever lost.

**Commit style:**
- Use the imperative mood: `Add`, `Fix`, `Update`, `Remove` — not `Added` or `Adds`
- Keep the subject line under 72 characters
- Scope the message to what actually changed (e.g. `Add Command Leather Bag product card` not `update html`)

**Each session should:**
1. Stage only the files changed for that task (`git add <file>` — not `git add .` blindly)
2. Write a clear, specific commit message
3. Push immediately: `git push origin main`

This ensures the GitHub remote always reflects the current state of the site.

# Mustafa Hamed — Portfolio Website

A high-end, single-page portfolio site with enterprise-grade animations, custom cursor, smooth scrolling, and animated project visuals. Pure HTML/CSS/JS — no build step required.

## Stack

- **HTML / CSS / Vanilla JS** — zero build, deploy anywhere static
- **Tailwind CSS** (CDN) — utility classes
- **GSAP + ScrollTrigger** — scroll-driven animations, splits, counters
- **Lenis** — buttery smooth scrolling
- **Custom Canvas** — particle network background
- **Google Fonts** — Inter, Space Grotesk, JetBrains Mono

## File structure

```
.
├── index.html      # Page markup & section structure
├── styles.css      # All styling (custom properties, layout, animations)
├── script.js       # Loader, cursor, GSAP timelines, particles, Lenis
└── README.md       # This file
```

## Run locally

Just open `index.html` in your browser. Or, for proper local dev:

```bash
# Any of these work:
npx serve .
python3 -m http.server 8080
# then visit http://localhost:8080
```

## Deploy

This is a static site. You can host it on:

### GitHub Pages (auto-deploy via Actions)

A workflow at `.github/workflows/deploy-pages.yml` builds and publishes the site on every push to `main`.

**One-time setup:**

1. Go to **Settings → Pages** in this repo.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or re-run the latest workflow). The site will be live at:
   `https://gozetaph0deco.github.io/hamed-website/`

After the first run, every commit to `main` triggers a fresh deploy automatically.

### Other hosts

- **Vercel** — `vercel deploy`
- **Netlify** — drag-and-drop the folder
- **Cloudflare Pages** — connect the repo

## What to edit

All copy lives in `index.html`. Search for these landmarks to update:

| Section          | Where to edit                                      |
| ---------------- | -------------------------------------------------- |
| Name / title     | Top of hero (`<h1 class="hero-title">`)            |
| Tagline / bio    | `.hero-sub` and `#about` paragraphs                |
| Stats            | `.hero-stats` (and `data-count` values)            |
| Skills / stack   | `#expertise` (the 6 cards)                         |
| Projects         | `#work` — six `<article class="project">` blocks   |
| Experience       | `#experience` — `<div class="timeline-item">` rows |
| Email & socials  | `#contact` section                                 |
| Footer           | `<footer class="footer">`                          |

### Example projects (placeholders — replace with real work)

The 6 projects currently shown are illustrative examples (Neuralflow, Cryptovision, Meditrack, Cloudforge, Edusphere, Financeai). Each has:

- A meta line (year, role, industry)
- Title + 2-line description
- Tech stack pills
- Three quantified results

Swap the text, then optionally tweak the visual class on each `.project-visual` block.

### Branding

Colors live as CSS variables at the top of `styles.css`:

```css
--accent:    #7c5cff;  /* primary purple */
--accent-2:  #00e6c3;  /* mint */
--accent-3:  #ff7a59;  /* warm */
--grad: linear-gradient(120deg, #7c5cff 0%, #00e6c3 50%, #ffb86b 100%);
```

Change these once and the gradient text, accents, hover states, and CTAs all update.

## Accessibility

- Honors `prefers-reduced-motion` — animations and the smooth-scroll engine are disabled
- Keyboard navigable
- Cursor effects are hidden on touch / small screens
- High color contrast on text

## License

All yours — Mustafa Hamed.

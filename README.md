# Contrad Namiseb — Portfolio

A dark, editorial portfolio for **Contrad Namiseb**, a software developer in Windhoek, Namibia. The site is plain HTML, CSS, and JavaScript — no build step, no framework.

**Live:** [contradnamiseb.github.io](https://contradnamiseb.github.io/)

## Design

The visual direction is **Night Signal**: deep navy, one sky-blue accent, editorial typography, and a custom constellation motif that ties together the agent/MCP work. Sky blue is used as a signal — actions, live state, and the one memorable hero moment — rather than as decoration.

- **Palette:** ink `#050816`, slate `#0a1122`, paper `#edf3fb`, sky `#38bdf8`, indigo `#6366f1`
- **Type:** Sora (display), Manrope (body), IBM Plex Mono (metadata)
- **Light theme:** the same hue run with a darker sky accent for contrast
- **Icons:** a custom inline SVG sprite drawn for this site

## Features

- Responsive editorial layout from 320px up
- Dark-first theme with a persistent light mode
- Custom inline SVG icon set and brand mark
- Six project case-study cards: Agent Memory Bank, AgoraMCP, Context Counter, Leela Chess Zero, FundHub Namibia, and Sky-Namibia
- Downloadable CV link and a concise on-page résumé timeline
- Live Windhoek time, copy-email feedback, scroll progress, and active-section nav
- Keyboard focus states, skip link, reduced-motion support, and semantic landmarks
- Social preview card (`images/og-card.png`)

## Structure

```text
.
├── index.html              # Main page
├── styles.css              # Tokens, layout, themes, responsive rules
├── scripts.js              # Theme, nav, copy-email, time, small interactions
├── 404.html                # Matching not-found page
├── assets/
│   └── contrad-namiseb-cv.pdf # Generalized one-page CV
├── images/
│   ├── portrait.jpg        # Cropped portrait used on the page and OG card
│   ├── 1767095813.png      # Original portrait
│   ├── og-card.png         # 1200×630 social preview
│   ├── skynamibia.png      # Sky-Namibia project screenshot
│   ├── hotel-website.png   # Older project screenshot (kept for reference)
│   ├── favicon.svg         # Custom brand-mark favicon
│   ├── fav-icon.png        # 32×32 PNG fallback
│   └── apple-touch-icon.png # 512×512 touch icon
├── robots.txt
├── sitemap.xml
└── README.md
```

## Local development

Any static server works:

```bash
python -m http.server 8080
```

Then open <http://localhost:8080>.

## Updating content

- **CV:** the generalized one-page PDF lives at `assets/contrad-namiseb-cv.pdf`. Replace that file when updating; all three “Download CV” links point to it.
- **Email:** update the visible address and `data-copy-email` on the contact button.
- **Projects:** the cards live in the `.project-grid` section of `index.html`.

## Credits

- Fonts: [Sora](https://fonts.google.com/specimen/Sora), [Manrope](https://fonts.google.com/specimen/Manrope), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) via Google Fonts.
- All icons and the brand mark are hand-drawn SVG for this site.

## License

MIT — see [LICENSE](LICENSE).

# Premier Schools Exhibition — Landing Page

A fully responsive, accessible landing page built from a Figma design as a frontend take-home assignment. No frameworks — semantic HTML5, custom CSS (BEM), and vanilla JavaScript for all interactive behaviour.

**[Live Demo → https://premier-schools-exhibition-srv.netlify.app/] *

---

## ✨ Features

- **Dual-axis hero slider** — horizontal carousel for the headline/city content, paired with a continuously scrolling vertical image collage. Swipe, autoplay, pause on hover/focus.
- **Logo marquee** — two rows of participating-school logos scrolling in opposite directions.
- **Choose the School** — 4-card grid on desktop that collapses into a swipeable, dot-paginated slider on mobile.
- **Full-section benefits slider** — arrow-navigated carousel highlighting why the exhibition is worth visiting.
- **Accessible by default** — skip-to-content link, ARIA roles and live regions on every carousel, visible focus states, and full `prefers-reduced-motion` support.

## 🛠 Tech Stack

| | |
|---|---|
| Markup | Semantic HTML5 |
| Styling | Custom CSS3 — Grid, Flexbox, custom properties, BEM naming |
| Scripting | Vanilla JavaScript (ES6+), no dependencies |
| Accessibility | WCAG 2.2 AA target, tested with axe DevTools |

## 📁 Project Structure

```
premier-schools-exhibition-lp/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## 🚀 Getting Started

No build step required.

```bash
git clone https://github.com/Akshita153/premier-schools-exhibition-lp.git
cd premier-schools-exhibition-lp
npx serve .
```

Or just open `index.html` directly in a browser.

## ♿ Accessibility

- Keyboard-navigable carousels (arrow keys, focus-visible states)
- `aria-roledescription="carousel"`, labelled prev/next controls, and polite live regions announcing slide changes
- All animation respects `prefers-reduced-motion: reduce`
- Marquees pause on `:hover` and `:focus-within`
- Form fields have associated labels (visually hidden where the design called for placeholder-only inputs)

## 📱 Responsive Breakpoints

| Breakpoint | Behaviour |
|---|---|
| `> 1024px` | Full desktop layout, 4-column card grids |
| `768px – 1024px` | Hero collage hidden, cards reflow to 2 columns |
| `< 768px` | Card grids become swipeable sliders with pagination dots |
| `< 576px` | Stacked badges, tighter spacing |

## 🔤 Fonts

Design fonts are **Open Sans** (body) and **Museo Sans** (headings). Museo Sans is a paid commercial font (exljbris foundry) with no free equivalent available, so **Open Sans** is used throughout — both body and headings — as a single consistent typeface. If you have Adobe Fonts (via Creative Cloud) or the licensed Museo Sans file, swap it in for `--font-display` to match the original design exactly.

## Browser/device testing checklist

- [ ] Chrome, Firefox, Safari, Edge — latest 2 versions
- [ ] iOS Safari + Android Chrome (touch swipe on all sliders)
- [ ] Run axe DevTools pass
- [ ] Validate HTML via validator.w3.org
- [ ] Test with `prefers-reduced-motion: reduce` enabled


## 📄 License

This project was built for assessment purposes. Feel free to reference the code, but please don't reuse the Premier Schools Exhibition branding.

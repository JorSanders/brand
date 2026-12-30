# jor.dev brand

The shared look for everything under jor.dev. Open `index.html` in a browser for the visual version of this guide.

Two sources shaped it. The resume (`../Resume`) gives the minimal layout, Montserrat and the text colors. The PS Battery icon (`../ps-battery/icon-sources`) gives the accent colors. The logo adds Space Mono Bold.

## Principles

- Minimal. Whitespace does the layout work. Hairline borders, one soft shadow, no gradients, no decoration without meaning.
- Concise. As few words as possible. A page title is just the project name.
- Color is sparse. Pages are ink on paper, or light text on near black. Turquoise marks what is interactive, pink is the dot and an occasional secondary accent, yellow is a rare highlight.
- Type does the talking. Bold sentence case headings, small airy body text, four weights of one typeface. A title starts with one capital letter and that is it: never all caps, never title case.
- Dark mode everywhere, following the system setting. The one exception is the resume, which is an A4 sheet and always stays light.
- Accessible. WCAG AA contrast in both modes, visible focus rings, never color alone to convey meaning.
- Feedback appears where you acted. Whatever shows up because of something you did (a result, a button for the next step, an error, a hint) appears next to that action, not somewhere else on the page. You should never have to look away from where you just clicked, typed, or dragged to see what happened.
- Oxford comma. In a list of three or more, put a comma before the final and or or: red, white, and blue; cm, inches, or both.

## Hosting

The guide is a static site like the others: GitHub Pages from `main`, root folder, at https://brand.jor.dev/ (`CNAME` and `.nojekyll` are in place, point a DNS CNAME for `brand` at `jorsanders.github.io`). `node_modules/` is gitignored and only needed to regenerate the logos.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Visual style guide with a light, dark and auto toggle |
| `tokens.css` | Font faces and CSS custom properties, light and dark |
| `base.css` | Optional reset, typography, links, focus states, the site header and a few components |
| `theme.js` | The color scheme picker behind the site header |
| `fonts/` | Montserrat Light, Regular, SemiBold and Bold as woff2, Space Mono Regular and Bold as ttf (SIL Open Font License, see `fonts/SpaceMono-OFL.txt`) |
| `logo/` | Logo SVGs, see below |
| `logo/png/` | Favicon and app icon PNGs rendered from `logo/icon.svg` |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `og-image.png` | This site's own icon set and social preview |
| `CNAME`, `.nojekyll`, `robots.txt`, `sitemap.xml` | GitHub Pages hosting at brand.jor.dev |
| `scripts/build-logos.js` | Generates the SVGs from the font files |
| `scripts/export-png.sh` | Renders the PNGs with rsvg-convert |
| `scripts/install.sh` | Copies the brand into a project |
| `og-template.html`, `scripts/og-image.sh` | Renders a site's 1200 by 630 Open Graph image |

## Logo

The mark is `Jor` stacked over `dev` in Space Mono Bold, all turquoise, with the pink dot from jor.dev at the right, halfway between the two lines. The wordmark is the same on one line: `Jor` in turquoise, a pink period, `dev` in the text color of the page. Always a capital J, always Space Mono Bold.

| File | Use |
| --- | --- |
| `logo/icon.svg` | Favicon and app icon. Charcoal tile with the stacked mark, readable on any background. |
| `logo/mark.svg` | Standalone stacked mark. Best on dark surfaces. On light it is decorative only, the turquoise is too light to carry contrast. |
| `logo/mark-mono.svg` | Single color stacked mark, uses `currentColor`. Inline it or set `color` on the `img` for ink on light or print. |
| `logo/wordmark.svg` | One line `Jor.dev` for headers and footers on light backgrounds. `dev` is `currentColor`, which is black in an `img`. |
| `logo/wordmark-on-dark.svg` | The wordmark with light `dev` for dark backgrounds. |
| `logo/wordmark-tile.svg` | The wordmark on a charcoal rounded rectangle, a solid wide logo for places that need one, like the QR maker's default logo. |

Rules:

- Clear space around the logo is at least the height of the pink dot.
- Do not recolor or move the dot, rotate the mark, add outlines or shadows, or set the logo in another typeface.
- Use the PNGs from `logo/png/` for `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` and web app manifests. Copy `icon.svg` as `favicon.svg`.

Rebuild after changing the script or fonts:

```sh
npm install
npm run build:logos
npm run export:png
```

## Colors

Turquoise is primary, pink is secondary, yellow is a highlight. The bright tones are fills and dark mode text. For text on light backgrounds use the 700 tones. Text itself uses the resume colors: ink, and ink at 75 percent for secondary text.

| Token | Hex | Use |
| --- | --- | --- |
| `--turquoise` | `#3dd6cf` | Primary. Fills, dark mode text and links |
| `--turquoise-600` | `#0e918c` | Icon detail color. Borders, focus rings, large text |
| `--turquoise-700` | `#0b7a75` | Light mode text and links |
| `--pink` | `#f06aa5` | Secondary. Fills, the logo dot, dark mode accents |
| `--pink-700` | `#c4367a` | Light mode secondary text |
| `--yellow` | `#ffcc33` | Highlight fill only. Badges, notifications, marked text |
| `--yellow-700` | `#8a6a00` | Only if yellow text is unavoidable on light |
| `--ink` | `#141414` | The resume text color. Light mode text, text on colored fills |
| `--charcoal` | `#1a1d21` | The icon tile and dark mode cards |
| `--paper` | `#f3f3f3` | Light mode page background, white for cards |
| dark `--bg` | `#121417` | Dark mode page background |
| `--text-muted` | `rgba(20, 20, 20, 0.75)` light, `rgba(232, 234, 237, 0.72)` dark | Secondary text, like the resume body text |

Components should use the semantic tokens, not the palette: `--bg`, `--surface`, `--surface-2`, `--text`, `--text-muted`, `--border`, `--border-strong`, `--primary`, `--primary-fill`, `--on-primary-fill`, `--secondary`, `--secondary-fill`, `--on-secondary-fill`, `--highlight`, `--on-highlight`, `--focus`, `--shadow`. They switch with `prefers-color-scheme` and can be forced with `data-theme="light"` or `data-theme="dark"` on `html`. Every project supports dark mode this way. The resume is the exception: it is an A4 sheet, so it keeps `data-theme="light"` and `color-scheme: light`.

Contrast, measured against WCAG AA (4.5:1 for normal text):

| Foreground | Background | Ratio |
| --- | --- | --- |
| Turquoise 700 | Paper | 4.67 |
| Pink 700 | Paper | 4.55 |
| Ink | Paper | 16.60 |
| Muted light | Paper | 7.74 |
| Turquoise | Dark background | 10.30 |
| Pink | Dark background | 6.42 |
| Muted dark | Charcoal | 7.85 |
| Ink | Turquoise | 10.28 |
| Ink | Pink | 6.41 |
| Ink | Yellow | 12.23 |
| Turquoise | White | 1.79, never as text on light |
| Pink | White | 2.87, never as text on light |
| Yellow | White | 1.51, never as text on light |

## Typography

Montserrat, self hosted, weights 300, 400, 600 and 700. Preload the weights a page uses. Space Mono, the logo typeface, is also the monospace font for code (`--font-mono`), weights 400 and 700.

| Role | Size | Weight | Extras |
| --- | --- | --- | --- |
| Display, h1 | 2.25rem | 700 | sentence case, tracking 0.025em (`--tracking-heading`), line height 1.1 |
| Section heading, h2 | 1.5rem | 700 | sentence case, tracking 0.025em |
| Sub heading, h3 | 1.25rem | 600 | sentence case, tracking 0.025em |
| Label | 0.8125rem | 600 | muted, for table headers and form labels, never uppercase |
| Body | 1rem | 400 | line height 1.6, max 65 characters per line |
| Input text | 1rem, never below 16px | 400 | mobile Safari zooms the page when a focused input is smaller |
| Small | 0.8125rem | 400 | line height 1.85 |
| Role or label line | 0.8125rem | 600 | |

Light 300 is for large introductory text only, it gets too thin at body sizes.

## Spacing and shape

- Spacing scale in 0.25rem steps: `--space-1` to `--space-16`.
- Radii: `--radius` 0.5rem (8px) for everything: buttons, inputs, cards, panels, images, inline code. `--radius-sm` 0.125rem (2px) only for buttons that sit together as a group, like the options of a segmented control, a row of toggles or chips, and the color scheme picker. A group with a frame around it keeps `--radius` on the frame. `--radius-full` only for badges and round things like dots. Buttons are never pills. The app icon tile is 22 percent of its width.
- Borders are hairlines, `--border` at 8 percent black or 10 percent white.
- One shadow, `--shadow`, the soft resume card shadow.

## Links, skip link and focus

Links are `--primary` with no underline, and get a hairline on hover. Inside running text (`p`, `li`, `td`) they are underlined in a muted color so they never rely on color alone. Every page with a site header starts the body with `<a class="skip-link" href="#main">Skip to content</a>` and gives its `main` the id `main`. Focus rings come from `:focus-visible` in `base.css`, never remove them.

## Site header

Every site starts with the same header: the wordmark linking to jor.dev on the left, the color scheme picker (auto, light, dark) on the right. The styles are in `base.css` (`.site-header`, `.brand-link`, `.theme-picker`) and the picker logic in `theme.js`, which is loaded in the head without `defer` so a stored choice applies before the first paint. The markup:

```html
<header class="site-header">
  <a class="brand-link" href="https://jor.dev">
    <img class="only-light" src="./brand/logo/wordmark.svg" alt="jor.dev" />
    <img class="only-dark" src="./brand/logo/wordmark-on-dark.svg" alt="jor.dev" />
  </a>
  <div class="theme-picker" role="group" aria-label="Color scheme">
    <button type="button" data-theme-choice="auto" aria-pressed="true">Auto</button>
    <button type="button" data-theme-choice="light" aria-pressed="false">Light</button>
    <button type="button" data-theme-choice="dark" aria-pressed="false">Dark</button>
  </div>
</header>
```

The resume is the exception: no header, no picker, it stays light.

## Site footer

Every site ends with the same footer, as the last child of the body. It carries the search engine summary and the credits, so the rest of the page can stay sparse. The styles are `.site-footer` and `.site-footer-meta` in `base.css`.

```html
<footer class="site-footer">
  <p>One or two sentences in first person on what this page is and does, carrying the words someone would search for.</p>
  <p>Optional: where the data comes from, with links. Optional: a privacy line for tools, such as "Nothing leaves your browser."</p>
  <p class="site-footer-tagline">Provided free of charge, without tracking. For the love of the game.</p>
  <p class="site-footer-meta">
    <span>Made by <a href="https://jor.dev">Jor Sanders</a></span>
    <a href="https://github.com/JorSanders/name">Source on GitHub</a>
    <a href="https://github.com/JorSanders/name/issues">Found a problem?</a>
  </p>
</footer>
```

The tagline line is fixed and the same everywhere. Keep it to those paragraphs. Keyboard hints, legal text and feature lists do not belong in the footer, they go in the page or the README.

## Open Graph image

`og-template.html` renders the 1200 by 630 social preview for a site from the brand: the title, a description and the wordmark. Generate one with:

```sh
sh scripts/og-image.sh "Page title" "One sentence description" /path/to/project/og-image.png
```


## Components in base.css

`.button`, `.button-secondary`, `.button-outline`, `.card`, `.field`, `.input`, `.badge`, `.badge-primary`, `.badge-secondary`, and `.only-light` / `.only-dark` for theme aware images. Keep it at that. Project specific components live in the project.

## Run locally

```sh
npm run dev
```

Then open http://localhost:6700 for the visual guide.

## Use in a project

1. Run `sh scripts/install.sh <project directory>`. It copies `tokens.css`, `base.css`, `fonts/` and `logo/` into `<project>/brand/` and the favicon set to the project root. Run it again to pull in updates.
2. Link the stylesheets before the project stylesheet and style with the semantic tokens.
3. Put the site header at the top of the body and load `./brand/theme.js` in the head, see "Site header".

```html
<link rel="preload" href="./brand/fonts/Montserrat-Regular.woff2" as="font" type="font/woff2" crossorigin />
<link rel="preload" href="./brand/fonts/Montserrat-Bold.woff2" as="font" type="font/woff2" crossorigin />
<link rel="preload" href="./brand/fonts/SpaceMono-Bold.ttf" as="font" type="font/ttf" crossorigin />
<link rel="stylesheet" href="./brand/tokens.css" />
<link rel="stylesheet" href="./brand/base.css" />
<link rel="stylesheet" href="./style.css" />
<link rel="icon" type="image/svg+xml" href="./favicon.svg" />
<link rel="icon" type="image/x-icon" sizes="32x32" href="./favicon.ico" />
<link rel="apple-touch-icon" sizes="180x180" href="./apple-touch-icon.png" />
<meta name="theme-color" content="#f3f3f3" media="(prefers-color-scheme: light)" />
<meta name="theme-color" content="#121417" media="(prefers-color-scheme: dark)" />
```

Content that has its own meaning keeps its own colors: the chess board in chess-sweeper, tier colors in Sorceries, the gold Nightreign theme in Nightfarers. The page chrome around it (header, footer, buttons, links, inputs, focus rings) uses the tokens, and every page gets the wordmark or mark somewhere so it is clearly a jor.dev page.

## Status per project

| Project | Today | To do |
| --- | --- | --- |
| Resume | Montserrat, minimal, no accent color, light only | Add the favicon set, optionally the mark next to the name. Stays light, no dark mode |
| game-sens | Already turquoise and pink, system font | Switch to tokens.css and Montserrat, replace the crosshair favicon or keep it and add the wordmark in the header |
| qr-maker | Montserrat, resume style classes | Switch to tokens.css, add the icon set |
| chess-sweeper | Blue accent, system font | Replace `--accent` with the tokens, keep the board colors |
| Nightfarers, Sorceries | Dark game themes, system font | Keep the theme colors for content, use Montserrat and the tokens for chrome, add the mark |
| ps-battery | Source of the palette | Nothing, the app icon stays as it is |

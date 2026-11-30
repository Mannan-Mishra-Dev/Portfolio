# Mannan Mishra — Developer Portfolio

A single-page personal portfolio for **Mannan Mishra**, a Computer Science and Engineering undergraduate at Swami Vivekananda University, focused on Python full-stack development and data analytics.

The site presents profile details, technical capabilities, education and training, data-analytics job simulations, and contact channels. Its signature feature is a 3D Rubik's Cube in the background that scrambles at the top of the page and solves itself as you scroll down.

## Features

- **Scroll-driven 3D background.** A Three.js cube sits behind the content. At the top of the page it is scrambled. As you scroll, a sequence of eight layer turns resolves it, and the cube keeps a slow idle rotation.
- **Scroll reveal animations.** Sections and cards fade and rise into view as they enter the viewport. Section header rules draw in from the left. A thin accent progress bar at the top shows how far you have scrolled.
- **Hero entrance.** The intro text and profile card animate in with a staggered blur-to-sharp rise on load.
- **Light and dark themes.** A toggle in the header switches themes. The choice is saved in `localStorage`, and the first visit follows the operating system's `prefers-color-scheme`.
- **Responsive layout.** A desktop top navigation becomes a full-screen drawer on tablets and phones, plus a fixed bottom navigation bar on mobile.
- **Accessibility-aware motion.** When `prefers-reduced-motion` is set, the cube stops animating, reveals are disabled, and all content is shown immediately.
- **No-JavaScript safe.** Animation classes only apply when a small inline script marks the page as JavaScript-enabled, so content stays visible if scripts fail.

## Sections

| # | Section | Contents |
|---|---------|----------|
| — | Hero | Headline, verified profile links, snapshot card (focus area, CGPA, core strengths) |
| 01 | Profile & Bio | Background summary, communication languages, interests |
| 02 | Capabilities | Technical toolset grouped by languages, web, databases, data science and AI, tooling, and engineering mindset |
| 03 | Education & Training | Formal academics, a Python full-stack training programme, and an internship |
| 04 | Job Simulations | Forage simulations from Deloitte, TATA, BCG X, Commonwealth Bank, and British Airways, plus a GenAI analytics programme |
| 05 | Connect | Email, phone/WhatsApp, LinkedIn, GitHub, and location |

## Tech Stack

- **HTML5** for structure, with semantic sections and anchor navigation
- **Tailwind CSS** (Play CDN) for utility classes
- **Custom CSS** for the theme variables, glass navigation, cards, and animations
- **Vanilla JavaScript** for theme switching, the mobile drawer, back-to-top, and reveal logic
- **Three.js r125** for the 3D cube, drawn with canvas-generated sticker textures
- **Google Fonts**: Inter (body), Space Grotesk (headings), JetBrains Mono (labels), and Material Symbols (icons)

## Project Structure

```
.
├── index.html       Page markup and all section content
├── styles.css       Theme variables (light and dark), base styles, responsive tweaks
├── animations.css   Hero entrance, scroll reveal, progress bar, reduced-motion rules
├── script.js        Theme init and toggle, 3D cube scene, mobile drawer, back-to-top
├── reveal.js        Scroll reveal, hero stagger, and scroll progress logic
└── README.md        This file
```

## Running Locally

No build step is needed.

1. Clone or download the repository.
2. Open `index.html` in a modern browser.

For the most reliable behaviour, serve the folder with a local server:

```bash
cd portfolio
python -m http.server 8000
```

Then visit `http://localhost:8000`.

An internet connection is required the first time you load the page, because Tailwind, Google Fonts, and Three.js are loaded from CDNs.

## Customising

- **Content:** Edit `index.html`. Each section is marked with a numbered comment and an `id` used by the navigation links.
- **Colours:** Edit the `--bg-*`, `--text-*`, and `--accent-*` variables in `styles.css`. Light and dark values are defined under `:root[data-theme="light"]` and `:root[data-theme="dark"]`.
- **Cube colours:** The sticker palette is the `COLORS` object in `script.js`.
- **Cube solve sequence:** The `SOLVE_STEPS` array in `script.js` controls the moves and their order.
- **Animation timing:** Durations and easing live in `animations.css`. Stagger delays are set in `reveal.js`, where the hero delay is 110 ms per item and reveal delays cap at 420 ms.
- **Turning off an animation:** Remove the matching `<script>` or `<link>` tag in `index.html`. The page still works without them.

## Notes

- The Tailwind Play CDN is intended for development and prototyping. For production, compile Tailwind into a static stylesheet.
- The contact email and other contact details are set in `index.html` in section 05. Update them before publishing.
- Created by Mannan Mishra. The footer notes the site was designed without generic showcase modules.
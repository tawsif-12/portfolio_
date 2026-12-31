# Towsif — personal portfolio

A responsive portfolio for **Md Towsif Bin Mannan**, built from `portfolio_text.txt` and the supplied visual references.

## Run locally

```sh
npm install
npm run dev
```

Open the local address shown by Vite (normally http://localhost:5173).
On Windows PowerShell, use `npm.cmd` if execution policy blocks `npm.ps1`.

```sh
npm run build     # Production output in dist/
npm run preview   # Preview the production build
npm test          # Browser checks; requires installed Google Chrome
```

## Design and implementation

- The supplied images and clips guide the ivory/orange/black palette, Space Grotesk and Inter typography, portrait hero, rotating roles, floating navigation, full-screen menu, section transitions and stacked project cards.
- Vite, vanilla JavaScript and CSS, GSAP + ScrollTrigger, Lenis and a lazy-loaded Three.js portrait interaction.
- Five project case studies at `/project/1` through `/project/5` and five certificate pages at `/certificate/1` through `/certificate/5`.
- Category filters, expandable skills and leadership entries, education, contact links, clipboard action, and a downloadable PDF résumé generated from the supplied profile.
- Local fonts and images; no third-party requests are required to render the website.
- Keyboard navigation, Escape-to-close menu, focus restoration, skip link, image descriptions and reduced-motion support.

`reference.txt` was empty during implementation. Visual references establish the design; the implementation does not use the reference creator's identity, projects, or portrait. The profile portrait, project images and certificates were retrieved from the user's existing public portfolio, https://portfolio-towsif.vercel.app/.

## Editing content

`src/content.json` holds the project, certificate and activity data. Most layout and other profile copy is in `src/main.js`; design rules are in `src/style.css`. Local assets are in `public/assets/`.

To regenerate the structured content after editing the existing format in `portfolio_text.txt`:

```sh
python scripts/prepare-content.py
```

The résumé is `public/assets/Towsif-Resume.pdf`. It was created from the supplied profile, since the old site generates its résumé dynamically instead of hosting a downloadable PDF. Update or replace this file when your experience changes.

## Deployment

The site is ready for static hosting. Use `npm run build` and deploy `dist/`. Vercel rewrites and Netlify's `_redirects` are included for direct project/certificate URLs. Other hosts need a fallback from these routes to `index.html`.

The contact links open an email application, GitHub, or LinkedIn. There is no contact-form backend. External project links are taken from the supplied profile. Hosting and public deployment have not been performed.

## Verification

Playwright checks project filtering, detail navigation and reloads, every project and certificate image, menu dismissal/focus, skill expansion, PDF download, invalid project IDs, and horizontal overflow at phone, tablet and desktop widths.

## Responsive sizing and motion

`src/fluid.css` defines shared fluid scales for typography, spacing, controls, icons, and cards. They interpolate between viewport widths while keeping text readable and touch targets usable. The layout checks cover 320–1920px, short landscape screens, and 200% text enlargement.

`src/motion.js` and `src/motion.css` implement the motion language reviewed in `5134a7b2bd3b04946b1f4bdb77a0bae8.mp4`: a circular menu opening/closing with staggered links, masked text reveals, an About portrait aperture, slate-blue text highlighting, staggered section entries, and a moving toolbox strip. The existing portrait lens, rotating title, counters, and dock indicator remain integrated. Project and certificate pages use matching image/text reveals and a navigation wipe; accordions and category changes animate smoothly.

Reduced-motion preferences disable these effects and show content directly. Motion tests also cover rapid menu reversals, focus restoration, navigation cleanup, and image loading.

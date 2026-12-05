# Bhoomika Shivappa — UI/UX Portfolio

A collaborative UI/UX project: a one-page portfolio website for **Bhoomika Shivappa** (UI/UX designer & freelancer, Bengaluru), designed by Bhoomika and developed with **Prajwal A** (software engineer: AI full-stack, data engineering, SEO).

Built with plain **HTML + CSS + Bootstrap 5**, with **GSAP** for the intro animation. No build step.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Project structure

```
index.html              Page markup, SEO meta tags, structured data
css/style.css           Design tokens, components, motion system
js/main.js              Intro, scroll reveals, nav, FAQ, forms
assets/logo/            B · P · S mark (SVG cream/red): two people's knowledge joined in one form; favicons
assets/img/             Photos and project covers (WebP)
vendor/                 Bootstrap, Bootstrap Icons, GSAP (local copies, no CDN)
robots.txt, sitemap.xml SEO files
```

## Design system

| Token | Value |
|---|---|
| Maroon (background) | `#6E0A12` |
| Raised card | `#841A22` |
| Deep maroon (footer, team) | `#5A070E` |
| Gold accent | `#F2B84B` |
| Cream | `#FFF3E2` |
| Logo cream / red | `#FDE9D0` / `#7D0818` |
| Headings | Lora |
| Body | DM Sans |
| Intro tagline (script) | Mrs Saint Delafield |

Motion: easing `cubic-bezier(0.22, 1, 0.36, 1)`, hovers 200 ms, reveals 700 ms, 90 ms stagger.

## Animation

- **Intro (signature moment, ~4.4 s):** the B · P · S logo draws itself alone in the centre → fills cream → the tagline "A Collaborative Project Initiative" is handwritten in gold at the bottom of the screen → the logo flies into the navbar while the maroon curtain lifts → the hero text rises line by line.
- Plays **on every page load**, can be skipped (button, click or any key), and is **skipped entirely** for visitors with "reduce motion" turned on.
- The page loads behind the intro, so search engines and speed scores are unaffected.
- Elsewhere: scroll reveals, sliding nav indicator, scroll progress bar, frosted navbar, hero device tilt, magnetic buttons, card hover lifts, project "View" chip, floating form labels, animated FAQ, back-to-top button.

## Setup still to do

- [ ] **Contact form delivery:** create a free form at [Formspree](https://formspree.io) and paste the endpoint into `CONFIG.contactEndpoint` in `js/main.js`. Until then the form opens the visitor's email app with the message filled in.
- [ ] **Newsletter:** same, via `CONFIG.newsletterEndpoint` (or remove the Subscribe box).
- [ ] **Hand-lettered tagline (optional):** the intro tagline uses a script font. It can be replaced with a hand-lettered SVG version.
- [ ] **Case-study pages:** the "Read case study" links currently go to the contact section.
- [ ] **Résumé PDF:** add one and a "Download résumé" button for recruiters.
- [ ] **Domain:** if a custom domain is used, update the URLs in `index.html` (canonical, Open Graph, JSON-LD), `robots.txt` and `sitemap.xml`.

## Deploy (GitHub Pages)

Repository → Settings → Pages → Deploy from a branch → choose the branch and `/ (root)`. The site will be at `https://prajwal90089.github.io/uiux-design-project/`.

## Credits

Designed by Bhoomika Shivappa · Developed by Prajwal A.
Starbucks and Dot & Key are self-initiated concept projects, not affiliated with those brands.
Bootstrap and Bootstrap Icons (MIT), GSAP (see `vendor/gsap/README.md` for licence).

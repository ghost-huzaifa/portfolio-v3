# Muhammad Huzaifa's Portfolio

A zero-framework personal homepage modeled after [karpathy.ai](https://karpathy.ai/), built with plain HTML, CSS, SVG diagrams, and a tiny vanilla JS helper for ROT13 click-to-reveal email. No build step or external dependencies are required.

## Structure

- `index.html` — Semantic single-page portfolio (header, timeline, bio, featured work, research interests & stack, awards, projects, publications, misc).
- `styles.css` — Faithful `karpathy.ai` layout (`#ffffff` / `#eeeeee` alternating bands, 970px centered container, vertical timeline, 4-column card grid, responsive breakpoints).
- `email.js` — Client-side ROT13 email obfuscation and accessible toggle (`#iemail` -> `#demail`).
- `assets/` — Portrait (`portrait-graduation.jpg`) plus minimalist SVG social icons, organization emblems, and technical project diagrams.
- `tests/site.test.cjs` — Automated checks for `email.js`, HTML structure/links/assets, and factual guardrails.

## Preview locally

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000` in your browser.

## Verify

Run the Node.js verification suite:

```sh
node --test tests/site.test.cjs
```

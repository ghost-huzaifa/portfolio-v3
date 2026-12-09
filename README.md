# Muhammad Huzaifa's Portfolio

This is a personal homepage modeled after [karpathy.ai](https://karpathy.ai/). It uses plain HTML, CSS, SVG diagrams, and small vanilla scripts for ROT13 email reveal and a light/dark theme toggle. It needs no build step or external dependencies.

## Structure

- `index.html`: Semantic single-page portfolio (header, timeline, bio, featured work, research interests and stack, awards, projects, publications, and misc notes).
- `styles.css`: Layout and colors matching `karpathy.ai` (`#ffffff` and `#eeeeee` bands, 970px centered container, vertical timeline, 4-column card grid, and responsive breakpoints).
- `email.js`: Client-side ROT13 email obfuscation and click toggle (`#iemail` to `#demail`).
- `assets/`: Portrait (`portrait-suit.jpg`), SVG social icons, organization logos, and project diagrams.
- `tests/site.test.cjs`: Node checks for `email.js`, HTML structure, local assets, and factual guardrails.

## Preview locally

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000` in your browser.

## Run tests

```sh
node --test tests/site.test.cjs
```

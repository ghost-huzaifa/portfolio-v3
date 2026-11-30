# Muhammad Huzaifa's Portfolio

A static academic homepage: education, research interests, publications, research projects, experience, and skills, written for PhD supervisors and scholarship committees. Built with HTML and CSS; no build step is required. A small optional script adds the theme switch.

## Themes

Light by default. The footer's “Dark mode” button switches themes and remembers the choice; the page works fully without JavaScript or storage.

## Preview locally

From the repository folder, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000 in your browser.

## Update content

Edit `index.html` for text and `styles.css` for appearance. Facts still missing are marked with `<!-- TODO -->` comments in `index.html`; search for `TODO` and fill them in.

## Checks

Check the page at desktop and phone widths, verify that all menu links reach the right sections, and navigate by keyboard. Content and links must remain usable with JavaScript disabled. Respect the visitor's reduced-motion preference.

Run the theme behavior checks with Node.js:

```sh
node --test tests/theme.test.cjs
```

# Varad Paradkar, portfolio

Personal site for [Varad Paradkar](https://www.linkedin.com/in/vparadkar), AI and data engineer.

**Live:** <https://vradcar.github.io/>

Hand-written HTML, CSS and JavaScript. No framework and no build step: GitHub Pages serves the
repository as it is.

```
index.html        all content
css/style.css     colours, layout, responsive rules
js/main.js        the "Replay the run" animation, nothing else
resume.pdf        linked from the header, hero and footer
public/images/    varad-pfp.jpg is the portrait and the social preview image
```

## Run it locally

```bash
python -m http.server 8000   # or: npm start
```

## Design notes

- **Two line colours carry meaning.** Blue is data engineering, red is AI. They are `--data` and
  `--ai` at the top of `css/style.css`, with a second set for dark mode, which follows the system.
- **The hero is a real run.** It shows moment `SS00076-M011` from the audit log in
  [second-screen](https://github.com/vradcar/second-screen). The route is drawn twice in
  `index.html`, wide and upright, and CSS picks one. The page reads fully without JavaScript.
- **Role diagrams** are `<ol class="flow">` lists. Mark a stop `class="d"` for data or `class="a"`
  for AI. The desktop layout expects five stops.

## Updating

Edit `index.html`. To change the résumé, replace `resume.pdf` and keep the name lower-case, because
GitHub Pages is case-sensitive, then check that the numbers on the page still match it.

## License

MIT, see [LICENSE](LICENSE).

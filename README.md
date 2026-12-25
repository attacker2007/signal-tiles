# Contrast Canvas

A playful, local-first color accessibility studio. Test foreground and background colors against WCAG 2 contrast thresholds, find a stronger text color, and collect reusable CSS palettes.

**Live studio:** https://attacker2007.github.io/contrast-canvas/

## Use it

1. Choose colors with the pickers or enter hex values.
2. Inspect the live preview and AA/AAA checks. Swap colors or try a quick palette.
3. Select **Improve** to adjust the foreground toward a color that meets 4.5:1 against the current background.
4. Save pairs to the collection and export them as CSS custom properties.

Your collection is stored in your browser's local storage. No account, analytics, or network requests are needed to use the studio. Clearing browser data removes the collection. Export CSS to keep a separate copy.

## Run locally

Open `index.html` in a browser, or serve the folder with any static web server. For example, with Python installed:

```sh
python -m http.server 8000
```

Visit http://localhost:8000.

## Tests

With Node.js installed:

```sh
node --test tests/core.test.js
```

The contrast calculation uses WCAG relative luminance for sRGB colors. Checks cover normal and large text thresholds. Actual accessibility also depends on font size, weight, and the surrounding interface. The suggested adjustment searches blends toward black and white and selects the closer passing result by RGB distance.

## Deployment

This is a dependency-free static site. In GitHub repository settings, select **Pages → Deploy from a branch → main / (root)**. Keep all site files at the repository root.

## License

MIT. See [LICENSE](LICENSE).

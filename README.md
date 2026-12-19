# Coats of Arms

Coats of arms you can zoom into, to see how each crown, beast, and border was drawn, with a little of the history behind it. https://williamminer.com/coat-of-arms/

Plain JavaScript and Vite. Pushing to `main` builds and publishes the site with GitHub Actions.

- `src/data.js`: titles, dates, and captions
- `src/credits.js`: artist and license for every image, generated from Wikimedia Commons by `scripts/fetch-credits.mjs`
- `src/zoom.js`: pan and zoom
- `scripts/fetch-large.mjs`: downloads 3840px renders into `public/large`

## Image licenses

The images come from Wikimedia Commons, resized and converted to WebP. Many are under Creative Commons Attribution or Attribution-ShareAlike licenses and stay under those licenses here. Each one's artist, license, and source is in `src/credits.js` and on the site.

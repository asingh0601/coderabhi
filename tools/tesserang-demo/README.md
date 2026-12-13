# TesseraNG demo (source)

The Angular app behind `demo/tesserang/` (embedded on `tesserang.html`): a data grid, a reactive form with validation and a light/dark switch.
Only the source is kept here; the compiled output lives in `demo/tesserang/`.

## Rebuild

1. Copy this folder somewhere outside the repo, then `npm install`.
   - To test an unpublished build, `npm pack` in `D:\Projects\npm-libraries\tesserang\dist\tesserang` and `npm i <that .tgz>`.
2. `npx ng build --base-href=./`
3. Copy `dist/tng-demo/browser/*` over `demo/tesserang/` in this repo, and set the `<title>` in its `index.html` to `TesseraNG demo`.

The demo needs a web server (`python -m http.server`); it does not run from `file://`, because Angular's bundle is an ES module.

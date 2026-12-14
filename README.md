# fractalatlas.com

The home page for Fractal Atlas, a fractal explorer for iPhone, iPad and the web: a short visual guide to what a
fractal is, the kinds of fractal in the app, the controls, and things to try.

- The app on the App Store: https://apps.apple.com/us/app/fractal-atlas/id6816481394
- The web app: https://kmjohn1000.github.io/fractal-web/
- The privacy policy and support pages: `privacy.html` and `support.html`, the App Store listing's links
  (https://fractalatlas.app/privacy.html and /support.html; fractalatlas.app redirects here). They are copies of
  the same files in `kmjohn1000/fractal-web`: change both together.

- `cloudflare/fractalatlas-app-worker.js`: the Worker that answers for fractalatlas.app (not part of this site). It serves
  the domain's apple-app-site-association (so share links open the iPhone app), forwards `fractalatlas.app/open/#…` share
  links to the web app with the view kept, and forwards every other path to the same path here.

Static files only, served by GitHub Pages. No build step, no analytics, no outside requests.

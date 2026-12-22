# PasteUp — Product Page

React + Vite landing page for **PasteUp**, a native macOS clipboard history app.

This site is intentionally standalone so product pages can be managed separately from app source code. It is built as a static bundle and deploys to GitHub Pages via GitHub Actions.

## Stack

- React 19
- Vite 8 (`base: './'`, so the build works from any repo path or domain)
- Hand-written CSS in `src/styles.css` — no UI framework, no external fonts, no trackers, no runtime dependencies beyond React

## Develop

```bash
npm install
npm run dev       # start dev server at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # preview the production build
```

## Structure

```
index.html                    document head: title, meta/OG tags, favicon
public/favicon.svg            site icon
public/assets/                put screenshots here (see below)
src/main.jsx                  React entry
src/App.jsx                   page assembly
src/config.js                 repo, release, and download URLs
src/styles.css                all styling
src/components/
  IconSprite.jsx              inline SVG symbol sprite
  Icon.jsx                    <Icon name="pin" /> helper
  Logo.jsx                    gradient logo mark
  Header.jsx                  sticky nav
  Hero.jsx                    headline + CTAs
  PanelMock.jsx               CSS-rendered preview of the app panel
  ShortcutStrip.jsx           keyboard shortcut strip
  Features.jsx                six feature cards
  HowItWorks.jsx              three steps
  Privacy.jsx                 privacy card
  Install.jsx                 download / build-from-source cards
  Faq.jsx                     accordion (<details>)
  Footer.jsx                  footer
  Screenshots.jsx             opt-in screenshots section
.github/workflows/deploy.yml  GitHub Pages deploy workflow
```

Copy lives in plain arrays at the top of each component file, so edits stay simple.

## Screenshots (optional)

1. Save images to `public/assets/panel.png` and `public/assets/settings.png` (any names work if you update `Screenshots.jsx`).
2. In `src/App.jsx`, uncomment the `Screenshots` import and `<Screenshots />`.
3. Styling for the section (`.shots`, `.shot`) is already in `src/styles.css`.

## Downloads and release links

Download, release-notes, and repository URLs are centralized in `src/config.js`:

```js
export const PAGE_REPO_URL = 'https://github.com/rahulsahni849/pasteup-page'
export const RELEASES_URL = `${PAGE_REPO_URL}/releases`
export const RELEASE_NOTES_URL = `${PAGE_REPO_URL}/releases/tag/v1.0.0`
export const APP_DOWNLOAD_URL = `${PAGE_REPO_URL}/releases/download/v1.0.0/PasteUp-1.0.0.dmg`
```

The macOS installer (`PasteUp-1.0.0.dmg`, built by the app repo’s `./scripts/package-dmg.sh`) is attached to this repo’s `v1.0.0` release so downloads stay public while the app source can remain private. When shipping a new version, create a new release here with the new `PasteUp-<version>.dmg` asset and update the constants in `src/config.js`.

## Deploy to GitHub Pages

The included workflow builds on every push to `main` and deploys `dist/` to Pages.

1. Create a new GitHub repository for this folder, for example `pasteup-page`.
2. Push this folder to it:

   ```bash
   git init -b main
   git add .
   git commit -m "Add PasteUp product page"
   git remote add origin https://github.com/rahulsahni849/pasteup-page.git
   git push -u origin main
   ```

3. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The next push (or **Actions → Deploy to GitHub Pages → Run workflow**) publishes the site at `https://rahulsahni849.github.io/pasteup-page/`.

Notes:

- `base: './'` means the build also works under a custom domain or any repo name without config changes.
- Update `og:url` in `index.html` once you settle on the final URL.
- Pages on a private repository requires a paid GitHub plan; a public repository works on the free plan. Only this page's source is public — the PasteUp app repo can stay private.
- With the GitHub CLI you can create the repo and enable Pages in two commands:

  ```bash
  gh repo create pasteup-page --public --source=. --remote=origin --push
  gh api -X POST repos/rahulsahni849/pasteup-page/pages -f "build_type=workflow"
  ```

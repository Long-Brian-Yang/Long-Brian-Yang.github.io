# Long (Brian) Yang · Academic Homepage

Source for <https://long-brian-yang.github.io>, built with React + Vite on the
[anleeno-academic](https://github.com/Anleeno/anleeno-academic) template (MIT).

## Local preview

Node.js 22 or later.

```bash
npm install
npm run dev
```

Then open <http://localhost:5173>.

## Updating content

All content lives in `config/`; no React code needs to change.

| What | File |
| --- | --- |
| Name, title, photo, social links | `config/hero.json` |
| Bio paragraph and quote | `config/about.json` |
| News | `config/news.json` |
| Publications with image cards (grouped by `venueType`: `journal`, `conference`/`workshop`, `preprint`) | `config/publications.json` |
| Conference presentations (compact text list; `scope`: International/Domestic, `format`: Oral/Poster/Talk) | `config/presentations.json` |
| Experience | `config/experience.json` |
| Education / Awards | `config/education.json`, `config/awards.json` |
| Projects | `config/projects.json` |
| Theme colors (Science Tokyo "Science Blue" #1c3177) | `config/theme.jsonc` |

Images and logos go in `src/assets/` and are referenced as `assets/...`.

Check edits with:

```bash
npm run validate:config
```

## Publishing

Pushing to `main` runs `.github/workflows/deploy-pages.yml`
(lint → test → build → deploy). In the repository's **Settings → Pages**,
the source must be set to **GitHub Actions**.

The previous Jekyll version of this site is preserved in git history
(commit `05775f9` on `main`).

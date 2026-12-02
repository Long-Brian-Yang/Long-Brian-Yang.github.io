# Personal Homepage (Jekyll)

This repository hosts an academic personal homepage built with Jekyll (`academicpages` style layout).

## Local Development

1. Install dependencies:

```bash
bundle install
```

2. Start local preview:

```bash
bundle exec jekyll serve --livereload --host 127.0.0.1 --port 4000
```

3. Open:

`http://127.0.0.1:4000/`

If port `4000` is occupied, run with another port:

```bash
bundle exec jekyll serve --host 127.0.0.1 --port 4001
```

## Main Files

- `_config.yml`: global site config, author profile links, SEO settings.
- `_pages/about.md`: homepage content (education, experience, awards, skills).
- `_data/navigation.yml`: top navigation links.
- `assets/css/main.scss` and `_sass/*`: style files.

## Content Conventions

- Language: English only.
- Date format:
  - Ongoing range: `YYYY.MM - Present`
  - Finished range: `YYYY.MM - YYYY.MM`
  - Single event: `YYYY.MM.DD`

## External Profile Links

Profile links in the sidebar are configured in `_config.yml` under `author`, including:

- `googlescholar`
- `github`
- `linkedin`
- `email`

## Build

Generate static output into `_site`:

```bash
bundle exec jekyll build
```

## Deployment

This site is intended for GitHub Pages style deployment.
Push changes to the repository branch used for Pages publishing.

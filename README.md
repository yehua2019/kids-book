# Kids Book — Chinese Idiom Stories for Kids

Classic Chinese idioms retold as gentle English picture books for children aged 3–8, plus original bedtime stories. Flip-through reading, text + image layout, read-aloud, favorites and reading progress (all stored locally in the browser).

## Run locally
```bash
npm install
npm run dev
```

## Add a book
1. Create `public/books/<Folder_Name>/` with `cover.webp`, page images (`1.webp`, `2.webp`, … or `page1.webp`, …), `story.json`, `metadata.json` (stable slug `id`), and optional `text_positions.json`.
2. `npm run build` regenerates `app/data/books.json` automatically.

## Deploy (GitHub Pages)
Push to `main` in a repo named `kids-book` with Pages source set to **GitHub Actions**; `.github/workflows/deploy.yml` builds the static export with base path `/kids-book` and deploys it.

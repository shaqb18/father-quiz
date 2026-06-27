# Do You Know Who Your Father Is?

A satirical Sri Lankan political-compass quiz. Answer **50 statements**, get scored on **5 axes**, and find which of **29 political figures** is your "political father" — on a clean, Instagram-Story-ready result card.

Static, client-side only. No backend, no accounts, no analytics. English only.

## Run / build / deploy

```bash
npm install
npm run dev        # local dev server (Vite)
npm run build      # type-check + production build into dist/
npm run preview    # serve the built dist/ locally
npm test           # run the scoring + data tests (vitest)
```

`dist/` is plain static files — deploy it to any static host (Netlify, Vercel, GitHub Pages, S3, Cloudflare Pages). There are no server calls. The build uses a relative `base` (see `vite.config.ts`), so it works at a domain root **or** a subpath like `username.github.io/repo-name/`.

## Free hosting on GitHub Pages

This repo ships a GitHub Actions workflow (`.github/workflows/deploy.yml`) that builds and publishes to GitHub Pages on every push to `main` — no paid plan, no manual uploads.

1. Create a new GitHub repo and push this folder to it:
   ```bash
   git remote add origin https://github.com/<you>/<repo>.git
   git branch -M main
   git push -u origin main
   ```
2. On GitHub: **Settings → Pages → Build and deployment → Source = "GitHub Actions"**.
3. Push (or re-run the workflow). The site goes live at `https://<you>.github.io/<repo>/`.

Every later `git push` redeploys automatically. (Use a public repo for free Pages.)

## Persona images

Portraits live in `public/personas/{id}.jpg` (e.g. `public/personas/mahinda_rajapaksa.jpg`). The app runs fine with **zero images present** — `Avatar.tsx` falls back to an initials tile.

To add a real portrait:

1. Download a **safely-licensed** photo — Wikimedia Commons, public-domain, or official `parliament.lk`. Do **not** use arbitrary Google Images / press-agency shots; this is a public, shareable app.
2. Save it as `public/personas/{persona_id}.jpg`.
3. Add an entry to `src/data/imageManifest.ts` with `{ file, sourceUrl, license, attribution }`. The **About** screen auto-renders the credits list from this manifest (CC-BY requires attribution).

Personas with no entry in `imageManifest.ts` render **no picture at all** (the name sits directly under the eyebrow). This covers the four fictional `archetype_*` personas and any real figure with no free-licensed photo (currently Mervyn Silva and Ranjan Ramanayake — their Wikipedia articles only carry non-free images). Re-run `python3 scripts/fetch_portraits.py` to refresh portraits.

**Dev preview:** open `#gallery` (e.g. `http://localhost:5173/#gallery`) to see the result card for every persona at once — handy for reviewing content and which figures have photos.

Drop a `public/og-image.png` (1200×630) for the social link preview; `index.html` already references it.

## Editing content

All political content lives in three data files — edit these, no component changes needed:

- `src/data/axes.ts` — the 5 axes and their pole labels.
- `src/data/questions.ts` — all 50 questions (counts per axis are uneven by design). `reverse: true` flips agreement toward the negative pole. IDs are `{axis}-{n}`.
- `src/data/personas.ts` — all 29 personas, their `coords` (each −100..+100, order `geo, integrity, style, social, economy`), and one-line `blurb`.

Scoring lives in `src/lib/scoring.ts` (per-axis normalisation + nearest-persona Euclidean match). Tests in `src/lib/scoring.test.ts` assert the Mahinda worked example (≈142.7 distance / ≈68% match).

## Satire / disclaimer

> This is a satirical, educational toy — not a scientific instrument or a political endorsement. The figures' coordinates are rough, opinionated caricatures for entertainment, not factual claims about anyone's views. "Your father" is a deliberate joke about dynasty politics and applies regardless of gender. Not affiliated with, endorsed by, or representing any party, campaign, or individual.

## Stack

Vite · React 18 · TypeScript · Tailwind CSS · html-to-image · Web Share API.

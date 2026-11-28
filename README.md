# The Air We Inherit

A four-chapter interactive documentary on Delhi’s air, human exposure, and the policy histories of Beijing and London. All images, media, type, application code, and the verified Delhi archive ship with the site.

## Run locally

Use Python 3 from the project directory.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:8000 in a modern browser. The web application has no build or package-install step. A local HTTP origin enables media seeking, caption loading, and consistent browser storage behavior. The film plays immediately from the supplied assets.

## Start exploring

The cover has three dated city photographs. The chapter index leads to the Delhi bulletin explorer, interactive respiratory model, city case files and policy lab. Use **Watch film** for the short film and its accessible transcript. **Sources** opens the publication and image records. The policy lab saves choices in the current browser and exports an editable text brief.

## Development

- `dist/` is the source and the ready-to-serve web root. Each feature has its own deferred script and stylesheet.
- `docs/ARCHITECTURE.md` describes ownership, data boundaries, accessibility, privacy and operation.
- `docs/TESTING.md` records the release checks and their limits.
- `docs/DELHI-DATA.md`, `docs/city-evidence.md` and `docs/health-film.md` document data extraction, interpretation and production.
- `dist/assets/photos/photography.html` contains photography attribution. The film and its original score are distributed under CC BY-SA 4.0. The Barlow Condensed font licence is bundled alongside the font.
- `tools/render_film.py` recreates the film if source media edits are needed.

Run the regression tests with Node 20+.

```sh
node --test tests/*.test.cjs
python3 tests/validate_assets.py
```

To reproduce the responsive fixture locally, serve the repository root with `python3 -m http.server 8001 --bind 127.0.0.1` and open `/tests/responsive.html`. For ordinary viewing, serve only `dist/`.

## Private hosting

The delivered deployment uses owner-only access. The private edition sets search indexing off. Metadata, stable chapter anchors, a canonical URL and social-preview fields are present. The hosting manifest selects the static web root. Repository credentials, deployment archives and browser QA utilities do not belong in that directory.


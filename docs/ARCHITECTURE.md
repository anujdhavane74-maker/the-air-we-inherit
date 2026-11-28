# The Air We Inherit · Architecture

**Release reviewed 23 November 2026.** The site is a static interactive documentary served behind an owner-only hosting gate. Its source is also its deployment output. Visitors can read the opening story and reference notes as HTML. Four small deferred scripts add exploration, playback and a locally saved policy brief.

## Components

| Component | Implementation | Responsibility |
| --- | --- | --- |
| Documentary shell | `dist/index.html`, `style.css`, `main.js` | Semantic document, chapter anchors, mobile navigation, manual photo carousel, source index, metadata and typography |
| Delhi observatory | `dashboard.js`, `dashboard.css` | Validated bulletin feed, dated fallback, seven- and fourteen-day plot, numerical table, category explanation and source PDFs |
| Health and film | `bodyfilm.js`, `bodyfilm.css` | Three-stage illustrated particle path and a native video dialog with captions, transcript and source links |
| Case files and policy lab | `citylab.js`, `citylab.css` | Independent image-wipe and measurement controls, sourced city data, locally persisted policy choices and brief export |
| Editorial assets | `assets/photos/`, `assets/film/`, `assets/fonts/` | Licensed photographs, local display type, original illustrations, MP4 and fallback WebM |
| Quality assurance | `tests/`, `docs/` | Repeatable bulletin tests, structural checks, responsive viewport fixture, evidence notes and release report |

## What happens during a visit

1. The first document renders a dated city cover, narrative, navigation, chapter targets and source notes. The browser selects an appropriately sized hero and a bundled display font. Film media is requested when the visitor opens its dialog.
2. The Delhi component starts with verified observations bundled with the page. On approaching the dashboard or activating its update button, the browser checks a single HTTPS feed. The parser reads only the Delhi CPCB bulletin fields. It validates the date, India-scale index, pollutant names and station counts. The PDF link is built from the validated bulletin date.
3. The readout names its date and state. A failed, stale or lagging feed has a defined path. An outstanding request cannot replace a historical date the reader has just selected. The historical plot has its own visible date range. Refreshing the latest readout does not invent a rolling history.
4. The city viewer changes only between published years. The photo slider has its own dates. The lung model uses illustrative paths with a textual explanation of each stage. The lab converts selected policy IDs into an implementation brief and a local plain-text download.

## Data, privacy and access

The browser requests one independent bulletin mirror when the dashboard needs current data. It sends neither credentials nor the referring page URL with this request. Following a source link opens the corresponding publisher. The site uses no analytics, tracking pixels, third-party embeds, geolocation, forms or application accounts.

The host owns private access control. Search-exclusion metadata adds indexing instructions. The application stores only policy IDs under `air-inherit.policy-brief.v1` in local storage. It validates IDs against a fixed list and supports blocked storage with an in-memory selection. Film playback and date exploration stay in the browser.

The main document’s Content Security Policy limits executable scripts to the same origin, permits the named bulletin feed and prevents embedded objects, forms and base-URL overrides. Dynamic style properties support the comparison wipe and chart bars. Bulletin values reach the page using text nodes and constrained formatting. Historical chart markup is built from curated numeric observations. The downloadable project contains no authentication tokens or API keys.

## Responsive and accessible interaction

Each chapter has a heading and landmark. The page provides a skip link, visible focus, native checkboxes, range inputs, a year selector, expandable evidence notes and direct image presets. The table is the textual equivalent of the AQI plot. The film uses native playback controls, caption tracks, a transcript, focus containment and focus return. Reduced-motion preferences stop default visual movement and open the film paused. The anatomy animation also pauses offscreen.

Desktop layouts place the evidence beside the controls. Narrow screens stack the content and expose navigation through a labelled menu button. Chapter thumbnails are separate lower-resolution assets. Film assets are absent from the initial page requests, and the app has no external JavaScript or CSS runtime.

## Operating and updating the documentary

- Serve the contents of `dist/` over HTTPS behind the selected audience gate. The included manifest routes this build to its existing private Site. Do not put the repository root on the web.
- Review the original dated bulletins before extending the fixed archive. Keep the primary PDF, prominent pollutants, reporting counts and the 24-hour reporting time aligned. See `DELHI-DATA.md`.
- Verify a case study’s pollutant, sampling scope and averaging period before extending its chart. Add the source and any provisional-data caveat with the measurement. Document changes in `city-evidence.md`.
- Link significant health statements at the point of use. Update the film, captions and transcript together after changing its narrative. See `health-film.md` and the image credits for reuse terms.
- Run the checks in the release report after editorial or code changes. The hosted edition remains private unless its owner separately approves a change of audience.


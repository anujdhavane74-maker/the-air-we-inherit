# The Air We Inherit · Release testing

**Tested 23 November 2026.** Tested the production source in Chromium using the private development preview. All four chapters, the film, archive attribution and policy export were exercised. The automated bulletin suite passed 9 of 9 regression groups.

## Browser checks

| Flow | Observed result |
| --- | --- |
| Desktop cover and chapter navigation | The Delhi image and title rendered. Next showed the Beijing photograph and its archive year. Previous restored Delhi. Navigation and chapter links reached their sections. |
| Mobile navigation | The menu opened at phone width, exposed the chapter links and closed after selecting Delhi AQI. The mobile hero used its smaller image asset. |
| Delhi, current bulletin | The initial readout showed the official 23 November PDF, 260 (Poor), PM₂.₅ and 58 of 59 stations. Its 24-hour period ends at 16:00 IST. Refresh retrieved a 22 November mirror edition and clearly explained that it lagged behind the verified PDF. |
| Delhi, historical exploration | The 14-day view exposed 14 dates. Moving the keyboard slider to its first date displayed 10 November and 299. The 7-day range began on 17 November at 204. The numerical table and six-band category legend opened. |
| Respiratory model | Airway, lung and circulation controls updated the explanation and schematic. Pause motion changed the available action. |
| Beijing and London | Switching cities updated photographs, years, pollutant, scope and source text. Selecting London 2019 showed 63 µg/m³ and a rounded 32% reduction from 93 in 2016. Mobile selection of 2018 showed 13%. The archive button exposed London in December 1952, and the range control accepted keyboard input. |
| Policy planning | Removing every policy disabled export. Selecting industrial heat generated its first step, partners, indicator, equity question and sources. Chromium produced the text download. Adding demolition dust produced a two-policy brief, and reloading restored both choices. |
| Film | Desktop and phone-width Chromium played the 42-second MP4. The player exposed its English caption track, native media controls and expandable six-scene transcript. Dismissing the dialog returned focus to the invoking button. |
| Photography | The cover credit link opened the dated, attributed gallery and its return link led to the documentary. |

## Responsive and accessibility checks

- Inspected the desktop cover visually and the phone cover at a 390 × 844 CSS-pixel frame. Checked 320-, 390-, 768- and 1280-pixel frame widths. With the desktop browser’s 15-pixel scrollbar, the content widths were 305, 375, 753 and 1265 pixels. Each root scroll width matched its client width.
- Used the real site inside responsive Chromium viewports for the mobile chapter, film and navigation checks. Physical Android, iOS Safari, VoiceOver and TalkBack were outside this run.
- Ran axe-core 4.10.3 with WCAG 2.0 and 2.1 A/AA tags. The desktop initial document passed 30 applicable rules, the phone-width expanded-evidence view passed 32, and the open film dialog passed 19. Each returned zero automated violations. The tool marked some contrast and ARIA checks as needing human review. These results are a scoped audit and do not establish full WCAG conformance.
- Manually exercised keyboard range controls, film Escape dismissal, focus return and accessible disclosures. Reduced-motion and offscreen pause handling were also reviewed in source.

## Data integrity, failure handling and assets

The bulletin suite covers source selection, exclusion of model values, malformed records, future dates, missing optional fields, freshness, threshold boundaries, archive continuity, source URLs, refresh failure, a lagging feed and a user changing dates during an outstanding request. Failure modes use deterministic fixtures. The successful mirror request and the lagging-mirror state were also observed in the browser.

The 14 archived Delhi rows were compared with the Delhi entries in the corresponding CPCB daily PDFs. The Beijing and London series were checked against their published tables and government records. Their distinct pollutants, geographical scopes, observation years and limits are documented in the city evidence notes.

Both film files decoded to completion with FFmpeg. MP4 duration was 42.000 seconds; WebM duration was 42.024 seconds including encoder padding. Six contiguous WebVTT cues cover all 42 editorial seconds. The MP4 is approximately 2.68 MB. The site downloads the film on demand.

The main HTML, JavaScript and stylesheet files together occupy about 113 KB before HTTP compression. The desktop hero is 146,810 bytes and the phone hero is 37,522 bytes. Fonts and images are served locally. These are asset-size measurements, not field performance scores.

## Reproduce

```sh
node --test tests/*.test.cjs
python3 tests/validate_assets.py
```

Serve the repository root and visit `/tests/responsive.html` to repeat width checks. Serve only `dist/` for the application. The asset validator checks local document links, fragment destinations, image alternatives, CSS URLs, caption coverage and absence of temporary audit code. For source, image and film provenance, see the three evidence documents in this directory.


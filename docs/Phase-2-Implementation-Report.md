# The Air We Inherit — Phase 2 implementation report

**23 November 2026 · Prepared for unpublished review**

## Existing architecture and expansion

The existing static Site serves its tracked `dist/` directory from the hosting manifest. The baseline checkout was `ec5c4962d10456bc00f2b5e2b55c5091bbe4ef30`. The expansion retains the bundled fonts, licensed photo archive, dark editorial palette and private-site indexing directives. The original Delhi monitoring, health film, city viewer and policy brief scripts are retained. The home navigation and relevant documentary sections link to Phase 2.

| Area | Implemented |
| --- | --- |
| Understand | `/understand/` and four connected chapters on Delhi, sources, winter and health. The Delhi chapter covers twelve contributors and distinguishes emissions, transport, chemistry and the weather. |
| Responsibility | `/responsibility/` and government, citizens and industries chapters. Includes a source-to-actor explorer, government indicators, six citizen profiles and example operational commitments. |
| Collective action | `/collective-action/` compares existing practice with eight selectable interventions. It surfaces delivery partners, timelines, barriers, costs and equity. |
| Solutions | `/solutions/` and `/solutions/global-lessons/` cover delivery milestones and Beijing and London. Dated disclosures, source-linked tables and the documentary's city viewer connect the case studies. |
| Action Lab | `/action-lab/` connects the policy scenario exercise with a personal plan, clipboard and text download. The original persistent policy brief is available in documentary mode. |

All thirteen chapters are standalone static documents, with simple explanations, deeper reading, evidence disclosures, two optional knowledge checks and contextual navigation. With JavaScript disabled, the editorial text, policy details and answers remain readable. Activity controls require scripting. The new scripts and stylesheet add about 14 KB before compression to chapter routes. The documentary home does not load either file.

## Research evidence matrix

Evidence reviewed on 23 November 2026. Full chapter bibliographies are generated from the source records in `tools/air_chapters.py`.

| Finding | Basis, scope and units | Limits |
| --- | --- | --- |
| Delhi particulate sources vary by season and site | [TERI–ARAI, 2018](https://teriin.org/press-release/strong-policies-needed-clean-delhi-ncr-air-2025-arai-teri-report) used chemical analysis of PM₂.₅ and PM₁₀ samples from 20 locations and separate dispersion modelling. [DPCC's inventory](https://dpcc.delhi.gov.in/sites/default/files/DPCC/important-news/book_inventory_of_major_point_air_pollution_sources_in_delhi_merged.pdf) reports emitted mass estimates. | Two sampled seasons in the TERI–ARAI study. Emissions and ambient shares measure different things. The pages assign no fixed percentage to a source. |
| Secondary particles and regional transport matter | [CAQM expert review summary, 2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2230850&lang=2&reg=48) synthesises 2015–2025 source studies. [US EPA chemistry overview, 2025](https://www.epa.gov/system/files/documents/2025-08/pm_2024.pdf) describes gas-to-particle formation. | The chemistry mechanism has strong evidence. Source contributions depend on location, episodes and methods. |
| Mixing influences near-surface pollution | [Delhi winter boundary-layer study, 2021](https://doi.org/10.1029/2021JD035681) relates mixing-layer conditions to observed aerosol characteristics. | The slider uses conceptual levels. Real winds can disperse pollution or transport it into Delhi. |
| Particulate exposure affects respiratory and cardiovascular health | [WHO guidelines, 2021](https://www.who.int/publications/i/item/9789240034228) and [health guidance, 2024](https://www.who.int/tools/compendium-on-health-and-environment/air-pollution-and-health) synthesise global evidence. [WHO personal interventions](https://www.who.int/news-room/questions-and-answers/item/air-pollution-personal-interventions-and-risk-communication) covers exposure reduction. | Population findings and conceptual anatomy do not provide individual diagnoses or dose estimates. |
| Authority and delivery span several levels | [Air Act](https://www.indiacode.nic.in/bitstream/123456789/4323/1/air_act_1981.pdf), [CAQM directions and Act](https://caqm.nic.in/), [regional policy, 2022](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1841155&lang=2&reg=48) and [GRAP directions](https://environment.delhi.gov.in/doit-content/caqm). | Municipal and road responsibilities depend on the asset owner. A direction or announced plan does not establish on-ground delivery. |
| Delhi's annual PM series was lower in 2025 than 2024 | [CAQM annual release, January 2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2210935&lang=2&reg=48) reports Delhi annual PM₂.₅ and PM₁₀ concentrations in µg/m³ for 2018–2025. | The release is an aggregate and does not isolate policy effects. Other accountability indicators are marked unavailable where a verified comparable series was missing. |
| Beijing and London improved on specific monitored pollutants | [UNEP review](https://wedocs.unep.org/items/3e70d8e5-a90a-4b64-a7d2-bf49fcd6222a), [Beijing data](https://english.beijing.gov.cn/latest/news/202506/t20250604_4105331.html), [London monitoring table 7](https://www.london.gov.uk/media/105046/download#page=52) and [ULEZ evaluation](https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/environment-and-climate-change-publications/london-wide-ultra-low-emission-zone-one-year-report). Annual means in µg/m³. | Beijing citywide PM₂.₅ and central London roadside NO₂ are different measures. The ULEZ effect is a counterfactual estimate. The reported London direct costs have a specific reporting window. |

## Checks performed

- The HTTP preview returned 200 with a main heading at the documentary root and all 13 chapter routes.
- The asset validator passed 276 local HTML references, stylesheet URLs, fragment targets, image alternatives and caption continuity. All nine existing dashboard regression groups passed. JavaScript syntax and `git diff --check` passed.
- In Chromium, the home navigation opened the learning hub. Next-chapter links led through the Delhi, source, winter and health pages. Keyboard activation switched a city source and responsibility pathway. The pollution jar added and cleared particles, the trapped-air preset updated both sliders, and the alveoli view and college-student profile appeared on selection.
- The 320px phone frame exercised policy and personal-plan selection. Root client width matched scroll width for its 305px content area and for the government dashboard's 753px tablet content area.
- Clipboard copy succeeded on the standalone Action Lab page. Its download triggered Chromium's download event. The framed download reported initiation without exposing an event to the parent tab.
- The documentary homepage rendered the verified AQI readout, health model, city viewer and original brief in Chromium.

## Limits and follow-up

The skyline, jar, mixing layers and anatomy are schematic. The policy exercise is qualitative. A validated Delhi model would be needed for numeric forecasts. Beijing programme-wide costs and other comparable government performance data were left unavailable when the sources above did not establish them. No cross-city air-quality ranking is provided because the case files use different networks and pollutants.

The browser checks were targeted. This run did not repeat the original film playback suite, audit all 13 routes with axe, benchmark page performance, or exercise screen readers and physical mobile devices. Government source and policy reviews are editorial checks rather than independent regulatory or scientific sign-off. Production routing, hosting and publication require a separate deployment decision.

To regenerate the chapter HTML and sitemap, run `python3 tools/build_chapters.py`. The plain HTML and assets are maintained in the existing static release.

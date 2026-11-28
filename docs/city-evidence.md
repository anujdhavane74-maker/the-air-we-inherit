# City comparisons and the Clean-Air Action Lab

## Reading the case files

Both charts show an annual mean concentration in micrograms per cubic metre. The baseline bar represents the first reported year in the case. Both bars use a common zero-based scale ending at the highest reported concentration in the case. Percentage change is rounded to the nearest whole percent from the published concentrations. The year selector only offers published values. It does not interpolate missing years. The native range control and three single-tap controls wipe between two dated documentary photographs. Beijing pairs different viewpoints in February 2014 and September 2021. London pairs two views of Trafalgar Square in December 1952 and January 2020. These moments illustrate local history. They have their own dates and depict weather and visibility on individual days. They stay fixed as the reader changes the chart year. Credits and original licences appear in dist/assets/photos/photography.html.

| Case and monitoring scope | Year | Annual mean (µg/m³) |
| --- | --- | ---: |
| Beijing citywide PM₂.₅ | 2013 | 89.5 |
| Beijing citywide PM₂.₅ | 2021 | 33 |
| Beijing citywide PM₂.₅ | 2022 | 30 |
| Beijing citywide PM₂.₅ | 2023 | 32 |
| Beijing citywide PM₂.₅ | 2024 | 30.5 |
| Central London roadside NO₂ | 2016 | 93 |
| Central London roadside NO₂ | 2017 | 88 |
| Central London roadside NO₂ | 2018 | 81 |
| Central London roadside NO₂ | 2019 | 63 |
| Central London roadside NO₂ | 2020 | 36 |
| Central London roadside NO₂ | 2021 | 36 |
| Central London roadside NO₂ | 2022 | 39 |
| Central London roadside NO₂ | 2023 | 33 |

Beijing’s change is 59 µg/m³ (65.9%). Beijing’s official city portal reports the 2013 and 2024 measurements together. Its 2024 account of the city ecology bureau’s results supplies the three intermediate years and describes the effect of weather and regional transport on the 2023 reading. UNEP’s programme review documents interventions in heating, energy and vehicles. The before-and-after change alone cannot allocate a percentage to individual measures. [Beijing endpoints](https://english.beijing.gov.cn/latest/news/202506/t20250604_4105331.html) · [Intermediate years](https://english.beijing.gov.cn/specials/livablegreenbeijing/livablegreennews/202401/t20240104_3525383.html) · [UNEP programme review](https://wedocs.unep.org/items/3e70d8e5-a90a-4b64-a7d2-bf49fcd6222a)

The Great Smog photo introduces the city’s earlier coal-smoke crisis. The Clean Air Act 1956 gave local authorities smoke-control powers. The much later NO₂ series belongs to the traffic-emissions chapter. [London City Hall historical account](https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/environment-and-climate-change-publications/70-years-great-london-smog) · [Clean Air Act 1956](https://www.legislation.gov.uk/ukpga/Eliz2/4-5/52/enacted)

London’s change is 60 µg/m³ (64.5%). Table 7 of the Greater London Authority report groups observations by station type and location. This case uses the central roadside column. The publication included provisional late-2023 data. Its transport interventions include bus fleet upgrades and vehicle emissions standards. Its separate one-year ULEZ evaluation estimates effects against a modelled scenario. We do not use that estimate in the measured-year chart. [London monitoring report, table 7, p. 52](https://www.london.gov.uk/media/105046/download#page=52) · [ULEZ evaluation](https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/environment-and-climate-change-publications/london-wide-ultra-low-emission-zone-one-year-report)

The primary pollutant, population coverage and period differ between the two studies. Use each city’s own time trend. Comparing the two percentages does not rank the cities’ air or health. WHO’s 2021 annual guideline is 5 µg/m³ for PM₂.₅ and 10 µg/m³ for NO₂. Both final-year values still exceed their respective guidelines. [WHO guidelines by pollutant](https://www.who.int/teams/environment-climate-change-and-health/air-quality-and-health/health-impacts/types-of-pollutants)

## Policy briefs

The Delhi-NCR Commission for Air Quality Management’s 2022 policy covers mass transit, electrification, cleaner industrial energy, waste collection and construction dust. Its 2026 direction addresses demolition waste collection, handling and transport. The four options adapt these documented approaches into concrete proposals. The suggested partners, first steps, equity checks and monitoring indicators are editorial proposals. They do not constitute government mandates or quantified forecasts. [2022 regional policy](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1841155&lang=2&reg=48) · [2026 dust direction](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2230897&lang=1&reg=3)

For evaluation, compare equivalent seasons and record changes to activity, weather, monitoring coverage and background concentrations. A comparison area and a credible emissions inventory can help estimate additional effects. The site makes no numerical forecast for selecting a policy.

## Implementation and maintenance

The dependency-free citylab.js initialises the two mount points independently. All policy copy, fixed-source URLs and historical observations are held in that file. The lab keeps only a policy-ID list in local storage under air-inherit.policy-brief.v1. Invalid stored IDs are discarded. If storage is unavailable, the brief works in memory. Export creates a local plain-text file with implementation steps and sources. No data is submitted to an agency. Native checkboxes, select, buttons and disclosures support keyboard and touch operation.

To add a measurement, confirm the same pollutant, unit, averaging period and monitoring coverage. Add the source and year together, then check every displayed percentage against the underlying values and the baseline chart scale. Refresh the policy evidence when official guidance changes.

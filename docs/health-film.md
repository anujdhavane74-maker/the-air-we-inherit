# Health explainer and introductory film

## The evidence

| Editorial claim | Evidence |
| --- | --- |
| Fine particulate matter is defined by aerodynamic diameter of up to 2.5 µm. Small particles can penetrate deep into the lungs and may enter circulation. | [WHO Global Air Quality Guidelines Q&A](https://www.who.int/news-room/questions-and-answers/item/who-global-air-quality-guidelines), 2021. [WHO health consequences update](https://www.who.int/news/item/25-06-2024-what-are-health-consequences-of-air-pollution-on-populations), 2024. |
| Air travels through branching airways to alveoli, where gases are exchanged. | US National Heart, Lung, and Blood Institute, [The respiratory system](https://www.nhlbi.nih.gov/health/lungs/respiratory-system), 2022. |
| Air pollution increases population risks of respiratory disease, heart disease and stroke. | [WHO health consequences update](https://www.who.int/news/item/25-06-2024-what-are-health-consequences-of-air-pollution-on-populations), 2024. |
| Beijing implemented coal pollution and vehicle emission controls. Annual average PM₂.₅ fell by 35% from 2013 to 2017. | UN Environment Programme, [A Review of 20 Years' Air Pollution Control in Beijing](https://wedocs.unep.org/handle/20.500.11822/27645), 2019. This is an observed five-year change involving multiple measures. |
| London expanded the ULEZ and assessed roadside nitrogen dioxide. | Greater London Authority, [London-wide Ultra Low Emission Zone One Year Report](https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/environment-and-climate-change-publications/london-wide-ultra-low-emission-zone-one-year-report), 2025. |

The editorial panel reports WHO’s estimated 4.2 million worldwide premature deaths attributable to outdoor air pollution in 2019. This is a global population estimate. The child-health passage uses WHO’s synthesis of studies on children’s lung growth and changes in air quality. [WHO global burden](https://www.who.int/news-room/fact-sheets/detail/ambient-(outdoor)-air-quality-and-health) · [WHO child health evidence (PDF)](https://iris.who.int/bitstream/handle/10665/275545/WHO-CED-PHE-18.01-eng.pdf)

Particle paths, speeds, counts, and relative organ sizes in the visual are schematic. A selected stage illustrates where exposure can matter. The visualization does not estimate any individual’s dose, symptoms or outcomes. The five photographic locations and dates are credited independently from the years used for air-quality trends.

## Playback and accessibility

The preview is a 42-second, six-scene animated photographic essay with an original instrumental score and on-screen editorial text. The canonical MP4 is 1280 × 720, H.264/AAC, with the metadata placed before media for progressive playback. A 960 × 540 VP9/Opus WebM provides a second codec route. Video, poster and captions are requested only when a visitor opens the dialog. All are same-origin.

The modal uses native HTML dialog focus containment and Escape behavior, restores focus on close, and pauses playback on dismiss or document hide. Native media controls support pause, seek, volume, captions and fullscreen according to browser support. The film includes English WebVTT and a readable transcript. If reduced motion is requested, the film opens paused with its transcript expanded. The interactive anatomy schematic stops when offscreen, when the document is hidden, or when a visitor disables motion. Each stage has an equivalent text explanation, so the SVG is decorative to assistive technology.

## Reproduction and licensing

Run `python tools/render_film.py` from the checkout with Linux system fonts matching the source file, Pillow, NumPy, FFmpeg, libx264, libvpx-vp9, AAC and Opus. This optional build tool is not used to serve the application.

Photographs were cropped, color graded and animated. The film adaptation, original score, and poster are released under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Original photographs retain their own terms.

| Scene | Photographer | Photograph | Original terms |
| --- | --- | --- | --- |
| Delhi skyline, 2019 | Prami.ap90 | [Delhi air pollution 2019](https://commons.wikimedia.org/wiki/File:Delhi_air_pollution_2019.jpg) | CC BY-SA 4.0 |
| Beijing skyline, 2021 | N509FZ | [Skyline of Beijing CBD from the southeast](https://commons.wikimedia.org/wiki/File:Skyline_of_Beijing_CBD_from_the_southeast_(20210907074131).jpg) | CC BY-SA 4.0 |
| London, 2014 | Dave Pape | [Palace of Westminster viewed from the London Eye](https://commons.wikimedia.org/wiki/File:Palace_of_Westminster_viewed_from_the_London_Eye.jpg) | CC0 |
| Delhi rickshaw, 2014 | Biswarup Ganguly | [Cycle rickshaw on Chandni Chowk Road](https://commons.wikimedia.org/wiki/File:Cycle_Rickshaw_-_Chandni_Chowk_Road_-_Delhi_2014-05-13_3517.JPG) | CC BY 3.0 |
| Delhi skyline, 2006 | Ville Miettinen | [Smog in the skies of Delhi](https://commons.wikimedia.org/wiki/File:Smog_in_the_skies_of_Delhi,_India.jpg) | CC BY 2.0 |

"""Shared navigation and interactive learning layouts for the documentary."""
from html import escape

from air_chapters import PAGES

# Short titles pair with the full editorial title on the chapter page.
CHAPTERS = [
    ("Why Delhi?", "Find the sources that shape a day’s air.", "Explore the skyline", "delhi-hero.webp"),
    ("Where particles come from", "Add emissions to a jar and see them accumulate.", "Fill the pollution jar", "delhi-street.webp"),
    ("The winter trap", "Compare shallow and deep layers of mixing air.", "Compare two skies", "delhi-hero.webp"),
    ("Inside a breath", "Follow a fine particle from a street into the lungs.", "Follow a particle", "delhi-street.webp"),
    ("Who can fix this?", "Trace a pollution problem to the people with authority.", "Trace responsibility", "delhi-street.webp"),
    ("Government accountability", "Read Delhi’s annual particle record and inspect the agencies behind it.", "Read the dashboard", "delhi-hero.webp"),
    ("Your part in clean air", "Choose a role and find actions you can take.", "Choose your role", "delhi-street.webp"),
    ("Industry and institutions", "Examine the decisions a site, school or fleet can control.", "Explore commitments", "delhi-street.webp"),
    ("Collective action", "Compare coordinated interventions with existing practice.", "Compare scenarios", "delhi-street.webp"),
    ("The clean air roadmap", "Trace the work from an emergency response to long-term prevention.", "Explore the timeline", "delhi-hero.webp"),
    ("Lessons from two cities", "Trace the choices Beijing and London made over time.", "Explore the city timelines", "beijing.webp"),
    ("Build a cleaner Delhi", "Combine policies and make a personal action plan.", "Build a scenario", "delhi-street.webp"),
]
TRACKS = (
    ("Understand the air", "Air science", range(1, 5)),
    ("Find who can act", "Responsibility", range(5, 9)),
    ("Choose a response", "Solutions", range(9, 13)),
)

def nav(root, route):
    active = "Documentary" if not route else "Action Lab" if route == "action-lab" else "Understand & Act"
    links = []
    for label, path in (("Documentary", "index.html"), ("Understand & Act", "understand/"), ("Action Lab", "action-lab/")):
        current = ' aria-current="page"' if label == active and route in ("", "understand", "action-lab") else ' aria-current="location"' if label == active else ''
        links.append(f'<a href="{root}{path}"{current}>{escape(label)}</a>')
    groups = []
    for heading, _, indices in TRACKS:
        items = []
        for i in indices:
            path = PAGES[i][0]
            current = ' aria-current="page"' if path == route else ''
            items.append(f'<a href="{root}{path}/"{current}>{escape(CHAPTERS[i-1][0])}</a>')
        groups.append(f'<div><strong>{heading}</strong>{"".join(items)}</div>')
    return f'''<header class="site-mast"><div class="site-bar">
    <a class="site-brand" href="{root}index.html"><img src="{root}assets/mark.svg" alt="" width="32" height="32">Air Inherit<span>.</span></a>
    <nav class="mode-nav" aria-label="Primary navigation">{"".join(links)}</nav>
    <details class="chapter-menu"><summary><span class="menu-icon" aria-hidden="true"></span>Index</summary>
    <nav class="chapter-menu-content" aria-label="Site index"><div><strong>Documentary</strong>
    <a href="{root}index.html#chapters">Documentary chapters</a><a href="{root}index.html#delhi">Delhi AQI</a>
    <a href="{root}index.html#health">Health film chapter</a><a href="{root}index.html#cities">City comparisons</a>
    <a href="{root}index.html#lab">Policy brief builder</a><a href="{root}index.html#sources">Sources</a></div>
    {"".join(groups)}</nav></details></div></header>'''

def hub_cover(root):
    return f'''<section class="atlas-cover" data-wind-study>
      <div class="atlas-scene"><picture class="panorama"><source media="(max-width:600px)" srcset="{root}assets/photos/delhi-hero-small.webp">
      <img src="{root}assets/photos/delhi-hero.webp" alt="Delhi’s hazy skyline at sunset" fetchpriority="high"></picture>
      <div class="wrap scene-content"><div class="atlas-intro"><p class="field-label"><i></i> Interactive field guide</p>
      <h1>Understand the air<span>.</span></h1>
      <p>Explore what you breathe in Delhi, who can change it, and where to start.</p>
      <a class="guide-cta" href="#paths">Choose a chapter</a></div>
      <div class="moving-air" aria-hidden="true"></div><span class="location-tag">Delhi · Connaught Place</span></div></div>
      <section class="wind-console" aria-label="Wind experiment"><div class="wrap wind-console-inner">
      <div class="study-heading"><span>Conceptual model</span><h2>Move the air</h2></div>
      <div class="wind-options" role="group" aria-label="Wind strength">
      <button type="button" data-breeze="still" aria-pressed="true">Still</button>
      <button type="button" data-breeze="breeze" aria-pressed="false">Breeze</button>
      <button type="button" data-breeze="strong" aria-pressed="false">Strong wind</button></div>
      <p data-wind-note aria-live="polite">In still air, particles linger close to their source.</p>
      <noscript>Open the winter chapter to compare two mixing conditions.</noscript></div></section>
    </section>'''


def directory(root):
    panels = []
    switches = []
    for n,(title, short, indices) in enumerate(TRACKS):
        switches.append(f'<button type="button" data-track="{n}" aria-controls="path-{n}" aria-pressed="{str(n==0).lower()}">{escape(short)}</button>')
        rows = []
        for i in indices:
            route = PAGES[i][0]
            name, desc, _, _ = CHAPTERS[i-1]
            rows.append(f'<a class="chapter-row" data-chapter-link="{route}" href="{root}{route}/"><span><strong>{escape(name)}</strong><small>{escape(desc)}</small></span><span class="row-end" aria-hidden="true">↗</span></a>')
        panels.append(f'<section id="path-{n}" data-track-panel="{n}"><h3>{title}</h3>{"".join(rows)}</section>')
    return f'''<section class="guide-index" id="paths" data-directory>
      <div class="index-heading"><div><p class="field-label">Chapter index</p><h2>Pick a path.</h2></div>
      <p data-progress hidden></p></div>
      <div class="index-layout"><div class="track-controls" hidden role="group" aria-label="Choose a learning path">{"".join(switches)}</div>
      <div class="index-pages">{"".join(panels)}</div></div></section>'''

def chapter_top(index, group, root):
    short, desc, action, photo = CHAPTERS[index-1]
    headline = escape(short.rstrip('?.'))
    punctuation = '?' if short.endswith('?') else '.'
    return f'''<section class="chapter-cover"><picture class="panorama"><img src="{root}assets/photos/{photo}" alt=""></picture>
      <div class="wrap chapter-lead"><nav class="crumb" aria-label="Breadcrumb"><a href="{root}understand/">Understand &amp; Act</a> <span aria-hidden="true">/</span> {group}</nav>
      <h1>{headline}<span>{punctuation}</span></h1><p>{escape(desc)}</p>
      <a class="guide-cta" href="#activity">{escape(action)}</a></div></section>'''


def journey(index,root):
    route = PAGES[index][0]
    track = next(n for n, (_, _, indices) in enumerate(TRACKS) if index in indices)
    prev_route,prev = (PAGES[index-1][0], CHAPTERS[index-2][0]) if index>1 else ("understand","Field guide")
    next_route,nxt = (PAGES[index+1][0], CHAPTERS[index][0]) if index<len(PAGES)-1 else ("understand","Field guide")
    return f'''<section class="journey"><div class="completion"><button hidden type="button" data-complete="{route}" aria-pressed="false">Mark chapter complete</button>
      <a href="{root}understand/?path={track}#paths">All chapters</a></div>
      <nav aria-label="Chapter navigation"><a href="{root}{prev_route}/"><small>Previous</small><strong>{escape(prev)}</strong></a>
      <a href="{root}{next_route}/"><small>Next</small><strong>{escape(nxt)}</strong></a></nav></section>'''

QUIZ_CHOICES = {
    "understand": ("What can you tell from a clear-looking sky?", ("Visibility is good", "The air has zero fine particles"), 0),
    "understand/why-delhi": ("Which information helps explain a high reading today?", ("Only the number of cars", "The sources, weather and sampling location"), 1),
    "understand/pollution-sources": ("Which measurement describes the air at a monitor?", ("Particle mass per cubic metre", "Tonnes emitted per year"), 0),
    "understand/winter-trap": ("With the same emissions, which sky lets particles mix through more space?", ("A shallow stable layer", "A deeper mixing layer"), 1),
    "understand/health": ("What can the lung illustration show?", ("A possible pathway", "An individual diagnosis"), 0),
    "responsibility": ("Who can change how often city buses run?", ("One passenger", "Transport agencies and operators"), 1),
    "responsibility/government": ("Which record helps track long-term air quality?", ("A single emergency order", "Annual measurements with comparable coverage"), 1),
    "responsibility/citizens": ("Which action reduces emissions at the source?", ("Avoid burning waste", "Wear a particulate respirator"), 0),
    "responsibility/industries": ("What would help verify an industrial repair?", ("A promise to follow up", "A documented follow-up test"), 1),
    "collective-action": ("A plume crosses a state border. Which response fits?", ("Coordinate controls across the airshed", "Measure only at the city boundary"), 0),
    "solutions": ("Which plan directly targets a source of smoke?", ("Tree planting alone", "Reliable collection to prevent waste fires"), 1),
    "solutions/global-lessons": ("Which comparison is easier to interpret?", ("Different national AQI values", "Annual means for the same pollutant and site type"), 1),
    "action-lab": ("Two policies target the same vehicles. How should you compare them?", ("Add assumed AQI benefits", "Examine overlap and evidence"), 1),
}

def quick_check(route, question, answer, second, second_answer):
    prompt, alternatives, correct = QUIZ_CHOICES[route]
    choices = "".join(f'<button type="button" data-answer="{str(i == correct).lower()}" aria-pressed="false">{escape(option)}</button>' for i, option in enumerate(alternatives))
    return f'''<section class="experience check-section" data-quiz><p class="field-label">Knowledge check</p><h2>{escape(prompt)}</h2>
    <div class="controls" hidden aria-label="Answer the question">{choices}</div>
    <p data-feedback role="status"></p><details data-explanation><summary>{escape(question)}</summary><p>{escape(answer)}</p></details>
    <details><summary>{escape(second)}</summary><p>{escape(second_answer)}</p></details></section>'''

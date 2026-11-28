"""Build just the Phase 2 static routes. Run from any directory."""
from html import escape
from pathlib import Path
from xml.sax.saxutils import escape as xml_escape

from learning_layout import chapter_top, directory, hub_cover, journey, nav, quick_check
from air_chapters import FACTORS, GOVERNMENT, INDUSTRIES, PAGES, POLICIES, PROFILES, SOURCES

DIST = Path(__file__).resolve().parents[1] / "dist"
ORIGIN = "https://the-air-we-inherit-fieldnotes.belovedglove.chatgpt.site"
VERIFIED = "23 November 2026"

def source(key):
    title, url, _ = SOURCES[key]
    return f'<a href="{escape(url)}">{escape(title)}</a>'

def table(title, headings, rows):
    head = "".join(f'<th scope="col">{escape(h)}</th>' for h in headings)
    body = "".join("<tr>" + "".join(f'<td>{cell}</td>' for cell in row) + "</tr>" for row in rows)
    return f'<div class="table-scroll" tabindex="0" role="region" aria-label="{escape(title)}"><table><caption>{escape(title)}</caption><thead><tr>{head}</tr></thead><tbody>{body}</tbody></table></div>'

def disclosures(items):
    return "".join(f'<details><summary>{escape(label)}</summary><div>{body}</div></details>' for label, body in items)

def button(label, value, attr):
    return f'<button type="button" {attr}="{value}">{escape(label)}</button>'

def figure(kind, text, extra=""):
    return f'<div class="schematic {kind}" aria-hidden="true">{extra}<div class="particles"></div></div><p class="diagram-caption">{escape(text)}</p>'

def cities():
    picks = [(0, 0), (2, 1), (3, 2), (5, 3), (8, 4), (9, 5)]
    spans = '<div class="skyline"><i></i><i></i><i></i><i></i><i></i><i></i></div>'
    controls = "".join(button(FACTORS[f][0], p, 'data-pick') for f, p in picks)
    panels = "".join(f'<article data-panel="{p}"><h3>{escape(FACTORS[f][0])}</h3><p>{escape(FACTORS[f][3])}</p><p>{escape(FACTORS[f][2])}</p><p>{escape(FACTORS[f][7])}</p><p>{source("chemistry" if f == 9 else "panel" if f == 8 else "teri")}</p></article>' for f,p in picks)
    return f'''<section class="experience" data-picker data-city><h2>Explore the Delhi skyline</h2>
      <p>Select a source to trace its pathway and see who can act.</p>
      <div class="schematic city city-map">{spans}<div class="particles" aria-hidden="true"></div>
      <div class="controls hotspots" role="group" aria-label="Sources in the skyline">{controls}</div></div>
      <p class="diagram-caption">Conceptual skyline. Dots illustrate possible pathways and accumulation.</p>
      <div class="readout" aria-live="polite">{panels}</div></section>'''


def factors():
    items = []
    for name, kind, explanation, analogy, season, actors, local, policy in FACTORS:
        key = {"Secondary particles":"chemistry","Regional smoke":"panel","Weak winds and inversions":"winter","Season and geography":"panel"}.get(name, "teri")
        items.append((f'{name} · {kind}', f'<p>{escape(explanation)} {escape(analogy)}</p><dl><dt>Seasonal context</dt><dd>{escape(season)}</dd><dt>Who can act</dt><dd>{escape(actors)}</dd><dt>Citizen action</dt><dd>{escape(local)}</dd><dt>Structural response</dt><dd>{escape(policy)}</dd></dl><p>{source(key)}. The available evidence does not provide a fixed contribution for this factor across Delhi.</p>'))
    return '<section class="experience"><h2>Twelve factors behind a reading</h2>' + disclosures(items) + '</section>'

def jar():
    controls = "".join(button(label, i, "data-add") for i,label in enumerate(("Traffic","Dust","Combustion","Burning","Secondary formation")))
    return f'''<section class="experience" data-jar><h2>The Pollution Jar</h2>
      <div class="jar-workbench"><div class="jar-view">{figure("jar", "Conceptual model. Each click adds the same number of symbols for teaching purposes.")}</div>
      <div class="jar-actions"><h3>Add a source</h3><div class="controls" hidden>{controls}<button type="button" data-undo disabled>Undo last addition</button><button type="button" data-reset>Empty jar</button></div>
      <p data-result aria-live="polite">An empty jar. Real sources emit different amounts.</p>
      <noscript>The illustration represents a clear jar before sources are added.</noscript></div></div></section>'''


def winter():
    return f'''<section class="experience" data-winter><h2>Compare two winter skies</h2>
      <div class="compare"><article><h3>Air can mix and disperse</h3>{figure("mix open-air","Turbulent mixing distributes particles through a deeper layer.")}</article>
      <article><h3>Pollution builds up near the ground</h3>{figure("mix capped-air","A stable, shallow layer confines the same conceptual emissions.")}</article></div>
      <div data-winter-controls hidden><h3>Try the conceptual simulator</h3>
      <div class="controls"><button type="button" data-sky="open">Dispersing air</button><button type="button" data-sky="capped">Trapped air</button></div>
      <label>Wind strength <input type="range" min="1" max="5" value="3" data-wind></label>
      <label>Mixing layer depth <input type="range" min="1" max="5" value="3" data-layer></label>
      {figure("mix model","Equal emissions in each scenario. Sliders use illustrative levels, with no real AQI scale.")}
      <p data-result aria-live="polite"></p></div></section>'''

def particle():
    steps = [
      ("Outside air", "A fine particle can be emitted directly in smoke or form later from gases. It can move with surrounding air."),
      ("Nose and mouth", "You inhale a mixture of gases and particles. Some larger particles deposit here."),
      ("Airways", "Particles that remain airborne can move along branching airways. Some deposit along the way."),
      ("Lungs", "Fine particles can travel further into small passages. Where they land depends on particle properties and breathing."),
      ("Alveoli", "Fine particles can reach the tiny air sacs where oxygen passes into the bloodstream."),
      ("Effects beyond the lungs", "Pollution can trigger inflammation and changes in cardiovascular function. The schematic does not show a universal route into blood.")
    ]
    # Keep the overlay in the illustration's coordinate space at every screen size.
    anatomy = """<svg viewBox="0 0 480 280" class="particle-map" aria-hidden="true">
      <image href="../../assets/lungs.svg" width="480" height="280"/>
      <g class="breath-route" fill="none" stroke="#e4fa62" stroke-width="2" stroke-linecap="round">
        <path d="M214 13 C225 12 240 15 240 31"/>
        <path d="M240 31 V87"/>
        <path d="M240 87 Q240 99.9 208.6 116.3 Q208.6 125.5 197 144.6"/>
        <path d="M197 144.6 Q197 150.8 181 157.8 Q181 165 169 178"/></g>
      <g class="particle-stop" transform="translate(214 13)"><circle r="8" fill="#e4fa62" opacity=".23"/>
        <circle r="3.8" fill="#e4fa62" stroke="#273527" stroke-width="1.2"/></g>
      <g class="circulation-focus" fill="none" stroke="#eda892">
        <path d="M246 156 C237 147 232 157 235 165 Q238 172 246 177 Q258 166 258 159 C258 151 250 150 246 156Z" fill="#704b43"/>
        <circle cx="246" cy="163" r="21" stroke-dasharray="3 4"/></g></svg>"""
    return '<section class="experience" data-picker data-particle><h2>Follow One Particle</h2>' + figure("anatomy", "Select a stage to trace one possible route through the lungs.", anatomy) + '<div class="controls">' + "".join(button(name,i,"data-pick") for i,(name,_) in enumerate(steps)) + '</div><div class="readout" aria-live="polite">' + "".join(f'<article data-panel="{i}"><h3>{name}</h3><p>{body}</p></article>' for i,(name,body) in enumerate(steps)) + '</div><p>Check local air quality before strenuous outdoor activity. Schools can adapt outdoor schedules. Employers can change tasks, timing and breaks for outdoor workers and provide suitable respiratory protection where needed. Cleaner indoor air and effective filtration can reduce particle exposure. People with existing heart or lung conditions can follow their clinician’s advice. '+source("protection")+'</p></section>'

def responsibility():
    rows = [(0,"Traffic","Transport authorities","Fleet operators","Ask for service reliability figures and safe walking connections."),(1,"Building dust","Municipal and site regulators","Developers and contractors","Report recurring dust with a date and location through official channels."),(2,"Waste fires","Municipal waste services","Collection contractors","Ask for reliable pickup and follow-up on recurring fires."),(3,"Regional smoke","CAQM and implementing states","Agricultural services and residue buyers","Ask for district-level service and uptake data.")]
    return '<section class="experience" data-picker><h2>Who can fix this?</h2><div class="controls">'+''.join(button(name,i,"data-pick") for i,name,*_ in rows)+'</div><div class="readout" aria-live="polite">'+''.join(f'<article data-panel="{i}"><h3>{name}</h3><dl class="connections"><div><dt>Public authority</dt><dd>{agency}</dd></div><div><dt>Operator</dt><dd>{company}</dd></div><div><dt>Community</dt><dd>{action}</dd></div></dl></article>' for i,name,agency,company,action in rows)+'</div></section>'

def government():
    years = list(zip(range(2018, 2026), (114,109,95,105,98,100,105,97),(242,218,181,211,211,206,212,198)))
    bars = ''.join(f'<div><span>{y}</span><meter min="0" max="120" value="{p}" aria-label="{y} PM₂.₅">{p}</meter><span>{p}</span></div>' for y,p,_ in years)
    metrics = table("Other accountability indicators", ("Indicator", "Where to verify", "Status"), [
     ("Monitoring coverage", source("aqi"), "Station inventory available. Harmonised annual coverage series unavailable here."),
     ("Bus access and reliability", '<a href="https://transport.delhi.gov.in/">Delhi Transport Department</a>', "Comparable neighbourhood series unavailable here."),
     ("Dust, waste and industrial compliance", source("act"), "Directions available. Verified outcome series unavailable here."),
     ("Regional policy implementation", source("policy"), "Policy available. Delivery figures require agency-level verification.")])
    return '<section class="experience"><h2>Government accountability dashboard</h2><p>Delhi annual PM₂.₅, µg/m³. This is a dated official series through 2025. The 2020 pandemic disrupted usual activity. A trend alone does not isolate policy effects.</p><div class="bars">'+bars+'</div>'+table("Reported Delhi annual concentrations, µg/m³",("Year","PM₂.₅","PM₁₀"), [(str(y),str(p),str(q)) for y,p,q in years])+f'<p>{source("trend")}</p>'+metrics+'</section><section class="experience"><h2>Who controls which decisions?</h2>'+disclosures([(name,f'<dl><dt>What it controls</dt><dd>{escape(scope)}</dd><dt>Action</dt><dd>{escape(action)}</dd><dt>How to evaluate it</dt><dd>Request the published record and track {escape(metric[0].lower()+metric[1:])}.</dd></dl>') for name,scope,action,metric in GOVERNMENT])+'</section>'

def profiles():
    return '<section class="experience" data-picker><h2>What can I do in my situation?</h2><div class="controls">'+''.join(button(name,i,"data-pick") for i,(name,*_) in enumerate(PROFILES))+'</div><div class="readout" aria-live="polite">'+''.join(f'<article data-panel="{i}"><h3>{name}</h3><p>{first}</p><p>{second}</p></article>' for i,(name,first,second) in enumerate(PROFILES))+'</div><p>For a Delhi-NCR pollution complaint, use the SAMEER app listed by the <a href="https://app.cpcbccr.com/ccr">CPCB control room</a>. Confirm the issue falls within the channel’s scope and record the complaint reference.</p></section>'

def planner():
    choices = ("Avoid burning waste and use regular collection.", "Use shared or public transport on a feasible trip.", "Check dated local air quality before strenuous outdoor activity.", "Ask my institution how it protects people during pollution episodes.", "Report a recurring pollution issue through an official channel.", "Ask a public agency for one measurable improvement and a review date.")
    options = "".join(f'<label><input type="checkbox" value="{escape(c)}"> {escape(c)}</label>' for c in choices)
    return f'<section class="experience" data-plan><h2>My Clean Air Action Plan</h2><p>Select steps you can take this month. Your choices stay on this page until you copy or download them.</p><fieldset><legend>Personal and community actions</legend>{options}</fieldset><div class="controls" hidden><button type="button" data-download>Download text</button><button type="button" data-copy>Copy plan</button></div><label data-plan-output hidden>Shareable plan<textarea rows="6" readonly></textarea></label><p role="status"></p></section>'

def simulator():
    options = "".join(f'<label><input type="checkbox" value="{i}"> {name}</label>' for i,(name,*_) in enumerate(POLICIES))
    entries = []
    for i,(name,target,mechanism,time,actors,equity,barriers,key) in enumerate(POLICIES):
        entries.append((name,f'<dl><dt>Targets</dt><dd>{target}</dd><dt>Mechanism</dt><dd>{mechanism}</dd><dt>Delivery horizon</dt><dd>{time} (illustrative)</dd><dt>Stakeholders</dt><dd>{actors}</dd><dt>Cost and equity</dt><dd>{equity}</dd><dt>Barrier</dt><dd>{barriers}</dd><dt>Evidence</dt><dd>{source(key)}. Confidence is higher in the mechanism than in the size of the Delhi-wide impact.</dd></dl>'))
    return f'<section class="experience" data-policy><h2>Build a Cleaner Delhi</h2><p>Educational comparison. Baseline assumes existing policies continue. Coordinated action assumes the chosen measures are delivered as described. Weather, overlap and the pace of implementation remain uncertain.</p><fieldset><legend>Choose interventions</legend>{options}</fieldset><div class="compare"><article><h3>Business as usual</h3><p>Existing efforts continue. The exercise assumes no additional service or enforcement from your selection.</p></article><article><h3>Coordinated action</h3><p data-result aria-live="polite">Select policies to see which sources and delivery partners they bring together.</p><ul data-combination></ul></article></div><div class="policy-details">{disclosures(entries)}</div><p><a href="../index.html#lab">Open the documentary’s policy brief builder</a></p></section>'

def global_lessons(root):
    milestones = [
      ("Beijing · 1998","Intensified controls on fuel, coal combustion and vehicles.","beijing"),
      ("Beijing · 2013–2017","The five-year clean air plan combined local changes and regional controls. Annual PM₂.₅ fell from 89.5 to 58 µg/m³.","beijing"),
      ("Beijing · 2024","Official citywide annual PM₂.₅ reached 30.5 µg/m³. Weather and regional pollution still affect individual years.","beijing24"),
      ("London · 1952–1956","The Great Smog was followed by the Clean Air Act of 1956 and smoke control powers.","smog"),
      ("London · 2019–2023","ULEZ began in central London and expanded citywide in August 2023. Central roadside NO₂ fell from 93 µg/m³ in 2016 to 33 µg/m³ in 2023. This trend includes several policies and changes in travel.","london"),
      ("London · 2025 reporting","The GLA estimated outer London roadside NO₂ to be up to 4.8% lower during the first year than expected without the London-wide expansion. The Assembly reported approximately £120m in scheme direct costs for the period from expansion through 26 April 2025.","ulez"),
    ]
    matrix = [
       ("Clean heat and industrial controls", "Beijing changed heating fuels and tightened industrial controls.", "Support cleaner energy and verifiable stack limits.", "Grid and fuel affordability. A comparable programme-wide cost is unavailable here.", "High for the broad mechanism. Local effect requires evaluation."),
       ("Vehicle standards and cleaner buses", "London combined fleet improvement with emissions zones.", "Improve service and compliance before pricing access.", "Equity for small operators and people with limited alternatives.", "Moderate for the isolated ULEZ effect because the counterfactual is modelled."),
       ("Regional source management", "Beijing and surrounding jurisdictions worked on controls across the region.", "Use CAQM coordination to align measures and publish shared outcomes.", "Responsibilities and implementation capacity differ across states.", "Strong evidence that transport across boundaries matters. Delhi impact depends on delivery."),
    ]
    data = [("Beijing citywide","PM₂.₅","2013","89.5"),("Beijing citywide","PM₂.₅","2017","58"),("Beijing citywide","PM₂.₅","2024","30.5"),("Central London roadside","NO₂","2016","93"),("Central London roadside","NO₂","2023","33 (provisional in report)")]
    return '<section class="experience"><h2>Two cities, two timelines</h2><div class="compare city-photos"><img loading="lazy" width="480" height="270" src="'+root+'assets/photos/beijing-card.webp" alt="Beijing city skyline"><img loading="lazy" width="480" height="270" src="'+root+'assets/photos/london-card.webp" alt="London at Trafalgar Square"></div>'+disclosures([(title,f'<p>{body}</p><p>{source(key)}</p>') for title,body,key in milestones])+table("Annual monitored concentrations in µg/m³",("Network scope","Pollutant","Year","Annual mean"),data)+'<p>For a like-for-like comparison, use annual means for the same pollutant and matched monitor types. These series support within-city change only. See the <a href="'+root+'index.html#cities">documentary city viewer</a> for more measured years.</p>'+table("Which policies could transfer?",("Policy","City experience","Delhi application","Challenges","Evidence confidence"),matrix)+'</section>'

def supplement(route, root):
    return {
      "understand/why-delhi": lambda: cities()+factors(),
      "understand/pollution-sources": lambda: jar()+factors(),
      "understand/winter-trap": winter,
      "understand/health": particle,
      "responsibility": responsibility,
      "responsibility/government": government,
      "responsibility/citizens": lambda: profiles()+planner(),
      "responsibility/industries": lambda: '<section class="experience"><h2>Measurable commitments</h2>'+disclosures([(name,f'<p>{body}</p>') for name,body in INDUSTRIES])+'</section>',
      "collective-action": simulator,
      "solutions": lambda: '<section class="experience"><h2>From response to prevention</h2>'+disclosures([
         ("During an episode", "<p>Communicate exposure precautions, protect workers and apply the current GRAP directions where triggered.</p>"),
         ("Over the next budget cycle", "<p>Fund cleaner buses, reliable waste collection and inspections. Publish delivery milestones and coverage.</p>"),
         ("Across several years", "<p>Reduce industrial and transport emissions, support agricultural alternatives and maintain comparable regional monitoring.</p>")])+'</section>',
      "solutions/global-lessons": lambda: global_lessons(root),
      "action-lab": lambda: simulator()+planner(),
    }.get(route, lambda: "")()

def build():
    for index, (route, group, title, simple, deeper, evidence, question, answer) in enumerate(PAGES):
        root = "../" * len(route.split("/"))
        canonical = f'{ORIGIN}/{route}/'
        bibliography = disclosures([(SOURCES[key][0],f'<p>{escape(SOURCES[key][2])}</p><p>{source(key)}</p>') for key in evidence])
        source_root = {
          "understand/why-delhi":"#delhi", "understand/health":"#health",
          "solutions/global-lessons":"#cities", "action-lab":"#lab"
        }.get(route,"#chapters")
        second_question, second_answer = {
          "Understand": ("What does AQI tell you?", "It puts pollutant concentrations into a unitless index. A dated reading describes its reporting period and place."),
          "Responsibility": ("Does every group have the same power to cut emissions?", "No. Agencies and operators control infrastructure, standards and operations. Communities can push for change and help verify progress."),
          "Act": ("What makes a clean-air promise measurable?", "A defined indicator, a starting baseline, a responsible organisation and a date for checking the result."),
        }[group]
        checks = quick_check(route, question, answer, second_question, second_answer)
        cover = chapter_top(index, group, root) if index else hub_cover(root)
        activity = supplement(route, root) if index else directory(root)
        reading_title = escape(title) if index else "Understand more"
        learning = f'<div class="lesson-spread"><section class="intro"><p class="field-label">Explain like I’m five</p><p>{escape(simple)}</p></section><section class="reading"><h2>{reading_title}</h2><p>{escape(deeper)}</p></section></div>'
        content = (f'<div id="activity">{activity}</div>' + learning) if index else (activity + learning)
        end = journey(index, root) if index else '<p class="back-index"><a href="#paths">Return to chapter index</a></p>'
        markup = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive">
<meta name="description" content="{escape(simple)}">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; form-action 'none'">
<title>{escape(title)} | The Air We Inherit</title>
<link rel="canonical" href="{canonical}">
<link rel="icon" href="{root}assets/mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="{root}style.css">
<link rel="stylesheet" href="{root}navigation.css">
<link rel="stylesheet" href="{root}chapters.css">
<script defer src="{root}navigation.js"></script>
<script defer src="{root}guide.js"></script>
<script defer src="{root}chapters.js"></script>
</head>
<body class="learning">
<a class="skip" href="#main">Skip to content</a>
{nav(root, route)}
<main id="main">
  {cover}
  <div class="wrap chapter-body">
    {content}
    {checks}
    <section class="experience" id="evidence"><h2>Explore the evidence</h2><p>Sources reviewed {VERIFIED}.</p>{bibliography}</section>
    <a class="documentary-link" href="{root}index.html{source_root}">Visit the documentary chapter</a>
    {end}
  </div>
</main>
<footer><div class="wrap foot"><a class="brand" href="{root}index.html">Air Inherit.</a><a href="{root}assets/photos/photography.html">Photography and credits</a><a href="{root}index.html#sources">Documentary sources</a></div></footer>
</body>
</html>
"""
        destination = DIST / route / "index.html"
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_text(markup, encoding="utf-8")
    home = DIST / "index.html"
    original = home.read_text(encoding="utf-8")
    start = original.index("<header ")
    stop = original.index("</header>", start) + len("</header>")
    home.write_text(original[:start] + nav("", "") + original[stop:], encoding="utf-8")
    urls = "".join(f'<url><loc>{xml_escape(ORIGIN + "/" + r + "/")}</loc></url>\n' for r,*_ in PAGES)
    (DIST / "sitemap.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<url><loc>{ORIGIN}/</loc></url>\n{urls}</urlset>\n', encoding="utf-8")

if __name__ == "__main__":
    build()

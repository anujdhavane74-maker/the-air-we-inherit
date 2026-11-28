/* Editorial case files and the policy brief builder. All content is curated locally. */
(() => {
  'use strict';

  const sources = {
    beijing: [
      'Beijing municipal government · 2013 and 2024',
      'https://english.beijing.gov.cn/latest/news/202506/t20250604_4105331.html'
    ],
    intervening: [
      'Beijing municipal government · 2021 to 2023',
      'https://english.beijing.gov.cn/specials/livablegreenbeijing/livablegreennews/202401/t20240104_3525383.html'
    ],
    unep: [
      'UN Environment Programme · Beijing review',
      'https://wedocs.unep.org/items/3e70d8e5-a90a-4b64-a7d2-bf49fcd6222a'
    ],
    london: [
      'Greater London Authority · Table 7, p. 52 (PDF)',
      'https://www.london.gov.uk/media/105046/download#page=52'
    ],
    smog: [
      'Greater London Authority · The Great Smog and the 1956 Clean Air Act',
      'https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/environment-and-climate-change-publications/70-years-great-london-smog'
    ],
    ulez: [
      'Greater London Authority · ULEZ evaluation',
      'https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/environment-and-climate-change-publications/london-wide-ultra-low-emission-zone-one-year-report'
    ],
    who: [
      'WHO · Annual air-quality guidelines',
      'https://www.who.int/teams/environment-climate-change-and-health/air-quality-and-health/health-impacts/types-of-pollutants'
    ],
    ncr: [
      'CAQM · Regional clean-air policy, 2022',
      'https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1841155&lang=2&reg=48'
    ],
    dust: [
      'CAQM · Construction dust direction, 2026',
      'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2230897&lang=1&reg=3'
    ]
  };

  const cases = {
    beijing: {
      city: 'Beijing',
      country: 'China',
      pollutant: 'PM₂.₅',
      scope: 'Citywide annual mean',
      guideline: 5,
      levels: [
        [2013, 89.5],
        [2021, 33],
        [2022, 30],
        [2023, 32],
        [2024, 30.5]
      ],
      title: 'The coal beneath the skyline',
      photos: {
        old: ['beijing-archive.webp', '22 Feb 2014', 'Beijing’s buildings recede into grey haze.'],
        newer: ['beijing.webp', '7 Sep 2021', 'China Zun rises above office towers under a blue sky.'],
        note: 'Two Beijing skylines photographed from different viewpoints.'
      },
      story:
        'Behind a clearer skyline were decisions about boilers, fuel and transport. Beijing tackled coal-fired boilers, changed how it supplied energy and tightened vehicle emissions controls. Cleaner air took years of work across several sectors.',
      method:
        'The selected years come from Beijing’s published annual averages. The gap between 2013 and 2021 spans eight years. Weather and pollution carried in from the surrounding region also affect the readings.',
      references: ['beijing', 'intervening', 'unep', 'who']
    },
    london: {
      city: 'London',
      country: 'United Kingdom',
      pollutant: 'NO₂',
      scope: 'Central roadside annual mean',
      guideline: 10,
      levels: [
        [2016, 93],
        [2017, 88],
        [2018, 81],
        [2019, 63],
        [2020, 36],
        [2021, 36],
        [2022, 39],
        [2023, 33]
      ],
      title: 'A change at the kerb',
      photos: {
        old: [
          'london-archive.webp',
          'Dec 1952',
          'Nelson’s Column is a dark silhouette in the Great Smog.'
        ],
        newer: [
          'london-square.webp',
          '28 Jan 2020',
          'People cross Trafalgar Square beneath Nelson’s Column.'
        ],
        note: 'Trafalgar Square during the Great Smog and decades later.'
      },
      story:
        'Coal smoke helped turn London’s fog deadly in 1952. The 1956 Clean Air Act gave councils powers to control smoke. Decades later, London targeted traffic emissions with cleaner buses and its Ultra Low Emission Zone. The chart tracks roadside nitrogen dioxide during this later chapter.',
      method:
        'These averages cover central London roadside monitors. The report flags late-2023 data as provisional at publication. The trend includes other changes in travel and emissions. A separate ULEZ evaluation uses a modelled comparison to estimate the effect of the zone.',
      references: ['smog', 'london', 'ulez', 'who']
    }
  };

  const policies = [
    {
      id: 'buses',
      sector: 'Transport',
      title: 'Run cleaner buses',
      summary: 'Start with the routes people depend on most.',
      basis:
        'London paired fleet upgrades with vehicle emissions standards. Delhi-NCR’s regional policy includes mass transit and electrification.',
      start:
        'Choose one busy corridor. Record service frequency and roadside NO₂ before changing its fleet.',
      lead: 'Delhi Transport Department and bus operators',
      check:
        'Publish kilometres operated by zero-tailpipe-emission buses, missed trips and roadside NO₂ by season.',
      equity:
        'Keep fares and service frequency in view so the transition still serves people without other travel options.',
      refs: ['london', 'ncr'],
      icon: 'bus'
    },
    {
      id: 'heat',
      sector: 'Industry',
      title: 'Replace polluting heat',
      summary: 'Help small factories transition their boilers.',
      basis:
        'Beijing’s programme included coal-fired boiler controls. The NCR policy calls for affordable cleaner fuels and technology.',
      start:
        'Survey boilers in one industrial cluster. Identify affordable alternatives and technical support before scheduling conversions.',
      lead: 'State pollution control boards, industry associations and energy suppliers',
      check:
        'Record fuel use and verify stack particulate emissions before and after conversion at comparable production loads.',
      equity: 'Include smaller firms and workers in the financing and training plan.',
      refs: ['unep', 'ncr'],
      icon: 'factory'
    },
    {
      id: 'debris',
      sector: 'Construction',
      title: 'Contain demolition dust',
      summary: 'Follow debris from the building site to disposal.',
      basis:
        'CAQM’s 2026 direction addresses dust from construction and demolition, including collection sites and tracking waste transport.',
      start:
        'Map disposal points and inspection gaps for one municipal ward. Check how contractors store and transport dusty materials.',
      lead: 'Municipal bodies, development authorities and site contractors',
      check:
        'Track uncovered loads, corrected inspection failures and receipts from authorised waste facilities.',
      equity:
        'Give small contractors practical access to collection points and clear instructions for safe handling.',
      refs: ['dust'],
      icon: 'building'
    },
    {
      id: 'waste',
      sector: 'Waste',
      title: 'Prevent waste burning',
      summary: 'Make collection reliable where burning recurs.',
      basis:
        'CAQM’s regional policy connects material recovery and collection with preventing waste dumping and burning.',
      start:
        'Ask residents and sanitation workers to map recurring burn sites. Check collection gaps before planning enforcement.',
      lead: 'Municipal sanitation teams and ward offices',
      check:
        'Publish collection completion and repeat verified burn incidents per ward. Record changes in reporting coverage.',
      equity:
        'Include informal waste workers in collection planning and provide a way to report missed pickups.',
      refs: ['ncr'],
      icon: 'leaf'
    }
  ];

  const iconPaths = {
    bus: '<rect x="4" y="3" width="16" height="16" rx="3"/><path d="M4 11h16M7 19v2m10-2v2M7 7h10"/><circle cx="8" cy="15" r=".8"/><circle cx="16" cy="15" r=".8"/>',
    factory: '<path d="M3 20V11l6-4v5l6-4v4h5v8ZM17 12V3h3v9M6 16h2m3 0h2m3 0h2"/>',
    building: '<path d="M3 21h18M6 21V7h11v14M4 7l8-4 7 4M9 11h1m3 0h1m-5 4h1m3 0h1"/>',
    leaf: '<path d="M20 3C9 3 4 8 4 14a6 6 0 0 0 6 6c6 0 10-6 10-17ZM3 21l12-12"/>'
  };
  const icon = (name) =>
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="25" height="25" aria-hidden="true">' +
    iconPaths[name] +
    '</svg>';

  function appendSources(parent, keys) {
    for (const key of keys) {
      const [label, url] = sources[key];
      const link = document.createElement('a');
      link.href = url;
      link.textContent = label;
      parent.append(link);
    }
  }

  function startCases(root) {
    root.innerHTML = `<div class="case-picker" role="group" aria-label="Select a city case study">
      <button type="button" data-city="beijing" aria-pressed="true">Beijing</button><button type="button" data-city="london" aria-pressed="false">London</button>
    </div>
    <div class="case-grid">
      <figure class="case-photo"><div class="case-wipe">
        <img loading="lazy" decoding="async" width="900" height="700" alt="" id="case-new-photo">
        <img loading="lazy" decoding="async" width="900" height="700" alt="" id="case-old-photo">
        <div class="case-photo-title"><span id="case-country" class="case-kicker"></span><strong id="case-place"></strong></div>
        <span class="case-wipe-line" aria-hidden="true"><span>↔</span></span>
        <input type="range" id="case-wipe-input" min="0" max="100" step="1" value="50" aria-label="Reveal the archive photograph" aria-describedby="case-photo-note">
      </div><figcaption><div class="case-photo-choices" role="group" aria-label="Photo comparison views">
        <button data-wipe="100" type="button" id="case-old-date"></button><button data-wipe="50" type="button">Split view</button><button data-wipe="0" type="button" id="case-new-date"></button>
        </div><small id="case-photo-note"></small></figcaption></figure>
      <div class="case-console">
        <span class="case-kicker">Historical measurements</span>
        <h3 id="case-head"></h3>
        <p id="case-scope"></p>
        <div class="case-bars" aria-label="Comparison of published annual means">
          <div class="case-bar-row"><small id="case-baseline-year"></small><strong id="case-baseline-value"></strong><svg aria-hidden="true" viewBox="0 0 100 3" preserveAspectRatio="none"><rect id="case-baseline-bar" width="100" height="3"/></svg></div>
          <div class="case-bar-row case-current"><small id="case-selected-year"></small><strong id="case-selected-value"></strong><svg aria-hidden="true" viewBox="0 0 100 3" preserveAspectRatio="none"><rect id="case-selected-bar" height="3"/></svg></div>
        </div>
        <label class="case-select-label" for="case-select">Explore a reported year</label><select id="case-select"></select>
        <p class="case-reading" id="case-reading" role="status"></p>
      </div>
    </div>
    <div class="case-notes"><div><h4>What changed</h4><p id="case-story"></p></div>
    <details class="case-method"><summary>Evidence and reading notes</summary><p id="case-method"></p><p id="case-guide"></p><p>Beijing measures citywide particles. London measures a roadside gas in the city centre. Each comparison follows one pollutant within one place.</p><div class="case-links"></div></details></div>`;

    let current;
    const find = (id) => root.querySelector('#case-' + id);
    const select = find('select');
    const wipeInput = find('wipe-input');
    const wipe = root.querySelector('.case-wipe');
    function setWipe(percent) {
      wipeInput.value = String(percent);
      wipe.style.setProperty('--case-wipe', percent + '%');
      wipeInput.setAttribute(
        'aria-valuetext',
        percent + '% archive photograph, ' + (100 - percent) + '% later photograph'
      );
      for (const button of root.querySelectorAll('[data-wipe]')) {
        button.setAttribute('aria-pressed', String(Number(button.dataset.wipe) === percent));
      }
    }
    wipeInput.addEventListener('input', () => setWipe(Number(wipeInput.value)));
    root.querySelector('.case-photo-choices').addEventListener('click', (event) => {
      const choice = event.target.closest('[data-wipe]');
      if (choice) setWipe(Number(choice.dataset.wipe));
    });
    function renderReading() {
      const baseline = current.levels[0];
      const selected = current.levels[select.selectedIndex];
      const reduction = Math.round(100 * (1 - selected[1] / baseline[1]));
      const scale = Math.max(...current.levels.map((entry) => entry[1]));
      find('baseline-year').textContent = 'Baseline · ' + baseline[0];
      find('baseline-value').textContent = baseline[1] + ' µg/m³';
      find('selected-year').textContent = 'Selected · ' + selected[0];
      find('selected-value').textContent = selected[1] + ' µg/m³';
      find('baseline-bar').setAttribute('width', String((100 * baseline[1]) / scale));
      find('selected-bar').setAttribute('width', String((100 * selected[1]) / scale));
      find('reading').textContent =
        selected[0] === baseline[0]
          ? selected[0] + ' is the starting point for this comparison.'
          : selected[0] +
            ' averaged ' +
            Math.abs(reduction) +
            '% ' +
            (reduction >= 0 ? 'below' : 'above') +
            ' the ' +
            baseline[0] +
            ' baseline.';
    }
    function showCity(id) {
      current = cases[id];
      for (const button of root.querySelectorAll('[data-city]')) {
        button.setAttribute('aria-pressed', String(button.dataset.city === id));
      }
      const { old, newer, note } = current.photos;
      find('old-photo').src = 'assets/photos/' + old[0];
      find('old-photo').alt = old[2];
      find('new-photo').src = 'assets/photos/' + newer[0];
      find('new-photo').alt = newer[2];
      find('old-date').textContent = old[1];
      find('new-date').textContent = newer[1];
      find('photo-note').textContent =
        note +
        ' Drag the divider to compare these moments. The chart uses separate annual measurements.';
      setWipe(50);
      find('country').textContent = current.country;
      find('place').textContent = current.city;
      find('head').textContent = current.title;
      find('scope').textContent = current.scope + ' ' + current.pollutant + ' concentration';
      find('story').textContent = current.story;
      find('method').textContent = current.method;
      find('guide').textContent =
        'For context, the WHO annual guideline for ' +
        current.pollutant +
        ' is ' +
        current.guideline +
        ' µg/m³. Both endpoint years were above it.';
      select.replaceChildren(...current.levels.map(([year]) => new Option(String(year), String(year))));
      select.selectedIndex = select.options.length - 1;
      const links = root.querySelector('.case-links');
      links.replaceChildren();
      appendSources(links, current.references);
      renderReading();
    }
    root.querySelector('.case-picker').addEventListener('click', (event) => {
      const choice = event.target.closest('[data-city]');
      if (choice) showCity(choice.dataset.city);
    });
    select.addEventListener('change', renderReading);
    showCity('beijing');
  }

  const storageKey = 'air-inherit.policy-brief.v1';
  function loadSelection() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (Array.isArray(saved))
        return new Set(policies.filter((p) => saved.includes(p.id)).map((p) => p.id));
    } catch {
      /* Private browsing can disable persistent storage. */
    }
    return new Set(['buses']);
  }

  function startLab(root) {
    const selected = loadSelection();
    root.innerHTML = `<div class="lab-grid"><div class="lab-choices"><fieldset><legend>Choose policies for Delhi</legend><div class="lab-options"></div></fieldset></div>
    <section class="lab-brief" aria-labelledby="lab-brief-title"><span class="case-kicker">Delhi / Policy brief</span>
      <h3 id="lab-brief-title">Your action brief</h3><p class="lab-count" role="status"></p>
      <div class="lab-results"></div><button type="button" class="lab-download">Download brief (.txt)</button>
      <small class="lab-disclosure">Planning exercise. Projected AQI changes require local emissions and weather modelling.</small>
    </section></div>`;
    const list = root.querySelector('.lab-options');
    const results = root.querySelector('.lab-results');
    const download = root.querySelector('.lab-download');
    for (const policy of policies) {
      const label = document.createElement('label');
      label.className = 'lab-option';
      // Only editorial strings from the static policy records enter this template.
      label.innerHTML = `<input type="checkbox" value="${policy.id}" aria-labelledby="lab-name-${policy.id}" aria-describedby="lab-caption-${policy.id}"><span class="lab-icon">${icon(policy.icon)}</span><span><small>${policy.sector}</small><strong id="lab-name-${policy.id}">${policy.title}</strong><span class="lab-summary" id="lab-caption-${policy.id}">${policy.summary}</span></span><span class="lab-check" aria-hidden="true"></span>`;
      label.querySelector('input').checked = selected.has(policy.id);
      list.append(label);
    }
    function render() {
      const active = policies.filter((policy) => selected.has(policy.id));
      root.querySelector('.lab-count').textContent =
        active.length === 0
          ? 'Choose a policy to start your brief.'
          : active.length + (active.length === 1 ? ' policy selected.' : ' policies selected.');
      download.disabled = !active.length;
      results.replaceChildren();
      for (const policy of active) {
        const details = document.createElement('details');
        details.className = 'lab-plan';
        if (active.length === 1) details.open = true;
        details.innerHTML = `<summary>${policy.title}</summary><p>${policy.basis}</p><dl>
          <dt>First step</dt><dd>${policy.start}</dd><dt>Who to involve</dt><dd>${policy.lead}</dd>
          <dt>What to measure</dt><dd>${policy.check}</dd><dt>Who could be missed?</dt><dd>${policy.equity}</dd></dl><div class="case-links"></div>`;
        appendSources(details.querySelector('.case-links'), policy.refs);
        results.append(details);
      }
    }
    list.addEventListener('change', (event) => {
      const input = event.target;
      if (input.type !== 'checkbox') return;
      if (input.checked) selected.add(input.value);
      else selected.delete(input.value);
      try {
        localStorage.setItem(storageKey, JSON.stringify([...selected]));
      } catch {
        /* Preserve in-memory choices. */
      }
      render();
    });
    download.addEventListener('click', () => {
      const active = policies.filter((policy) => selected.has(policy.id));
      if (!active.length) return;
      const body = active
        .map((p) =>
          [
            p.title.toUpperCase(),
            p.basis,
            'First step: ' + p.start,
            'Who to involve: ' + p.lead,
            'What to measure: ' + p.check,
            'Equity check: ' + p.equity,
            'Evidence:',
            ...p.refs.map((k) => sources[k].join(' — '))
          ].join('\n')
        )
        .join('\n\n');
      const content =
        'THE AIR WE INHERIT\nDelhi clean-air action brief\n\n' +
        body +
        '\n\nThese are proposed implementation steps. Seasonal comparisons and a control area can help evaluate change. This exercise does not calculate a future AQI.\n';
      const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'delhi-clean-air-brief.txt';
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    });
    render();
  }

  const caseRoot = document.getElementById('cities-app');
  const labRoot = document.getElementById('lab-app');
  if (caseRoot) startCases(caseRoot);
  if (labRoot) startLab(labRoot);
})();

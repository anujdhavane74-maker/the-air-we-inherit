/* Delhi's observed city bulletin. The independently maintained transport also
   contains model output. Read only its dated CPCB bulletin record. */
(() => {
  'use strict';
  const feed = 'https://apoorvsingh090.github.io/india-air-quality-tracker/data/latest.json';
  const bulletinBase = 'https://cpcb.gov.in/upload/Downloads/AQI_Bulletin_';
  const hour = 3_600_000;
  const bands = [
    [50, 'Good'],
    [100, 'Satisfactory'],
    [200, 'Moderate'],
    [300, 'Poor'],
    [400, 'Very poor'],
    [500, 'Severe']
  ];
  const band = (aqi) => bands.find(([upper]) => aqi <= upper)[1];
  const bulletinURL = (date) => bulletinBase + date.replaceAll('-', '') + '.pdf';
  const formatDay = (date, short = false) =>
    new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: short ? 'short' : 'long',
      ...(short ? {} : { year: 'numeric' }),
      timeZone: 'UTC'
    }).format(new Date(date + 'T00:00:00Z'));
  const archive = [
    [10, 299, 'PM10, PM2.5', 58],
    [11, 313, 'PM2.5, PM10', 58],
    [12, 350, 'PM10, PM2.5', 57],
    [13, 373, 'PM10, PM2.5', 59],
    [14, 367, 'PM2.5, PM10', 59],
    [15, 290, 'PM10, PM2.5', 58],
    [16, 275, 'PM2.5', 59],
    [17, 204, 'PM2.5', 58],
    [18, 232, 'PM2.5', 58],
    [19, 280, 'PM2.5', 56],
    [20, 270, 'PM2.5', 57],
    [21, 265, 'PM2.5', 56],
    [22, 239, 'PM2.5', 56],
    [23, 260, 'PM2.5', 58]
  ].map(([day, aqi, pollutant, reporting]) => ({
    date: '2026-11-' + String(day).padStart(2, '0'),
    aqi,
    pollutant,
    reporting,
    total: 59
  }));

  function parseBulletin(payload, now = Date.now()) {
    const delhi = Array.isArray(payload?.cities) && payload.cities.find((city) => city?.id === 'delhi');
    const b = delhi?.bulletin;
    if (
      payload?.sources?.bulletin?.status !== 'ok' ||
      !b ||
      !/^\d{4}-\d{2}-\d{2}$/.test(b.date) ||
      !Number.isInteger(b.aqi) ||
      b.aqi < 0 ||
      b.aqi > 500
    )
      throw Error('Missing or invalid bulletin');
    const end = Date.parse(b.date + 'T16:00:00+05:30');
    if (!Number.isFinite(end) || new Date(end).toISOString().slice(0, 10) !== b.date || end > now)
      throw Error('Invalid observation date');
    const { reporting, total } = b.stations || {};
    const validStations =
      Number.isInteger(reporting) &&
      Number.isInteger(total) &&
      reporting > 0 &&
      total >= reporting &&
      total <= 200;
    const pollutants =
      typeof b.pollutant === 'string'
        ? b.pollutant
            .toUpperCase()
            .split(/[,/]+/)
            .map((s) => s.trim())
        : [];
    const allowed = ['PM2.5', 'PM10', 'NO2', 'SO2', 'O3', 'CO', 'NH3', 'PB'];
    return {
      date: b.date,
      aqi: b.aqi,
      pollutant:
        pollutants.length && pollutants.every((v) => allowed.includes(v))
          ? pollutants.join(', ')
          : 'Unspecified',
      reporting: validStations ? reporting : null,
      total: validStations ? total : null,
      delayed: now - end > 36 * hour
    };
  }

  if (typeof module === 'object' && module.exports)
    module.exports = { parseBulletin, band, archive, bulletinURL };
  if (typeof document === 'undefined') return;
  const root = document.getElementById('dashboard-app');
  if (!root) return;

  root.innerHTML = `
    <div class="aq-station"><span><i aria-hidden="true"></i> Delhi, India</span><span>National Air Quality Index</span></div>
    <div class="aq-console">
      <div class="aq-reading">
        <span class="aq-kicker" id="aq-mode">Verified CPCB bulletin</span>
        <div class="aq-number"><strong id="aq-value"></strong><span>AQI</span></div>
        <p class="aq-category"><span id="aq-band"></span> <small id="aq-band-range"></small></p>
        <p class="aq-date"><span id="aq-date"></span><br>24 hours ending 16:00 IST</p>
        <dl class="aq-measures"><div><dt>Prominent pollutant</dt><dd id="aq-pollutant"></dd></div><div><dt>Reporting stations</dt><dd id="aq-stations"></dd></div></dl>
        <a href="https://cpcb.gov.in/" id="aq-source" target="_blank" rel="noopener noreferrer">Read the CPCB bulletin (PDF)</a>
      </div>
      <div class="aq-chart">
        <div class="aq-chart-head"><div><span class="aq-kicker">Bulletin archive</span><h3>Delhi’s daily reading</h3></div>
          <div class="aq-periods" aria-label="Archive period" role="group"><button type="button" data-days="7" aria-pressed="true">7 days</button><button type="button" data-days="14" aria-pressed="false">14 days</button></div></div>
        <p id="aq-window" class="aq-window"></p>
        <div id="aq-graph"></div>
        <div class="aq-scrub"><label for="aq-scrubber">Explore by date</label><output id="aq-scrub-date" for="aq-scrubber"></output>
        <input type="range" id="aq-scrubber" min="0" max="6" value="6" step="1"></div>
      </div>
    </div>
    <div class="aq-feed"><div><strong>Bulletin feed</strong><p id="aq-status" role="status">Showing the verified archive.</p></div><button id="aq-refresh" type="button">Check latest bulletin</button></div>
    <details class="aq-scale"><summary>How to read India’s AQI</summary><div class="aq-scale-body"><p>A higher index means poorer air quality. The bands apply to India’s National AQI.</p><dl>${bands.map(([upper, name], i) => `<div><dt>${name}</dt><dd>${i ? bands[i - 1][0] + 1 : 0}–${upper}</dd></div>`).join('')}</dl><a href="https://airquality.cpcb.gov.in/ccr_docs/FINAL-REPORT_AQI_.pdf" target="_blank" rel="noopener noreferrer">CPCB category definitions (PDF)</a></div></details>
    <details class="aq-notes"><summary>Values, sources &amp; method</summary><div class="aq-notes-body"><p>Delhi’s city AQI comes from the Central Pollution Control Board’s daily bulletin. Each value is a unitless index on India’s 0–500 scale. Reporting station counts can change from day to day.</p>
    <p>The archive contains 14 verified daily observations. The update button checks a public mirror for a newer official bulletin. Its timestamp is the end of the observation window in India. Both views use observations.</p>
    <p><a href="https://airquality.cpcb.gov.in/ccr_docs/FINAL-REPORT_AQI_.pdf" target="_blank" rel="noopener noreferrer">CPCB index methodology (PDF)</a> · <a href="https://github.com/apoorvsingh090/india-air-quality-tracker" target="_blank" rel="noopener noreferrer">Bulletin mirror and extraction code</a></p>
    <table><caption>Verified archive · November 2026</caption><thead><tr><th scope="col">Day</th><th scope="col">AQI</th><th scope="col">Stations</th><th scope="col">Source</th></tr></thead><tbody id="aq-table"></tbody></table></div></details>
    <p class="aq-sr" role="status" id="aq-announcement"></p>`;
  const get = (id) => root.querySelector('#aq-' + id);
  const el = (name, text) => {
    const node = document.createElement(name);
    node.textContent = text;
    return node;
  };
  const state = {
    days: 7,
    choice: archive.length - 1,
    edition: 'archive',
    interaction: 0,
    controller: null
  };
  const range = get('scrubber');
  function renderReadout(row, mode, announce = true) {
    get('mode').textContent = mode;
    get('value').textContent = row.aqi;
    const bandIndex = bands.findIndex(([upper]) => row.aqi <= upper);
    get('band').textContent = bands[bandIndex][1];
    get('band-range').textContent =
      (bandIndex ? bands[bandIndex - 1][0] + 1 : 0) + '–' + bands[bandIndex][0];
    get('date').textContent = formatDay(row.date);
    get('pollutant').textContent = row.pollutant.replaceAll('PM2.5', 'PM₂.₅').replaceAll('PM10', 'PM₁₀');
    get('stations').textContent = row.total ? row.reporting + ' / ' + row.total : 'Unspecified';
    get('source').href = bulletinURL(row.date);
    if (announce)
      get('announcement').textContent = [
        mode,
        formatDay(row.date),
        'AQI ' + row.aqi,
        band(row.aqi)
      ].join(', ');
  }
  function drawChart() {
    const start = archive.length - state.days;
    const rows = archive.slice(start);
    const coords = rows.map((row, i) => [44 + (i * 514) / (rows.length - 1), 168 - row.aqi * 0.3]);
    const line = coords.map(([x, y]) => x + ',' + y).join(' ');
    // All SVG markup below is constructed exclusively from bundled numeric observations.
    const grid = [0, 100, 200, 300, 400, 500]
      .map((n) => {
        const y = 168 - n * 0.3;
        return `<line x1="44" x2="558" y1="${y}" y2="${y}" class="aq-gridline"/><text x="30" y="${y + 4}" text-anchor="end">${n}</text>`;
      })
      .join('');
    const dot = coords
      .map(([x, y], i) => {
        const selected = state.edition === 'archive' && start + i === state.choice;
        return `<circle cx="${x}" cy="${y}" r="${selected ? 6 : 3}" class="${selected ? 'aq-picked' : 'aq-dot'}"/><circle aria-hidden="true" cx="${x}" cy="${y}" r="14" class="aq-hit" data-pick="${start + i}"/>`;
      })
      .join('');
    get('graph').innerHTML =
      `<svg viewBox="0 0 580 197" role="img" aria-label="Delhi daily AQI. Values for each date are available in the table below."><defs><linearGradient id="aq-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e4fa62" stop-opacity=".24"/><stop offset="100%" stop-color="#e4fa62" stop-opacity="0"/></linearGradient></defs>${grid}<polygon points="44,168 ${line} 558,168" fill="url(#aq-fill)"/><polyline points="${line}" fill="none" stroke="#e4fa62" stroke-width="2.7" stroke-linejoin="round"/>${dot}<text x="44" y="192">${formatDay(rows[0].date, true)}</text><text x="558" y="192" text-anchor="end">${formatDay(rows.at(-1).date, true)}</text></svg>`;
    get('window').textContent =
      formatDay(rows[0].date, true) + ' – ' + formatDay(rows.at(-1).date) + ' · Indian AQI';
    range.max = rows.length - 1;
    range.value = state.choice - start;
    const row = archive[state.choice];
    range.setAttribute('aria-valuetext', formatDay(row.date) + ', AQI ' + row.aqi);
    get('scrub-date').textContent = formatDay(row.date, true) + ' · ' + row.aqi;
    root
      .querySelectorAll('[data-days]')
      .forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.days) === state.days)));
  }
  function selectArchive(i) {
    state.interaction++;
    state.edition = 'archive';
    state.choice = i;
    renderReadout(
      archive[i],
      i === archive.length - 1 ? 'Verified CPCB bulletin' : 'Archived observation'
    );
    drawChart();
  }
  root.addEventListener('click', (e) => {
    const period = e.target.closest('[data-days]');
    if (period) {
      state.days = Number(period.dataset.days);
      selectArchive(Math.max(state.choice, archive.length - state.days));
    }
    if (e.target.hasAttribute('data-pick')) selectArchive(Number(e.target.dataset.pick));
  });
  range.addEventListener('input', () =>
    selectArchive(archive.length - state.days + Number(range.value))
  );
  async function refresh() {
    if (state.controller) return;
    const controller = new AbortController();
    state.controller = controller;
    const interaction = state.interaction;
    const timer = setTimeout(() => controller.abort(), 8000);
    const button = get('refresh');
    button.disabled = true;
    get('status').textContent = 'Checking the dated CPCB bulletin…';
    try {
      const response = await fetch(feed, {
        signal: controller.signal,
        credentials: 'omit',
        cache: 'no-cache',
        referrerPolicy: 'no-referrer'
      });
      if (!response.ok) throw Error('Feed unavailable');
      const row = parseBulletin(await response.json());
      const verified = archive.at(-1);
      if (row.date <= verified.date) {
        if (interaction === state.interaction) selectArchive(archive.length - 1);
        get('status').textContent =
          row.date < verified.date
            ? 'The mirror’s ' +
              formatDay(row.date) +
              ' report is behind the verified CPCB bulletin of ' +
              formatDay(verified.date) +
              '.'
            : 'The mirror has reported through ' +
              formatDay(row.date) +
              '. The verified PDF supplies the reading for that date.';
        return;
      }
      if (interaction === state.interaction) {
        state.edition = 'feed';
        renderReadout(row, row.delayed ? 'Delayed bulletin' : 'Latest retrieved bulletin');
        drawChart();
      }
      get('status').textContent =
        'Retrieved ' +
        formatDay(row.date) +
        ' from the CPCB bulletin mirror.' +
        (row.delayed ? ' This report is over 36 hours old.' : ' Daily update at 16:00 IST.');
    } catch {
      if (interaction === state.interaction) selectArchive(archive.length - 1);
      get('status').textContent =
        'A current bulletin could not be verified. Showing the archive for ' +
        formatDay(archive[state.choice].date) +
        '.';
    } finally {
      clearTimeout(timer);
      state.controller = null;
      button.disabled = false;
    }
  }
  get('refresh').addEventListener('click', refresh);
  archive.forEach((row) => {
    const tr = el('tr', '');
    const th = el('th', formatDay(row.date, true));
    th.scope = 'row';
    tr.append(th, el('td', row.aqi), el('td', row.reporting + ' / ' + row.total));
    const cell = el('td', ''),
      link = el('a', 'PDF');
    link.href = bulletinURL(row.date);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', 'CPCB bulletin for ' + formatDay(row.date) + ' (PDF)');
    cell.append(link);
    tr.append(cell);
    get('table').append(tr);
  });
  renderReadout(archive.at(-1), 'Verified CPCB bulletin', false);
  drawChart();
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect();
        refresh();
      }
    });
    observer.observe(root);
  }
})();

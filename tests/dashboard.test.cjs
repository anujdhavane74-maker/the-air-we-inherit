const { test } = require('node:test');
const assert = require('node:assert/strict');
const { archive, band, parseBulletin, bulletinURL } = require('../dist/dashboard.js');
const now = Date.parse('2026-11-23T12:00:00Z');
const bulletin = {
  date: '2026-11-22',
  aqi: 239,
  pollutant: 'PM2.5',
  stations: { reporting: 56, total: 59 }
};
const payload = (b = bulletin) => ({
  sources: { bulletin: { status: 'ok' } },
  cities: [{ id: 'delhi', bulletin: b, aqi: 101, model: { aqi: 99 }, station: { aqi: 187 } }]
});

test('only the Delhi CPCB observation sets the index', () => {
  const result = parseBulletin(payload(), now);
  assert.equal(result.aqi, 239);
  assert.equal(result.reporting, 56);
  assert.equal(result.delayed, false);
});
test('no official record never becomes an estimate', () => {
  assert.throws(() => parseBulletin(payload(null), now));
  assert.throws(() => parseBulletin({ cities: [{ id: 'delhi', bulletin }], sources: {} }, now));
});
test('refuses impossible values and impossible, upcoming or malformed dates', () => {
  for (const aqi of [null, 501, -1, '239', 19.5])
    assert.throws(() => parseBulletin(payload({ ...bulletin, aqi }), now));
  for (const date of ['2026-02-31', '2026-11-24', '2026-00-99', 'undefined', '2026-1-2'])
    assert.throws(() => parseBulletin(payload({ ...bulletin, date }), now));
});
test('aging data and missing metadata remain explicit', () => {
  assert.equal(parseBulletin(payload(), Date.parse('2026-11-24T13:00:00Z')).delayed, true);
  const result = parseBulletin(
    payload({ ...bulletin, pollutant: 'Unknown', stations: { reporting: 61, total: 59 } }),
    now
  );
  assert.equal(result.pollutant, 'Unspecified');
  assert.equal(result.reporting, null);
});
test('boundary values use CPCB bands', () => {
  const inputs = [0, 50, 51, 100, 101, 200, 201, 300, 301, 400, 401, 500];
  assert.deepEqual(inputs.map(band), [
    'Good',
    'Good',
    'Satisfactory',
    'Satisfactory',
    'Moderate',
    'Moderate',
    'Poor',
    'Poor',
    'Very poor',
    'Very poor',
    'Severe',
    'Severe'
  ]);
});
test('archive contains fourteen sequential unique days with one official URL per row', () => {
  assert.equal(archive.length, 14);
  archive.forEach((r, i) => {
    assert.ok(r.reporting <= r.total);
    assert.equal(r.date, '2026-11-' + String(10 + i).padStart(2, '0'));
    assert.ok(
      /^https:\/\/cpcb.gov.in\/upload\/Downloads\/AQI_Bulletin_\d{8}\.pdf$/.test(bulletinURL(r.date))
    );
  });
  assert.equal(archive.at(-1).aqi, 260);
});

// Exercise the shipped click and input handlers with controlled network promises.
// The small DOM facade stores the text and attributes written by those handlers.
function mountDashboard() {
  const fs = require('node:fs');
  const vm = require('node:vm');
  const nodes = new Map(),
    requests = [];
  function element() {
    return {
      handlers: {},
      attributes: {},
      textContent: '',
      addEventListener(name, fn) {
        this.handlers[name] = fn;
      },
      setAttribute(name, value) {
        this.attributes[name] = value;
      },
      append() {}
    };
  }
  function find(selector) {
    if (!nodes.has(selector)) nodes.set(selector, element());
    return nodes.get(selector);
  }
  const root = Object.assign(element(), { querySelector: find, querySelectorAll: () => [] });
  const document = { getElementById: () => root, createElement: element };
  const mockFetch = () => new Promise((resolve, reject) => requests.push({ resolve, reject }));
  const code = fs.readFileSync(require.resolve('../dist/dashboard.js'), 'utf8');
  class TestDate extends Date {
    static now() {
      return Date.parse('2026-11-24T12:00:00Z');
    }
  }
  vm.runInNewContext(code, {
    document,
    window: {},
    fetch: mockFetch,
    AbortController,
    setTimeout,
    clearTimeout,
    Intl,
    Date: TestDate
  });
  return {
    element: (name) => find('#aq-' + name),
    requests,
    refresh: () => find('#aq-refresh').handlers.click()
  };
}
test('a failed refresh after success replaces a retrieved record with the dated archive', async () => {
  const app = mountDashboard();
  const first = app.refresh();
  app.requests[0].resolve({
    ok: true,
    json: async () => payload({ ...bulletin, date: '2026-11-24', aqi: 211 })
  });
  await first;
  assert.equal(app.element('mode').textContent, 'Latest retrieved bulletin');
  assert.equal(app.element('value').textContent, 211);
  const second = app.refresh();
  app.requests[1].reject(Error('network unavailable'));
  await second;
  assert.equal(app.element('mode').textContent, 'Verified CPCB bulletin');
  assert.equal(app.element('value').textContent, 260);
  assert.equal(app.element('date').textContent, '23 November 2026');
  assert.match(app.element('status').textContent, /could not be verified/);
  assert.equal(app.element('refresh').disabled, false);
});
test('a selection made during a refresh survives both a response and a network failure', async () => {
  for (const fail of [false, true]) {
    const app = mountDashboard(),
      pending = app.refresh(),
      input = app.element('scrubber');
    input.value = 0;
    input.handlers.input();
    if (fail) app.requests[0].reject(Error('offline'));
    else
      app.requests[0].resolve({
        ok: true,
        json: async () => payload({ ...bulletin, date: '2026-11-24' })
      });
    await pending;
    assert.equal(app.element('value').textContent, 204);
    assert.equal(app.element('date').textContent, '17 November 2026');
    assert.equal(app.element('mode').textContent, 'Archived observation');
    if (fail) assert.match(app.element('status').textContent, /17 November 2026/);
  }
});

test('a behind or same-date mirror cannot override the verified PDF, or the date being explored', async () => {
  for (const date of ['2026-11-22', '2026-11-23']) {
    for (const exploring of [false, true]) {
      const app = mountDashboard();
      assert.equal(app.element('mode').textContent, 'Verified CPCB bulletin');
      assert.equal(app.element('value').textContent, 260);
      const pending = app.refresh();
      if (exploring) {
        const slider = app.element('scrubber');
        slider.value = 0;
        slider.handlers.input();
      }
      app.requests[0].resolve({ ok: true, json: async () => payload({ ...bulletin, date, aqi: 209 }) });
      await pending;
      assert.equal(app.element('value').textContent, exploring ? 204 : 260);
      assert.equal(app.element('date').textContent, exploring ? '17 November 2026' : '23 November 2026');
      assert.equal(
        app.element('mode').textContent,
        exploring ? 'Archived observation' : 'Verified CPCB bulletin'
      );
      assert.match(
        app.element('status').textContent,
        date === '2026-11-22' ? /behind the verified/ : /verified PDF/
      );
    }
  }
});

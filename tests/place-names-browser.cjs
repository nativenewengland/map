// Run against the local static map with the same environment as authority-browser.cjs.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');

async function main() {
  const browser = await chromium.launch({executablePath: process.env.BROWSER_PATH || undefined});
  try {
    const page = await browser.newPage({viewport: {width: 1250, height: 850}});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const root = process.env.MAP_URL || 'http://127.0.0.1:8417/';
    await page.goto(root, {waitUntil:'domcontentloaded'});
    await page.getByRole('button', {name:'Credits', exact:true}).click();
    await page.getByRole('link', {name:'Browse Native place names and sources'}).click();
    await page.waitForSelector('article');
    const quoted = 'name,description\r\n"Waban","two lines, one\nquoted ""word"""\r\n';
    assert.deepEqual(await page.evaluate(text => parseCsvRows(text), quoted),
      [['name','description'], ['Waban','two lines, one\nquoted "word"']]);
    const index = await page.evaluate(() => {
      const rows = Array.from(document.querySelectorAll('article'));
      return rows.map(row => ({
        status: row.dataset.status,
        url: row.querySelector('h2 a')?.href,
        source: row.querySelector('small a')?.href,
        name: row.querySelector('h2').textContent
      }));
    });
    assert.ok(index.every(r => r.source?.startsWith('https://') &&
      Boolean(r.url) === ['map', 'correct'].includes(r.status)));
    const links = index.filter(r => r.url);
    assert.equal(new Set(links.map(r => r.url)).size, links.length);
    await page.locator('#query').fill('Quentenis');
    const island = page.locator('article:visible').filter({hasText: 'Quotenis'});
    assert.match(await island.innerText(), /name origin disputed/i);
    await page.locator('#query').fill('Wanaskategw');
    const rivers = await page.locator('article:visible h2').allInnerTexts();
    assert.ok(rivers.includes('Roanasiatok') && rivers.includes('Wanaskategw'));
    await page.locator('#query').fill('Kittacuck');
    assert.ok((await page.locator('article:visible h2').allInnerTexts()).includes('Kittacuck'));
    await page.locator('#status').selectOption('map');
    assert.equal(await page.locator('article:visible h2').innerText(), 'Kuttatuck');
    await page.locator('article:visible h2 a').click();
    await page.waitForFunction(() => window.customPolygons?.length);
    assert.equal(await page.locator('#info-title').innerText(), 'Kuttatuck');
    await page.locator('#close-info').click();

    const result = await page.evaluate(items => {
      const features = allTextLabels.concat(allMarkers);
      const groups = new Set();
      const names = [];
      for (const item of items) {
        const locality = new URL(item.url).searchParams.get('locality');
        const matches = features.filter(m => {
          const d = m._data;
          return d && (d.text || d.name) === item.name &&
            (d.subheader || '').endsWith(' · ' + locality);
        });
        if (matches.length !== 1) throw Error('Ambiguous or missing ' + item.name + ' in ' + locality);
        const m = matches[0];
        if (!map.hasLayer(m) || m.updateDestructionFade) throw Error('Unexpected timeline link ' + item.name);
        m.fire('click');
        const refs = document.querySelectorAll('#info-description a');
        if (refs[refs.length - 1]?.href !== item.source) throw Error('Source mismatch for ' + item.name);
        if (item.status === 'map') {
          if (m._markerType !== 'text') throw Error('Unexpected symbol ' + item.name);
          groups.add(m._overlayLayer);
          names.push(m);
        }
      }
      document.querySelector('#close-info').click();
      for (const layer of groups) {
        if (layer === Settlements || !map.hasLayer(layer)) throw Error('Incorrect layer');
        map.removeLayer(layer);
        if (names.some(m => m._overlayLayer === layer && map.hasLayer(m))) throw Error('Leaked label');
        map.addLayer(layer);
      }
      for (const year of [1700, 1620]) {
        const input = document.querySelector('#map-date');
        input.value = year + '-01-01';
        input.dispatchEvent(new Event('change', {bubbles:true}));
        for (const m of names) {
          const font = m._icon?.querySelector('span')?.style.fontSize;
          if (parseFloat(font) !== m._baseFontSize * 2 ** (map.getZoom() - baseZoom)) {
            throw Error('Lost or incorrectly scaled ' + m._data.text);
          }
        }
      }
      return {labels:names.length, groups:groups.size};
    }, links);
    assert.equal(result.groups, 4);
    // Repeated place names should open the locality selected in the index.
    const examples = links.filter(r => ['Massapoag', 'Manhan', 'Fort Shantok', 'Matteawan', 'Senasqua'].includes(r.name));
    assert.equal(examples.filter(r => r.name === 'Massapoag').length, 2);
    assert.equal(examples.filter(r => r.name === 'Manhan').length, 2);
    for (const r of examples) {
      await page.goto(r.url, {waitUntil:'domcontentloaded'});
      await page.waitForFunction(() => window.customPolygons?.length);
      assert.equal(await page.locator('#info-title').innerText(), r.name);
      assert.ok((await page.locator('#info-subheader').innerText()).endsWith(new URL(r.url).searchParams.get('locality')));
      assert.equal(await page.evaluate(() => map.getZoom()), 6);
      const centered = await page.evaluate(() => {
        const center = map.getSize().divideBy(2);
        return map.latLngToContainerPoint(selectedMarker.getLatLng()).distanceTo(center) < 2;
      });
      assert.ok(centered, 'Incorrect focus for ' + r.name);
    }
    assert.deepEqual(errors, []);
    console.log(index.length + ' research records, ' + links.length + ' source panels, ' +
      result.labels + ' new labels, ' + result.groups + ' layers passed.');
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });

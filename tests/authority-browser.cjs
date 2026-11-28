const { chromium } = require('playwright');
const assert = require('node:assert/strict');

async function main() {
  const browser = await chromium.launch({executablePath: process.env.BROWSER_PATH || undefined});
  try {
    const page = await browser.newPage({viewport: {width: 1440, height: 960}});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(process.env.MAP_URL || 'http://127.0.0.1:8417/', {waitUntil: 'domcontentloaded'});
    await page.waitForFunction(() => window.customPolygons?.length);
    assert.equal(await page.locator('.authority-panel, .authority-shape').count(), 0);
    assert.equal(await page.locator('.leaflet-control-layers').getByText('Political authority at selected date').count(), 0);

    const periods = [
      ['1664-09-07', 'New Amsterdam • walled town', '#c15c0a'],
      ['1664-09-08', 'New York • lower town', '#b32932'],
      ['1665-03-09', 'New York • lower town', '#b32932'],
      ['1673-08-09', 'New Orange • lower town', '#c15c0a'],
      ['1674-11-10', 'City of New York • English administration restored', '#b32932'],
      ['1664-09-07', 'New Amsterdam • walled town', '#c15c0a'],
    ];
    for (const [day, name, color] of periods) {
      await page.locator('#map-date').fill(day);
      const result = await page.evaluate(name => {
        const layers = territoryMarkersLayer.getLayers();
        const colony = layers.find(layer => layer._data?.name === name);
        const homeland = layers.find(layer => layer instanceof L.Polygon && !layer._data.dated);
        return {
          color: colony?.options.fillColor,
          sharedRenderer: !!colony && colony.options.renderer === homeland?.options.renderer,
          visible: !!colony && map.hasLayer(colony),
        };
      }, name);
      assert.deepEqual(result, {color, sharedRenderer: true, visible: true}, day);
    }

    for (const [day, visible] of [['1621-01-03', false], ['1621-01-04', true], ['1621-01-03', false]]) {
      await page.locator('#map-date').fill(day);
      const plymouth = await page.evaluate(() => {
        let icon;
        Settlements.eachLayer(marker => {
          if (marker.options.title?.startsWith('Plymouth at Patuxet')) icon = marker.options.icon.options.iconUrl;
        });
        return map.hasLayer(Settlements) ? icon : undefined;
      });
      assert.equal(plymouth, visible ? 'icons/settlement-english.png' : undefined);
    }
    for (const [day, opacity] of [['1637-06-04', 1], ['1637-06-05', 1], ['1637-06-21', 0.5], ['1637-07-07', null], ['1637-06-04', 1]]) {
      await page.locator('#map-date').fill(day);
      const actual = await page.evaluate(() => {
        const marker = allMarkers.find(marker => marker._data?.name === 'Fort Mystic');
        if (!marker) throw new Error('Fort Mystic missing from settlement data');
        return marker._overlayLayer.hasLayer(marker) ? marker.options.opacity : null;
      });
      assert.equal(actual, opacity, day);
    }
    await page.evaluate(() => map.fire('click', {latlng: map.getCenter()}));
    assert.equal(await page.locator('.authority-popup').count(), 0);
    assert.deepEqual(errors, []);
    console.log('Settlement marker and map overlay checks passed.');
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });

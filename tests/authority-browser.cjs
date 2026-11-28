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
    await page.evaluate(() => map.fire('click', {latlng: map.getCenter()}));
    assert.equal(await page.locator('.authority-popup').count(), 0);
    assert.deepEqual(errors, []);
    console.log('Settlement marker and map overlay checks passed.');
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });

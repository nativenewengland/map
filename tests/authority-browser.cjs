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
      ['1636-07-25', 'Commucke and Matanchan • Agawam west-bank deed', '#885a23'],
      ['1636-07-25', 'Menis and other rights holders • Springfield east-bank deed', '#885a23'],
      ['1638-04-03', 'Canonicus, Miantonomi and Wanamatuanemit • Aquidneck deed', '#885a23'],
      ['1638-12-04', 'Momauguin and council • Quinnipiac deed', '#885a23'],
      ['1638-12-04', 'Canonicus and Miantonomi • Providence deed', '#885a23'],
      ['1639-10-09', 'Shaumpishuh and Quassaquanch • Menunkatuck deed', '#885a23'],
      ['1643-01-01', 'Sholan • Nashaway agreement near Lancaster', '#885a23'],
      ['1659-07-24', 'Wyandanch and family • disputed Gardiner deed', '#885a23'],
      ['1665-11-20', 'Shattockquis • Quaboag deed near Brookfield', '#885a23'],
      ['1674-04-10', 'Mashalisk • east-bank deed above Hadley', '#885a23'],
      ['1635-09-12', 'Concord • original Musketaquid township', '#b32932'],
      ['1636-03-13', 'Watertown • Charles River settlement and town lands', '#b32932'],
      ['1665-03-09', 'Dedham • Charles River village and home lots', '#b32932'],
      ['1665-03-09', 'Newtowne (Cambridge) • occupied village', '#b32932'],
      ['1665-03-09', 'Salem • North and South River town core', '#b32932'],
      ['1665-03-09', 'Charlestown • Town Hill and harbor settlement', '#b32932'],
      ['1665-03-09', 'Ipswich • Meetinghouse Green and river village', '#b32932'],
      ['1635-09-28', 'Hingham • Town Street and Broad Cove lots', '#b32932'],
      ['1665-03-09', 'Dorchester • Allen’s Plain and Savin Hill', '#b32932'],
      ['1665-03-09', 'Roxbury • meetinghouse village and Fort Hill', '#b32932'],
      ['1665-03-09', 'Scituate • palisaded Kent Street settlement', '#b32932'],
      ['1665-03-09', 'Weymouth • North Weymouth settlement', '#b32932'],
      ['1665-03-09', 'Nonotuck west-bank deed • Northampton', '#885a23'],
      ['1665-03-09', 'Nolwotogg east-bank deed • Hadley', '#885a23'],
      ['1665-03-09', 'Cappowoungonuck to Mincomonk deed • Hatfield', '#885a23'],
      ['1673-01-01', 'Dedham proprietors’ initial grant • Deerfield', '#885a23'],
      ['1670-04-24', 'Westfield • surveyed Woronoco township', '#b32932'],
      ['1673-01-01', 'Town of Deerfield', '#b32932'],
      ['1682-01-01', 'Resettled town of Deerfield', '#b32932'],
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
    const occupationChecks = [
      ['Patuxet', '1620-01-17', 0.5], ['Patuxet', '1620-02-02', null],
      ['Pocumtuck', '1665-03-09', null], ['Pocumtuck', '1676-01-01', 1],
      ['Natick', '1675-11-08', 1], ['Natick', '1675-11-25', 0.5], ['Natick', '1675-12-11', null], ['Natick', '1676-05-01', 1],
      ['Hassanamesit', '1676-03-01', null], ['Hassanamesit', '1698-01-01', 1],
      ['Patuxet', '1616-01-01', 1],
      ['Peskeomskut', '1676-06-14', 0.5], ['Peskeomskut', '1676-06-30', null],
      ['Montaup', '1675-07-09', 1], ['Montaup', '1675-07-26', 0.5], ['Montaup', '1675-08-11', null],
      ['Nashobah', '1676-01-08', 0.5], ['Nashobah', '1677-01-01', null],
      ['Wamesit', '1676-02-19', 1], ['Wamesit', '1676-03-07', 0.5], ['Wamesit', '1677-01-01', null], ['Wamesit', '1684-01-01', 1],
      ['Noank', '1665-12-31', 1], ['Noank', '1666-03-01', null],
    ];
    for (const [name, day, opacity] of occupationChecks) {
      await page.locator('#map-date').fill(day);
      const values = await page.evaluate(name => allMarkers
        .filter(marker => marker._data?.name?.trim() === name && marker.updateDestructionFade)
        .map(marker => (marker._overlayLayer || map).hasLayer(marker) ? marker.options.opacity : null), name);
      assert.ok(values.length && values.every(value => value === opacity), name + ' on ' + day);
    }
    assert.equal(await page.locator('.authority-popup').count(), 0);
    assert.equal(await page.evaluate(() => allMarkers.filter(marker =>
      marker._data?.name === 'Noank' && marker.updateDestructionFade).length), 1);
    for (const [name, day, opacity] of [
      ['Providence', '1676-04-24', 0.5], ['Providence', '1676-05-10', null], ['Providence', '1676-08-24', 1],
      ['Brookfield, MA', '1675-10-01', null], ['Brookfield, MA', '1686-01-01', 1],
      ['Groton, MA', '1676-04-02', null], ['Groton, MA', '1678-01-01', 1],
      ['Mendon, MA', '1676-05-03', null], ['Mendon, MA', '1680-01-01', 1],
      ['Middleborough, MA', '1675-10-01', null], ['Middleborough, MA', '1677-07-07', 1],
      ['Deerfield, MA', '1675-11-01', null], ['Deerfield, MA', '1682-01-01', 1],
      ['Lancaster, MA', '1676-04-01', null], ['Lancaster, MA', '1681-01-01', 1],
      ['Northfield, MA', '1676-01-01', null], ['Northfield, MA', '1683-01-01', 1],
      ['Northfield, MA', '1700-12-31', null], ['Northfield, MA', '1675-08-31', 1],
    ]) {
      await page.locator('#map-date').fill(day);
      const actual = await page.evaluate(name => Settlements.getLayers()
        .find(marker => marker.options.title === name)?.options.opacity ?? null, name);
      assert.equal(actual, opacity, name + ' on ' + day);
    }
    assert.deepEqual(errors, []);
    console.log('Settlement marker and map overlay checks passed.');
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });

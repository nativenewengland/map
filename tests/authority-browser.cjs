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

    // Include records that never appear in the merged territory layer.
    await page.evaluate(() => {
      const seen = new Set();
      const day = value => (value + '-01-01').slice(0, 10);
      const side = ([x,y], [u,v], [s,t]) => (u-x)*(t-y) - (v-y)*(s-x);
      const straddles = (a,b,c,d) => side(a,b,c)*side(a,b,d) < 0;
      for (const {name, from, until, ring, url} of window.authorityRecords) {
        const key = name + ' | ' + from;
        if (seen.has(key)) throw Error('Duplicate title and start date for ' + key);
        seen.add(key);
        if (!/^https?:\/\//.test(url)) throw Error('Missing source for ' + key);
        for (const value of until ? [from, until] : [from]) {
          const iso = day(value);
          if (!/^\d{4}(-\d\d){0,2}$/.test(value) || !Number.isFinite(Date.parse(iso)) ||
              new Date(iso).toISOString().slice(0,10) !== iso) {
            throw Error('Invalid date ' + value + ' for ' + key);
          }
        }
        if (until && day(from) >= day(until)) throw Error('Empty or reversed interval for ' + key);
        if (!ring) continue;
        const n = ring.length;
        if (n < 3 || ring.some(p => p.length !== 2 || !p.every(Number.isFinite))) {
          throw Error('Invalid ring for ' + key);
        }
        for (let i = 0; i < n; i++) {
          const a = ring[i], b = ring[(i+1)%n];
          for (let j = i+2; j < n; j++) {
            const c = ring[j], d = ring[(j+1)%n];
            if (straddles(a,b,c,d) && straddles(c,d,a,b)) {
              throw Error('Crossing edges ' + i + ' and ' + j + ' for ' + key);
            }
          }
        }
      }
    });
    assert.equal(await page.locator('.authority-panel, .authority-shape').count(), 0);
    assert.equal(await page.locator('.leaflet-control-layers').getByText('Political authority at selected date').count(), 0);

    const periods = [
      ['1694-01-01', 'Haverstraw • Johannes Minnie settlement', '#b32932'],
      ['1681-06-03', 'Wallingford • town allotments from Whartons Brook to Pilgrims Harbor', '#b32932'],
      ['1683-04-12', 'New Haven • administered town lands and commons', '#b32932'],
      ['1642-05-28', 'Gloucester • Cape Ann east of the Annisquam', '#b32932'],
      ['1672-05-25', 'Gloucester • western farms to Chebacco and Manchester', '#b32932'],
      ['1697-06-27', 'Cortlandt • Croton trading place', '#b32932'],
      ['1650-12-26', 'Woburn • township after the Charlestown exchange', '#b32932'],
      ['1668-02-06', 'Concord Village • regulated common and farms', '#b32932'],
      ['1684-08-24', 'Concord Village • northern confirmation', '#885a23'],
      ['1681-01-01', 'Pompositticut • twelve foundation lots', '#b32932'],
      ['1683-05-26', 'Stow • Assabet district under elected officers', '#b32932'],
      ['1685-06-14', 'Manchaug • combined Stoughton and Dudley return', '#885a23'],
      ['1688-07-13', 'New Oxford • village division east of the common way', '#b32932'],
      ['1699-10-11', 'New Oxford • inhabitants petition through Laborie', '#b32932'],
      ['1686-09-07', 'New Roxbury • Plaine Hill house lots', '#b32932'],
      ['1690-03-28', 'Woodstock • confirmed New Roxbury government', '#b32932'],
      ['1694-04-21', 'Woodstock • four-mile proprietary division', '#b32932'],
      ['1697-06-27', 'St. George • Wading River to Seatuck addition', '#b32932'],
      ['1677-01-01', 'Woodbury • households returning from Stratford', '#b32932'],
      ['1685-11-12', 'Springfield • eastern district from Long Meadow to the Chicopee', '#b32932'],
      ['1682-03-19', 'Suffield • town government east of the mountain', '#b32932'],
      ['1683-05-26', 'Enfield • Freshwater plantation under the Springfield committee', '#b32932'],
      ['1663-10-31', 'Hadley • General Court east-bank township', '#b32932'],
      ['1673-05-17', 'Hadley • eastern bounds measured from the meetinghouse', '#b32932'],
      ['1670-06-10', 'Hatfield • six-mile township west of the river', '#b32932'],
      ['1685-11-21', 'Northampton • west-bank township after the falls survey', '#b32932'],
      ['1674-04-20', 'Mattampash • Mattawompe’s deed above Mashalisk’s tract', '#885a23'],
      ['1672-10-21', 'Hatfield • Sugarloaf Brook settlement', '#b32932'],
      ['1685-04-18', 'Squakheag • west bank during resettlement', '#b32932'],
      ['1685-04-18', 'Squakheag • east bank during resettlement', '#b32932'],
      ['1636-03-24', 'Mount Wollaston • Coddington and Quincy farms', '#b32932'],
      ['1638-05-26', 'Roxbury • Boston Neck to the Charles River', '#b32932'],
      ['1638-05-26', 'Dorchester • mainland between Roxbury Brook and the Neponset', '#b32932'],
      ['1641-06-10', 'Muddy River • Boston’s allotted farming district', '#b32932'],
      ['1655-06-09', 'Billerica • Shawshin east of the Concord River', '#b32932'],
      ['1658-06-05', 'Andover • township after the Shawsheen meadow decision', '#b32932'],
      ['1677-12-08', 'Dunstable • renewed town administration', '#b32932'],
      ['1679-09-06', 'Cambridge Village • first elected selectmen south of the Charles', '#b32932'],
      ['1686-10-01', 'Stamford • surveyed township south of the York line', '#b32932'],
      ['1687-11-04', 'Pelham • manor on the Hutchinson shore', '#b32932'],
      ['1693-06-22', 'Philipsburg • western manor and working mills', '#b32932'],
      ['1697-05-18', 'Morrisania • manor and mill', '#b32932'],
      ['1699-06-11', 'Kingstown • 1699 town jurisdiction from Worden Pond to the bay', '#b32932'],
      ['1640-06-19', 'Weymouth • Fore River to Back River and the Old Colony line', '#b32932'],
      ['1640-06-19', 'Hingham • Back River to Conihasset and Bound Brook', '#b32932'],
      ['1647-10-30', 'Braintree • Boston agreement between Dorchester and Weymouth', '#b32932'],
      ['1651-01-11', 'Medfield • east-bank district under village government', '#b32932'],
      ['1657-02-02', 'Dedham • proprietors regulate grazing and future divisions', '#b32932'],
      ['1660-06-10', 'Chelmsford • township after the Pawtucket exchange', '#b32932'],
      ['1662-05-17', 'Milton • Unquatiquisset becomes a separate township', '#b32932'],
      ['1666-12-12', 'Providence • Neck lands under town regulation', '#b32932'],
      ['1667-05-25', 'Mendon • interior of the Quinshepaug township', '#b32932'],
      ['1669-06-11', 'Middleborough township at Namassakett', '#b32932'],
      ['1671-06-23', 'Haddam • first general division west of the Connecticut', '#b32932'],
      ['1671-07-15', 'Rehoboth • North Purchase annexed for town government', '#b32932'],
      ['1673-10-27', 'Wrentham • town government at Wollomonopoag', '#b32932'],
      ['1674-11-10', 'Nutten Island • restored English provincial estate', '#b32932'],
      ['1679-01-01', 'Middleborough • township after resettlement', '#b32932'],
      ['1680-01-01', 'Monomoit • assessed district between Red River and Stage Harbor', '#b32932'],
      ['1680-02-15', 'Cape Cod • Sampson, Peter and Joshua confirm fishing lands', '#885a23'],
      ['1680-04-01', 'Great Plain • Dedham commons inside the Charles bend', '#b32932'],
      ['1680-08-31', 'Wrentham • group return with Samuel Man', '#b32932'],
      ['1682-03-16', 'Tuckernuck • Coffin family land management after the release', '#b32932'],
      ['1685-06-27', 'Agawam • proprietors divide the plantation at Wareham', '#b32932'],
      ['1685-07-17', 'Rehoboth • confirmed township between the Pawtucket and Taunton', '#b32932'],
      ['1691-01-01', 'Tappan • Orange township and county court', '#b32932'],
      ['1696-05-22', 'Taunton North Purchase • proprietors administer the first general division', '#b32932'],
      ['1697-04-02', 'Providence • first division under town jurisdiction', '#b32932'],
      ['1697-08-03', 'Pamet • Eastham proprietors set bounds from Bound Brook to Eastern Harbor', '#b32932'],
      ['1698-08-08', 'Beyond the Blue Hills • Dorchester Twelve Divisions survey completed', '#b32932'],
      ['1699-06-11', 'Westerly • 1699 town jurisdiction in Narragansett Country', '#b32932'],
      ['1700-04-05', 'Naushon • Winthrop estate west of Tarpaulin Cove', '#b32932'],
      ['1666-12-10', 'Huntington • settled northern lands under Nicolls', '#b32932'],
      ['1674-11-10', 'Huntington • northern town lands under restored English rule', '#b32932'],
      ['1677-04-04', 'Smithtown • Andros confirmation', '#b32932'],
      ['1694-10-15', 'Huntington • Fletcher township confirmation', '#b32932'],
      ['1667-03-17', 'Brookhaven • Nicolls township bounds', '#b32932'],
      ['1674-11-10', 'Brookhaven • English town administration restored', '#b32932'],
      ['1686-03-12', 'Bridgewater • township bounds agreed with neighbors', '#b32932'],
      ['1687-01-06', 'Brookhaven • Dongan trustees', '#b32932'],
      ['1640-11-12', 'Plymouth township bounds set by the court', '#b32932'],
      ['1659-04-12', 'Freemen’s Purchase on the Taunton River', '#885a23'],
      ['1623-01-01', 'Town Brook • Hobomok’s ground excluded from the division', '#885a23'],
      ['1652-12-01', 'Naiecq / Nyack • agreement with Van Werckhoven', '#885a23'],
      ['1652-02-25', 'Runckinheage or Rooaton • westward deed to the Norwalk planters', '#885a23'],
      ['1642-01-01', 'Back River lot 16 — Robert Huckins (Huggins)', '#885a23'],
      ['1641-02-01', 'Scituate First Cliff • Timothy and Susan Hatherley deed to Ensigne', '#885a23'],
      ['1657-12-17', 'Ponkapoag • Dorchester votes to lay out the plantation', '#885a23'],
      ['1659-05-07', 'Plum / Plumb Island • Wyandanch deed to Samuel Wyllys', '#885a23'],
      ['1698-03-21', 'Titicut • partition of David Hunter’s land', '#885a23'],
      ['1667-11-09', 'New Swansea township grant', '#b32932'],
      ['1683-07-01', 'Freetown township', '#b32932'],
      ['1637-06-16', 'Cacapeteyno and Pewihas • Pagganck conveyance', '#885a23'],
      ['1640-10-17', 'Fishers Island • Massachusetts conditional grant', '#885a23'],
      ['1641-04-19', 'Fishers Island • Connecticut confirmation', '#885a23'],
      ['1644-01-01', 'Munnatawket • reported Pequot conveyance', '#885a23'],
      ['1668-04-07', 'Fishers Island • Winthrop manor patent', '#885a23'],
      ['1666-06-10', 'Shelter Island • Nicolls manorial confirmation', '#b32932'],
      ['1673-08-29', 'Shelter Island • Dutch restoration patent', '#885a23'],
      ['1641-10-23', 'Mayhew’s proprietary claim to Nantucket', '#885a23'],
      ['1641-11-02', 'Forrett enlargement • Martin’s Vineyard and Elizabeth Islands', '#885a23'],
      ['1641-11-04', 'Capawok • competing Gorges grant of Martha’s Vineyard', '#885a23'],
      ['1659-07-12', 'Mayhew’s Nantucket patent rights to nine purchasers', '#885a23'],
      ['1659-10-20', 'Mayhew’s Tuckernuck patent conveyance', '#885a23'],
      ['1661-04-18', 'Rehoboth North Purchase from Wamsutta', '#885a23'],
      ['1662-03-02', 'Wanackmamack’s undivided Tuckernuck interest', '#885a23'],
      ['1666-04-20', 'Plymouth confirmation of the Rehoboth North Purchase', '#885a23'],
      ['1668-06-11', 'Taunton North Purchase', '#885a23'],
      ['1685-05-05', 'Manor of Martin’s Vineyard • Dongan patent', '#885a23'],
      ['1687-07-07', 'Dongan patent to the trustees of Sherburne', '#885a23'],
      ['1638-12-31', 'Farrett and successors’ island claim', '#885a23'],
      ['1639-12-31', 'Gardiner’s acquisition • Manchonack', '#885a23'],
      ['1652-12-09', 'Dartmouth proprietors’ purchase', '#885a23'],
      ['1652-12-09', 'Manhanset challenge to the proprietors', '#885a23'],
      ['1657-12-31', 'Conanicut proprietors', '#885a23'],
      ['1661-12-31', 'Block Island proprietors', '#885a23'],
      ['1663-07-18', 'Rhode Island charter and Block Island settlers', '#885a23'],
      ['1670-12-31', 'Staten Island conveyance by several sachems', '#885a23'],
      ['1673-11-11', 'First Sakonnet proprietors’ purchase', '#885a23'],
      ['1680-09-24', 'Mount Hope and Poppasquash Grand Deed', '#885a23'],
      ['1636-07-25', 'Commucke and Matanchan • Agawam west-bank deed', '#885a23'],
      ['1636-07-25', 'Menis and other rights holders • Springfield east-bank deed', '#885a23'],
      ['1638-04-03', 'Canonicus, Miantonomi and Wanamatuanemit • Aquidneck deed', '#885a23'],
      ['1638-12-04', 'Momauguin and council • Quinnipiac deed', '#885a23'],
      ['1638-12-04', 'Canonicus and Miantonomi • Providence deed', '#885a23'],
      ['1639-10-09', 'Shaumpishuh and Quassaquanch • Menunkatuck deed', '#885a23'],
      ['1643-01-01', 'Sholan • Nashaway agreement near Lancaster', '#885a23'],
      ['1659-07-24', 'Wyandanch and family • disputed Gardiner deed', '#885a23'],
      ['1665-11-20', 'Shattockquis • Quaboag deed near Brookfield', '#885a23'],
      ['1674-04-20', 'Mashalisk • east-bank deed above Hadley', '#885a23'],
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
      ['1643-03-16', 'Scituate • palisaded Kent Street settlement', '#b32932'],
      ['1665-03-09', 'Scituate • North River and Indian Head Pond township', '#b32932'],
      ['1665-03-09', 'Weymouth • North Weymouth settlement', '#b32932'],
      ['1665-03-09', 'Nonotuck west-bank deed • Northampton', '#885a23'],
      ['1659-01-04', 'Nolwotogg east-bank deed • Hadley', '#885a23'],
      ['1660-07-20', 'Cappowoungonuck to Mincomonk deed • Hatfield', '#885a23'],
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
      if (color === '#885a23') {
        assert.equal(await page.evaluate(name => {
          const record = window.authorityRecords.find(item => item.name === name);
          return !!record && timelineNews.get(record.from)?.get(record.name + ' — ' + record.detail) === record.url;
        }, name), true, name);
        continue;
      }
      await page.locator('#map-date').fill(day);
      const result = await page.evaluate(name => {
        const layers = territoryMarkersLayer.getLayers();
        const colony = layers.find(layer => layer._data?.name === name);
        const homeland = layers.find(layer => layer instanceof L.Polygon && layer._data && !layer._data.dated);
        return {
          color: colony?.options.fillColor,
          sharedRenderer: !!colony && colony.options.renderer === homeland?.options.renderer,
          visible: !!colony && map.hasLayer(colony),
          popup: colony?.getPopup().getContent(),
        };
      }, name);
      const label = color === '#b32932' ? 'English control' : 'Dutch control';
      assert.deepEqual(result, {color, sharedRenderer: true, visible: true, popup: '<b>' + label + '</b>'}, day);
    }

    await page.locator('#map-date').fill('1690-01-01');
    await page.evaluate(() => {
      const layers = territoryMarkersLayer.getLayers();
      const english = layers.filter(layer => layer.options.fillColor === '#b32932');
      const outlines = english.filter(layer => layer.options.fillOpacity > 0 && layer.options.interactive === false);
      if (outlines.length !== 1 || outlines[0].getLatLngs().length === 0 ||
          !english.some(layer => layer._data?.dated && layer.options.fillOpacity === 0)) {
        throw new Error('English areas should share a visible footprint and keep their individual record popups.');
      }
    });

    const territorialChanges = [
      ['1638-01-01', 'Achtervelt • Dutch farm at the western flat', '#c15c0a'],
      ['1643-06-14', 'Vredendael • La Montagne’s farm under lease', '#c15c0a'],
      ['1651-03-12', 'Great Bouwery • Stuyvesant’s working farms', '#c15c0a'],
      ['1662-01-01', 'Oude Dorp on Staten Island', '#c15c0a'],
      ['1664-09-08', 'Oude Dorp under English government', '#b32932'],
      ['1673-08-13', 'Staten Island • local Dutch magistracy', '#c15c0a'],
      ['1673-08-25', 'Oude Dorp • restored Dutch administration', '#c15c0a'],
      ['1674-11-10', 'Oude Dorp • English administration restored', '#b32932'],
      ['1664-06-01', 'Gravesande • district along the Strom Kill', '#c15c0a'],
      ['1670-07-11', 'Gravesend • Lovelace confirmation at the Strom Kill', '#b32932'],
      ['1673-08-21', 'Gravesande • restored Dutch town district', '#c15c0a'],
      ['1674-11-10', 'Gravesend • mainland district returned to New York', '#b32932'],
      ['1624-01-01', 'West India Company settlers on Nutten Island', '#c15c0a'],
      ['1639-01-01', 'Noten Eylandt • Dutch mill and farm island', '#c15c0a'],
      ['1648-04-27', 'Vlissingen • Dutch town jurisdiction from the Sound to the hills', '#c15c0a'],
      ['1661-09-05', 'Bergen • Dutch court district on the west bank', '#c15c0a'],
      ['1673-11-14', 'New Orange • Out District on Manhattan', '#c15c0a'],
      ['1639-01-01', 'Stratford at Cupheag town settlement', '#b32932'],
      ['1641-01-01', 'Rippowam / Stamford • Mill River and meetinghouse settlement', '#b32932'],
      ['1644-06-28', 'Branford at Totoket town settlement', '#b32932'],
      ['1659-01-01', 'Hadley • first settlement on West Street', '#b32932'],
      ['1681-05-01', 'Pocasset • ferry and shore house lots', '#b32932'],
      ['1694-01-01', 'Tiverton township in the Province of Massachusetts Bay', '#b32932'],
      ['1651-04-13', 'Aquidneck • Coddington’s commission and the island towns', '#b32932'],
      ['1653-05-27', 'Aquidneck • island assembly challenges Coddington', '#b32932'],
      ['1674-05-24', 'East Hampton • Connecticut county court', '#b32932'],
      ['1643-01-01', 'Rehoboth • Ring of the Green', '#b32932'],
      ['1678-01-01', 'Rehoboth • rebuilt civic core at the Ring', '#b32932'],
      ['1639-01-01', 'Barnstable • Cobb’s Hill settlement', '#b32932'],
      ['1639-01-01', 'Yarmouth • northern settlement at Mattacheese', '#b32932'],
      ['1654-01-01', 'Great Harbor • west-shore home lots', '#b32932'],
      ['1660-01-01', 'Suckanesset • Salt Pond and Fresh Pond settlement', '#b32932'],
      ['1661-01-01', 'Nantucket home lots • western arm of Hummock Pond', '#b32932'],
      ['1671-07-18', 'Edgartown • mainland municipal district', '#b32932'],
      ['1677-08-02', 'Woods Hole • Little Harbor allotments', '#b32932'],
      ['1678-01-01', 'Sherburne • Wescoe Acre Lots', '#b32932'],
      ['1686-06-14', 'Falmouth • township succeeds Suckanesset village district', '#b32932'],
      ['1681-07-23', 'Suckanesset • village district bounded by Plymouth', '#b32932'],
      ['1681-07-23', 'Sandwich • district between Cape Cod Bay and Buzzards Bay', '#b32932'],
      ['1639-01-01', 'Barnstable • Pond Village settlement', '#b32932'],
      ['1692-01-01', 'Barnstable • township documented on the 1692 map', '#b32932'],
      ['1641-06-27', 'Yarmouth • court bounds from Stony Cove to Shuckquam', '#b32932'],
      ['1681-01-01', 'Yarmouth • eastern boundary moved west of Herring River', '#b32932'],
      ['1694-09-24', 'Harwich • Satuckett township from bay to sound', '#b32932'],
      ['1634-01-01', 'Wethersfield • first Broad Street homesteads', '#b32932'],
      ['1646-01-01', 'Milford • palisaded town plot at Wepawaug', '#b32932'],
      ['1638-05-23', 'Pocasset / Portsmouth • Founders Brook home lots', '#b32932'],
      ['1639-05-26', 'Newport • Town Spring and harbor lots', '#b32932'],
      ['1649-10-27', 'Plum Island • Ipswich, Newbury and Rowley commons', '#b32932'],
      ['1677-10-09', 'Oyster Bay • Andros township', '#b32932'],
      ['1671-01-01', 'Deerfield • village street and home lots', '#b32932'],
      ['1673-01-01', 'Town of Deerfield', '#b32932'],
      ['1654-01-01', 'Northampton • first home-lot district', '#b32932'],
      ['1661-01-01', 'West Hadley • Hatfield home lots', '#b32932'],
      ['1663-01-01', 'Hadley • West Street home-lot district', '#b32932'],
      ['1670-06-10', 'Hatfield • independent town core', '#b32932'],
      ['1659-06-21', 'Coquinaquand • Atherton north purchase at Quidnessett', '#885a23'],
      ['1659-07-14', 'Coquinaquand • Atherton south purchase at Boston Neck', '#885a23'],
      ['1662-05-03', 'Connecticut • overlapping Narragansett Country claim', '#60447f'],
      ['1663-07-18', 'Rhode Island • Royal Charter claim around Narragansett Bay', '#60447f'],
      ['1663-07-18', 'Rhode Island • Royal Charter claim to Block Island', '#60447f'],
      ['1665-03-30', 'King’s Province • disputed Narragansett Country', '#495765'],
      ['1686-06-07', 'King’s Province • Dominion administration', '#495765'],
      ['1689-05-11', 'Rhode Island • renewed administration of Narragansett Country', '#495765'],
      ['1660-07-09', 'Sosoa • Misquamicut deed', '#885a23'],
      ['1661-01-01', 'Misquamicut • Pawcatuck house-lot district', '#b32932'],
      ['1669-05-24', 'Westerly • Pawcatuck town core', '#b32932'],
      ['1678-01-01', 'East Greenwich • Greenwich Cove house-lot district', '#b32932'],
      ['1637-01-01', 'Sandwich plantation • Shawme settlement core', '#b32932'],
      ['1639-06-14', 'Sandwich township • Shawme civic core', '#b32932'],
      ['1644-01-01', 'Plymouth grant at Nauset', '#885a23'],
      ['1644-04-01', 'Plymouth settlers at Nauset • Town Cove core', '#b32932'],
      ['1646-06-12', 'Town of Nauset • Plymouth township', '#b32932'],
      ['1651-06-17', 'Eastham • former township of Nauset', '#b32932'],
      ['1638-09-16', 'Sudbury • first plantation bounds', '#b32932'],
      ['1639-09-14', 'Sudbury • original township', '#b32932'],
      ['1640-01-01', 'Sudbury • southern enlargement', '#885a23'],
      ['1644-06-20', 'Reading • first town center at Lake Quannapowitt', '#b32932'],
      ['1649-01-01', 'Sudbury • two-mile western grant', '#885a23'],
      ['1651-12-07', 'Sudbury • western tract under town administration', '#b32932'],
      ['1684-10-25', 'Sudbury • Indigenous deed for the western tract', '#885a23'],
      ['1639-01-01', 'Fairfield • four-square town core', '#b32932'],
      ['1643-01-22', 'Miantonomi • Shawomet deed', '#885a23'],
      ['1647-01-01', 'Warwick • town lots at the head of Warwick Cove', '#b32932'],
      ['1648-05-09', 'East Hampton deed • retained Indigenous use', '#885a23'],
      ['1653-04-12', 'Huntington • Raseokan’s first purchase', '#885a23'],
      ['1657-01-01', 'Huntington • locally governed settlement core', '#b32932'],
      ['1658-01-30', 'Narragansett sachems • Pettaquamscutt Hill purchase', '#885a23'],
      ['1659-06-08', 'Cawjaniquante • Providence twenty-mile deed', '#885a23'],
      ['1659-06-16', 'Uncas, Owaneco and Attawanhood • Norwich purchase', '#885a23'],
      ['1660-01-01', 'Norwich • first home lots along the Yantic', '#b32932'],
      ['1660-05-24', 'Providence • seven-mile first division of proprietary land', '#885a23'],
      ['1662-04-20', 'Topping and Ogden • overlapping grants west of Canoe Place', '#885a23'],
      ['1667-03-23', 'East Hampton • Nicolls patent', '#b32932'],
      ['1667-05-25', 'Quaboag plantation • committee-administered Town Plot', '#b32932'],
      ['1672-10-11', 'Metacom • Taunton South Purchase first deed', '#885a23'],
      ['1672-10-11', 'Metacom • Taunton South Purchase second deed', '#885a23'],
      ['1672-11-05', 'Taunton • South Purchase jurisdiction', '#b32932'],
      ['1677-11-22', 'Plymouth sale of Assonet Neck', '#885a23'],
      ['1682-01-01', 'Little Compton township • first allotment district', '#b32932'],
      ['1682-07-17', 'Taunton • Assonet Neck annexation', '#b32932'],
    ];
    for (const [day, name, color] of territorialChanges) {
      if (color !== '#b32932' && color !== '#c15c0a') {
        await page.locator('#map-date').fill(day);
        assert.deepEqual(await page.evaluate(name => {
          const record = window.authorityRecords.find(item => item.name === name);
          return {
            event: timelineNews.get(record.from)?.get(record.name + ' — ' + record.detail) === record.url,
            polygon: territoryMarkersLayer.getLayers().some(layer => layer._data?.name === name),
          };
        }, name), {event: true, polygon: false}, name);
        continue;
      }
      const previousDay = new Date(Date.parse(day) - 86400000).toISOString().slice(0, 10);
      for (const [selectedDay, expected] of [[previousDay, null], [day, color], [previousDay, null]]) {
        await page.locator('#map-date').fill(selectedDay);
        const actual = await page.evaluate(name => territoryMarkersLayer.getLayers()
          .find(layer => layer._data?.name === name)?.options.fillColor ?? null, name);
        assert.equal(actual, expected, name + ' on ' + selectedDay);
      }
    }

    for (const [day, name] of [
      ['1646-06-14', 'Vredendael • La Montagne’s farm under lease'],
      ['1663-11-01', 'Vlissingen • Dutch town jurisdiction from the Sound to the hills'],
      ['1664-09-08', 'Bergen • Dutch court district on the west bank'],
      ['1664-09-08', 'Gravesande • district along the Strom Kill'],
      ['1674-11-10', 'Gravesande • restored Dutch town district'],
      ['1674-11-10', 'New Orange • Out District on Manhattan'],
      ['1625-01-01', 'West India Company settlers on Nutten Island'],
      ['1664-09-08', 'Noten Eylandt • Dutch mill and farm island'],
    ]) {
      await page.locator('#map-date').fill(day);
      assert.equal(await page.evaluate(name => territoryMarkersLayer.getLayers()
        .some(layer => layer._data?.name === name), name), false, name);
    }

    // Test the visible village marker against its own dated territory. Two
    // Southampton dates exercise the move away from Old Town Pond.
    for (const [date, village, district] of [
      ['1686-09-07', 'Woodstock, CT', 'New Roxbury • Plaine Hill house lots'],
      ['1690-04-01', 'Woodstock, CT', 'Woodstock • confirmed New Roxbury government'],
      ['1688-07-13', 'Oxford, MA', 'New Oxford • village division east of the common way'],
      ['1699-10-11', 'Oxford, MA', 'New Oxford • inhabitants petition through Laborie'],
      ['1640-06-30', 'Southampton, NY', 'Southampton • Old Town Pond settlement'],
      ['1648-12-31', 'Southampton, NY', 'Southampton • Main Street home lots'],
      ['1644-06-28', 'Branford, CT', 'Branford at Totoket town settlement'],
      ['1659-12-31', 'Hadley, MA', 'Hadley • first settlement on West Street'],
      ['1681-05-01', 'Tiverton, RI', 'Pocasset • ferry and shore house lots'],
      ['1641-12-31', 'Woburn', 'Charlestown Village • Woburn meetinghouse and house lots'],
    ]) {
      await page.locator('#map-date').fill(date);
      const result = await page.evaluate(([village, district]) => {
        const markers = Settlements.getLayers().filter(layer => layer.options.title === village);
        const area = territoryMarkersLayer.getLayers().find(layer => layer._data?.name === district);
        if (markers.length !== 1 || !area || !map.hasLayer(area)) return false;
        const {x, y} = map.project(markers[0].getLatLng(), 5);
        const ring = area.getLatLngs()[0].map(point => map.project(point, 5));
        let inside = false;
        for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
          const a = ring[i], b = ring[j];
          if ((a.y > y) !== (b.y > y) && x < (b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x) inside = !inside;
        }
        return inside && area.options.fillColor === '#b32932';
      }, [village, district]);
      assert.equal(result, true, village + ' inside ' + district + ' on ' + date);
    }

    // Inspect the visible merged fill, including holes, separately from clickable records.
    const olderSites = [[5812,3793],[5908,3776],[5150,4020],[4765,4014],[4926,2570],
      [5345,3460],[1926,6121],[2101,5906],[5532,3837],[5131,3602]];
    const northfield = [[3266,2610],[3250,2700]];
    const additions = [[3060,3400],[2800,3550],[2860,4270],[4220,3909],[4000,4420],
      [4930,3111],[4855,3202],[694,5944],[2680,6739],[1895,5280]];
    // Mayanexet, Quanesusset, Nashoba Fort and the two Nashoba locality labels.
    const retained = [[4114,4226],[4292,4366],[4942,3048],[4954,3073],[4926,3050]];
    for (const [day, expected, sites = olderSites] of [
      ['1675-09-15', [true,false], northfield],
      ['1675-09-16', [false,false], northfield],
      ['1685-04-18', [true,false], northfield],
      ['1685-06-06', [true,true], northfield],
      ['1688-08-26', [false,false], northfield],
      ['1697-06-26', [false,false], additions.slice(7,9)],
      ['1697-06-27', [true,true], additions.slice(7,9)],
      ['1700-12-31', additions.map(() => true), additions],
      ['1700-12-31', retained.map(() => false), retained],
      ['1640-06-18', [false, false]], ['1640-06-19', [true, true]],
      ['1675-12-31', [true, true, true, true, true, false]],
      ['1676-04-09', [true, true, false, false, false, false]],
      ['1679-09-06', [true, true, false, false, true, true]],
      ['1680-08-30', [true, true, false, true, true, true]],
      ['1680-08-31', [true, true, true, true, true, true]],
      ['1700-12-31', [true, true, true, true, true, true, false, false, false, false]],
    ]) {
      await page.locator('#map-date').fill(day);
      const coverage = await page.evaluate(sites => {
        const red = territoryMarkersLayer.getLayers().find(layer =>
          layer.options.interactive === false && layer.options.fillColor === '#b32932' && layer.options.fillOpacity > 0);
        const polygons = red.getLatLngs().map(polygon =>
          polygon.map(ring => ring.map(vertex => map.project(vertex, 5))));
        return sites.map(([x,y]) =>
          polygons.some(polygon => polygon.reduce((inside, ring) => {
            for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
              const a = ring[i], b = ring[j];
              if ((a.y > y) !== (b.y > y) && x < (b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x) inside = !inside;
            }
            return inside;
          }, false)));
      }, sites);
      assert.deepEqual(coverage.slice(0, expected.length), expected, 'English footprint on ' + day);
    }

    // Follow one piece of the Herring River district forward and back across
    // two jurisdiction changes, independently of the names on the controls.
    for (const [day, owner] of [
      ['1641-06-26', null], ['1641-06-27', 'Yarmouth'], ['1680-12-31', 'Yarmouth'],
      ['1681-01-01', null], ['1694-09-23', null], ['1694-09-24', 'Harwich'],
      ['1680-12-31', 'Yarmouth'],
    ]) {
      await page.locator('#map-date').fill(day);
      const owners = await page.evaluate(() => {
        const [x, y] = [7300, 4960];
        return territoryMarkersLayer.getLayers().filter(layer => {
          if (layer._data?.popupTitle !== 'English control') return false;
          const ring = layer.getLatLngs()[0].map(point => map.project(point, 5));
          let inside = false;
          for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
            const a = ring[i], b = ring[j];
            if ((a.y > y) !== (b.y > y) && x < (b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x) inside = !inside;
          }
          return inside;
        }).map(layer => layer._data.name.split(' • ')[0]);
      });
      assert.deepEqual(owners, owner ? [owner] : [], 'Herring River on ' + day);
    }

    await page.locator('#map-date').fill('1663-07-18');
    const charterNews = page.locator('#news-headline a');
    const count = await page.evaluate(() => timelineNews.get(newsDate).size);
    for (let index = 0; index < count - 1; index++) {
      if ((await charterNews.textContent()).includes('Royal Charter claim around Narragansett Bay')) break;
      await page.locator('#news-next').click();
    }
    assert.match(await charterNews.textContent(), /Royal Charter claim around Narragansett Bay.*Pawcatuck/);
    assert.equal(await charterNews.getAttribute('href'), 'https://avalon.law.yale.edu/17th_century/ri04.asp');

    await page.locator('#map-date').fill('1657-12-16');
    assert.doesNotMatch(await charterNews.textContent(), /Dorchester votes to lay out the plantation/);
    await page.locator('#map-date').fill('1657-12-17');
    assert.match(await charterNews.textContent(), /Ponkapoag.*Dorchester votes to lay out the plantation/);
    assert.match(await charterNews.getAttribute('href'), /collectionsofmas00mass_0.*#page=108$/);
    await page.locator('#news-next').click();
    assert.match(await charterNews.textContent(), /five-hundred-acre grant to Roger Clap/);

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
    assert.deepEqual(await page.evaluate(() => allTextLabels
      .filter(m => m._overlayName === 'Tribes' && m.updateDestructionFade)
      .map(m => m._data.text)), []);
    // Check the rendered pair as well as layer membership. A date change
    // while Settlements is off must not bring hidden features onto the map.
    const villagePair = () => page.evaluate(() => {
      const symbol = allMarkers.find(m => m._data?.name === 'Wepowaug');
      const label = allTextLabels.find(m => m._data.text === 'Wepowaug');
      return [symbol, label].map(m => m._icon ? Number(getComputedStyle(m._icon).opacity) : null);
    });
    const settlementsOn = await page.evaluate(() => map.hasLayer(Settlements));
    await page.evaluate(() => { map.addLayer(Settlements); });
    await page.locator('#map-date').fill('1660-01-29');
    assert.deepEqual(await villagePair(), [0.5, 0.5]);
    await page.evaluate(() => { map.removeLayer(Settlements); });
    await page.locator('#map-date').fill('1660-02-14');
    await page.evaluate(() => { map.addLayer(Settlements); });
    assert.deepEqual(await villagePair(), [null, null]);
    await page.locator('#map-date').fill('1659-12-31');
    assert.deepEqual(await villagePair(), [1, 1]);
    if (!settlementsOn) await page.evaluate(() => { map.removeLayer(Settlements); });
    // Check the entire reviewed inventory, including rows expected to stay visible.
    const register = require('node:fs').readFileSync(
      require('node:path').join(__dirname, '../reports/native-village-register.csv'), 'utf8');
    const audit = await page.evaluate(csv => {
      const rows = csv.trim().split(/\r?\n/).slice(1).map(parseCsvRow);
      const icons = new Set(['settlement', 'capital', 'forts', 'wigwam', 'camps']);
      const remaining = new Set(allMarkers.filter(m => icons.has(m._data?.icon)));
      const errors = [];
      for (const row of rows) {
        const [id, icon, name, lat, lng, , , site, action, start, end] = row;
        const m = [...remaining].find(m => m._data.icon === icon &&
          m._data.name.trim() === name && m._data.lat === +lat && m._data.lng === +lng);
        if (!m || !remaining.delete(m)) {
          errors.push('Missing feature ' + id);
          continue;
        }
        if (Boolean(m.updateDestructionFade) !== (action !== 'Keep')) errors.push('Fade ' + id);
        if (site) {
          const rule = villageOccupationBreaks[site];
          if (rule?.fadeFrom !== start || (rule.returnFrom || '') !== end) errors.push('Dates ' + id);
          if (rule?.news && timelineNews.get(start)?.get(rule.news) !== rule.source) errors.push('Citation ' + id);
        }
      }
      return {count: rows.length, remaining: remaining.size, errors};
    }, register);
    assert.deepEqual(audit, {count: 553, remaining: 0, errors: []});

    // Source coordinates distinguish repeated names and the anonymous sites.
    const villageSites = [
      ['Passanageset', '1620-01-01', [18.812717856407776, 72.57568359375001], [19.64256946203327, 71.49903267826588]],
      ['Pamet palisade', '1620-12-01', [-5.8127569137510084, 143.3276367140934], null],
      ['Moswetuset', '1634-01-01', [22.431304682863786, 70.55422078053705], [22.471919044631637, 69.91697678622356]],
      ['Musquantum', '1634-01-01', [22.776181505086505, 71.45507812500001], null],
      ['Nonantum', '1652-01-01', [23.221154981846556, 58.82080078125001], [24.226982532410496, 57.85400388641119]],
      ['Nayack', '1653-01-01', [-80.90066856076275, -162.00439453125003], [-80.71109268759261, -162.81738281250003]],
      ['Penobscot', '1675-07-01', [27.0982539061379, 38.03466796875001], [27.896987499832555, 36.869213245927774]],
      ['Whipsuppenike', '1676-01-01', [28.979230834652927, 32.56347669475885], [29.743477300551824, 30.827636911847904]],
      ['Okommakamesit', '1676-01-01', [27.466539645294674, 31.35498069359003], [28.284951553591984, 29.794921844580458]],
      ['Waushacum', '1677-01-01', [33.37641235124679, 14.831542968750002], [34.016241889667036, 13.688964843750002]],
      ['Pakachoag', '1677-01-01', [16.846605106396304, 10.898437500000002], [17.035777250427195, 9.42626953125]],
      ['Maanexit', '1677-01-01', [-5.725311447610142, 1.0766601562500002], [-4.653124537311702, 0.4193294401477488]],
      ['Quinnatisset', '1677-01-01', [-11.759814674441921, 8.613281250000002], [-11.69560464311918, 7.517656097640383]],
    ];
    for (const [site, start, point, title] of villageSites) {
      const checks = site === 'Nayack'
        ? [[-1, 1], [16, 0.75], [32, 0.5], [9800, 0.5], [-1, 1]]
        : [[-1, 1], [16, 0.5], [32, null], [-1, 1]];
      for (const [offset, expected] of checks) {
        const day = new Date(Date.parse(start) + offset * 86400000).toISOString().slice(0, 10);
        await page.locator('#map-date').fill(day);
        const actual = await page.evaluate(([point, title]) => {
          function opacity(layerList, [lat, lng]) {
            const layer = layerList.find(m => m._data?.lat === lat && m._data.lng === lng);
            if (!layer?.updateDestructionFade) return 'unmatched';
            return (layer._overlayLayer || map).hasLayer(layer) ? layer.options.opacity : null;
          }
          return [opacity(allMarkers, point), title && opacity(allTextLabels, title)];
        }, [point, title]);
        assert.deepEqual(actual, [expected, title ? expected : null], site + ' on ' + day);
      }
    }
    assert.deepEqual(await page.evaluate(() => [
      allMarkers.filter(m => m.updateDestructionFade).length,
      allTextLabels.filter(m => m.updateDestructionFade).length,
    ]), [30, 23]);
    const occupationChecks = [
      ['Menameset', '1675-09-17', 0.5], ['Menameset', '1675-10-03', null], ['Menameset', '1676-03-01', 1],
      ['Fort Hill', '1637-06-19', 1], ['Fort Hill', '1637-07-06', 0.5], ['Fort Hill', '1637-07-22', null],
      ['Menunketuck', '1642-01-17', 0.5], ['Menunketuck', '1642-02-02', null],
      ['Wepowaug', '1660-01-29', 0.5], ['Wepowaug', '1660-02-14', null],
      ['Nonotuck', '1675-09-19', 0.5], ['Nonotuck', '1675-10-05', null],
      ['Nipsachuck', '1676-07-28', 0.5], ['Nipsachuck', '1676-08-13', null],
      ['Nashobah', '1678-01-01', 1],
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
      const labels = await page.evaluate(name => allTextLabels
        .filter(m => m._data.text.trim() === name && (m._overlayName === 'Settlements' || name === 'Hassanamesit'))
        .map(m => (m._overlayLayer || map).hasLayer(m) ? m.options.opacity : null), name);
      if (!['Fort Hill', 'Menunketuck', 'Natick'].includes(name)) {
        assert.deepEqual(labels, [opacity], name + ' label on ' + day);
      }
    }
    assert.equal(await page.locator('.authority-popup').count(), 0);
    assert.equal(await page.evaluate(() => allMarkers.filter(marker =>
      marker._data?.name === 'Noank' && marker.updateDestructionFade).length), 1);
    for (const [name, day, opacity] of [
      ['Hastings (Manursing Island), NY', '1665-05-21', 1], ['Hastings (Manursing Island), NY', '1665-06-06', 0.5],
      ['Hastings (Manursing Island), NY', '1665-06-22', null], ['Rye (mainland), NY', '1665-06-22', 1],
      ['Providence', '1676-04-24', 0.5], ['Providence', '1676-05-10', null], ['Providence', '1676-08-24', 1],
      ['Brookfield, MA', '1675-10-01', null], ['Brookfield, MA', '1686-01-01', 1],
      ['Groton, MA', '1676-04-02', null], ['Groton, MA', '1678-01-01', 1],
      ['Mendon, MA', '1676-05-03', null], ['Mendon, MA', '1680-01-01', 1],
      ['Wrentham, MA', '1676-06-01', null], ['Wrentham, MA', '1680-08-30', null],
      ['Wrentham, MA', '1680-08-31', 1],
      ['Middleborough, MA', '1675-10-01', null], ['Middleborough, MA', '1677-07-07', 1],
      ['Deerfield, MA', '1675-11-01', null], ['Deerfield, MA', '1682-01-01', 1],
      ['Lancaster, MA', '1676-04-01', null], ['Lancaster, MA', '1681-01-01', 1],
      ['Oxford, MA', '1696-09-03', 1], ['Oxford, MA', '1697-05-01', null],
      ['Oxford, MA', '1699-10-11', 1], ['Northfield, MA', '1690-06-01', 1],
      ['Northfield, MA', '1676-01-01', null], ['Northfield, MA', '1683-01-01', 1],
      ['Northfield, MA', '1700-12-31', null], ['Northfield, MA', '1675-08-31', 1],
    ]) {
      await page.locator('#map-date').fill(day);
      const actual = await page.evaluate(name => Settlements.getLayers()
        .find(marker => marker.options.title === name)?.options.opacity ?? null, name);
      assert.equal(actual, opacity, name + ' on ' + day);
    }
    await page.locator('#map-date').fill('1641-06-26');
    await page.locator('#timeline-play').click();
    await page.waitForFunction(() => territoryMarkersLayer.getLayers().some(layer =>
      layer._data?.name === 'Nobscusset • land reserved from the pond to Cape Cod Bay'));
    await page.locator('#timeline-play').click();
    await page.locator('#map-date').fill('1692-01-01');
    const reserveLocation = await page.evaluate(() => {
      const place = map.unproject([6674,5094],5);
      map.setView(place, 6, {animate:false});
      const point = map.latLngToContainerPoint(place);
      return {x:point.x, y:point.y};
    });
    await page.locator('#map').click({position: reserveLocation});
    await page.locator('.leaflet-popup').getByText('Mashpee Wampanoag', {exact:true}).waitFor();
    await page.locator('.leaflet-popup-close-button').click();
    const menu = page.locator('.leaflet-control-layers');
    await menu.hover();
    const territories = menu.locator('label').filter({hasText:/^\s*Territories\s*$/}).locator('input');
    await territories.uncheck();
    assert.equal(await page.evaluate(() => map.hasLayer(territoryMarkersLayer)), false);
    await territories.check();
    assert.equal(await page.evaluate(() => map.hasLayer(territoryMarkersLayer)), true);

    const deeds = menu.locator('label').filter({hasText: 'Land deeds and claims'}).locator('input');
    assert.equal(await deeds.isChecked(), false);
    await deeds.check();
    const hasDeed = (title, segments = 0) => page.evaluate(({title, segments}) => {
      let found = false;
      map.eachLayer(layer => {
        if (!(layer instanceof L.Polyline) || layer.options.color !== '#885a23') return;
        if (Boolean(segments) === (layer instanceof L.Polygon)) return;
        const content = layer.getPopup()?.getContent();
        if (typeof content !== 'function' || content().querySelector('strong')?.textContent !== title) return;
        found = !segments || layer.getLatLngs().length === segments &&
          layer.getLatLngs().every(segment => Array.isArray(segment) && segment.length >= 2);
      });
      return found;
    }, {title, segments});
    const hitherWoods = 'Hither Woods transaction';
    const nineScore = 'Nine-score-acre purchase';
    const hartford = 'Hartford • Massecup and fellow signatories confirm Sequassen’s grant';
    await page.locator('#map-date').fill('1662-02-20');
    assert.equal(await hasDeed(hitherWoods), false);
    await page.locator('#map-date').fill('1662-02-21');
    assert.equal(await hasDeed(hitherWoods), true);
    await page.locator('#map-date').fill('1670-07-14');
    assert.equal(await hasDeed(hartford), false);
    await page.locator('#map-date').fill('1670-07-15');
    assert.equal(await hasDeed(hartford), true);
    await page.locator('#map-date').fill('1670-12-10');
    assert.equal(await hasDeed(nineScore), false);
    await page.locator('#map-date').fill('1670-12-11');
    assert.equal(await hasDeed(nineScore), true);
    await page.waitForFunction(() => hudsonExtension.getElement()?.naturalWidth > 0);
    for (const [title, before, start, segments] of [
      ['Rombout Patent (Rumbout) • eastern Hudson bank', '1685-10-26', '1685-10-27', 2],
      ['Cortlandt Manor patent', '1697-06-26', '1697-06-27', 3],
    ]) {
      await page.locator('#map-date').fill(before);
      assert.equal(await hasDeed(title, segments), false);
      await page.locator('#map-date').fill(start);
      assert.equal(await hasDeed(title, segments), true);
    }
    await menu.hover();
    await deeds.uncheck();
    assert.equal(await hasDeed(nineScore), false);

    const transitions = await page.evaluate(() => {
      for (const record of window.authorityRecords) {
        if (record.timelineEvent || ['claim', 'deed-extent', 'territorial-claim', 'royal-district', 'historical-map'].includes(record.status)) {
          const title = record.name + ' — ' + record.detail;
          if (timelineNews.get(record.from)?.get(title) !== record.url) {
            throw Error('Missing timeline citation for ' + record.name);
          }
        }
      }
      const records = window.authorityRecords.filter(record => record.ring &&
        (['english', 'dutch'].includes(record.status) || record.territoryLabel));
      const normalize = value => (value + '-01-01').slice(0, 10);
      const dates = new Set(['1500-01-01','1600-01-01','1665-03-09','1700-12-31']);
      for (const record of records) {
        for (const value of [record.from, record.until].filter(Boolean)) {
          const day = normalize(value);
          dates.add(day);
          dates.add(new Date(Date.parse(day) - 86400000).toISOString().slice(0, 10));
        }
      }
      const days = [...dates].filter(day => day >= '1500-01-01' && day <= '1700-12-31').sort();
      const field = document.querySelector('#map-date');
      for (const day of [...days, ...days.slice().reverse()]) {
        field.value = day;
        field.dispatchEvent(new Event('input', {bubbles: true}));
        const expected = records.filter(record => normalize(record.from) <= day &&
          (!record.until || day < normalize(record.until))).map(record => record.name).sort();
        const actual = territoryMarkersLayer.getLayers().filter(layer => layer._data?.dated)
          .map(layer => layer._data.name).sort();
        if (JSON.stringify(actual) !== JSON.stringify(expected)) {
          throw new Error('Dated overlays differ at ' + day + ' (expected ' + expected.length + ', saw ' + actual.length + ')');
        }
      }
      return {days: days.length, areas: records.length};
    });
    assert.deepEqual(errors, []);
    console.log('Settlement markers and map overlays passed. Checked ' + transitions.areas +
      ' dated areas across ' + transitions.days + ' dates in both directions.');
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });

// English growth audit. Off-sheet jurisdictions have no artwork geometry.
{
  const bay = 'Massachusetts Bay and interior';
  const nh = 'New Hampshire';
  const me = 'Maine';
  const brookfieldRecords = 'https://upload.wikimedia.org/wikipedia/commons/a/ac/History_of_North_Brookfield%2C_Massachusetts._-_Preceded_by_an_account_of_old_Quabaug%2C_Indian_and_English_occupation%2C_1647-1676%3B_Brookfield_records%2C_1686-1783_%28IA_historyofnorthbr00temp_0%29.pdf';
  const add = (region, from, until, name, status, detail, url, location = {}) => {
    window.authorityRecords.push({region, from, until, name, status, detail, url, ...location});
  };

  add(nh, '1665', '1671', 'Lower Piscataqua • manuscript survey of the settled river', 'historical-map',
    'A manuscript generally dated around 1665–1670 depicts houses at Strawberry Banke, Great Island and the Kittery reaches. The dotted route is a shipping channel. The alternating shore colors supply no evidence of a provincial boundary. This regional entry locates the observations in time. The main artwork lacks the estuary needed to place the neighborhoods.',
    'https://www.1713treatyofportsmouth.com/maps.html');
  add(me, '1700', null, 'Middle Parish of Kittery • settlement through 1700', 'historical-map',
    'The historical map reproduced in the Army Corps harbor study identifies riverfront holdings from 1632 through 1700. Holdings on the eastern Piscataqua shore appear at different dates, including Leighton lands in 1656 and 1680. The grid measures distance. It supplies no uniform inland limit of English government. The study includes both a map and archaeological context for this reach beyond the registered artwork.',
    'https://www.nae.usace.army.mil/Portals/74/docs/Topics/Portsmouth/AppendixI.pdf');

  const popham = window.authorityRecords.find(record => record.name === 'Popham colony at the Kennebec mouth');
  Object.assign(popham, {
    from: '1607-08-29',
    until: '1608-10',
    detail: 'The colonists chose the site and read the charter on August 19 Old Style. John Hunt’s October 1607 plan depicts an outer fort footprint of about half a hectare (1.25 acres). Excavation confirmed several structures, while some features may have been plans. The settlement occupied a small site in Wabanaki country and departed around mid-October 1608. The Kennebec mouth is outside this sheet.',
    url: 'https://mfship.org/history/popham-colony/',
  });
  add(me, '1616', '1617', 'Vines’s wintering party at the Saco mouth', 'english',
    'Richard Vines’s party wintered locally in 1616–17. This temporary occupation preceded the two proprietary patents. The wintering site and its occupied perimeter are unregistered on this artwork.',
    'https://archives.mainegenealogy.net/2008/12/early-vital-records-of-saco-and.html');
  const sacoPatents = 'https://loyalist.lib.unb.ca/sites/default/files/Finding-Aid_Colonial-Records-Maine_America-Public-Records.pdf';
  const oldham = window.authorityRecords.find(record => record.name === 'Oldham and Vines grant at Saco');
  Object.assign(oldham, {
    from: '1630-02-22',
    detail: 'The Council for New England granted Oldham and Vines a tract on the south bank, four miles along the coast and eight miles inland. The patent is dated February 12, 1629/30 Old Style. The coast and the survey corners are unregistered on this artwork.',
    url: sacoPatents,
  });
  add(me, '1630-02-22', null, 'Lewis and Bonython grant at Saco', 'claim',
    'The companion Council patent granted a tract on the north bank of the Saco River, with four miles of coastline and eight miles inland. These are patent calls. The shoreline and inland corners cannot be located on this artwork.',
    'https://www.jamescumminsbookseller.com/pages/books/353098/maine/manuscript-document-early-true-copy-of-the-grant-by-the-council-of-new-england-to-thomas-lewis-and');
  const pemaquid = window.authorityRecords.find(record => record.name === 'Aldsworth and Elbridge’s Pemaquid patent');
  pemaquid.detail += ' Maine State Parks records an additional allowance of 100 acres per imported settler.';

  add(nh, '1638-04-13', null, 'Wheelwright and Storr deed near Exeter', 'claim',
    'Wehanownowit’s deed of April 3 Old Style uses several 30-mile calls around the Merrimack and Piscataqua region and reserves previously cleared land and hunting, fishing and fowling. The purported 1629 deed has disputed authenticity. Exeter’s settlement and the claimed tract have different extents, and the deed’s perimeter cannot be registered on this artwork.',
    'https://ldsgenealogy.com/NH/books/History-of-the-town-of-Exeter-New-Hampshire-part-2.htm');
  add(nh, '1639-04-11', null, 'Wiggin’s proprietary grant to Exeter', 'claim',
    'Wiggin granted the town’s rulers about three quarters of a mile of riverfront below the falls and a three-mile inland reach, with fishing rights reserved to the proprietors. April 1, 1639 Old Style. Neither the creek nor the falls can be registered on the main artwork.',
    'https://ldsgenealogy.com/NH/books/History-of-New-Hampshire-Volume-I-part-30.htm');

  const fosterHill = [3792, 3733];
  // Temple pp. 57–59: the roughly 500-acre Town Plot lay between Coy’s and
  // Hovey’s brooks, above the southern river meadow and below the northern
  // foot of the hill. The envelope uses the neighboring pond and river network
  // (Wickaboag, Quaboag and the Quaboag River) to register this local geography.
  const townPlot = [[3766,3716],[3789,3714],[3803,3719],[3808,3738],
    [3803,3750],[3789,3743],[3780,3732]];
  add(bay, '1660-06-10', '1663-06-10', 'Conditional Quaboag plantation grant', 'claim',
    'The Massachusetts court offered six miles square near the Quaboag ponds, conditional on settling twenty families and providing a minister within three years. The court later recorded the forfeiture. The grant describes size without locating the original surveyed corners.',
    brookfieldRecords, {point: fosterHill});
  add(bay, '1665', '1667-05-25', 'Quaboag plantation at Foster Hill', 'english',
    'English families built and planted at Foster Hill in 1665. The site is shown as a point during the earliest occupation. The 1665 Shattockquis deed covered a distinct, larger area.',
    'https://westbrookfield.org/historical-sites/foster-hill/', {point: fosterHill});
  add(bay, '1667-05-25', '1673-11-01', 'Quaboag plantation • committee-administered Town Plot', 'english',
    'The May 15 Old Style court order appointed John Pynchon and local settlers to run plantation affairs and allot land after the original grant lapsed. The envelope approximates the Foster Hill home lots between the two brooks and above the river meadow. Nipmuc settlements and planting grounds continued nearby.',
    brookfieldRecords, {ring: townPlot});
  add(bay, '1673-11-01', '1675-08-12', 'Brookfield • Foster Hill Town Plot', 'english',
    'The October 22 Old Style consent on the original petition made Brookfield a town with limits on land division. The second court session opened October 18. The map retains the roughly 500-acre home-lot core. The perimeter of the larger jurisdiction and acreage occupied are uncertain. Nipmuc forces burned the settlement in August 1675.',
    brookfieldRecords, {ring: townPlot});
  add(bay, '1686', null, 'Brookfield • permanent resettlement', 'english',
    'Families established a renewed settlement from 1686. The original home-lot envelope cannot be carried forward as a map of reoccupation because later purchases and new family locations were unevenly distributed.',
    brookfieldRecords, {point: fosterHill});
}

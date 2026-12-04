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

  add(nh, '1638', null, 'Hampton • house lots at the Ring', 'english',
    'The Hampton Heritage Commission identifies Meetinghouse Green and the surrounding house lots as the original settlement center at Winnacunnet. The Ring follows the vicinity of Park Avenue and Winnacunnet and Lafayette roads. The printed map ends south of the Green. The separate township grant and later outlying farm allotments had different bounds.',
    'https://www.hamptonhistoricalsociety.org/ringmap.htm', {timelineEvent: true});
  const hamptonDivision = 'https://history.lanememoriallibrary.org/hampton/history/dow/chap1/dow1_9.htm';
  const initialHamptonAllotments = [
    ['Steven Bachiler',300],['Timothy Dalton',300],['Christopher Hussey',250],['John Cross',250],
    ['John Moulton',250],['William Palmer',100],['Philemon Dalton',100],['Richard Swaine',100],
    ['William Eastow',100],['Thomas Moulton',80],['Robert Saunderson',80],['Thomas Jones',100],
    ['William Wakefield',150],['James Davis',80],
  ];
  for (const [grantee, acres] of initialHamptonAllotments) {
    const additional = grantee === 'Steven Bachiler' ? ' His earlier house lot was additional to this grant.' :
      grantee === 'John Moulton' ? ' Dow records that he subsequently returned the farm to the freemen, without specifying a date.' : '';
    add(nh, '1640-01-03', null, 'Hampton first land division • ' + grantee, 'claim',
      'The town of Hampton voted ' + acres + ' acres to ' + grantee + ' on December 24, 1639 Old Style. On January 14, 1640 Old Style the town specified shares in upland, meadow and marsh, with adjustments for land quality. The vote identifies the individual share but supplies no perimeter.' + additional + ' Joseph Dow, History of Hampton, chapter I, Land Grants.',
      hamptonDivision, {authority: 'Town of Hampton', grantee, acreage: acres});
  }
  add(nh, '1640-01-24', null, 'Hampton first land division • Abraham Perkins', 'claim',
    'On January 14, 1640 Old Style Hampton granted Abraham Perkins eighty acres in the division and voted how to distribute upland, meadow and marsh. No complete perimeter survives in the text quoted by Dow. Joseph Dow, History of Hampton, chapter I, Land Grants.',
    hamptonDivision, {authority: 'Town of Hampton', grantee: 'Abraham Perkins', acreage: 80});
  add(nh, '1653', null, 'Dover Neck • second meetinghouse lot', 'english',
    'Dover’s December 1652 vote called for a building forty by twenty-six feet. The parish built it in 1653–54 on Dover Neck. Before 1675 a palisade roughly one hundred feet on each side enclosed the meetinghouse. The archaeological survey identifies the embankment around the site. Dover Neck lies beyond the illustrated estuary. National Register nomination, First Parish Church–Dover Point Site, section 7.',
    'https://npgallery.nps.gov/GetAsset/f0b47e7c-0125-4b1a-9bd4-44c6f257d902#page=2', {timelineEvent: true});
  add(nh, '1700', null, 'Kingston Plains • the public common', 'english',
    'Kingston laid out the street through the settlement twenty rods (330 feet) wide. Town histories describe the common as about half a mile long. The earlier Kingstown township patent had a much larger extent. The common lies outside the registered terrain. Kingston Master Plan (2018), historic resources chapter, pp. 7–9.',
    'https://www.kingstonnh.gov/media/1466#page=9', {timelineEvent: true});

  const yorkChronology = 'https://www.yorkmaine.org/DocumentCenter/View/10809/York-Maine-Chronology-6-27-15-by-James-Kences#page=4';
  const yorkWestBank = 'https://ldsgenealogy.com/ME/books/History-of-York-Maine-successively-known-as-Bristol-1632-Agamenticus-1641-Gorgeana-1642-and-York-1652-Vol-II-part-4.htm';
  const capeNeddick = 'https://ldsgenealogy.com/ME/History-of-York-Maine-successively-known-as-Bristol-1632-Agamenticus-1641-Gorgeana-1642-and-York-1652-Vol-II.htm';
  const agamenticus = window.authorityRecords.find(record => record.name === 'Agamenticus grant to Gorges and Norton');
  Object.assign(agamenticus, {
    from: '1631-12-12', url: yorkChronology,
    detail: 'The Council for New England’s December 2 Old Style patent divided claimed land at the York (Agamenticus) River between Ferdinando Gorges the younger and the associates, including Walter Norton and William Hooke. Each side of the river accounted for 12,000 acres. The younger Gorges’s western share extended toward the Piscataqua plantation and included islands within three leagues. The inland extent of the shares was uncertain. A second patent followed March 2, 1632 Old Style. York Maine Chronology, p. 4, citing Burrage, p. 216. Banks, History of York II, pp. 37–38, transcribes the western bounds.',
  });
  add(me, '1632-03-12', null, 'Agamenticus • revised proprietary patent', 'claim',
    'The Council for New England issued a second patent for the York River tract on March 2 Old Style following the December 1631 patent. The town chronology reports four names dropped from the original group. The complete revised roster and any changed metes await comparison with the second instrument. York Maine Chronology, p. 4.', yorkChronology);
  add(me, '1641-04-20', '1642-03-11', 'Agamenticus • borough charter', 'claim',
    'Sir Ferdinando Gorges incorporated the mayor, aldermen and recorder on April 10 Old Style. The town chronology traces the bounds three miles in each direction from the meetinghouse. The following year’s city charter replaced those limits. Kences, York Maine Chronology, p. 6, citing Banks I, pp. 8, 121.', yorkChronology.replace('#page=4','#page=6'));
  add(me, '1642-03-11', '1652-12-03', 'Gorgeana (York) • city charter', 'claim',
    'Sir Ferdinando Gorges’s March 1, 1641/42 charter replaced the earlier borough. Its circuit ran seven English miles up the Agamenticus River, three miles northeast along the seacoast from the river mouth, and seven miles inland. The deputy, steward, mayor and justices would choose the town site within those limits. Massachusetts took the municipality’s submission on November 22–23, 1652 Old Style. Town of York, Charter of Gorgeana, incorporation and bounds clauses.',
    'https://www.yorkmaine.org/690/2-Charter-of-Gorgeana-and-signature');
  add(me, '1636-12-22', null, 'Champernowne Island and Godmorrocke • Braveboat Harbor', 'claim',
    'The Gorges indenture of December 12 Old Style granted Arthur Champernowne the island and 500 acres of marsh on the northeast side of Braveboat Harbor. The marsh was also called Godmorrocke. A 1646 town grant to Francis Raynes overlapped it. Arthur’s heir Francis released his interest to Nathaniel Raynes in 1684. York Deeds III, 97 and IV, 21, transcribed in Banks, History of York II, pp. 37–38.', yorkWestBank);
  add(me, '1646', null, 'Francis Raynes • northeast Braveboat Harbor marsh', 'claim',
    'The town granted Captain Francis Raynes the marsh on the northeast side of Braveboat Harbor. The tract overlapped the 1636 Champernowne indenture, and the two chains of title later met in a release to Nathaniel Raynes. Banks, History of York II, p. 38.', yorkWestBank);
  add(me, '1643-07-28', null, 'Gorgeana • west-bank fishing neck and Braveboat marsh', 'claim',
    'Deputy Governor Thomas Gorges conveyed land to the mayor and commonalty of Gorgeana on July 18 Old Style. A line ran from the manor at Point Christian toward the pond by Edward Godfrey’s farmhouse. The transfer included Braveboat Harbor marsh adjoining the Champernowne tract, reserved George Burdett’s twenty acres and permitted fishermen’s houses. York Deeds IV, 46, transcribed in Banks, History of York II, pp. 38–39.', yorkWestBank);
  add(me, '1649-07', null, 'Cape Neddick • south-bank fishing neck', 'claim',
    'Deputy Governor Henry Jocelyn and commissioner Edward Godfrey granted John Ball, Thomas Way (Waye), Sylvester Stover and Michael Powell a fishing and planting tract opposite John Gooch. The neck extended west to Lander and Hame’s former fishing cove and included its marsh and customary common rights. Godfrey’s interest depended on the pending division of the Agamenticus patent. The officers anticipated an objection from the Gorges heirs. Banks, History of York II, pp. 5–7, reproduces the July court grant.', capeNeddick);
  add(me, '1651-12', null, 'Cape Neddick and Wheelwright’s farm • village jurisdiction', 'english',
    'The Godfrey government joined Cape Neddick and Thomas Wheelwright’s farm as a village with its own deputy. The order also called for a survey of marsh held there by people of Wells. A 1652 list identifies five residents. The Wells boundary remained unsettled. Banks, History of York II, pp. 7–8, reproduces the village orders.', capeNeddick, {timelineEvent: true});
  add(me, '1638-04-02', null, 'Cape Neddick Creek • Godfrey and Rowe lease', 'claim',
    'Sir Ferdinando Gorges leased 1,500 acres to Edward Godfrey, Oliver Godfrey and Richard Rowe (Row) on March 23 Old Style. The tract began at the mouth of Cape Neddick Creek, ran northeast two English miles along the shore and northwest until the acreage was reached. The instrument reserved mineral and sporting rights and imposed quit-rent. The proposed manor was never constituted. York Deeds VIII, 120, transcribed in Banks, History of York II, pp. 3–4.', capeNeddick);
  add(me, '1638-07-07', '1694-02-12', 'Cape Neddick Creek • Hooke’s one-third interest', 'claim',
    'On June 27 Old Style Edward Godfrey assigned his undivided third in the 1,500-acre lease to William Hooke for a nominal peppercorn. The record does not locate a separate 500-acre parcel. William Hooke Jr. later conveyed the interest to James Coffin on February 2, 1693/94 Old Style. Town allotments under Massachusetts subsequently conflicted with the leaseholders’ rights. York Deeds VIII, 121, in Banks, History of York II, p. 4.', capeNeddick);
  add(me, '1694-02-12', null, 'Cape Neddick Creek • Coffin succession to the Hooke share', 'claim',
    'William Hooke Jr. assigned the family’s interest in the Cape Neddick lease to his son-in-law James Coffin. It remained an undivided share. Banks, History of York II, p. 4, traces its subsequent descent to Coffin’s daughters and their eighteenth-century ejectment litigation.', capeNeddick);
  add(me, '1650-07-26', null, 'Cape Neck • Hooke’s grazing lease', 'claim',
    'William Hooke leased half of Cape Neck (Cape Neddick Neck at the Nubble) in equal shares to John Alcock and John Heard for cattle pasture. He reserved use of the other half. The deed is dated July 16 Old Style. York Deeds III, 107, in Banks, History of York II, p. 7.', capeNeddick);
  add(me, '1651-11', null, 'Cape Neddick • Wanton’s two riverbank parcels', 'claim',
    'Edward Godfrey sold Edward Wanton ten acres on the south side of the river where clearing had begun and twenty acres opposite adjoining Peter Weare. This private sale identifies separate parcels, without dimensions or a recoverable complete perimeter. York Deeds I, part 2, fol. 13, cited and transcribed in Banks, History of York II, p. 7.', capeNeddick);

  // On this sheet the lower Merrimack's two bends near Pentucket, the outlet
  // of Kenoza Lake and the Little River mouth locate the historic north bank.
  const haverhillSurvey = 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/hvr.pdf#page=8';
  add(bay, '1640', '1643-11-16', 'Pentucket plantation • dwellings above the Mill Brook landing', 'english',
    'The Massachusetts Historical Commission places the first dwellings west of the landing, near the later Pentucket burial ground. This short strip follows the inhabited north bank of the Merrimack at the bend below Little River. The individual house sites and the first season’s inland limit are approximate.',
    haverhillSurvey, {ring: [[5605,2437],[5610,2437],[5617,2440],[5619,2445],[5613,2442],[5605,2441]]});
  add(bay, '1643-11-16', '1675-05-22', 'Haverhill • Water Street house lots and Mill Lot', 'english',
    'The inhabitants voted on November 6 Old Style to lay out 300 acres for house lots. Chase transcribes the vote and locates the division east of Little River. The Massachusetts Historical Commission identifies the north-bank home lots around Mill Brook, with the road and a publicly reserved strip along the water. The outline approximates the residential frontage. The 300 acres also included land behind it. The distant planting grounds, meadow shares and larger Pentucket conveyance had separate bounds.',
    'https://upload.wikimedia.org/wikipedia/commons/5/56/The_history_of_Haverhill%2C_Massachusetts_%28microform%29_-_from_its_first_settlement_in_1640_to_the_year_1860_%28IA_cihm_41644%29.pdf',
    {ring: [[5592,2435],[5604,2433],[5616,2435],[5622,2441],[5626,2448],[5623,2450],[5616,2444],[5607,2441],[5593,2441]]});

  // The 1667 agreement and the approved Danforth return give the common
  // surveyed line from Holt's Rocks to Brandy Brow. North of Brandy Brow
  // the New Hampshire terrain is missing. Trace only the illustrated land.
  const holtsRocks = [5732,2350];
  const brandyBrow = [5644,2297];
  add(bay, '1675-05-22', null, 'Haverhill • Danforth’s surveyed Merrimack district', 'english',
    'The Massachusetts General Court approved Danforth’s return on May 12 Old Style. The eastern line went northwest by compass from Holt’s Rocks. A station eight miles west of the first meetinghouse fixed the western line to the Merrimack. Chase reproduces the earlier plan and identifies the west river crossing about three and a half miles above the upper Lawrence bridge. The map follows the illustrated river between those two crossings. Its northern edge stops at the printed geography; the historical township continued into present New Hampshire. Corners and bearings are approximate. Farms and Pennacook fishing places had separate histories. Massachusetts Colony Records V, p. 40 (Danforth’s survey return), and Chase, History of Haverhill, pp. 104–106.',
    'https://www.pelhamnhhistory.org/library/pdffiles/neighbors/histories/haverhill_chase.pdf#page=125',
    {ring: [[5354,2624],[5363,2617],[5377,2617],[5389,2621],[5402,2622],[5426,2633],
      [5431,2631],[5456,2610],[5494,2602],[5502,2592],[5502,2574],[5505,2565],
      [5536,2524],[5535,2512],[5520,2484],[5520,2477],[5512,2455],[5513,2447],
      [5518,2444],[5531,2455],[5543,2458],[5547,2462],[5565,2470],[5570,2469],
      [5590,2447],[5598,2445],[5612,2446],[5625,2456],[5629,2465],[5639,2475],
      [5650,2480],[5663,2479],[5674,2468],[5693,2435],[5693,2421],[5702,2399],
      [5707,2394],[5719,2389],[5733,2371],[5734,2355],holtsRocks,brandyBrow,
      [5637,2310],[5622,2365],[5575,2352],[5490,2337],[5450,2363],[5417,2392],
      [5417,2502],[5354,2502]]});

  add(bay, '1654', null, 'Salisbury New Town • Macy and Colby homestead', 'english',
    'The 1654 sale and later testimony place the Macy and Colby household, its barn and orchard west of the Powow River near the burial ground. The present house incorporates later construction. The point marks the homestead locality between the falls and the Merrimack; the extent of the orchard is uncertain.',
    'https://www.macycolbyhouse.org/', {point: [5846,2277], timelineEvent: true});
  add(bay, '1667-05-25', null, 'Salisbury New Town (Amesbury) • lower Powow and Merrimack district', 'english',
    'The 1654 articles divided common land at the mill branch of the Powow River and reserved existing owners’ assessments and shares in the mill rent. The plantation gained separate town government in 1666. At its May 15 Old Style session the General Court confirmed the line from Holt’s Rocks northwest to Brandy Brow, Derby Hill and a marked pine. The illustration shows only the part between the lower Powow, that line and the Merrimack. Its northern edge follows the end of the printed terrain. Land farther north and individual home lots are outside this reconstruction. The court confirmed the name Amesbury in 1668. Massachusetts Colony Records IV, part 2, p. 336. Merrill, History of Amesbury, reproduces the 1654 articles.',
    'https://archive.org/details/recordsofgoverno42mass/page/336/mode/2up',
    {ring: [holtsRocks,[5741,2338],[5760,2331],[5775,2332],[5780,2337],[5794,2337],
      [5800,2340],[5820,2337],[5830,2332],[5836,2326],[5847,2303],[5867,2286],
      [5868,2279],[5877,2274],[5871,2272],[5867,2267],[5864,2267],[5862,2252],
      [5861,2246],[5841,2246],[5837,2242],[5833,2234],[5827,2233],[5826,2226],
      [5820,2217],[5813,2211],[5773,2229],[5730,2241],[5690,2252],[5673,2259],
      [5660,2272],brandyBrow]});

  // Carr and Ram are separate dry components downstream of Deer and Eagle.
  const carrIsland = [[5918,2319],[5920,2317],[5924,2317],[5927,2320],[5928,2325],[5926,2326],[5921,2323]];
  const ramIsland = [[5934,2326],[5935,2324],[5938,2324],[5939,2329],[5937,2331],[5934,2329]];
  const carrRecords = 'https://ldsgenealogy.com/MA/books/Ould-Newbury-historical-and-biographical-sketches-part-4.htm';
  add(bay, '1640-07-13', '1648-05-20', 'Colchester • George Carr’s occupied island grant', 'deed-extent',
    'The town’s July 3 Old Style vote granted George Carr the large Merrimack island where he already lived, including upland and marsh. His three-acre mainland house lot was a separate part of the division. The grant preceded the General Court’s disposition of the island to Salisbury. Currier, Ould Newbury, pp. 55–58.',
    carrRecords, {ring: carrIsland});
  add(bay, '1648-05-20', null, 'Salisbury • Carr Island and the reserved ferry road', 'english',
    'The Massachusetts General Court gave the larger island to Salisbury on May 10 Old Style and reserved a road for people and livestock. The court allowed the town to keep the ferry on its side. Carr had already occupied the island in 1640. The approximate outline follows the island at the north-bank crossing. Massachusetts Colony Records II, p. 246.',
    carrRecords, {ring: carrIsland});
  add(bay, '1648-05-20', null, 'Massachusetts Bay • Ram Island public reserve', 'english',
    'In the same order the General Court reserved the smaller island for colonial use. On May 2, 1649 Old Style the court gave Carr its use conditional on diligent ferry service. The outline follows the small island directly downstream of Carr Island. Massachusetts Colony Records II, pp. 246, 265.',
    carrRecords, {ring: ramIsland});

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

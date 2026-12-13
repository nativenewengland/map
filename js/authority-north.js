/* Historical records for the northern part of the illustrated sheet.
   Locations are master-artwork pixels. A missing location is intentional:
   the northeastern coastline runs underneath the artwork's inset and blank sea. */
{
  const papers = 'https://www.pelhamnhhistory.org/library/pdffiles/statepapers/NHSP-V24.pdf';
  const yorkCourt = 'https://www.yorkcountymaine.gov/post/mid-1600s-deeds-other-historic-documents-enthrall-adult-ed-class';
  window.authorityRecords.push(
    {region:'Maine',from:'1643-05-20',name:'Newichawanuke • Roles–Chadbourne neck deed',status:'claim',url:yorkCourt,detail:'Roles (Rowles), Wabanaki sagamore of Newichawanuke, conveyed a tract half a mile in extent between the Little and Great rivers at present South Berwick to Humphrey Chadbourne. The rivers are the Great Works and Salmon Falls. The May 10 Old Style deed was entered in 1649. York Deeds I, p. 6. The extent along the neck does not establish its cross-boundary. The locality lies beyond the illustrated coastline.'},
    {region:'Maine',from:'1646',name:'Little John Falls • Roles–Chadbourne fish weir deed',status:'claim',url:yorkCourt,detail:'Roles separately transferred the fish weir at Little John Falls to Humphrey Chadbourne, retaining the right to fish for alewives. York County identifies 1646 as the deed year and 1649 as the recording year. The record describes a fishing interest, with no evidence of a grant of either entire bank. The falls are in the Newichawannock district outside the illustrated coastline.'}
  );
  const farms = [
    ["1662-05-17",null,"Massachusetts Bay and interior","Phineas Pratt • original 300-acre award","Massachusetts granted Phineas Pratt of Charlestown 300 acres on land that would not impede a plantation. His petition described hardships of the early settlers at Plymouth. A 1665 return identified his land near Nacook Brook.","169",null],
    ["1665-06-11",null,"New Hampshire","Nacooke Brook • Phineas Pratt farm survey","Massachusetts approved Danforth’s 20 October 1664 survey of Pratt’s 300 acres southeast of Nacook Brook. Its first pine stood opposite the middle of Nacook Pond. The parcel ran 96 poles beside Billerica’s 500 acres, with further lengths of 206, 152, 200 and 290 poles. Historical accounts place Nacook in different parts of old Dunstable, so the measured parcel is not registered.","169",null],
    ["1665-06-08",null,"New Hampshire","Half Moone Meadow • Richard Davenport meadow and upland grant","Massachusetts granted Davenport the previously surveyed meadow and 100 acres of adjoining upland on 29 May Old Style. Davenport’s petition reports that no earlier grant could be found in the court record. This order supplies title for the subsequent returns. The meadow was near the head of Naacook Brook.","167–168",null],
    ["1665-06-11",null,"New Hampshire","Half Moon Meadow • approved meadow survey","Massachusetts approved Danforth’s 20 October 1664 layout of approximately 50 acres northwest of Naacook Brook head, about two miles east of the Merrimack. A swamp bounded the north and higher ground the other sides. Massachusetts Maps and Plans I, p. 23. The modern location of the meadow is uncertain.","167",null],
    ["1666-06-02",null,"New Hampshire","Half Moon Meadow • Davenport upland survey","Massachusetts accepted Danforth’s layout of the 100 acres authorized the previous May. This upland adjoined the meadow on the west. The southern and northern ends extended due west 96 and 84 poles from marked white oaks, and the outer line measured 179 poles. The oaks are unlocated.","168–169",null],
    ["1637-11-12",null,"New Hampshire","Winnacunnet or the lower Merrimack • conditional Newbury grant","Massachusetts offered the inhabitants of Newbury six miles square at Winnacunnet or another site below the first Merrimack falls. Residents relocating within a year were allowed three years’ immunity. The order did not choose one site or specify survey lines, and the 1638 plantation grant named different petitioners.","135",null],
    ["1657-05-16",null,"New Hampshire","Hampton • addition of Captain Wiggin’s home farm","Massachusetts placed Captain Wiggin’s existing dwelling, land and associated property under Hampton’s jurisdiction and rating authority. The court accepted £5 for past assessments. The enlargement did not transfer the existing property title. The act neither specifies the area nor describes an exterior survey.","136",null],
    ["1661-06-01",null,"Massachusetts Bay and interior","William Hathorne • 500-acre service award","The Massachusetts General Court awarded Major William Hawthorne 500 acres for magistrate service at Salem and Marblehead. The award specified no site and protected future townships. In November 1668 the court appointed Peter Coffin and Ralph Hall to survey the same land. The 1672 instrument later authorized a site at Penecook.","64–65",null],
    ["1664-10-29",null,"Massachusetts Bay and interior","Richard Beers • 300-acre service grant","Massachusetts granted Lieutenant Richard Beers 300 acres on land clear of earlier grants, for service in the Pequot War and as an early planter. The original award did not designate a tract. His approved 1673 return locates it beside Broughton near Dover.","76",null],
    ["1673-10-27",null,"New Hampshire","Richard Beers • return adjoining George Broughton","Massachusetts approved Richard Waldron’s quadrilateral survey of Beers’s 300-acre grant beside George Broughton near Dover. The order refers to a filed plat. No bearings, lengths or uniquely located corner are given in its text.","76",null],
    ["1651-05-23","1653-09-20","New Hampshire","Emanuel Downing • Hampton–Piscataqua farm location","Massachusetts ordered Downing’s earlier grant of 600 acres for a £50 advance to be surveyed between Hampton and the Piscataqua mouth by William Howard and Roger Shaw. It must respect earlier grants and future townships. The May 13 and 22 Old Style entries describe the same location order (original entitlement recorded as no. 436).","77",null],
    ["1653-09-20",null,"New Hampshire","Emanuel Downing • replacement farm location near Dover","Massachusetts reassigned the survey of the same 600 acres to Samuel Winsley, Thomas Bradbury and William Eastow, to be placed across the river near Dover bounds, clear of prior grants. No approved plat appears in this section.","77",null],
    ["1668-06-06",null,"New Hampshire","Pennicook • Endicott farm survey","Massachusetts allowed the 500-acre return for John Endicott on 27 May Old Style. Danforth counted 36 acres of islands and 464 on the east bank of the Merrimack, with 534 poles of river frontage. The locality marker identifies the Sewalls Falls reach. The marked pine and original island edges cannot be recovered from the return alone. Massachusetts Archives XLV, p. 228.","62–64",[4532,1391]],
    ["1673-10-26",null,"New Hampshire","Dunstable • Merrimack and Nashua plantation","Massachusetts granted a township to Thomas Brattle, Jonathan Tyng, James Parker, William Lakin and associates. The bounds name Chelmsford, Groton, the Brenton and Souhegan farms, and Henry Kimball’s farm across the Merrimack. Existing farms were to remain and 500 acres were reserved for public use. Settlement within three years and provision for a minister were required. The point marks the charter district. A separate outline begins with the May 1674 survey. Massachusetts Archives CXII, p. 232.","83–84",[4942,2570]],
    ["1659-06-07",null,"Massachusetts Bay and interior","Military grants to Davis, Lusher, Norton and Johnson","Massachusetts General Court granted William Davis, Eleazer Lusher, Francis Norton and Isaac Johnson 250 acres apiece on 28 May Old Style. This vote did not select the land. The 1660 return locates the Davis and Johnson shares.","9",null],
    ["1660-10-26",null,"New Hampshire","Quohquinnapasskessanahnoy • Davis and Johnson survey","The court approved Jonathan Danforth’s return for William Davis and Isaac Johnson, 250 acres apiece in a common plan on both banks of the Souhegan. The tract extended 240 poles along the valley between Anna Lane to the west and John Wilson to the east. The point locates the Beaver Brook–Souhegan meadows. The line between the two holdings is unknown.","9–10",[4508,2343]],
    ["1660-10-26",null,"New Hampshire","Quoquinapasskessanahhoy • Anna Lane survey","Massachusetts approved Anna Lane’s 500-acre layout by Jonathan Danforth. It followed the Souhegan 280 poles, with 200 acres north of the river and 300 south. The Davis–Johnson tract bounded the east. The point identifies the valley near Beaver Brook. Massachusetts Maps and Plans I, p. 11.","10–11",[4508,2343]],
    ["1659-11-22",null,"New Hampshire","John Wilson • authorization to locate an earlier award","Massachusetts General Court renewed authority for Danforth to lay out John Wilson Sr.’s 1,000 acres in one or two places. The original award was then more than twenty years old. The order left the sites open.","11",null],
    ["1660-10-26",null,"New Hampshire","John Wilson • Souhegan and Penichuck farm survey","Massachusetts accepted two Danforth parcels. The 700-acre block followed the Souhegan for 364 poles, east of Davis and Johnson, with 400 acres north and 300 south. Another 300 acres ran from Penichuck Pond down the brook. The point locates the Souhegan meadows. The Penichuck parcel is separate. Massachusetts Maps and Plans I, p. 12.","11–13",[4508,2343]],
    ["1656-05-24","1660-06-10","Massachusetts Bay and interior","Joseph Hills • initial Norwottock farm grant","Massachusetts General Court awarded Hills 500 acres near Norwottock in consideration of his investment and government service. The location was reassigned in 1660. The act does not fix a surveyed parcel.","146",null],
    ["1660-06-10","1661-06-17","New Hampshire","Joseph Hills • permission to relocate the 500-acre award","Massachusetts authorized Jonathan Danforth and a Parker surveyor to lay out Hills’s 1656 entitlement on available land. The order names no site. The next return placed it at the Merrimack.","146",null],
    ["1661-06-17","1662-05","New Hampshire","Wattannapuck • first Hills farm survey accepted","Massachusetts magistrates approved the 10 May return on 7 June Old Style. It placed about 350 acres on the east bank of the Merrimack opposite the Nashua mouth, 144 acres at Discovery Hill and about six acres near a pond. A revised return consolidated the parcels in 1662. The point marks the confluence locality.","146–147",[4819,2495]],
    ["1662-05",null,"New Hampshire","Wattan-na-nuck • revised Hills farm layout","Danforth’s May return put 450 acres beside the Merrimack and fifty acres near Discovery Hill, preserving the 500-acre total. The river frontage ran 457 poles upstream opposite the island at the mouth of the Nashua. The point locates the confluence. The original riverbank and marked pine cannot be traced precisely.","148–149",[4819,2495]],
    ["1662-06-01",null,"New Hampshire","Nashaway mouth island • Hills conditional allotment","Massachusetts authorized about six acres at the confluence for Joseph Hills on condition that he reach agreement with the Indigenous rights holders. The magistrates reserved a public highway and uninterrupted Indigenous fishing. The court record gives no resulting deed. Point marks the river mouth.","147",[4819,2495]],
    ["1672-10-28",null,"New Hampshire","Penecook • Hathorne farm location","Massachusetts approved William Hathorne’s request to locate his earlier 500-acre entitlement about Penecook in a mile square, subject to townships and prior grants. The court dates the original service award to May 1661. The order does not establish corners.","64–65",null],
    ["1695-12-13",null,"New Hampshire","Pennicook • Samuel and Hannah Sewall replacement grant","The House concurred on 3 December Old Style after a Council vote of 29 November. The 500 acres on the northeast bank of the Merrimack at Pennicook partially satisfied John Endicott’s 1657 entitlement held by Hannah’s father John Hull. The earlier Merriconeag location overlapped Harvard’s grant. Massachusetts Archives XLV, p. 227. The point marks the Sewalls Falls reach of Danforth’s earlier survey.","65–66",[4532,1391]]
  ];
  // Bound-in plans change the scan offset several times within NHSP XXIV.
  const farmScans = {9:10,10:11,11:12,62:65,64:67,65:68,76:79,77:80,83:87,
    135:140,136:141,146:151,147:152,148:153,167:172,168:173,169:174};
  for (const [from, until, region, name, evidence, pages, point] of farms) {
    const detail = evidence + ' New Hampshire State Papers XXIV, pp. ' + pages + '.';
    window.authorityRecords.push({region, from, until, name, status: 'claim', detail,
      url: papers + '#page=' + farmScans[parseInt(pages, 10)], ...(point ? {point} : {})});
  }
}
{
  const url = 'https://www.nh-roots.com/hillsborough/manchester/book/chap5.html';
  const instruments = [
    ["1662-05","New Hampshire","Naticot • court grant to Papisseconneway and associates","Passaconaway’s petition describes displacement from Naticot lands confirmed to William Brenton. Massachusetts granted a tract above Brenton’s claim, three miles along the Merrimack and a mile and a half on each bank, restricting alienation without court consent. The grant recognizes a restricted portion of lands the community already occupied. The May petition and order are printed together. The point marks the later survey’s northern crossing.",[4778,2127]],
    ["1663-06-06","New Hampshire","Naticott • survey for Passaconaway and the inhabitants","John Parker and Jonathan Danforth laid out a rhomboid on 27 May Old Style. The north line crossed Suskayquetuck (Cohas Brook) opposite Pokechuous Falls. The south line crossed two islands. The inhabitants also requested those islands and about 40 acres of planting ground toward the Souhegan. The court accepted the survey, but the endorsement does not expressly grant the additions. Point marks the northern crossing. The marked trees are unidentified.",[4778,2127]],
    ["1659-11-18","Massachusetts Bay and interior","Wickasauke • conditional license to sell the island","Massachusetts permitted the Indigenous holders to sell the roughly 60-acre island after the following year’s use, to redeem Nanamocomuck from prison for a debt he had guaranteed. The deputies secured their choice of the highest bidder. The 1665 petition identifies the purchaser as John Webb, also called John Evered. This dates the license only. The point marks Tyngs Island in the Merrimack. Massachusetts Archives XXX, p. 82.",[4937,2750]],
    ["1665-10-24","Massachusetts Bay and interior","Wicosacke • return of Wickasauke and conditional exchange with Evered","On 14 October Old Style Massachusetts granted the island to the Indigenous petitioners Nobhow for his wife and children, Vnanunquosett, Wanalancett and Nonutomenut. The same order awarded John Evered (John Webb) 500 acres in exchange for releasing the island and required Wonnalancet to surrender a prior 100-acre grant. The petition requested two parcels beside Webb’s existing lands. The 1667 return instead describes land around Edward Tyng’s farm. Point marks the island alone. Massachusetts Archives XXX, p. 130.",[4937,2750]]
  ];
  for (const [from,region,name,evidence,point] of instruments) {
    const island = region === 'Massachusetts Bay and interior';
    const ring = [[4942.8,2758.2],[4947.9,2757.3],[4946.3,2756.5],[4938.9,2748.1],[4934.6,2741.4],[4929.2,2739.5],[4930,2743.8],[4934.7,2754.9],[4937.5,2757.2]];
    // The sheet-wide projection lies inland here. Match the wider channel
    // just upstream of Scarlet Brook, opposite the Webb and Dummer farms.
    window.authorityRecords.push({from,region,name,status:'claim',...(island ? {ring:ring.map(([x,y])=>[x+119,y-22])} : {point}),url,
      detail:(island ? evidence.replace('The point marks Tyngs Island in the Merrimack.','The outline identifies Tyngs Island in the Merrimack.').replace('Point marks the island alone.','The outline represents the island alone.') : evidence)
        +' Transcribed in C. E. Potter, History of Manchester, chapter V, notes 10–13.'
        +(island ? ' The polygon follows the modern MassDEP shoreline (HYDRO25K_POLY, FID 66177), shifted to the illustrated Merrimack above Scarlet Brook. The drawn river omits the island’s eastern channel. Modern area is about 73 acres and the 1659 court estimate was about 60.' : '')});
  }
}
{
  const bay = 'Massachusetts Bay and interior';
  const nh = 'New Hampshire';
  const me = 'Maine';
  const edge = 'Northern edge';
  const source = {
    mass: 'https://massachusetttribe.org/chronological-listing-of-massachusett-sachems',
    ponkapoag: 'https://massachusetttribe.org/life-of-the-indigenous-massachusett-at-ponkapoag-plantation',
    nipmuc: 'https://nipmucnation.org/history',
    natick: 'https://www.natickhistoricalsociety.org/naticks-beginnings',
    hassan: 'https://s3.amazonaws.com/NARAprodstorage/opastorage/live/44/7975/63797544/content/electronic-records/rg-079/NPS_MA/11000615.pdf',
    ipswich: 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/ips.pdf',
    deed: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/The_ancient_records_of_the_town_of_Ipswich-_vol._1-_from_1634_to_1650_%28IA_ancientrecordsof00ipsw%29.pdf',
    boston: 'https://content.boston.gov/departments/archaeology/boston-common-archaeology',
    plans: 'https://www.gutenberg.org/ebooks/71790',
    salem: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/64000277_text',
    archives: 'https://www.sec.state.ma.us/divisions/archives/collections/mass-archives-collection.htm',
    deerfield: 'https://www.historic-deerfield.org/wp-content/uploads/2025/03/HD-Magazine-350-issue.pdf',
    reoccupation: 'https://deerfieldraid1704.org/scenes/nsscenes/founding/foundDeerfield.html',
    falls: 'https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/23/69/24/69/2023692469/2023692469.pdf',
    nhHistory: 'https://sos.nh.gov/media/xisfh04s/a-history-of-new-hampshire-with-towns-cities.pdf',
    dover: 'https://www.dover.nh.gov/indigenous/',
    doverTown: 'https://www.dover.nh.gov/government/city-operations/library/research-learn/history/dover-historical-dates/',
    hampton: 'https://history.lanememoriallibrary.org/hampton/documents/foundingdocumenttranscriptions',
    exeter: 'https://www.exeternh.gov/community/about-exeter',
    maineRecords: 'https://loyalist.lib.unb.ca/sites/default/files/Finding-Aid_Colonial-Records-Maine_America-Public-Records.pdf',
    maineGov: 'https://lldc.mainelegislature.org/Open/Rpts/js451_m25c68_1982.pdf',
    york: 'https://www.yorkmaine.org/DocumentCenter/View/10984/Chronology-of-Maine-History',
    saco: 'https://www.mainememory.net/record/33847',
    sacoWar: 'https://www.nae.usace.army.mil/Portals/74/docs/Topics/CampEllis/AppendixHDRAFT.pdf',
    treaty: 'https://data2.archives.ca/rcap/pdf/rcap-182.pdf',
    wabanaki: 'https://oshermaps.org/exhibitions/maine-bicentennial/section-1/',
    upland: 'https://www.nhdfl.dncr.nh.gov/sites/g/files/ehbemt866/files/documents/nash-stream-management-plan-2017.pdf',
    north: 'https://outside.vermont.gov/agency/ACCD/ACCD_Web_Docs/HP/Resources_Rules/Digging_Into_Archaeology/Seasons_of_Prehistory_4000_Years_at_the_Winooski_Site.pdf',
    missisquoi: 'https://abenakination.com/missisquoi-history'
  };
  const records = [];
  function add(region, from, until, name, status, detail, url, position, territoryLabel) {
    const record = { region, from, until, name, status, detail, url };
    if (position) {
      if (Array.isArray(position[0])) record.ring = position;
      else record.point = position;
    }
    if (territoryLabel) record.territoryLabel = territoryLabel;
    records.push(record);
    return record;
  }
  // Essex triangulation folio I. The church is just north of the
  // tidal river elbow, upstream from the creek on the south bank.
  const ipswich = [6017,2666];
  const wamesit = [5268,2789];
  const pocumtuck = [2966,2972];
  const deerfieldVillage = [[2972,2972],[2985,2968],[2995,2979],[2993,2996],[2982,3005],[2973,2999]];
  const natick = [5131,3602];
  const hassan = [4600,3850];
  const ponkapoag = [5565,3810];
  const neponset = [5689,3655];
  const salem = [5939,2979];
  const boston = [5640,3420];
  // Four geographical anchors in the MHC contact/plantation survey. The southern
  // end is the North River, the northern edge the Merrimack, the west Cochichawick.
  const agawam = [[5962,3010],[6121,3010],[6258,2914],[6463,2848],[6485,2630],[6235,2510],
    [6076,2379],[5689,2337],[5598,2446],[5550,2724],[5666,2848]];
  // Base-map coast at Shawmut: Charles estuary, Mill Cove, Town Cove, Neck.
  // The bounding path passes through water only where the land mask supplies the shore.
  const shawmut = [[5626,3401],[5636,3397],[5643,3407],[5648,3396],[5662,3397],
    [5663,3407],[5653,3413],[5653,3419],[5664,3421],[5659,3431],[5643,3439],
    [5639,3448],[5634,3448],[5631,3436],[5626,3424]];

  add(bay,'1500','1600','Massachusett coast and Nipmuc interior','unresolved','The coastal and inland communities had distinct territories. The available tribal histories locate ancestral populations, but do not identify the political allegiance of every shore, pond or field for individual years in the sixteenth century.',source.nipmuc);
  add(bay,'1600','1675','Nipmuc communities of the central uplands','indigenous','Nashaway, Quaboag and other local communities occupied the river and lake country. The tribal history maps several communities. The extent of any one leader’s authority between their villages remains unresolved.',source.nipmuc);
  add(bay,'1600','1619','Pawtucket network of Nanapashamet','indigenous','The Massachusett history associates the corridor between the Charles and Piscataqua with Nanapashamet. His wider leadership overlapped local sachems. Winnisimmet is a locality in this network.',source.mass,[5665,3344]);
  add(bay,'1619','1634','Squaw Sachem and Nanapashamet’s family','indigenous','The family continued to govern northern Massachusett communities after Nanapashamet’s death. Squaw Sachem and her sons exercised authority at different places. The source does not delimit their respective lands.',source.mass,[5665,3344]);
  add(bay,'1600','1638-07-08','Agawam sachemship on Ipswich Bay','indigenous','Approximate reach in the early seventeenth century. The Massachusetts Historical Commission identifies the Merrimack, the North River at Salem, Cochichawick and the Atlantic as outer landmarks. The connecting segments are estimates. Masconomet is documented during the English settlement period.',source.ipswich,agawam);
  add(bay,'1633','1634','English settlement at Agawam','english','Winthrop’s party settled beside the river landing. The symbol locates that settlement within the Agawam sachemship.',source.ipswich,ipswich);
  add(bay,'1634',null,'Town of Ipswich','english','The General Court incorporated Ipswich in 1634. The settlement beside the landing anchors the town. Grants, subdivisions and town boundaries changed separately.',source.ipswich,ipswich);
  add(bay,'1638-07-08','1659','Masconomet of Agawam','indigenous','The deed dated 28 June 1638 in the English calendar describes his rights in the Bay of Agawam, including Chebacco. It records a transaction by the sachem. The surviving description does not delimit later Agawam governing authority.',source.deed,ipswich);
  add(bay,'1620','1633','Chickataubut of the Massachusett','indigenous','The tribal account identifies Chickataubut as principal sachem during early English settlement, with a seat near the Massachusett Fields in the Quincy area. The marker identifies the locality.',source.mass,neponset);
  add(bay,'1633','1657','Neponset Massachusett under Kutshamakin and Wampatuck','indigenous','Kutshamakin succeeded his brother during Wampatuck’s minority. The chronology does not give the day of Wampatuck’s accession or a fixed boundary after settlement expanded.',source.mass,neponset);
  add(bay,'1657','1669','Ponkapoag under Wampatuck and local sachems','indigenous','Dorchester assigned six thousand acres for the plantation in 1657. Ahauton and Wampatuck continued to act as sachems. Wampatuck sought a deed in 1667. The marker is near Ponkapoag Pond, within the locality of the plantation.',source.ponkapoag,ponkapoag);
  const dorchesterTownAccount = 'https://upload.wikimedia.org/wikipedia/commons/0/08/Collections_of_the_Massachusetts_Historical_Society_%28IA_collectionsofmas00mass_0%29.pdf#page=108';
  const cantonTitle = 'https://upload.wikimedia.org/wikipedia/commons/d/d1/History_of_the_town_of_Canton%2C_Norfolk_County%2C_Massachusetts_%28IA_cu31924084658123%29.pdf#page=28';
  add(bay,'1657-12-17',null,'Ponkapoag • Dorchester votes to lay out the plantation','claim',
    'On December 7 Old Style, Dorchester appointed Humphrey Atherton, Roger Clap, Foster and William Sumner to lay out a plantation not exceeding 6,000 acres for the Massachusett residents of Ponkapoag. The vote followed John Eliot’s petition. The point locates Ponkapoag Pond. The original perimeter remains unresolved. Massachusetts Historical Society Collections, town clerk’s account, p. 100.',
    dorchesterTownAccount,ponkapoag);
  add(bay,'1657-12-17',null,'Dorchester • five-hundred-acre grant to Roger Clap','claim',
    'Dorchester voted a separate 500-acre grant to Lieutenant Roger Clap at the meeting that authorized laying out Ponkapoag. The town account gives neither a tract location nor a survey. Massachusetts Historical Society Collections IX, p. 161.',
    'https://upload.wikimedia.org/wikipedia/commons/0/0a/Collections_of_the_Massachusetts_Historical_Society_%28IA_collectionsofmas00mass_4%29.pdf#page=169');
  add(bay,'1657-12-17',null,'Dorchester • thousand acres for the town school','claim',
    'Dorchester voted to lay out 1,000 acres for its school. The town account gives no survey. This land award was separate from the use of rents formerly collected on Thompson Island. Massachusetts Historical Society Collections IX, p. 161.',
    'https://upload.wikimedia.org/wikipedia/commons/0/0a/Collections_of_the_Massachusetts_Historical_Society_%28IA_collectionsofmas00mass_4%29.pdf#page=169');
  add(bay,'1659',null,'Dorchester • four hundred acres for the ministry','claim',
    'Dorchester granted 400 acres to support its ministry. The 1661 selectmen’s book records the cost of laying out this land, apart from the acreage for non-commoners. The outer bounds remain unresolved. Dorchester Town Records, pp. 106–107.',
    'https://upload.wikimedia.org/wikipedia/commons/3/3b/Dorchester_town_records_%28IA_dorchestertownre00dorch%29.pdf#page=116');
  add(bay,'1659',null,'Dorchester • five hundred acres for non-commoners','claim',
    'Dorchester granted 500 acres to inhabitants without common rights. The 1661 selectmen’s book records payment for the survey and a request to lay out an individual share. The outer bounds and subdivision remain unresolved. Dorchester Town Records, pp. 106–107.',
    'https://upload.wikimedia.org/wikipedia/commons/3/3b/Dorchester_town_records_%28IA_dorchestertownre00dorch%29.pdf#page=116');
  add(bay,'1666-12-20',null,'Beyond the Blue Hills • Job Ahauton’s New Grant deed','claim',
    'Acting as Josias Wampatuck’s attorney and with advice from Squamaug, Ahauton and Momentaug, Job Ahauton executed the Dorchester deed on December 10 Old Style. Josias had promised to convey land within Dorchester’s colonial grant beyond the Blue Hills while excepting land occupied by the Ponkapoag community. Job undertook to obtain his personal consent. Huntoon, History of Canton, pp. 3–4.',
    cantonTitle,neponset);
  add(bay,'1671',null,'Beyond the Blue Hills • Squamaug and Jerome ratify the New Grant','claim',
    'Huntoon reports that Squamaug, also called Daniel, confirmed the deeds in 1670 and ratified the deed in 1671. Jerome, son of Josias Chickataubut, also confirmed his uncle’s deed. This record marks the reported ratification. Exact days and the original instruments remain unresolved. History of Canton, p. 4.',
    cantonTitle,neponset);
  add(bay,'1684-06-14',null,'Dorchester and Milton • Charles Josiah’s deed excluding Ponkapoag','claim',
    'Charles Josiah (Chickataubut’s grandson) conveyed interests south of the Blue Hills to Roger Clapp, John Capen, Richard Hall, Samuel Clapp and Thomas Swift. William Stoughton paid the consideration. The deed expressly excluded the Ponkapoag plantation. The point locates the Dorchester–Milton river district. The reservation’s corners remain unresolved. June 4 Old Style. History of Canton, p. 4.',
    cantonTitle,neponset);
  // Butcher’s 1696–97 survey, Blake’s 1726 copy, Endicott’s 1891 facsimile.
  // Trace only uncolored allotments. The nine groups are pieces of one
  // division process. The later colored parcels and Ponkapoag are omitted.
  const twelveDivisions = [
    ['Beyond the Blue Hills • Dorchester Twelve Divisions survey completed',
      'The first five lots run between the Blue Hill meadows and the northern Ponkapoag line, west of Captain Foster’s farm. The later sale east of the lots and the wetland at Henry Vose’s lot are excluded.',
      [[5499,3749],[5512,3735],[5518,3730],[5519,3728],[5521,3727],[5533,3742],
       [5524,3750],[5521,3758],[5524,3765],[5531,3766],[5531,3788],[5506,3784],
       [5507,3775],[5500,3760],[5504,3756]]],
    ['Dorchester Twelve Divisions • Neponset meadows edge',
      'The plan places the Andrew and Baker upland lots between Burnt Swamp, the meadow strip and Ponkapoag. The outline stops short of the swamps and the plantation.',
      [[5495,3784],[5499,3786],[5479,3833],[5473,3829],[5474,3820],[5471,3811],
       [5470,3808],[5471,3804],[5478,3804],[5480,3802],[5480,3793],[5486,3795],
       [5488,3788]]],
    ['Dorchester Twelve Divisions • Pelton and Tilestone allotments',
      'The group south of Pigeon Swamp includes the Pelton, Turner, Tilestone and Clap allocations. The outline turns around the later Bird and Hewin parcels. Small internal exceptions remain approximate.',
      [[5369,3883],[5383,3875],[5392,3871],[5405,3871],[5411,3874],[5416,3873],
       [5416,3886],[5424,3887],[5432,3887],[5423,3890],[5414,3893],[5406,3898],
       [5411,3907],[5420,3902],[5416,3894],[5434,3889],[5440,3903],[5427,3912],
       [5419,3919],[5407,3924],[5410,3930],[5403,3934],[5407,3941],[5409,3941],
       [5411,3946],[5392,3957],[5383,3939],[5387,3936],[5383,3932],[5392,3929],
       [5388,3917],[5381,3910],[5386,3907],[5374,3889]]],
    ['Dorchester Twelve Divisions • Dier, Tolman and Swift allotments',
      'The central block runs south from the Ponkapoag boundary toward Massapoag Pond. It includes Dier, Tolman and Swift lots. The eastern edge steps around Common Swamp and later purchases.',
      [[5442,3882],[5447,3879],[5459,3880],[5468,3881],[5477,3887],[5495,3893],
       [5486,3917],[5490,3926],[5497,3927],[5497,3941],[5487,3941],[5487,3948],
       [5492,3950],[5488,3964],[5490,3965],[5489,3970],[5483,3968],[5476,3988],
       [5457,3982],[5446,3986],[5433,3976],[5439,3952],[5431,3950],[5436,3938],
       [5438,3914],[5440,3903],[5444,3893],[5442,3885]]],
    ['Dorchester Twelve Divisions • Massapoag Pond uplands',
      'The uncolored Hall, Toppiff and neighboring allotments lie north of the pond and cedar swamp. The pond, the swamp and Captain Billings’s old farm are outside this block.',
      [[5370,4005],[5379,3995],[5376,3994],[5384,3987],[5388,3986],[5392,3982],
       [5397,3974],[5446,3986],[5448,3990],[5440,3992],[5433,3993],[5416,4001],
       [5400,4002],[5390,4006],[5382,4012]]],
    ['Dorchester Twelve Divisions • Dedham side and Moose Hill',
      'The western strips follow the old Dedham side past the White and Lewis lots, west of Moose Hill and Billings’s farm. Later common-land sales are excluded.',
      [[5316,3961],[5320,3954],[5326,3945],[5333,3948],[5331,3963],[5337,3968],
       [5341,3972],[5342,4010],[5338,4015],[5336,4029],[5311,4034],[5316,4027],
       [5300,4024],[5301,4015],[5305,4006],[5318,4006],[5324,4008],[5327,3992],
       [5326,3967]]],
    ['Dorchester Twelve Divisions • Robinson, Capen and Mather allotments',
      'The eastern block follows the Ponkapoag line and the Robinson, Capen, Mather and Glover parcels. The later ranges to the south and east and the separate Winthrop sale are excluded.',
      [[5507,3895],[5562,3916],[5572,3920],[5563,3946],[5570,3949],[5561,3970],[5558,3980],
       [5534,3967],[5523,3996],[5498,3986],[5512,3952],[5512,3944],[5523,3919],
       [5501,3911]]],
    ['Dorchester Twelve Divisions • Common Swamp edge',
      'The narrow strip west of the Winthrop sale follows the original numbered parcels by Common Swamp. Its small individual holdings cannot be distinguished here.',
      [[5501,3911],[5512,3915],[5512,3944],[5512,3952],[5499,3946],[5501,3932],
       [5498,3918],[5501,3920]]],
    ['Dorchester Twelve Divisions • Dorchester Swamp edge',
      'Small Smith and neighboring allotments lie along the swamp margin. The swamp and the later White sale are excluded.',
      [[5534,3992],[5536,3982],[5543,3982],[5551,3983],[5558,3980],[5561,3970],
       [5577,3978],[5572,3993],[5554,3992],[5553,4006],[5537,4006],[5537,3992]]],
  ];
  const butcherPlan = 'https://stoughtonhistory.com/wp-content/uploads/2022/02/12_divisions_map.jpg';
  const cantonAppendix = 'https://ldsgenealogy.com/MA/books/History-of-the-town-of-Canton-Norfolk-County-Massachusetts-part-50.htm';
  for (const [name, bounds, ring] of twelveDivisions) {
    add(bay,'1698-08-08',null,name,'english',
      bounds+' This approximates part of the uplands allocated by Dorchester’s proprietors, excluding Ponkapoag. Butcher surveyed in 1696–97. Huntoon, History of Canton, Appendix I, dates the allotment list July 29, 1698 Old Style. Allocation does not establish residence on each lot.',
      butcherPlan,ring);
  }
  add(bay,'1697',null,'Blue Hills • Henry Vose heirs’ swamp lot','deed-extent',
    'Huntoon, Appendix I, key D, dates the 60-acre swamp holding of Henry Vose’s heirs to March 16, 1697. Year precision reflects uncertain calendar style. This separately colored lot adjoins Burnt Swamp on the Butcher plan. It lay outside the regular upland divisions.',
    cantonAppendix,[[5496,3755],[5500,3760],[5507,3775],[5499,3771],[5495,3762]]);
  add(bay,'1698-06-11',null,'Blue Hills • Peter Lyon’s twenty acres','deed-extent',
    'The Dorchester proprietors’ survey key records a separate 20-acre sale to Peter Lyon on June 1 Old Style. The outline approximates the small holding shown east of the Preston group on the Butcher plan. Huntoon, Appendix I, key A.',
    cantonAppendix,[[5528,3758],[5532,3759],[5531,3766],[5527,3765]]);
  add(bay,'1669','1695','Massachusett succession at Ponkapoag','indigenous','Daniel Chickataubut succeeded his brother. The Massachusett account records an agreement with Metacom over their boundary in 1670. Its route is unresolved here. Charles later succeeded Daniel.',source.mass,ponkapoag);
  add(bay,'1675','1676','Ponkapoag • forced removal during King Philip’s War','contested',
    'Massachusetts Bay authorities forcibly removed Massachusett residents from Ponkapoag and confined them on Deer Island in Boston Harbor during the winter of 1675–76. The removal is dated here to the year.',
    source.ponkapoag,ponkapoag).timelineEvent = true;
  add(bay,'1676',null,'Ponkapoag • survivors return','indigenous',
    'Survivors of the wartime confinement were moved first to Milton and returned to Ponkapoag in 1676. Neponset Massachusett families continued to live in and around Ponkapoag.',
    'https://friendsofthepublicgarden.org/wp-content/uploads/2024/09/Native-Crown-Settler_-The-story-of-the-founding-of-Boston-1.pdf#page=12',ponkapoag).timelineEvent = true;
  add(bay,'1695','1696','Ponkapoag under Charles Chickataubut','indigenous','Charles signed a deed concerning Boston and the harbor islands in 1695, evidence of an ongoing hereditary sachemship alongside English town government. The deed supplies no closed territorial survey here.',source.mass,ponkapoag);
  add(bay,'1696',null,'Ponkapoag • surveyed Massachusett plantation','indigenous',
    'John Butcher’s survey records the 6,000-acre plantation excluded from Dorchester’s divisions. The outline follows the pond, the northern line toward Burnt Swamp, the Baker and Andrews lots, the stream toward Pequit Brook and the southern line above the Capen and Robinson lots. The eastern turn near Clapp’s farm and the pond shore are approximate. The survey records an existing community. Huntoon, Appendix II, pp. 597–598, Ellis Ames’s description.',
    cantonAppendix,[[5581,3800],[5531,3788],[5506,3784],[5501,3783],[5499,3786],[5479,3833],[5478,3850],
      [5463,3876],[5469,3880],[5479,3886],[5486,3889],[5495,3891],[5507,3895],[5562,3916],[5572,3920],[5580,3922],[5594,3862],
      [5550,3851],[5547,3832],[5547,3826],[5567,3812],[5567,3809],[5572,3805]]);
  add(bay,'1626','1635','English settlement at Naumkeag','english','Conant’s party from Cape Ann settled at the Danvers River mouth. Endicott arrived in 1628. Naumkeag remained the Indigenous place-name.',source.salem,salem);
  add(bay,'1635',null,'Salem court and town','english','Salem was a regional court seat by 1635 and an Essex shire town from 1643. Its local seat can be placed. The court district had a wider reach than the settlement.',source.salem,salem);
  add(bay,'1630','1645','Boston at Shawmut','english','The town took shape on Shawmut in 1630. Common pasture dates from 1634. The surviving property reconstructions show expansion across the peninsula over the following fifteen years.',source.boston,boston);
  add(bay,'1645',null,'Town of Boston on Shawmut','english','Reconstructed allotments and streets by 1645 establish a town on the old peninsula. The shaded core follows the artwork’s pre-fill coast to the narrow Neck. Town holdings elsewhere and changes to individual lots are outside this footprint.',source.plans,shawmut);
  add(bay,'1651','1675-10','Christian Indian town of Natick','indigenous','Residents governed a mission town on the Charles under colonial supervision and held land collectively. The village location is supported, while the perimeter changed.',source.natick,natick);
  add(bay,'1675-10','1676','Natick under colonial removal orders','contested','The General Court ordered residents confined on Deer Island. Wartime forced absence interrupted local government and use of fields.',source.natick,natick);
  add(bay,'1676',null,'Natick survivors and common lands','indigenous','Survivors returned to a damaged town. Indigenous families held common lands and exercised local leadership into the eighteenth century.',source.natick,natick);
  add(bay,'1654','1675','Hassanamesit Nipmuc mission community','indigenous','A mission settlement was established in 1654. A church is recorded in 1671 in eastern Grafton. The tribal plantation and the later reservation had different extents.',source.hassan,hassan);
  add(bay,'1675','1698','Hassanamesit displacement','contested','War displaced the community. The Nipmuc account places the return of surviving families in the 1690s. The exact year and distribution of occupied lands during that decade remain unresolved.',source.nipmuc,hassan);
  add(bay,'1698',null,'Hassanamesit Nipmuc families','indigenous','The archaeological site history documents families returning by 1698, including James the Printer?s family. The extent of their holdings within the plantation is unresolved.', 'https://www.fiskecenter.umb.edu/Hassamenesit%20Web/Site%20History%20for%20Webpage.pdf',hassan);
  add(bay,'1675',null,'Nipmuc communities after the outbreak of war','indigenous','The sachem Muttawmp led resistance at Quaboag. Other Nipmuc people pursued neutrality or served as intermediaries. Displacement and return affected individual communities differently.',source.nipmuc);
  add(bay,'1600','1665-02','Pocumtuck at the Deerfield River','indigenous','Pocumtuck settlements, planting grounds and a fortified place are documented along the river. The symbol denotes the artwork’s Pocumtuck locality. No surveyed outer edge or exact fort site is established.',source.deerfield,pocumtuck);
  add(bay,'1665-02','1667','Pocumtuck after the attack on their fort','contested','Historic Deerfield?s narrative dates the attack to early February 1665. Its timeline labels the attack 1664. Survivors moved among neighboring communities and continued using the valley.',source.deerfield,pocumtuck);
  add(bay,'1667','1675','Pocumtuck retained use at Deerfield','indigenous','The first land agreement expressly retained hunting, fishing and gathering rights. English surveys and town incorporation followed. The retained rights had no surveyed boundary in the evidence used here.',source.deerfield,pocumtuck);
  add(bay,'1671','1673','Deerfield • village street and home lots','english','English settlement began in 1669. In 1671 the proprietors laid out the mile-long street through the village. The outline approximates the village core around that street. The limits of individual lots are unresolved. Pocumtuck retained hunting, fishing and gathering rights under the earlier agreement.','https://www.historic-deerfield.org/about-us/',deerfieldVillage);
  add(bay,'1673','1675-09','Town of Deerfield','english','The 1673 charter established town government over the existing settlement. The outline carries forward the village core around the street laid out in 1671.',source.deerfield,deerfieldVillage);
  add(bay,'1675-09','1682','Pocumtuck reoccupation at Deerfield','contested','Allied Native forces drove the English from the town in September 1675. Pocumtuck people planted the fields again in 1676. Wartime violence and dispersal leave the distribution of authority unresolved.',source.reoccupation,pocumtuck);
  add(bay,'1682',null,'Resettled town of Deerfield','english','English settlers reoccupied the town site in 1682. The outline approximates the reoccupied village. The source describes continuing Indigenous ties and conflict in the wider valley.',source.reoccupation,deerfieldVillage);
  // Thomas, fig. 17. Align to the village street and both river channels.
  const deerfieldDivisions = 'https://whatelyhistorical.org/wp-content/uploads/2022/04/INDIAN-TRAILS-EARLY-ROADS-AND-CHANGING-LANDSCAPES-3-13-2019.pdf#page=21';
  add(bay,'1685-08','1690-02','Deerfield • Wapping home lots','english',
    'Deerfield laid out a street on Plumbtree Plain and granted home lots to 17 men. The strip approximates the settled street south of the main village. Families took shelter in Deerfield after news of the February 1690 attack on Schenectady. The end month approximates withdrawal, without dating a lapse of title. Thomas, pp. 20–22, fig. 17.',
    deerfieldDivisions,[[2975,3022],[2981,3023],[2979,3032],[2973,3031]]);
  add(bay,'1686','1690-02','Deerfield • Green River home lots','english',
    'Deerfield laid out twenty four-acre lots overlooking the Green River along today’s West Main Street in Greenfield. Sixteen men attempted settlement. The strip approximates the street frontage. The end month approximates flight to Deerfield after the February 1690 attack on Schenectady. The date of renewed settlement remains uncertain. Thomas, pp. 20–23, fig. 17.',
    deerfieldDivisions,[[2973,2895],[2983,2892],[2991,2892],[2997,2894],[2996,2899],[2986,2897],[2975,2900]]);
  add(bay,'1687',null,'Deerfield • common field enclosure','english',
    'Town proprietors maintained a fence over ten miles long around the village and meadows on both sides of the Deerfield River. Town meetings regulated seasonal grazing. The outline generalizes the reconstructed fence, including land still to be cleared. It does not delimit the original 1673 allotments or extinguish Pocumtuck use rights. Thomas, pp. 20–21, fig. 17, dates the layout to February 1687 and labels the start of work 1686.',
    deerfieldDivisions,[[2935,3021],[2941,2999],[2950,2997],[2957,2976],[2962,2970],[2960,2942],[2965,2932],[2993,2915],[3003,2934],[2995,2954],[2991,2971],[2984,2970],[2979,2997],[2990,3004],[2979,3029],[2979,3046],[2959,3043],[2953,3051],[2947,3049]]);
  add(bay,'1688',null,'Deerfield • Long Hill woodlots','english',
    'Deerfield authorized division in 1686 and assigned lots by lottery in 1688. Each of 48 proprietors received a lot on either side of the old path toward Hatfield. The approximate 4,160-acre division spans the valley between the western hills and Pocumtuck Range. Timber, firewood, stone and clay remained common to proprietors until further order. The outline represents allotment, without implying continuous occupation. Thomas, pp. 20–22, fig. 17.',
    deerfieldDivisions,[[2929,3066],[3001,3059],[3000,3138],[2923,3147]]);
  add(bay,'1688',null,'Deerfield • East Mountain woodlots','english',
    'The Deerfield proprietors authorized the division in 1686 and held the lottery in 1688. The reconstructed division extends about 3½ miles south from the Deerfield River along East Mountain, roughly 2,880 acres. Its eastern edge is generalized against the Connecticut River. Individual bounds are unknown. Proprietors shared timber, firewood, stone and clay until further order. This depicts allocation of woodland during a period of conflict. Thomas, pp. 20–22, fig. 17.',
    deerfieldDivisions,[[3007,2911],[3014,2910],[3029,2929],[3043,2938],[3045,2949],[3040,2963],[3032,2978],[3030,3000],[3035,3019],[3039,3038],[2985,3038],[2992,2984]]);
  add(bay,'1686','1689-04-28','Dominion government in Boston','english','The Crown replaced the charter government with royal officials. The seat of the administration was Boston. Local territorial changes need town-level evidence.',source.archives,boston);
  add(bay,'1689-04-28','1692-05-26','Provisional Massachusetts government','english','The overthrow of Andros in Boston restored a provisional government. It operated until the new charter arrived.',source.archives,boston);
  add(bay,'1692-05-26',null,'Province of Massachusetts Bay','english','William Phips took the oath and the charter was read publicly in Boston on May 16 Old Style, May 26 Gregorian.', 'https://www.colonialsociety.org/node/350',boston);

  add(nh,'1500','1600','Merrimack and upper Connecticut valley communities','unresolved','Late Woodland settlement evidence identifies river villages, agricultural land and seasonal travel. It does not identify an exclusive named polity for each valley in 1500.',source.upland);
  add(nh,'1600','1675','Pennacook and other Abenaki river communities','indigenous','Pennacook, Winnipesaukee, Pigwacket, Sokoki, Cowasuck and Ossipee are associated with distinct river and lake communities. Seasonal mobility and kinship linked them. Their political divisions at any given date remain uncertain.',source.dover);
  add(nh,'1600','1675','Pennacook communities at Pawtucket and Wamesit','indigenous','The lower Merrimack falls and the Concord River confluence linked two Pennacook settlements with seasonal fishing grounds. In the mission period, English observers distinguished Christian Wamesit residents from other Pennacook people.',source.falls,wamesit);
  add(nh,'1675',null,'Pennacook diaspora in the Merrimack valley','contested','Wartime expulsions broke up the lower river settlements. Some residents traveled upriver or joined allied communities. A single replacement boundary would obscure these movements.',source.falls,wamesit);
  add(nh,'1623','1641','Dover and lower Piscataqua settlements','english','Dover’s chronology places the founding in 1623. The upper and lower plantations developed their own governments. The coastline at these locations is missing from the illustrated sheet.',source.doverTown);
  add(nh,'1638','1643','Exeter at Squamscott','english','Wheelwright’s settlers organized at the falls on the Squamscott and governed by a local agreement before entering Massachusetts jurisdiction.',source.exeter);
  add(nh,'1638-09-16','1641','Winnacunnet and Hampton','english','The Massachusetts General Court authorized Stephen Bachiler, Christopher and Mary Hussey, Thomas Crumwell and their fellow petitioners to establish a plantation on 6 September 1638 Old Style. Bradstreet, Winthrop Jr. and Rawson were to supervise allotments. The 22 May 1639 order allowed town officers and a deputy and continued that allotment authority. Renamed Hampton on 4 September 1639. No exterior survey appears in these acts. New Hampshire State Papers XXIV, pp. 135–136.','https://history.lanememoriallibrary.org/hampton/documents/foundingdocumenttranscriptions');
  add(nh,'1641','1680','Piscataqua towns under Massachusetts Bay','english','Dover and Strawberry Banke accepted Massachusetts jurisdiction in 1641. Hampton already answered to Massachusetts. Exeter joined in 1643. The 1679 royal commission preceded the new council’s work in 1680.',source.nhHistory);
  add(nh,'1679','1680','Commission for a separate New Hampshire government','claim','The Crown authorized a separate provincial government in 1679. President John Cutt began governing from Portsmouth in 1680.',source.nhHistory);
  add(nh,'1680','1686','First Province of New Hampshire','english','The president and council governed the settled seacoast towns from Portsmouth. The provincial commission does not document effective administration up the Merrimack.',source.nhHistory);
  add(nh,'1686','1689','New Hampshire under the Dominion','english','The royal government incorporated the New Hampshire towns into the Dominion of New England.',source.nhHistory);
  add(nh,'1689','1690','New Hampshire town governments','english','After the Dominion fell, the towns administered their affairs without a provincial executive. At Cochecho the destruction of garrisons in 1689 disrupted the English settlement.',source.doverTown);
  add(nh,'1690','1692','New Hampshire towns under Massachusetts','english','The towns temporarily returned to government under Massachusetts. The state manual distinguishes this interval from the preceding town governments.',source.nhHistory);
  add(nh,'1692',null,'Restored Province of New Hampshire','english','Royal provincial administration resumed. Its governing institutions operated in seacoast settlements. Interior Abenaki authority continued.',source.nhHistory);
  add(nh,'1693',null,'New Castle on Great Island','english','The 1693 charter separated Great Island and adjacent mainland lands from Portsmouth. Neither the island shore nor the charter’s creek and mainland bounds can be located securely on this sheet.', 'https://upload.wikimedia.org/wikipedia/commons/2/28/Bi-centennial_souvenir_%28IA_bicentennialsouv00curt%29.pdf');

  const maineGrantChronology = 'https://www.yorkmaine.org/DocumentCenter/View/10984/Chronology-of-Maine-History';
  const maineGrantReport = 'https://lldc.mainelegislature.org/Open/Rpts/PubDocs/PubDocs1909v2/PD1909v2_17.pdf';
  const nhGrantChronology = 'https://publications.newberry.org/ahcb/documents/NH_Consolidated_Chronology.htm';
  // These instruments establish claims. The inland survey lines are unresolved on the artwork.
  add(nh,'1622-08-20','1629-11-17','Gorges and Mason grant','claim','The Council for New England granted Ferdinando Gorges and John Mason the Province of Maine between the Merrimack and Sagadahoc. The instrument carried the claim to the river heads and sixty miles from the entrances. Later grants changed the proprietors’ claims. No acreage is stated. Indenture of 10 August 1622 Old Style, territorial clause.','https://avalon.law.yale.edu/17th_century/me01.asp');
  add(nh,'1629-11-17',null,'Mason’s New Hampshire patent','claim','After division of the joint Gorges–Mason grant, the Council for New England granted John Mason the tract between the Merrimack and Piscataqua, extending up to sixty miles inland. Indenture of 7 November 1629 Old Style. Mason’s proprietary claim continued to be asserted under later governments.',nhGrantChronology);
  add(nh,'1629-11-27',null,'Laconia patent','claim','The Council for New England granted Gorges and Mason a claim around the Iroquois lakes and rivers, with a ten-mile reach on the south or east sides. They could select 1,000 acres at a port on previously ungranted land for transport inland. The speculative lake geography cannot be traced here. Indenture of 17 November 1629 Old Style, territorial and port clauses.','https://avalon.law.yale.edu/17th_century/charter_003.asp');
  add(me,'1630-01-23',null,'Plymouth’s Kennebec patent','claim','The Council for New England granted William Bradford and associates both the Plymouth territory and a separate trading tract between Cobbiseconte (Comasee-Conte) and the falls at Mequamkike, fifteen miles on either side of the Kennebec. The instrument excepted Admiralty jurisdiction. The Cushnoc post predated the grant. Source: Bradford patent, Kennebec clause, 13 January 1629/30 Old Style.','https://avalon.law.yale.edu/17th_century/mass02.asp');
  add(me,'1630',null,'Oldham and Vines grant at Saco','claim','The instrument described a tract four miles along the coast and eight miles inland. Its survey corners remain unregistered.',maineGrantChronology);
  add(me,'1630',null,'Lygonia or Plough patent','claim','The Company of Husbandmen received a patent later used to assert proprietary jurisdiction on the Maine coast.',maineGrantChronology);
  add(me,'1630',null,'Beauchamp and Leverett’s Muscongus patent','claim','The Muscongus tract became known as the Waldo Patent. The patent identifies a proprietary tract in Wabanaki country.',maineGrantReport);
  add(me,'1631-11-11',null,'Cammock’s Black Point patent','claim','The Council for New England granted Thomas Cammock and associates 1,500 acres on the east side of Black Point River, now in Scarborough. Alienation required consent. The inland bounds are unregistered. The indenture is dated 1 November 1631 Old Style. Council minutes record sealing on 4 November. Baxter, Trelawny Papers, pp. 10–13.','https://upload.wikimedia.org/wikipedia/commons/f/f7/...Trelawny_papers_%28IA_trelawnypapers01baxt%29.pdf');
  add(me,'1631-12-17',null,'Trelawney and Goodyear patent','claim','The Council granted a tract at Cape Elizabeth to Robert Trelawney and Moses Goodyear. John Winter managed the fishing enterprise at Richmond Island. Baxter, Trelawny Papers, pp. 1–9, indenture of 7 December 1631 Old Style.','https://upload.wikimedia.org/wikipedia/commons/f/f7/...Trelawny_papers_%28IA_trelawnypapers01baxt%29.pdf');
  add(me,'1631',null,'Agamenticus grant to Gorges and Norton','claim','Ferdinando Gorges the younger, Walter Norton and associates received a grant at the Agamenticus River, now the York River.',maineGrantReport);
  add(me,'1631-11',null,'Bradshaw grant at Pejepscot','claim','The Council for New England recorded the sealing of a 1,500-acre patent to Richard Bradshaw above the head of Pashippscot on the north side, excluding previous grants. It required consent to alienation and reserved mineral shares. The sealing minute of 4 November 1631 Old Style does not give the date on the engrossed grant. Records of the Council for New England, pp. 49–51.','https://upload.wikimedia.org/wikipedia/commons/e/ea/Records_of_the_Council_for_New_England_%28IA_recordsofcouncil00coun%29.pdf');
  add(me,'1631',null,'Stratton’s Cape Porpoise grant','claim','John Stratton received two thousand acres at Cape Porpoise. The source gives the locality and acreage.',maineGrantReport);
  add(me,'1632',null,'Aldsworth and Elbridge’s Pemaquid patent','claim','The patent for 12,000 acres names Muscongus and Damariscotta as coastal limits. The instrument’s February 1631 Old Style date falls in 1632 using a January-based year.', 'https://www.maine.gov/dacf/parks/discover_history_explore_nature/history/colonialpemaquid/research/books/Ten_Years_at_Pemaquid.pdf');
  add(me,'1632',null,'Way and Purchase patent at Pejepscot','claim','George Way and Thomas Purchase received a grant on the Pejepscot, now the Androscoggin. The inland interpretation remains uncertain.',maineGrantReport);
  add(me,'1500','1605','Wabanaki communities of the Maine coast','unresolved','Villages and seasonal sites occupied the tidal rivers before Champlain’s survey. The consulted sources supply no sixteenth-century boundary between the Saco, Androscoggin and Kennebec communities.',source.wabanaki);
  add(me,'1605','1608','Chouacoit on the lower Saco','indigenous','Champlain’s 1605 plan locates houses and planted fields beside the Saco estuary. A 1607 attack disrupted the settlement. Registration stops short of this coast on the main artwork.',source.saco);
  add(me,'1608','1675','Wabanaki communities on the coastal rivers','indigenous','The Saco and Kennebec records locate communities around river mouths. The 1610s epidemics disrupted coastal settlements. Sources leave the changing inland limits and allegiance of individual villages unresolved.',source.wabanaki);
  add(me,'1639-04-13','1649','Gorges’s charter for Maine','claim','The Crown granted Gorges a province in April 1639. Documentary History gives April 3 Julian and April 13 Gregorian. Local courts at Agamenticus establish a narrower working jurisdiction.',source.maineRecords);
  add(me,'1640','1649','Gorges government at Agamenticus','english','Officials governed from the lower York River. Local settlements formed a new compact following Gorges’s death. The charter’s reach exceeded the documented settlements.', 'https://www.yorkmaine.org/685/17th-Century');
  add(me,'1649','1652','Compact of Wells, Gorgeana and Piscataqua','english','These three settlements organized a government under Edward Godfrey. Their July 1649 compact identifies the participating communities.',source.maineRecords);
  add(me,'1652','1665-07-03','York and Kittery under Massachusetts','english','York and Kittery submitted in 1652. Massachusetts administered Yorkshire. Gorges’s heirs disputed the jurisdiction, and in 1662 officials from both sides sat in court.',source.york);
  add(me,'1653-07','1665-07-03','Wells, Cape Porpoise and Saco under Massachusetts','english','Local acts of submission in July 1653 extended Massachusetts administration to these coastal settlements. Black Point, Blue Point, Spurwink and Casco followed in 1658.',source.york);
  add(me,'1665-07-03','1668-07','Royal commissioners at York','english','On June 23 Julian, July 3 Gregorian, royal commissioners received the province and appointed local justices. Massachusetts protested. This transfer concerned English civil jurisdiction.',source.maineRecords);
  add(me,'1668-07','1680','Massachusetts court restored at York','english','Massachusetts ordered submission in May and its commissioners enforced the change at York in July 1668. The purchase of the Gorges title in 1678 changed proprietorship.',source.york);
  add(me,'1675','1678','Wabanaki resistance on the southern Maine rivers','contested','War disrupted English settlement at the Saco and other coastal rivers. Surviving garrisons and local Wabanaki authority make a continuous colonial belt untenable.',source.sacoWar);
  add(me,'1678','1688','Wabanaki and English settlement under the Casco peace','indigenous','Negotiators at Casco agreed that returning English settlers would provide corn annually. Wabanaki leaders retained a role in setting conditions for settlement. The original treaty is lost and accounts differ on the obligations.',source.treaty);
  add(me,'1680','1686','Province of Maine under Thomas Danforth','english','Massachusetts organized a provincial government with Danforth as president. Authority on the ground remained concentrated in settlements and courts.',source.maineGov);
  add(me,'1686','1689','Maine under Dominion administration','english','The Dominion absorbed the provincial government. English officials continued to govern the surviving southern settlements.',source.maineGov);
  add(me,'1689','1692-05-26','Danforth administration restored','english','After the fall of the Dominion, Maine returned to the provincial administration under Massachusetts. War disrupted its effective reach at coastal settlements.',source.maineGov);
  add(me,'1688','1699','Wabanaki and English conflict on the coast','contested','Renewed warfare forced settlers away from Saco Falls. By 1690 the inland houses and mills had been abandoned. Further negotiations and truces did not immediately restore settlement.',source.sacoWar);
  add(me,'1692-05-26',null,'Massachusetts provincial government in southern Maine','english','The new provincial charter brought Maine into Massachusetts. The York and Wells settlements experienced attacks in 1692. Survival of local garrisons gives no measure of control farther inland.', 'https://www.me.ng.mil/About/Our-History/Settlement-of-the-Province-of-Maine/');
  add(me,'1699',null,'Wabanaki diplomacy after the Casco negotiations','indigenous','Wabanaki representatives and Massachusetts renewed a peace at Casco in 1699. The terms and the authority of particular signatories were debated. The agreement supplies no line enclosing English occupation.',source.treaty);

  add(edge,'1500','1600','Upper Connecticut and Champlain basin communities','unresolved','Archaeological evidence records long use of river floodplains. The Winooski site study describes successive seasonal occupations. It gives no dated jurisdictional perimeter in 1500.',source.north);
  add(edge,'1600','1650','Western Abenaki river communities','indigenous','Sokoki and Cowasuck communities are associated with the middle and upper Connecticut River. Communities west of the divide used the Champlain drainage. Political limits between those places remain uncertain.',source.north);
  add(edge,'1650','1675','Sokoki and allies in the upper valley','contested','During the 1650s and 1660s, alliances with other Indigenous communities and the French in conflicts with Haudenosaunee affected settlement. The starting year marks a decade of activity.',source.missisquoi);
  add(edge,'1675','1688','Western Abenaki refuge and alliance networks','indigenous','Families displaced from the Merrimack and Connecticut valleys found refuge among related communities, including at Missisquoi. Some moved to Sillery or Schaghticoke. These alliances crossed river basins.',source.missisquoi);
  add(edge,'1688',null,'Western Abenaki alliances in the northern valleys','indigenous','Communities in the Champlain and Connecticut basins allied with the French during the 1688–1697 war and retained their own political authority. The sources do not establish a new perimeter at the peace.',source.missisquoi);
  const lancasterRecords = 'https://brittlebooks.library.illinois.edu/brittlebooks_open/Books2009-08/lancas0001earrec/lancas0001earrec.pdf';
  const lancasterSurvey = 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/lan.pdf';
  const lancasterBounds = [[4547,3003],[4815,3108],[4651,3288],[4633,3424],[4416,3338]];
  const northampton = 'https://historicnorthampton.org/timeline/';
  const squakheag = 'https://www.northfieldma.gov/DocumentCenter/View/499/Appendix-B---Inventory-PDF';
  const springfield = 'https://www.sec.state.ma.us/divisions/mhc/archaeology/download/Indian_Crossing_Site_REPORT.pdf';
  add(bay,'1600','1675','Nashaway at Waushacum','indigenous','East and West Waushacum ponds anchored the Nashaway settlement and the seat of Sholan. Nashaway people also used the valley at the confluence farther east. Farm and fishing rights had local dimensions within the wider Nipmuc network.', 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/ste.pdf',[4431,3282]);
  add(bay,'1643','1653-05-28','Nashaway plantation proprietors','claim','Sholan’s agreement around 1643 preceded the trading post at George Hill and the organization of a town. The deed and private enterprise alone did not establish township government.',lancasterSurvey,[4575,3216]);
  add(bay,'1653-05-28','1659','Court-authorized Lancaster township','english','The 18 May 1653 Old Style order defined the township from the Nashua ford, five miles each north, south and east and three miles west. This approximates its intended limits before a field survey.',lancasterRecords,[[4474,3030],[4762,3030],[4762,3390],[4474,3390]]);
  add(bay,'1659','1672-10-28','Lancaster under the Court’s committee','english','Thomas Noyes measured the township in 1659. The mapped traverse starts near the river confluence and follows his directions, distances and bend at Whipsuffrage. Original monuments and the exact ford remain uncertain. The Court had yet to approve the return.',lancasterRecords,lancasterBounds);
  add(bay,'1672-10-28','1676-02','Lancaster under confirmed bounds','english','The deputies gave final consent on 18 October 1672 Old Style, reserving a 640-acre farm for public use. The location of that reservation is uncertain. This is the measured township with an estimated ford and orientation.',lancasterRecords,lancasterBounds);
  add(bay,'1676-02','1679','Lancaster during wartime abandonment','contested','The February attack and evacuation interrupted town government here. The previous township was still claimed. Nashaway parties and their allies acted independently during the war.',lancasterSurvey,lancasterBounds);
  add(bay,'1679','1681','Rebuilding Lancaster','english','The county committee authorized rebuilding in 1679. Accounts place actual return between then and 1681. The historic house lots by the Nashua were reoccupied before the surrounding farms.',lancasterSurvey,[4575,3216]);
  add(bay,'1681',null,'Reoccupied township of Lancaster','english','Families again governed and occupied the township. Its former grant remained in force, as the 1701 confirmation by Sholan’s nephew George Tahanto attests. The extra lands obtained in 1701 lie outside this reconstruction.',lancasterRecords,lancasterBounds);
  add(bay,'1600','1653','Nonotuck communities on the middle Connecticut','indigenous','Nonotuck people cultivated the floodplain and lived around the great bend of the Connecticut River. The local sachems’ relations to the river and meadows are documented more securely than the limits of any single district.',northampton,[2960,3498]);
  add(bay,'1653','1675','Nonotuck after the Northampton deed','indigenous','Several Nonotuck sachems negotiated the September 1653 agreement. Northampton’s museum distinguishes continuing Native uses of the valley from the settlers’ understanding of title.',northampton,[2960,3498]);
  add(bay,'1654',null,'Northampton • first home-lot district','english',
    'English families established Northampton in 1654. The outline approximates the first lots on Pleasant, King, Market and Hawley streets along the rise west of the Connecticut River meadows. The town-record plan reconstructs individual lots at a scale finer than this artwork. The preceding Nonotuck deed described a considerably larger tract and allowed continued Indigenous uses.',
    'https://historicnorthampton.org/timeline/',
    [[2903,3467],[2914,3462],[2929,3468],[2940,3477],[2931,3488],[2916,3485],[2906,3478]]);

  // These narrow village footprints use the river bends and meadow margins.
  // The original streets and lot stakes are below the artwork's resolution.
  const hadleyWestStreet = [[2943,3429],[2953,3426],[2965,3431],[2968,3445],[2965,3459],[2956,3459],[2949,3449]];
  add(bay,'1659','1663','Hadley • first settlement on West Street','english',
    'The first households settled along a mile-long street in the bend of the Connecticut in 1659. The town’s preservation plan identifies the original residential layout on both sides of the street. The outline follows that corridor as reconstructed from the later home-lot plan. It excludes the common meadows, the west-bank settlement and the wider deed tract. The founding year does not date the occupation of each lot.',
    'https://www.hadleyma.org/sites/g/files/vyhlif651/f/uploads/hadleymasterplan_0.pdf#page=63',hadleyWestStreet);
  add(bay,'1663',null,'Hadley • West Street home-lot district','english',
    'Hadley’s 1663 village plan records forty-seven home lots on both sides of a single broad street in the Connecticut River bend. English settlement began here by 1659 and the town was incorporated in 1661. The outline follows the street shared by the recorded lots. The larger deed tract and the west-bank settlement have separate entries.',
    'https://upload.wikimedia.org/wikipedia/commons/2/29/Celebration_of_the_two_hundredth_anniversary_of_the_settlement_of_Hadley%2C_Massachusetts%2C_at_Hadley%2C_June_8%2C_1859%3B_including_the_address_%28IA_celebrationoftwo00hadl%29.pdf',
    hadleyWestStreet);
  const hatfieldLots = [[2960,3328],[2970,3327],[2974,3341],
    [2972,3358],[2964,3365],[2956,3359],[2957,3343]];
  const hatfieldSurvey = 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/htf.pdf';
  add(bay,'1661','1670-06-10','West Hadley • Hatfield home lots','english',
    'Hadley proprietors laid out west-bank home lots near the southern end of present Main Street. The state survey documents the first settlement cluster in 1661. This outline follows the village corridor beside the Connecticut and excludes the larger 1660 deed and separately divided meadows. Capawonk and Nonotuck people continued to use local lands.',
    hatfieldSurvey,hatfieldLots);
  add(bay,'1670-06-10',null,'Hatfield • independent town core','english',
    'Hatfield separated from Hadley on May 31 Old Style (Judd, History of Hadley, p. 83). The town retained the documented Main Street core. This approximate outline does not encompass the wider town bounds or settle rights to the meadows reserved to Hadley.',
    'https://upload.wikimedia.org/wikipedia/commons/7/73/History_of_Hadley_-_including_the_early_history_of_Hatfield%2C_South_Hadley%2C_Amherst_and_Granby%2C_Massachusetts_%28IA_historyofhadleyi00judd%29.pdf#page=141',hatfieldLots);
  add(bay,'1636','1640','Springfield plantation on the Connecticut','english','William Pynchon’s party established the east-bank settlement in 1636. The agreement covered meadows from Longmeadow toward Chicopee and preserved planted ground separately. The founding record locates the settlement without fixing the extent of its first house lots.',springfield,[2963,3995]);
  add(bay,'1640',null,'Springfield • Town Street home lots','english',
    'The National Register inventory reproduces a reconstruction of Springfield and describes the village in 1640. The house lots faced the west side of Town Street, between the Connecticut River and the wet meadow. The outline follows the east-bank strip upstream of the Westfield River mouth. Its ends and individual lot lines are approximate. The 1636 deed reserved Indigenous planting ground. The 1675 attack burned much of the village, but settlers continued to hold the site.',
    'https://npgallery.nps.gov/pdfhost/docs/NRHP/Text/64000278.pdf',
    [[2943,3977],[2951,3974],[2961,3985],[2971,3995],[2981,4007],[2973,4011],[2961,4001],[2952,3990]]);
  add(bay,'1636','1675','Agawam rights retained in planting ground','indigenous','Commuck and Metaneham acted for several rights holders in the 1636 bargain, which excluded already planted land. The record distinguishes holdings on each bank and underlines the limits of the English purchase. The individual fields remain unlocated.', 'https://tile.loc.gov/storage-services/service/gdc/gdclccn/84/24/25/19/84242519/84242519.pdf');
  add(bay,'1600','1675-09-16','Squakheag community on the Connecticut','indigenous','Squakheag people occupied the intervales near the river crossing. English town records describe land dealings in the 1670s. They leave the bounds of the earlier polity unresolved.',squakheag,[3236,2604]);
  // Green's reproduction of the Danforth plan, fitted to Massapoag and Forge ponds.
  // Waters, plan 2 and pp. 3–7, 30–34. Reuse the Groton side through
  // Forge Pond. Keep the original northern line inland of the Merrimack.
  const chelmsfordHistory = 'https://www.chelmhist.org/TownHistoryFiles/History_RevWilsonWaters.pdf#page=';
  const chelmsfordSouth = [[5241,2867],[5139,2977],[5101,2984],[4997,2982],[4936,2955],[4887,2901],[4891,2811]];
  // Hazen’s Map of Ancient Billerica is rotated. The Concord River,
  // Long Pond, Nutting Pond, the Shawsheen and the Merrimack locate it.
  // Share the old corners with Chelmsford and Concord on the artwork.
  const hazen = 'https://upload.wikimedia.org/wikipedia/commons/c/c9/History_of_Billerica%2C_Massachusetts%2C_with_a_Genealogical_register_%28IA_historyofbilleri00hazen%29.pdf#page=';
  const shawshinCourt = 'https://files.accessgenealogy.com/Massachusetts-Bay-volume-';
  const twoBrothers = [5199,3068];
  // Interpolate on Concord’s existing north edge to avoid a seam.
  const onConcordLine = x => [x,3020+(x-5049)*(3159-3020)/(5214-5049)];
  const billericaRiver = [[5241,2867],[5247,2874],[5245,2882],[5253,2895],[5254,2934],[5250,2960],[5242,2968],[5228,2988],[5216,3010],[5210,3044],[5202,3061],twoBrothers,[5194,3086],onConcordLine(5194)];
  const shawshin = [[5215,2741],[5235,2747],[5260,2725],[5287,2714],[5312,2708],[5441,2782],[5425,2808],[5451,2830],[5356,3043],[5319,3142],[5293,3172],[5260,3197],[5214,3159],...billericaRiver.slice().reverse(),[5231,2852],[5229,2801],[5216,2773]];
  const billericaWest = [...chelmsfordSouth.slice(0,3),[5091,2993],onConcordLine(5060),onConcordLine(5089),[5102,3039],[5161,3035],...billericaRiver.slice(1,11).reverse()];
  const dudleyFarm = [...billericaRiver.slice(6,12),[5245,3068],[5269,3001],[5290,2977]];
  add(bay,'1637-11-12','1638-05-12','Shawshin • original awards to Dudley and Winthrop','claim',
    'The General Court granted Thomas Dudley and John Winthrop 1,000 acres each, subject to existing and future plantations. The order of November 2 Old Style set no site or time limit for improvement. The next court location increased Winthrop’s share. Hazen, pp. 3–4.',hazen+'23');
  add(bay,'1638-05-12','1640-05-23','Two Brothers • Dudley’s northern farm','claim',
    'Massachusetts placed Thomas Dudley’s 1,000 acres on the east bank of the Concord River, north of a line running east from two boulders to include meadow beyond a hill. The point marks the approximate boulder site. The original northern limit preceded a 500-acre addition. Massachusetts Bay Records I, p. 229, May 2 Old Style.',shawshinCourt+'1.pdf#page=255',twoBrothers);
  add(bay,'1638-05-12',null,'Two Brothers • Winthrop’s southern farm','claim',
    'Massachusetts located John Winthrop’s award and raised it from 1,000 to 1,200 acres, running south from the line shared with Dudley. The point marks the same boulders on the Concord River. The order gives no exact inland corner. Massachusetts Bay Records I, p. 229, May 2 Old Style.',shawshinCourt+'1.pdf#page=255',twoBrothers);
  add(bay,'1639-06-16',null,'Shawshin • Winthrop meadow addition','claim',
    'Massachusetts granted John Winthrop approximately 60 acres of meadow one or two miles southeast of his farm below Concord, excluding any prior town award. The meadow is unidentified. Massachusetts Bay Records I, p. 261, June 6 Old Style.',shawshinCourt+'1.pdf#page=287');
  add(bay,'1639-11-15',null,'West of the Concord River • Nowell and Allen farms','claim',
    'The General Court located the earlier 500-acre awards to Increase Nowell and Thomas Allen. Nowell’s adjoined Concord opposite Winthrop, with Allen immediately north. The point identifies the west-bank district near the later Blood farms. The dividing line is uncertain. Massachusetts Bay Records I, p. 278, November 5 Old Style. Hazen, pp. 5, 50.',shawshinCourt+'1.pdf#page=304',[5160,3098]);
  add(bay,'1640-05-23','1651-10-25','Two Brothers • Roxbury share added to Dudley’s farm','claim',
    'The General Court rounded Thomas Dudley’s share of Roxbury’s 4,000-acre award up to 500 acres and attached it to his Concord River land. The point marks the original corner. The river frontage of the resulting 1,500 acres remained open. Massachusetts Bay Records I, p. 289, May 13 Old Style.',shawshinCourt+'1.pdf#page=315',twoBrothers);
  add(bay,'1640-05-23','1641-12-20','Margaret Winthrop • 3,000-acre award','claim',
    'Massachusetts granted Margaret Winthrop 3,000 acres for herself and her sons, subject to prior grants. No locality was chosen until the next year. Hazen, p. 5, May 13 Old Style.',hazen+'25');
  add(bay,'1640-10-17',null,'Concord River • Thomas Weld’s west-bank farm','claim',
    'Massachusetts assigned the Roxbury minister Thomas Weld 533 acres adjoining Thomas Allen’s farm. The colony provided 200 acres and the remainder came from Roxbury’s 4,000. The point approximates the west bank opposite Two Brothers. The survey was uncertain even when Billerica acquired the title. Massachusetts Bay Records I, p. 303, October 7 Old Style. Hazen, pp. 5, 50.',shawshinCourt+'1.pdf#page=329',[5181,3052]);
  add(bay,'1641-06-12','1642-06-24','Shawshin • conditional village for Cambridge','claim',
    'Massachusetts gave Cambridge three years to settle ten families or leave Shawshin at the court’s disposal. This first award lacked explicit limits. A new description followed in June 1642. Massachusetts Bay Records I, p. 330, June 2 Old Style.',shawshinCourt+'1.pdf#page=356');
  add(bay,'1641-12-20',null,'Lower Concord River • Margaret Winthrop’s farm location','claim',
    'The court located the 3,000 acres near the Merrimack, subject to plantation interests, and permitted purchases from Indigenous holders. The point marks the east bank vicinity in what became Lowell and Tewksbury. Danforth’s reported circular survey lacks a securely identified center here. Hazen, p. 5, December 10 Old Style.',hazen+'25',[5270,2782]);
  add(bay,'1642-06-24','1644-03-17','Shawshin • Cambridge’s five-year village grant','claim',
    'The General Court specified the Shawsheen, Concord and Merrimack rivers and allowed Cambridge five years to establish a village. Woburn, Andover and the Winthrop and Dudley farms were protected. The outline approximates the outer district from Hazen’s Map of Ancient Billerica. Earlier private awards remain inside that perimeter. Massachusetts Bay Records II, p. 17, June 14 Old Style.',shawshinCourt+'2.pdf#page=27',shawshin);
  add(bay,'1644-03-17','1655-06-09','Shawshin • revised Cambridge grant','claim',
    'Massachusetts removed the village deadline provided the church and its elders remained at Cambridge. Prior grants, including the military company’s land, stood. This outline uses Hazen’s Map of Ancient Billerica. The additional land between Cambridge and Concord has a separate outline under Cambridge Farms. Cambridge proprietary titles survived the change of town government. Massachusetts Bay Records II, p. 62, March 7, 1643/44 Old Style.',shawshinCourt+'2.pdf#page=72',shawshin);
  add(bay,'1648-04-19',null,'Shawshin • Cambridge Church Farm and conditional allotments','claim',
    'Cambridge reserved 1,000 acres to support the church, allowing several parcels. John Parker later lived on the farm spanning the Shawsheen downstream from Woburn Road. The point marks that vicinity. The town also offered farms to Daniel Gookin, Edward and Thomas Oakes, Richard Hildreth, Henry Dunster and Edward Collins on varying terms. Hazen, pp. 9, 23, April 9 Old Style.',hazen+'29',[5372,2954]);
  add(bay,'1649-04',null,'Shawshin • Dunster, Gookin and Collins assignments','claim',
    'Cambridge specified 500 acres each for Henry Dunster, Daniel Gookin and Edward Collins. Dunster’s share included 100 acres for Harvard College. Collins exchanged his smaller farm. Hazen, p. 9, records the April vote without day or separate survey lines.',hazen+'29');
  add(bay,'1651-10-25','1652-03-09','Two Brothers • Dudley’s 1,500-acre river frontage','claim',
    'Thomas Dudley petitioned the General Court on October 15 Old Style and obtained permission for 2½ miles along the river. The approximate outline follows the Concord from Two Brothers to Charnstaffe Lane, returning across the west end of Nutting Pond to the 430-rod south line. Hazen, pp. 10, 24 and Map of Ancient Billerica, farm I.',hazen+'30',dudleyFarm);
  add(bay,'1652-03-09','1654','Dudley Farm • sale to three Woburn purchasers','deed-extent',
    'Thomas Dudley conveyed the 1,500-acre farm to Thomas Chamberline, James Parker and Isaac Learned for £110 payable in installments. The February 28, 1651/52 Old Style deed was recorded in 1656. The outline represents the parent farm before division. Hazen, pp. 10–11, 24.',hazen+'30',dudleyFarm);
  add(bay,'1652-06-19',null,'Shawshin • Cambridge church division','claim',
    'The church allowed Cambridge householders to participate, assigning 500 acres to Mr. Michell, 300 to Edward Oakes and 150 to Thomas Oakes without drawing lots. The remaining allocation list covers 115 rights of some 9,800 acres, in three proposed strips on either side of the Shawsheen. Most rights never received individual surveys. Hazen, pp. 12–15, June 9 Old Style.',hazen+'32');
  add(bay,'1654','1655-06-09','Dudley Farm • Shawshin farm settlement','english',
    'Hazen estimates that seven or eight households occupied the subdivided farm by the 1654 petition. The first arrivals probably came in 1652–53. The ring follows the approximate parent tract between the Concord River and Nutting Pond. It joins the township outline in 1655. Hazen, pp. 23–25 and Map of Ancient Billerica.',hazen+'46',dudleyFarm);
  add(bay,'1655-06-09',null,'Billerica • Shawshin east of the Concord River','english',
    'The General Court accepted the name Billericay and separate local rates. The court journal uses May 29 Old Style and the petition bears May 30. The latter dates this outline. The settled township extended from the Merrimack to Concord and Cambridge, about a mile east of the Shawsheen on the Woburn side. The Andover jog and Cambridge corner are approximate. This is town jurisdiction, including earlier farms and unsettled ground. Massachusetts Bay Records IV part 1, pp. 237–240. Hazen, pp. 16–19, 72–76 and Map of Ancient Billerica.',hazen+'36',shawshin);
  add(bay,'1655-06-09','1658','Billerica • west-bank enlargement','claim',
    'The court also approved land west of the Concord River subject to prior grants. The president of Harvard received a separate 500-acre award without a fixed site. The approximate perimeter follows the Pawtucket stake, Chelmsford, Willard’s farm and the old Concord line, excluding the Blood farms. Billerica claimed a wider reach. May 30 Old Style is the petition endorsement. Hazen, pp. 16–19, 72, 76–82, Massachusetts Archives 112, p. 70.',hazen+'94',billericaWest);
  add(bay,'1658',null,'Billerica • administration west of the Concord River','english',
    'Billerica distributed thirteen west-bank lots from the Chelmsford corner through Broad Meadow to just above the Great Bridge. Eight others followed Alewife Brook from Long Pond. The 21 shares totaled 39 acres. The outline shows the larger township addition under administration. It follows the shared Chelmsford edge and omits the disputed Blood farms. The southwestern turns use the later settlement retrospectively and remained disputed in the 1690s. Hazen, pp. 34, 72, 76–82 and Map of Ancient Billerica.',hazen+'56',billericaWest);
  add(bay,'1671',null,'Billerica • recording of the Great Deed','claim',
    'Cambridge proprietors conveyed 89 rights totaling 7,480 acres to Billerica’s inhabitants. They retained the Church Farm and shared rights of pasture, timber and firewood. The instrument is dated March 25 with the final year digit torn away. This is the recording year only. The rights are dispersed throughout Shawshin. Hazen, pp. 13–15, 46–47, Billerica Records, p. 137.',hazen+'68');
  add(bay,'1683-04-30',null,'Billerica and Andover • disputed six-mile line','claim',
    'The joint committee proposed a line six miles from the Andover meetinghouse with exceptions for Andover allotments east of the Shawsheen, excluding Steven Johnson’s meadow. Billerica selectmen disallowed the wording. They distinguished private rights from town jurisdiction. No land is transferred here on the committee’s authority. Hazen, pp. 74–75, April 20 Old Style.',hazen+'97');
  // Follow the two compensation grants separately from the township.
  // Naticott is beyond the northern limit of continuous terrain.
  add(bay,'1656-10-24','1657-05','Billerica • 8,000-acre compensation grant','claim',
    'Massachusetts awarded 8,000 acres elsewhere to clear Cambridge interests in Billerica. Conditions included Cambridge’s release, a survey by the next election court and twenty families in Billerica within three years. The award did not choose a site. Hazen, pp. 42–43, Massachusetts Bay Records IV part 1, p. 269, October 14 Old Style.',hazen+'64');
  add(nh,'1657-05','1658-09','Naticott • Billerica’s approved Merrimack survey','claim',
    'The General Court accepted Jonathan Danforth’s plan returned by Simon Willard and Edward Johnson. It included John Cromwell’s trading house, approximately 6,300 acres east and 1,750 west of the Merrimack. The rounded figures differ from the 8,000-acre award. The reach from Penichuck Brook to the Souhegan and beyond lies off the illustrated terrain. Hazen, pp. 42–43.',hazen+'65');
  add(nh,'1658-09',null,'Naticott • Brenton’s Farms purchase','claim',
    'Billerica authorized John Parker to sell the 8,000 acres on August 9 Old Style. His September undertaking records receipt of £200 from William Brenton and the obligation to clear Cambridge titles. The sale had already occurred by then. The off-sheet parcel overlaps the homeland described by Passaconaway in his 1662 petition. Hazen, pp. 43–45, Billerica Grants, p. 7.',hazen+'66');
  add(bay,'1661-06-01',null,'Billerica • additional 4,000-acre award','claim',
    'Massachusetts granted 4,000 acres anywhere clear of prior grants and future plantations. Billerica assigned 1,000 acres for Jonathan Danforth and John Parker’s expenses. Their location is unknown. Later records identify the Salmon Brook, Mascuppet and Beaver Brook portions. The surviving acreages do not balance exactly. Hazen, pp. 47–50, May 22 Old Style.',hazen+'69');
  const brattleEnd = [4885,2570];
  const nasonDunstable = 'https://upload.wikimedia.org/wikipedia/commons/5/55/A_history_of_the_town_of_Dunstable%2C_Massachusetts%2C_from_its_earliest_settlement_to_the_year_of_Our_Lord_1873_%28IA_historydunstable00nasoiala%29.pdf#page=';
  add(bay,'1662-07-26',null,'Salmon Brook • Brattle Farm purchase','claim',
    'John Parker, Jonathan Danforth and Thomas Henchman sold Thomas Brattle about 1,600 acres from the Billerica award at Forrest-field Hill and Salmon Brook. Samuel Cole’s land lay east and Edward Cowell’s southwest toward Massapoag Pond. The point marks the Dunstable village vicinity, later Brattle End. The remaining marked trees are unidentified. Hazen, p. 48, July 16 Old Style.',hazen+'70',brattleEnd);
  add(bay,'1671-07-24',null,'Brattle End • Kanapatune and Patatucke deed','claim',
    'Kanapatune and Patatucke conveyed interests to Thomas Brattle on the Chelmsford line between the Merrimack and Mashapopog Pond. The deed describes 2,000 acres, more than the 1662 purchase. The point identifies the common village vicinity. Danforth’s September 27, 1672 Old Style plan needs registration before drawing either perimeter. Nason, pp. 7–8, July 14 Old Style.',nasonDunstable+'17',brattleEnd);
  add(bay,'1694',null,'Weld Farm • exchange for the Beaver Brook lot','claim',
    'Billerica exchanged the previously surveyed 500 acres east of Beaver Brook for Palsgrave Alcocke’s title to Weld Farm. The town had already allotted parts of the Concord River tract. The point marks that farm’s vicinity. Hazen, p. 50, gives March 6, 1694 without resolving the year convention.',hazen+'72',[5181,3052]);
  const courtPartOne = 'https://archive.org/details/cu31924091024590/page/';
  add(bay,'1655-06-08',null,'Concord • 5,000-acre pasture award','claim',
    'Massachusetts granted Concord inhabitants 5,000 acres for grazing without prejudice to earlier grants. The Beers and Noyes return, approved in 1667, places this in Concord Village alongside other grants. Interior locator only. Massachusetts Bay Records IV part 1, p. 237, May 29 Old Style.',courtPartOne+'237/mode/2up',[4945,3100]);
  add(bay,'1655-06-08',null,'Charles Chauncy • separate 500-acre award','claim',
    'The General Court granted Harvard president Charles Chauncy 500 acres clear of prior grants and plantations, provided he continued in office for three years. The final order did not assign him a location in Billerica. Massachusetts Bay Records IV part 1, p. 237, May 29 Old Style. Hazen, pp. 17–18.',courtPartOne+'237/mode/2up');
  add(bay,'1655-06-08',null,'Shawshin • court approval of separate town rates','claim',
    'The General Court recorded the Cambridge–Shawshin articles. The settlement became a single township for taxation. Cambridge owners owed local rates on improvements. Unimproved allotments reverted to Shawshin, with restrictions on resale after removal. This is the date heading of the journal. The name and west-bank enlargement use the separate petition endorsement. Massachusetts Bay Records IV part 1, pp. 238–240, May 29 Old Style.',courtPartOne+'238/mode/2up');
  // From the Billerica side along the Merrimack, sharing Haverhill’s
  // river trace, then past Great Pond on the old Rowley side. The last
  // angles generalize the six-mile southern calls and the Shawsheen jog.
  const andoverBounds = [shawshin[4],[5318,2705],[5333,2680],[5344,2653],[5346,2637],
    [5354,2624],[5363,2617],[5377,2617],[5389,2621],[5402,2622],[5426,2633],
    [5431,2631],[5456,2610],[5494,2602],[5502,2592],[5502,2574],[5505,2565],
    [5536,2524],[5607,2596],[5656,2661],[5682,2726],[5657,2756],[5641,2783],
    [5604,2805],[5569,2819],[5514,2828],shawshin[7],shawshin[6],shawshin[5]];
  add(bay,'1646-06-01','1652-06-11','Cochichawick • Cutshamache’s acknowledgment and Andover confirmation','deed-extent',
    'Cutshamache acknowledged an earlier sale to John Woodbridge for the inhabitants for £6 and a coat. Roger kept four planted acres and his community retained conditional alewife fishing for food. Massachusetts approved the plantation subject to prior grants and a possible two-mile-square southern reassignment. The ring uses the later district to locate the Merrimack, Rowley side and six-mile southern reach. The western limit was unspecified. Massachusetts Bay Records II, pp. 159–160, May 22 Old Style heading. The text and III, pp. 73–74 also give May 6.',shawshinCourt+'2.pdf#page=169',andoverBounds);
  add(bay,'1652-06-11','1658-06-05','Andover • Rowley adjustment and six-mile southern limit','claim',
    'The court assigned Andover the 500 or 600 acres Rowley had laid out beyond its line and allowed Rowley a replacement near the Ipswich River. The southern limit ran six miles from the meetinghouse subject to Rowley, Reading and Woburn rights. Johnson, Holt and Danforth were to settle the Cambridge side. The ring approximates the resulting district, including the later Billerica compromise. Massachusetts Bay Records IV part 1, p. 96, June 1 Old Style. Compare III, p. 272.',courtPartOne+'96/mode/2up',andoverBounds);
  add(bay,'1658-06-05',null,'Andover • township after the Shawsheen meadow decision','english',
    'Massachusetts confirmed the committee line and left up to fifteen acres of meadow already allotted near the Shawsheen to Andover. This shows the jurisdiction of the established town, including South Lawrence and North Andover, with unsettled land and continuing Indigenous rights. The river, Great Pond, Rowley side, six-mile reach and Billerica line locate the perimeter approximately. The meadow lots and Roger’s planting ground cannot be isolated. The Will’s Hill and Billerica margins remained disputed. Massachusetts Bay Records IV part 1, pp. 96, 333, May 26 Old Style. Hazen, pp. 72–75.',courtPartOne+'333/mode/2up',andoverBounds);
  add(bay,'1678-05-19',null,'Andover • Danforth’s Will’s Hill boundary return','claim',
    'The court accepted a survey settling Andover’s dispute with Thomas Fuller. From the meetinghouse the crew ran south 29° east six miles plus thirty rods for chain drag. A red oak beside a rock marked a short arc of 140 poles on either side, eighty poles inside the former claim. The point identifies the approximate approach toward Will’s Hill. The rock and oak remain unregistered. Massachusetts Bay Records V, pp. 190–191, May 9 Old Style.', 'https://archive.org/details/recordsofgoverno05mass/page/190/mode/2up',[5641,2783]);
  add(bay,'1650-06-02',null,'Haverhill • conditional Merrimack island award','claim',
    'Massachusetts granted the inhabitants of Haverhill an island of about twenty or thirty acres opposite the town, defeasible if Mr. Ward or another showed clear court title within three years. The island is unnamed. Massachusetts Harbor and Land Commission, Town Boundary Survey, statutes for Haverhill, transcribing May 23, 1650 Old Style.', 'https://docs.fonat.org/propertyrecords/Old%20Maps/Boundary%20Lines%201906.pdf#page=22');
  const chelmsfordNorth = [[4882,2762],[4882,2745],[4887,2720],[5039,2697],[5049,2718],[5064,2741],[5078,2739],[5087,2746],[5094,2759],[5106,2765],[5118,2765]];
  add(bay,'1653','1660-06-10','Chelmsford • original plantation','english',
    'Massachusetts granted the Concord and Woburn petitioners a plantation conditional on settling twenty families within two years. The order protected planting at Robbins Hill pending equivalent cleared ground. Sherman’s layout stopped short of the Merrimack and excluded Wamesit. The outline approximates the Concord River stake, the Billerica and Nashoba sides, Forge Pond and Stony Brook. The southern line was later disputed. Waters, pp. 3–7 and plan 2, reproduces the grant and James Parker’s 1698 testimony.',
    chelmsfordHistory+'31',[...chelmsfordSouth,[5118,2773]]);
  add(bay,'1656-05-31','1660-06-10','Chelmsford and Pawtucket • joint northern enlargement','deed-extent',
    'The court approved a three-mile extension north from the corner on the Tadmuck side, turning parallel to the old line until meeting the Merrimack. Both communities shared the tract. The separate extension for John Sagamore’s planting ground is excluded. The outline approximates the dotted addition on plan 2. Waters, pp. 30–31, Massachusetts Archives 112, p. 80, May 21 Old Style.',
    chelmsfordHistory+'57',[[4891,2811],...chelmsfordNorth,[5118,2773]]);
  const chelmsfordExpanded = [...chelmsfordSouth,...chelmsfordNorth,[5167,2825]];
  add(bay,'1660-06-10',null,'Chelmsford • township after the Pawtucket exchange','english',
    'On May 31 Old Style the General Court confirmed the April agreement. Chelmsford took the formerly shared northern tract. The Indigenous plantation kept land northeast of the dividing line, including a strip formerly assigned to Chelmsford. The outline follows the Merrimack and generalizes the Great Swamp route to the Concord River stake. James Parker’s separate award cannot be isolated. The township includes unsettled land. Waters, pp. 31–34, Massachusetts Bay Records IV, p. 430.',
    chelmsfordHistory+'58',chelmsfordExpanded);
  add(bay,'1660-06-10',null,'Chelmsford and Pawtucket • joint grant to James Parker','claim',
    'Both plantations awarded James Parker a parcel at the west end of the Indigenous grant, outside the newly agreed bounds of both communities, for his work settling the line. The April 3 Old Style exchange was confirmed on May 31 Old Style. Its wording supplies neither the area nor recoverable limits of this exception. Waters, pp. 31–33, Massachusetts Bay Records IV, p. 430.',
    chelmsfordHistory+'58');
  add(bay,'1665-05-06',null,'Chelmsford • Indigenous deed within the town bounds','deed-extent',
    'The April 26 Old Style deed described a tract adjoining Billerica, Concord, Nashoba, Edward Tyng’s lands, the Merrimack and the Indigenous plantation at Pawtucket. Chelmsford levied a rate for the purchase. The ring reuses the approximate township. The Wamesit boundary was run separately on June 8 Old Style. Waters, pp. 33–34.',
    chelmsfordHistory+'61',chelmsfordExpanded);
  add(bay,'1665-06-18',null,'Wamesit and Chelmsford • joint boundary walk','unresolved',
    'Wamesit inhabitants and representatives of Chelmsford and Billerica marked the division from the stake beside the Concord River across meadow and ridge to Great Swamp. The point approximates the starting stake near Gorham Street. The marked trees and ten-foot offset in the swamp are unresolved at this scale. Waters, p. 34, town records transcript of 1742, p. 142.',
    chelmsfordHistory+'62',[5241,2867]);
  const wamesitRegistry = 'https://massrods.com/middlesexnorth/wp-content/uploads/sites/31/2021/12/';
  const wannalancitDeeds = wamesitRegistry+'Wannalancit-deeds.pdf';
  const wamesitProprietors = wamesitRegistry+'Proprietors-Wamesit-Neck.pdf';
  add(bay,'1655-09-05','1686-05-17','Wamesit • Hinchman’s timber and grazing rights','claim',
    'A later settlement recites permission from Wamesit leaders for Thomas Hinchman to take firewood and timber and pasture cattle in the township. These use rights did not give him the plantation. The agreement of May 7, 1686 Old Style replaced them with a parcel. Middlesex North Registry, Wannalancit deeds, first scan, reciting August 26, 1655 Old Style.',
    wannalancitDeeds);
  add(bay,'1685-11-28',null,'Nehambeak • Wannalancit’s old cornfield','claim',
    'Wannalancit and family conveyed approximately 30 acres to Thomas Hinchman near the old fort, on Black Brook south of the Merrimack. The deed protected Wannalancit’s lifetime liberty to plant for his own needs. The point marks the brook-mouth vicinity. The ditch enclosing the field is unlocated. Middlesex North Registry, Wannalancit deeds, scans 2–3, November 18 Old Style.',
    wannalancitDeeds+'#page=2',[5067,2748]);
  add(bay,'1686-05-17',null,'Wamesit • Hinchman’s Black Brook settlement','claim',
    'A Wamesit committee and Thomas Hinchman agreed to a separate tract in exchange for release of his older use claim. Jonathan Danforth surveyed from white oaks on a tributary of Black Brook by the former ford. The line ran roughly 300 poles to Hinchman’s own land. The tributary and oaks remain unregistered. Middlesex North Registry, Wannalancit deeds, scans 1–2, May 7 Old Style.',
    wannalancitDeeds);
  add(bay,'1686-06-19',null,'Wamesit • Bowers purchase of fenced field','claim',
    'Jerathmel Bowers acquired a separate field by the old pound on the west bank of the Concord. Its ditch and fence distinguished it from the land conveyed to Tyng and Hinchman. The surviving description quoted by Perham does not fix its limits. Waters, p. 514, June 9 Old Style.',
    chelmsfordHistory+'596');
  // The first proprietary field ends near River Meadow Brook. Keep the
  // fishing places along the Merrimack and the eastern meadow outside it.
  const wamesitField = [[5125,2773],[5138,2766],[5158,2759],[5173,2745],[5186,2736],[5196,2743],[5205,2752],[5210,2773],[5188,2784],[5161,2793],[5139,2790]];
  const wamesitWest = [[5118,2765],[5148,2755],[5170,2739],[5188,2724],[5204,2734],[5213,2742],[5210,2755],[5215,2770],[5221,2800],[5221,2830],[5241,2867],[5167,2825],[5118,2773]];
  add(bay,'1686-09-16',null,'Wamesit Neck • conveyance to Tyng and Hinchman','deed-extent',
    'The Wamesit deed recited in Jonathan Tyng’s conveyance covered land west of the Concord River from the Chelmsford stake to the Merrimack. This is the approximate outer envelope. The fenced Indigenous field and existing western holdings were excepted. Wamesit people, heirs and associates retained fishing and regulated firewood and timber rights in perpetuity. The separate 500 acres north of the Merrimack are omitted. Middlesex North Registry, Proprietors of Wamesit Neck, scan 2, September 6 Old Style.',
    wamesitProprietors+'#page=2',wamesitWest);
  add(bay,'1686-12-24',null,'Wamesit Neck • Tyng’s half interest','deed-extent',
    'Jonathan Tyng divided his half interest into fifty shares, retaining one. Thomas Hinchman, John Fisk and Josiah Richardson acted as trustees. The approximate west-bank purchase perimeter includes unresolved internal exclusions, particularly Winthrop meadow. The deed repeated the perpetual fishing and wood rights. Middlesex North Registry, Proprietors of Wamesit Neck, scans 1–3, December 14 Old Style.',
    wamesitProprietors,wamesitWest);
  add(bay,'1686-12',null,'Wamesit Neck • Hinchman’s half interest','deed-extent',
    'Thomas Hinchman conveyed the second undivided half to the associates for £49. The registry places the association in December 1686. Scan 3 shows the start of his separate instrument immediately after Tyng’s deed. Its signature date is outside the scan. The outline reuses the west-bank purchase envelope with the same unresolved exclusions. Waters, pp. 512–514.',
    wamesitProprietors+'#page=3',wamesitWest);
  add(bay,'1687-05-23',null,'Wamesit Neck • first proprietary field','english',
    'Fifty proprietors divided about 900 acres by lot for enclosure. The outline follows the Merrimack and the fence corridor identified along Baldwin, Pine, Liberty and Hale streets toward River Meadow Brook. The fishing reserve, ditch and Pawtucket meadow are generalized by insetting the river edge. Wamesit fishing and wood rights continued. Chelmsford annexation came in 1726. Perham in Waters, pp. 515–517, Thomas Parker allotment, May 13 Old Style.',
    chelmsfordHistory+'597',wamesitField);
  add(bay,'1696-03-27',null,'Wamesit Neck • mill reserve and partition vote','claim',
    'The proprietors reserved twenty acres on both sides of the stream below Winthrop meadow for a mill before dividing the remaining south-bank lands. The March 17, 1695/96 Old Style vote establishes an intention. The recorded mill layout dates from 1707. Waters, p. 517.',
    chelmsfordHistory+'599');
  const grotonBounds = [[4646,2643],[4814,2624],[4864,2591],[4892,2630],[4887,2720],[4882,2745],[4882,2762],[4891,2811],[4887,2901],[4837,2956],[4806,3036],[4588,2965]];
  // This part of the underlying map has no terrain north of y=2500.
  // The top edge is a crop. Green, pp. 17–18, corrects Fox’s straight
  // southern line against the earlier survey of Groton.
  const dunstableSouth = [[4552,2500],[4552,2514],...grotonBounds.slice(0,5),
    [5039,2697],[5045,2708],[5074,2679],[5100,2655],[5097,2635],[5103,2613],[5108,2607],[5112,2500]];
  const oldDunstable = 'https://tile.loc.gov/storage-services/public/gdcmassbookdig/historyofoldtown00fox/historyofoldtown00fox_bw.pdf#page=';
  add(nh,'1673-10-25',null,'Dunstable • proprietors’ house-lot articles','claim',
    'The proprietors agreed to ten acres per admitted inhabitant plus one per £20 of estate, capped at thirty acres. The house lots determined later shares and public charges. The articles of October 15 Old Style did not identify the individual lots. Fox, History of the Old Township of Dunstable, pp. 26–27.',
    oldDunstable+'54');
  add(nh,'1674-05','1676-02-13','Dunstable • Danforth’s surveyed plantation','english',
    'Danforth surveyed both banks of the Merrimack. Settlers and proprietors agreed on a meetinghouse site that May. The visible southern portion shares Groton’s angular edge and Chelmsford’s northern line, then approaches Long Pond via the Colburn farm. The western angle near Tanapas Hill is approximate. The top cuts off at the edge of the artwork, well short of the Souhegan. Existing farms and a 500-acre public reserve remained within the grant. Green, Boundary Lines of Old Groton, pp. 17–18, transcribing Dunstable town book I, p. 1.',
    'https://upload.wikimedia.org/wikipedia/commons/e/e8/The_boundary_lines_of_old_Groton_%28IA_boundarylinesofo00ingree%29.pdf#page=27',dunstableSouth);
  add(nh,'1674',null,'Dunstable • reported Beaver Brook enlargement','claim',
    'Fox reports an additional General Court allowance eastward to Beaver Brook because earlier farms occupied most of the meadows. The return and specific brook reach remain unverified. This eastern extension is excluded from the surveyed township outline. Fox, History of the Old Township of Dunstable, p. 16.',
    oldDunstable+'44');
  add(nh,'1676-02-13','1677-12-08','Dunstable • wartime dispersal and return','claim',
    'Most settlers had withdrawn by Jonathan Tyng’s petition of February 3, 1675/76 Old Style. Tyng remained. Families returned after the fighting, and Pennacook people were also directed to relocate near Tyng. The outline retains the claim south of the artwork cutoff until the first surviving postwar town meeting. These dates bracket documentary evidence, not the departure and return of every family. Fox, pp. 31–33, 38.',
    oldDunstable+'59',dunstableSouth);
  add(nh,'1677-12-08',null,'Dunstable • renewed town administration','english',
    'The surviving November 28 Old Style meeting at Woburn records the choice of officers for Dunstable. Proprietors admitted inhabitants and voted to limit settlement to eighty families. The reconstructed district south of the artwork cutoff follows the earlier survey. The land allocated to settlers occupied only part of this area, and later war again disrupted settlement. Fox, pp. 38–40.',
    oldDunstable+'66',dunstableSouth);
  add(bay,'1668-04','1676-03-23','Groton • surveyed plantation','english',
    'Jonathan Danforth’s April 1668 survey fixes the bounds of the inhabited plantation first granted in 1655. Its traverse runs from the Nashua past Buck Meadow and neighboring farms to Massapoag Pond, follows the Chelmsford and Nashobah sides and crosses the Nashua again in the southwest. The outline is a reconstruction from the survey plan, aligned to Massapoag and Forge ponds. The town allocated land within this jurisdiction. The survey does not establish English occupation of every parcel or extinguish Native rights.',
    'https://upload.wikimedia.org/wikipedia/commons/e/e8/The_boundary_lines_of_old_Groton_%28IA_boundarylinesofo00ingree%29.pdf#page=10',grotonBounds);
  add(bay,'1676-03-23','1678-07-09','Groton • destruction and evacuation','claim',
    'The attack on March 13 Old Style destroyed much of the settlement. Residents evacuated after sheltering in garrisons. English proprietors retained a claim to the surveyed township. Hubbard still labels Groton on his 1677 map during the interruption in resident government. The precise departure and return dates of individual households are uncertain.',
    'https://www.grotonhistory.org/exploring/1677-hubbard/',grotonBounds);
  add(bay,'1678-07-09',null,'Groton • restored township','english',
    'After resettlement the town meeting of June 29 Old Style redistributed common land near the former meetinghouse. This supplies a dated benchmark for resumed town government within the 1668 survey. Some households returned earlier. The 1694 attack caused deaths, including that of the town clerk, but the town records continue. The outline shows the approximate township jurisdiction.',
    'https://upload.wikimedia.org/wikipedia/commons/1/1c/The_early_records_of_Groton%2C_Massachusetts._1662-1707_%28IA_earlyrecordsofgr00grot%29.pdf',grotonBounds);
  const northfieldSurvey = 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/nfl.pdf';
  const marlboroughPlan = 'https://marlborough-ma.gov/DocumentCenter/View/768/1667-Marlborough-Plantation-Map-PDF';
  const courtVolumeFive = 'https://archive.org/details/recordsofgoverno05mass';
  // Cooke's reconstruction of the 1638 register, fitted to Horn, Winter and Wedge ponds.
  const waterfield = [[5420,3171],[5512,3117],[5516,3126],[5524,3121],[5527,3133],
    [5532,3137],[5521,3148],[5520,3161],[5508,3169],[5504,3185],[5498,3201],
    [5450,3229],[5443,3210],[5435,3212],[5429,3193]];
  add(bay,'1638','1642-10-07','Charlestown • Waterfield lot divisions','english',
    'The 1638 Charlestown Book of Possessions records town allocations around Horn, Winter and Wedge ponds. George Cooke reconstructed the strips from that register. The outline follows their extent and excludes the unsurveyed commons. Some recipients managed or sold their lots from Charlestown. Later dams and canals changed the waterways, making the river-side edges approximate.',
    'https://www.winchester.us/DocumentCenter/View/3028#page=2',waterfield);
  add(bay,'1642-10-07','1650-12-26','Waterfield • Charlestown and Woburn','english',
    'Woburn became a separate town on September 27 Old Style. Its inhabitants began allocating land previously administered by Charlestown. The two towns disputed the position of their division. This outline identifies the previously registered Waterfield strips under English administration while the line remained unsettled.',
    'https://woburnma.gov/about-woburn/history/',waterfield);
  add(bay,'1650-12-26',null,'Waterfield • Charlestown–Woburn division agreed','english',
    'On December 16 Old Style the representatives signed the July settlement of their bounds. The division passed the northwest end of Nowell’s lot and ran between the Symmes and Converse farms. The Woburn side lay north of the division, the Charlestown side south. The outline retains the registered Waterfield lots. The agreement also exchanged 500 acres of commons for 3,000 acres in the north, whose edges are outside this outline.',
    'https://www.pelhamnhhistory.org/library/pdffiles/neighbors/histories/woburn_johnson.pdf',waterfield);
  const quinsigamondSurvey = courtVolumeFive+'/page/413/mode/2up';
  const worcesterStudy = 'https://www.americanantiquarian.org/proceedings/44806618.pdf';
  // 1683 traverse in rods, registered at the northern end of Lake Quinsigamond.
  const quinsigamond = [[4449,3643],[4279,3756],[4201,3365],[4371,3251],[4421,3485],[4440,3546]];
  add(bay,'1668-11-03','1683-05-29','Quinsigamond • proposed inland plantation','claim',
    'The October 24 Old Style grant called for the equivalent of eight miles square near the lake. The committee drew a perimeter only later. A small first settlement followed in 1673–74 and was abandoned in 1675. Pakachoag, Tataessit and Wigwam Hill were distinct Nipmuc village localities within or beside the proposed tract.',
    quinsigamondSurvey);
  add(bay,'1674-07-23',null,'Quinsigamond • agreement with Pakachoag and Tataessit sachems','deed-extent',
    'On July 13 Old Style the Pakachoag and Tataessit sachems agreed with the plantation committee to convey their interests within a proposed tract equivalent to eight miles square west of Marlborough near the ponds, on both sides of the Connecticut road. The deed expressly leaves the survey for a later date. It does not establish village bounds or resident English administration across the later survey. Worcester, City of Prosperity, deed transcription.',
    'https://upload.wikimedia.org/wikipedia/commons/b/b4/Worcester%2C_city_of_prosperity._Sixteenth_annual_convention_National_metal_trades_association._the_Bancroft%2C_Worcester%2C_Massachusetts%2C_April_20-22%2C_1914_%28IA_worcestercityofp00tull%29.pdf#page=30');
  add(bay,'1683-05-29','1684-05-04','Quinsigamond • plantation survey return','deed-extent',
    'The survey dated May 19 Old Style records six courses, measured in rods, from a chestnut by the pond, across Pakachoag Hill and back to the pond’s north end. The court approved the return. The outline uses those courses anchored at the lake. The 1668 grant specified area but did not locate these corners.',
    quinsigamondSurvey,quinsigamond);
  add(bay,'1684-05-04','1699','Quinsigamond • second English plantation, later Worcester','english',
    'Residents were present by spring 1684. On April 24 Old Style the plantation committee allocated lots for a sawmill and gristmill. The outline follows the approved 1683 survey, with approximate corners. Actual settlement clustered near Mill Brook and Sagatabscot. The October 1684 court session named the plantation Worcester. War and departures progressively reduced the settled area.',
    worcesterStudy,quinsigamond);
  add(bay,'1699',null,'Worcester • withdrawal of frontier support','contested',
    'Worcester ceased to appear on the list of frontier towns in 1699. Some households remained after others withdrew. Accounts place final abandonment in the early 1700s. The earlier survey identifies the affected jurisdiction, while control of land beyond the remaining households is unresolved.',
    worcesterStudy,quinsigamond);
  // Andrews's bearings and distances start at the northwest corner of the planting field.
  const marlboroughBounds = [[4773,3401],[4761,3300],[4545,3400],[4610,3557],[4702,3543],
    [4719,3560],[4813,3560],[4858,3493],[4868,3457],[4868,3398],[4796,3398],[4793,3412],[4774,3409]];
  const whipsufferage = [[4773,3401],[4761,3300],[4814,3293],[4821,3325],[4864,3322],
    [4868,3398],[4796,3398],[4793,3412],[4774,3409]];
  const whipsufferagePlan = 'https://upload.wikimedia.org/wikipedia/commons/1/1c/History_of_the_town_of_Marlborough%2C_Middlesex_County_%28IA_cu31924025963285%29.pdf#page=43';
  const whipsufferageName = 'Ockoocangansett Nipmuc';
  add(bay,'1654-05-13','1659-06-29','Ockoocangansett • Indigenous praying town','indigenous',
    'Nipmuc families cultivated the planting hill before colonial recognition. The May 3 Old Style order allowed their town and restricted alienation. A later order specified 6,000 acres with meadow. The English survey subsequently fixed two of its borders.',
    whipsufferagePlan,[4774,3409]);
  add(bay,'1659-06-29','1675-09-09','Ockoocangansett • Nipmuc plantation and planting field','indigenous',
    'The June 19 Old Style committee return placed the 6,000-acre plantation’s west limit at the existing planting-field fence. Hudson’s diagram combines two early plans. The west side crossed the Assabet. The planting field projected toward Marlborough’s meetinghouse. The stepped northeast outline is approximate. Gookin recorded Onomog’s leadership and the community’s own officers in 1674.',
    whipsufferagePlan,whipsufferage,whipsufferageName);
  add(bay,'1675-09-09','1682-05-29','Ockoocangansett • wartime removal','contested',
    'On August 30 Old Style colonial soldiers arrested people at the community’s fort and the government ordered confinement to other designated towns. This interrupted resident governance. There was no documented conveyance of the plantation with this removal.',
    'https://historicipswich.net/wp-content/uploads/2021/12/894f4-gookin-praying-indians-account.pdf',whipsufferage);
  add(bay,'1667-05-27','1676-04-05','Marlborough • surveyed English township','english',
    'Samuel Andrews’s 1667 plan locates the settlement, the neighboring Indigenous planting field, Cedar Swamp and the Sudbury River. The deputies approved the survey on May 17 Old Style. Its main tract measured 29,419 acres. The outline follows the survey courses from the planting field near the meetinghouse. It excludes the separate 6,000-acre Indigenous plantation to the northeast and a small detached addition whose registration is uncertain.',
    marlboroughPlan,marlboroughBounds);
  add(bay,'1676-04-05','1677-06-11','Marlborough • town dispersed','contested',
    'The March 26 Old Style attack burned the meetinghouse, houses and barns. Surviving garrisons sheltered residents, and most families withdrew. The former survey shows the extent of the interrupted township. The surviving garrisons provide no perimeter for control of its countryside.',
    'https://www.southboroughma.gov/DocumentCenter/View/1308/Narrative-History-of-Southborough-PDF',marlboroughBounds);
  add(bay,'1677-06-11',null,'Marlborough • town government reestablished','english',
    'Constable John Woods reported the return of twenty-seven families. The June 1 Old Style court session authorized an election of selectmen and other officers. The old survey identifies the English jurisdiction. Individual farms were resettled at different times. The adjoining Indigenous township remained legally distinct.',
    courtVolumeFive+'/page/146/mode/2up',marlboroughBounds);
  add(bay,'1682-05-29','1685-06','Whipsufferage proprietors • Gookin mill lease','indigenous',
    'Indigenous proprietors at Whipsufferage licensed Samuel Gookin to construct a sawmill and dam on approximately three acres for thirty years, with specified timber rights. Their agreement, acknowledged at Natick on May 19 Old Style, documents continuing authority within the Indigenous township. The mill site cannot be placed securely.',
    courtVolumeFive+'/page/353/mode/2up',whipsufferage,'Whipsufferage Nipmuc proprietors');
  add(bay,'1684-07-25','1685-06','Whipsufferage • disputed township conveyance','claim',
    'A deed dated July 15 Old Style purported to sell 5,800 acres to Marlborough inhabitants. Joseph Allen identifies the Indigenous planting field as excluded. Hudson’s diagram labels that field at the southwest projection of the 6,000-acre plantation but does not survey its entire inner edge. The larger township polygon would include reserved land. The General Court declared the sale void. There is no established transfer of township government on this date.',
    courtVolumeFive+'/page/486/mode/2up');
  add(bay,'1685-06','1686-11-08','Whipsufferage • court voids the sale','indigenous',
    'The court invalidated the 1684 instrument and required its license for any later transfer. The ruling documents both the Indigenous proprietors’ continuing interest and colonial restrictions on alienation. The 6,000-acre tract is excluded from the adjacent English polygon.',
    courtVolumeFive+'/page/486/mode/2up',whipsufferage,'Whipsufferage Nipmuc proprietors');
  add(bay,'1686-11-08',null,'Whipsufferage • English lot division despite voided sale','contested',
    'Although the court had voided the deed, on October 29 Old Style the English proprietors ordered thirty-acre lots surveyed for each member and highways laid out. Their 1693 agreement continued this private division. Indigenous owners had contested the sale and the proprietors still lacked confirmation in 1700. The outline is the affected Indigenous plantation; individual lots cannot be located.',
    'https://upload.wikimedia.org/wikipedia/commons/1/1c/History_of_the_town_of_Marlborough%2C_Middlesex_County_%28IA_cu31924025963285%29.pdf#page=106',whipsufferage,'Whipsufferage Nipmuc rights and disputed English lot divisions');
  add(bay,'1700-07-13',null,'Marlborough • annexation toward Stow','claim',
    'The July 2 Old Style resolve added land to Marlborough for town duties and privileges. The council located it by Stow, Alcock’s farm and Marlborough and described land once reserved for an Indigenous plantation. Hudson’s comparison of early plans places the addition north of the plantation. Other histories include the plantation itself. The record changes municipal jurisdiction, while its precise perimeter and the validity of the private purchasers’ title are separate issues.',
    'https://books.google.com/books?id=ZfwUAAAAQAAJ&pg=PA389');
  add(bay,'1673','1675-09-16','English plantation at Squakheag','english',
    'The 1672 plan assigned twenty house lots on the southern part of Town Street. Sixteen households occupied lots in 1673 on land already cleared and cultivated by Squakheag people. The outline approximates that first occupied row on the east-bank terrace. Its palisade and lot corners cannot be resolved. Temple and Sheldon describe the withdrawal on 6 September 1675 Old Style.',
    northfieldSurvey,[[3235,2594],[3244,2596],[3238,2608],[3232,2621],[3223,2619],[3228,2607]]);
  add(bay,'1675-09-16','1683','Squakheag and allied river peoples','contested','After the settlers withdrew, Squakheag, Pocumtuck, Nonotuck and Agawam people gathered near Bennett’s Meadow in 1676. The dates of return and control of individual fields remain uncertain.',squakheag,[3236,2604]);
  add(bay,'1683','1688-08-26','Second English settlement at Squakheag','english',
    'The state survey estimates an early return around 1682–83. The 1683 allocations governed this east-bank core, but Temple and Sheldon pp. 95–98 date the organized rebuilding to 1685. The state survey locates the new house lots on Main Street between Mill Brook and Maple Street. The outline approximates that corridor upstream of the first village. The survey dates final evacuation to 1690. Other accounts emphasize the 1688 attack, so continuous occupation of the whole corridor after 1688 is uncertain.',
    northfieldSurvey,[[3242,2573],[3251,2574],[3248,2587],[3242,2601],[3234,2599],[3239,2586]]);
  add(bay,'1688-08-26',null,'Contested upper river crossing at Squakheag','contested','The 1688 attack disrupted the plantation. Temple and Sheldon p. 124 document fourteen families remaining in 1689 and a county removal order for provisions in June 1690 O.S. Local authority at the crossing remained uncertain. Permanent English resettlement followed after this timeline.', 'https://americancenturies.org/collection/l02-006/',[3236,2604]);
  const penobscot = 'https://www.penobscotnation.org/services/cultural_historic_preservation/historic_preservation/tribal_timeline/index.php';
  add(me,'1568','1615','Bessabez and the Penobscot River','indigenous','The Penobscot Nation dates an account naming the chief Bessabez to 1568 and his death to 1615. The documentary interval is long. The tribal chronology connects these accounts without specifying a continuous perimeter. The river lies beyond the registered artwork.',penobscot);
  add(me,'1607','1608','Popham colony at the Kennebec mouth','english','The English operated Fort St George at the river mouth. Its brief occupation took place within Wabanaki country. The fort is outside the registered main sheet.',penobscot);
  add(me,'1615',null,'Penobscot River communities','indigenous','Penobscot accounts describe the death of Bessabez, epidemics, trade and changing alliances. French trading and military activity at Pentagoet from 1635 concerned a particular coastal post. The watershed’s settlements and political boundaries cannot be traced on this artwork.',penobscot);
  add(bay,'1639','1650','Squaw Sachem’s reserved lands at the Mystic Lakes','indigenous','In their Charlestown deed, Squaw Sachem and Webcowit reserved ground on the west side of the Mystic Lakes during her lifetime. The surviving terms distinguish the reserved land and uses from the grant. The western perimeter is unresolved.', 'https://sandbox.arlingtonhistorical.org/wp-content/uploads/2021/05/truemeaningofmenotomy.pdf');
  add(bay,'1684','1687','Wenepoykin’s heirs on the Essex coast','indigenous','The Essex registry identifies the family of Wenepoykin as parties to the Marblehead and Salem deeds. The 1686 Salem deed and witness depositions concern Naumkeag. This is evidence for specific retained rights recognized in transactions.', 'https://salemdeeds.com/NAD/indiandeedsummary_9-20-06.pdf',salem);
  add(bay,'1676',null,'Nonotuck, Pocumtuck and Woronoco after dispersal','indigenous','After the invitation to Schaghticoke in 1676, families continued moving between the Connecticut and Hoosic valleys and communities farther north. Individual tenures after the war cannot be enclosed from these records.', 'https://historicnorthampton.org/topic/native-histories/nonotuck-to-northampton-recovering-indigenous-stories/');
  // Approximate historic town footprints in zoom-5 artwork coordinates.
  // The town lots and jurisdictional bounds describe different extents.
  add(bay,'1635',null,'Newtowne (Cambridge) • occupied village','english',
    'The Cambridge Historical Commission reconstructs the 1635 street grid and palisaded village between Harvard Square and the Charles. This outline represents the occupied core at artwork scale.',
    'https://www.cambridgema.gov/-/media/files/historicalcommission/pdf/slideshows/ss_harvardsquare.pdf',
    [[5430,3397],[5444,3396],[5451,3404],[5446,3417],[5434,3415],[5428,3408]]);
  add(bay,'1635-09-12',null,'Concord • original Musketaquid township','english',
    'The September 2 Old Style court order authorized six miles square. The approximately 36-pixel-per-mile reconstruction uses the historic settlement as an anchor and follows the diagonal orientation described by Walcott, drawing on Danforth’s seventeenth-century plans and surviving corner evidence. The original core remains shown after later additions. The separate Indigenous agreement and customary land uses are part of the same landscape.',
    'https://upload.wikimedia.org/wikipedia/commons/5/5d/Concord_in_the_colonial_period_-_being_a_history_of_the_town_of_Concord%2C_Massachusetts%2C_from_the_earliest_settlement_to_the_overthrow_of_the_Andros_government%2C_1635-1689_%28IA_concordincolonia00wal%29.pdf',
    [[4911,3185],[5049,3020],[5214,3159],[5076,3324]]);
  add(bay,'1636-03-13',null,'Watertown • Charles River settlement and town lands','english',
    'The court order of March 3, 1635/36 Old Style extended town jurisdiction inland from the meetinghouse. The period boundary descriptions locate the settlement between the Charles, the Fresh Pond line and the river weir. The red area represents the eastern town lands in the vicinity of those anchors. The western survey limits and later changes are unresolved on the artwork.',
    'https://tile.loc.gov/storage-services/public/gdcmassbookdig/historicalsketch00whitn/historicalsketch00whitn.pdf',
    [[5295,3360],[5363,3340],[5394,3349],[5416,3390],[5388,3413],[5357,3411],[5327,3401],[5300,3386]]);
  const medfieldRegister = 'https://archive.org/details/historyoftownofm00tild';
  const medfieldLots = [[5211,3801],[5217,3799],[5220,3809],[5217,3814],[5224,3823],
    [5218,3826],[5211,3820],[5207,3815],[5202,3816],[5199,3812],[5207,3809]];
  const boggestowOldGrant = [[5147,3781],[5045,3792],[5054,3935],[5061,3930],
    [5071,3928],[5075,3939],[5087,3943],[5092,3940],[5100,3944],[5115,3945],
    [5119,3932],[5130,3929],[5134,3918],[5144,3910],[5154,3906],[5165,3893],
    [5169,3884],[5165,3865],[5167,3855],[5176,3848],[5183,3849],[5192,3845],
    [5193,3835],[5184,3827],[5173,3819],[5171,3812],[5163,3811],[5161,3804],
    [5156,3806],[5157,3798],[5154,3796],[5158,3793],[5150,3788]];
  add(bay,'1650-06-01','1652','Boggestow • surveyed west-bank Old Grant','deed-extent',
    'On May 22 Old Style the General Court accepted Robert Keayne and Edward Jackson’s survey. From a meadow island north of Boggestow Pond the line ran about three miles west, then south to the Charles. The river closed the tract. The surveyors reported only three and a quarter miles along the west side. The river bends and approximate School Street corner register this outline. The location of the original meadow monument is uncertain.',
    medfieldRegister+'/page/35/mode/2up',boggestowOldGrant);
  add(bay,'1652',null,'Medfield • west-bank meadows and common land','english',
    'Medfield divided the west-bank Broad Meadows for hay and laid a common way through the lots in 1652–53. Outlying farms were destroyed in 1676 and the stone garrison survived. The 1693 assessment lists sixteen west-bank householders. Most land between the holdings remained common or woodland. The outline follows the jurisdiction surveyed in 1650.',
    'https://archive.org/details/historyofmedwaym01jame',boggestowOldGrant);
  const medfieldNewGrant = [[5045,3792],[4976,3800],[4980,3932],[4990,3931],
    [5001,3929],[5008,3931],[5019,3937],[5028,3944],[5041,3941],[5054,3935]];
  add(bay,'1659-06-07','1660-02-16','Medfield • western New Grant','deed-extent',
    'On May 28 Old Style the General Court authorized an addition west of the Old Grant, nominally two miles wide by four long and subject to prior grants. Winthrop Pond and the west side of the Old Grant anchor the approximate bounds. Its southern edge follows the Charles on the historical plan. The authorization preceded the town’s division of the land.',
    medfieldRegister,medfieldNewGrant);
  add(bay,'1660-02-16',null,'Medfield • western division and common highways','english',
    'The February 6, 1659/60 Old Style town meeting voted to divide the New Grant among proprietors by household and estate. In April the town ordered an east–west road north of the Charles and another road through the tract. These acts document town administration of common land and individual lots. Surviving deeds describe woodland within the grant. The outline follows the original division reconstructed on the historical Medway plan.',
    'https://storage.googleapis.com/juniper-media-library/117/2024/09/medway_book_final_04112016.pdf#page=12',medfieldNewGrant);
  add(bay,'1650-06-29','1651-01-11','Dedham Village • Medfield house lots','english',
    'On June 19 Old Style Dedham’s delegates divided thirteen upland house lots. Their register describes the crossroads of the Dedham–Boggestow road and the road toward Natick, the common near Meetinghouse Pond, and frontage along Vine Brook. The ring approximates this village nucleus. Some grantees built later or occupied a different lot. The west-bank grant and distant meadow rights lie outside it.',
    medfieldRegister+'/page/43/mode/2up',medfieldLots);
  add(bay,'1651-01-11',null,'Medfield • government of the village lots','english',
    'On January 1, 1650/51 Old Style, Dedham transferred town government to Medfield’s inhabitants and selectmen. The General Court recognized full town powers in the following May session. The outline follows the original eastern village lots. The 1676 attack burned about half the houses, but garrisons and residents remained, and the town rebuilt.',
    medfieldRegister+'/page/46/mode/2up',medfieldLots);
  add(bay,'1636-08-28','1637','Contentment • seven measured home lots','english',
    'On August 18 Old Style the proprietors confirmed seven twelve-acre home lots surveyed by Thomas Bartlet. Nicholas Phillips’s lot crossed High Street, abutting the Charles on the north and the swamp and burial place on the south. These landmarks locate the village nucleus. The divisions between the seven holdings are approximate.',
    'https://archive.org/details/proceedingsatcel02dedh/page/156/mode/2up',
    [[5440,3668],[5445,3667],[5451,3665],[5456,3667],[5454,3674],[5447,3677],[5440,3674]]);
  add(bay,'1637',null,'Dedham • Charles River village and home lots','english',
    'The original village lots followed High and East streets, Wigwam Brook and the Charles River loop. This outline approximates the occupied core as shown by the lot reconstruction and the state survey. The large Dedham grant included lands much farther south and west, with settlements that developed at different times.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/ded.pdf',
    [[5435,3662],[5440,3667],[5446,3667],[5452,3665],[5458,3667],[5459,3674],
      [5467,3684],[5477,3692],[5473,3698],[5466,3691],[5455,3682],[5448,3678],[5435,3677]]);
  const dedhamIsland = [[5415,3618],[5421,3606],[5424,3607],[5428,3610],
    [5431,3611],[5436,3612],[5440,3616],[5442,3617],[5444,3621],[5445,3626],
    [5447,3632],[5447,3636],[5446,3639],[5445,3642],[5445,3646],[5446,3649],
    [5446,3653],[5445,3656],[5444,3659],[5443,3661],[5435,3661],[5433,3659],
    [5430,3655],[5426,3653],[5423,3650],[5419,3649],[5418,3646],[5417,3643],
    [5415,3641],[5416,3638],[5418,3637],[5417,3634],[5420,3631],[5420,3629],
    [5418,3627],[5417,3625],[5419,3622],[5418,3620]];
  add(bay,'1652',null,'Dedham Island • town-managed upland and meadow','english',
    'Dedham’s proprietors already maintained fields, fences and a way through the Charles River neck in the 1640s. In 1652 the town authorized cutting Long Ditch across Broad Meadows to drain common grazing land. The ditch, completed by 1653, and the outer river loop identify the district on the town water-trail map. Indigenous landholding interests persisted alongside the town’s administration.',
    'https://www.mass.gov/doc/section-3-cutler-park-reservation/download',dedhamIsland);
  add(bay,'1680-04',null,'Dedham Island • Nahaton family conveyance','deed-extent',
    'William Nahaton, his brothers Peter and Benjamin and their sisters conveyed family interests in land extending from the Great Falls of the Charles toward the Natick sawmill brook. Accounts date the transaction April 13 or 14 Old Style. Consideration included land near the falls. The river island is one identifiable part of the much larger transaction. An exact perimeter of the whole deed and its reserved land remains unresolved.',
    'https://ldsgenealogy.com/MA/The-early-records-of-the-town-of-Dedham-Massachusetts-1659-1673-Volume-4.htm',dedhamIsland);
  add(bay,'1629',null,'Salem • North and South River town core','english',
    'The first meetinghouse dates to 1629. The original layout occupied the peninsula between the North and South rivers. This outline follows the illustrated peninsula near the meetinghouse and early house lots. Outlying farms and later towns had distinct limits.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/sal.pdf',
    [[5918,2967],[5932,2954],[5963,2955],[5972,2965],[5962,2973],[5949,2978],[5940,2987],[5928,2981]]);
  add(bay,'1630',null,'Charlestown • Town Hill and harbor settlement','english',
    'The Massachusetts Historical Commission locates the seventeenth-century town grid and Great House at Town Hill, near City Square on the Mishawum peninsula. The outline covers the original village vicinity between the rivers. Inland town lands and later filled shoreline are outside this footprint.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/bos.pdf',
    [[5568,3346],[5581,3341],[5594,3348],[5606,3361],[5594,3373],[5581,3369],[5567,3358]]);
  add(bay,'1634',null,'Ipswich • Meetinghouse Green and river village','english',
    'The incorporated town developed a village at Meetinghouse Green and along the river, with early lots following the High Street and North Main corridors. The village outline follows the river bend upstream of the southern tidal creek. John W. Nourse’s early lot plans and the state triangulation sheet for Ipswich locate the cluster approximately. Masconomet retained a distinct Indigenous authority.',
    'https://historicipswich.net/2021/08/11/ipswich-settlers-maps/',
    [[6000,2654],[6006,2652],[6018,2661],[6032,2656],[6037,2659],[6028,2667],[6024,2675],[6012,2675],[6009,2665]]);
  // Fit the Essex shore villages to the Merrimack entrance, Parker River
  // crossing, and the two ends of Plum Island on the illustrated coastline.
  add(bay,'1635',null,'Newbury • Lower Green and Parker River landing','english',
    'English households settled on the north bank of the Parker River in 1635. The outline approximates the first lots around Lower Green and the lane leading to the landing. Some families stayed when the town established a new center in 1642. The outer marshes and scattered fields had separate allotments.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/new.pdf',
    [[5987,2455],[5997,2451],[6008,2453],[6016,2460],[6011,2465],[6003,2462],[5993,2462]]);
  add(bay,'1642',null,'Newbury • Upper Green settlement','english',
    'The town laid out Upper Green in 1642 as a training ground and new civic center north of its first Parker River settlement. This outline follows the village around the green. The state survey dates recorded house and farm allotments in New Town to 1645. The inland common and the intervening farms are outside this reconstruction.',
    'https://www.newburyma.gov/DocumentCenter/View/2208/Upper-Green-National-Historical-Registry-District-PDF',
    [[5968,2405],[5976,2399],[5985,2405],[5992,2416],[5986,2420],[5976,2414]]);
  add(bay,'1639',null,'Salisbury • first division around the Green','english',
    'The first division assigned house lots along the circular road around the Green, now identifiable by Mudnock Road and the Ferry Road and Beach Road approaches. The outline approximates these lots on the north side of the Merrimack. Outlying grants, pasture and salt marsh had separate boundaries.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/sls.pdf',
    [[5967,2304],[5972,2296],[5986,2296],[5996,2300],[5994,2309],[5985,2315],[5976,2315]]);
  add(bay,'1643',null,'Rowley • registered village house lots','english',
    'Rowley was settled in 1639. Its 1643 register lists fifty-nine householders. The largest cluster of lots followed Bradford, Wethersfield and Holme streets. The outline approximates that cluster inland from the tidal Rowley River. The separate meadow, planting-field and mill allotments are outside it.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/row.pdf',
    [[5942,2542],[5955,2539],[5965,2546],[5971,2556],[5962,2560],[5955,2552],[5946,2553]]);
  // The connecting segments pass through water so the shared land mask
  // supplies the actual island shore and channels at every zoom level.
  add(bay,'1649-10-27',null,'Plum Island • Ipswich, Newbury and Rowley commons','english',
    'The October 17 Old Style General Court grant assigned two fifths of Plum Island to each of Ipswich and Newbury, and one fifth to Rowley. Towns regulated grazing and hay cutting here. The outline follows the barrier island between the Merrimack and Ipswich entrances. Changes in the shoreline and the internal divisions prevent an exact seventeenth-century parcel map. The order concerns the towns’ rights and supplies no evidence of an Indigenous surrender.',
    'https://historicipswich.net/history-of-plum-island/',
    [[6034,2345],[6046,2354],[6034,2355],[6034,2357],[6041,2372],[6044,2384],[6049,2392],
      [6057,2399],[6061,2412],[6059,2425],[6055,2433],[6055,2443],[6051,2449],[6051,2454],
      [6064,2455],[6059,2459],[6059,2466],[6064,2485],[6064,2492],[6061,2500],[6062,2510],
      [6070,2526],[6076,2532],[6077,2543],[6085,2549],[6083,2553],[6083,2559],[6091,2568],
      [6092,2576],[6100,2578],[6100,2581],[6106,2584],[6120,2585],[6114,2586],[6113,2588],
      [6106,2589],[6102,2590],[6110,2595],[6105,2600],[6116,2604],[6124,2604],[6133,2597],
      [6135,2594],[6135,2590],[6125,2561],[6114,2542],[6107,2525],[6099,2498],[6091,2480],
      [6090,2465],[6086,2449],[6072,2405],[6074,2373],[6062,2355],[6046,2345]]);
  const islandFarms = 'https://www.nps.gov/boha/learn/historyculture/farming.htm';
  const nahant = [[5846,3219],[5859,3219],[5874,3223],[5863,3240],[5866,3246],[5907,3245],
    [5923,3268],[5918,3280],[5848,3280],[5848,3248],[5852,3237]];
  add(bay,'1634','1657','Nahant • Saugus common pasture','english',
    'William Wood’s 1634 account describes Saugus settlers keeping cattle, goats and swine behind a fence on the neck at the end of the long beach. The outline follows Little and Great Nahant beyond the beach. Later witnesses gave conflicting testimony about Thomas Dexter’s claimed purchase from Black Will and the settlers’ right to use the common.',
    'https://ldsgenealogy.com/MA/books/History-of-Lynn-Essex-County-Massachusetts-including-Lynnfield-Saugus-Swampscot-and-Nahant-1629-1864-part-14.htm',nahant);
  add(bay,'1657',null,'Nahant • Lynn planting lots and common pasture','english',
    'Lynn assigned temporary planting lots to householders. Town rules required sowing grass before returning the land to common pasture and forbade building on the lots. The state survey and the contested testimony distinguish the town’s management from Dexter’s disputed title. No change to the peninsula’s outer extent is implied.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/nah.pdf',nahant);
  const deerIsland = [[5803,3422],[5798,3427],[5809,3432],[5822,3447],[5828,3447],[5827,3433],[5812,3422]];
  const thompsonIsland = [[5737,3500],[5717,3517],[5723,3520],[5719,3523],[5725,3528],[5731,3528],[5740,3506],[5749,3500]];
  const peddocks = [[5862,3544],[5857,3546],[5856,3557],[5845,3572],[5831,3573],
    [5829,3575],[5833,3581],[5839,3581],[5855,3580],[5853,3573],[5859,3566],[5862,3558],[5872,3550],[5872,3545],[5870,3544]];
  const harborCourt = 'https://files.accessgenealogy.com/Massachusetts-Bay-volume-1.pdf#page=';
  const harborLandscape = 'https://npshistory.com/publications/boha/clr-v1.pdf#page=44';
  const governorsGarden = [[5722,3425],[5727,3425],[5738,3429],[5736,3441],[5732,3435],[5722,3431]];
  const hogIsland = [[5720,3333],[5724,3329],[5736,3331],[5748,3325],[5752,3331],[5760,3331],
    [5763,3336],[5753,3347],[5749,3359],[5737,3356]];
  const longHarborIsland = [[5818,3474],[5799,3495],[5793,3517],[5786,3525],[5797,3525],[5808,3518],[5814,3492],[5826,3478],[5825,3474]];
  const spectacleIsland = [[5754,3482],[5760,3478],[5774,3479],[5774,3485],[5768,3491],[5772,3497],[5769,3502],[5759,3501],[5759,3491]];
  add(bay,'1626',null,'Georges Island • Pemberton farm','english',
    'The National Park Service places James Pemberton’s farm on Georges Island in 1626. The outline identifies the small farming island south of Lovells. The extent of cultivated land and the succession of tenants are unknown. Pemberton’s later ten-acre Nantasket grant is separate. Boston Harbor Islands Cultural Landscape Report I, p. 28.',
    harborLandscape,[[5866,3495],[5869,3495],[5875,3498],[5876,3503],[5869,3506],[5866,3501]]);
  add(bay,'1630',null,'Gallops Island • John Gallop’s farm','english',
    'The National Park Service dates the harbor pilot’s farm to about 1630. The outline identifies the island to the west of Lovells. It omits the distinct sheep pasture on Nix’s Mate. Later occupancy by individual families is unresolved. Boston Harbor Islands Cultural Landscape Report I, p. 28.',
    harborLandscape,[[5848,3486],[5855,3489],[5859,3489],[5853,3492],[5848,3491]]);
  add(bay,'1632-04-13','1635-03-14','Conant’s Island • Winthrop’s lifetime lease','english',
    'The Massachusetts court leased Governor’s Garden to John Winthrop with fishing and fowling privileges. He undertook to establish an orchard and vineyard. The lease provided for later renewals to heirs or assigns. The outline follows the island north of Castle Island before airport fill. Massachusetts Bay Records I, p. 94, April 3 Old Style.',
    harborCourt+'120',governorsGarden);
  add(bay,'1635-03-14','1640-05-23','Governor’s Garden • revised Winthrop rent','english',
    'The court changed the rent to an annual hogshead of the best wine produced on the island, payable only after Winthrop’s death. The same island remained under his lease. Massachusetts Bay Records I, p. 139, March 4, 1634/35 Old Style.',
    harborCourt+'165',governorsGarden);
  add(bay,'1640-05-23',null,'Governor’s Island • Winthrop family confirmation','english',
    'The General Court confirmed Conant’s Island to John Winthrop and his heirs in fee farm. Two bushels of apples were due yearly, one for the governor and one for the court. The original island is now part of Logan Airport. Massachusetts Bay Records I, pp. 293, 301, May 13 Old Style session.',
    harborCourt+'319',governorsGarden);
  // Two successive instruments, each covering multiple islands. Reuse the
  // same shores when subsequent management records take effect.
  for (const [name, ring, next] of [
    ['Deer',deerIsland,'1636-11'],['Hog',hogIsland,'1687'],
    ['Long',longHarborIsland,'1639'],['Spectacle',spectacleIsland,'1649-04']
  ]) {
    if (name !== 'Spectacle') {
      add(bay,'1634-04-11','1635-03-14',name+' Island • Boston’s three-island grant','deed-extent',
        'The court granted Long, Deer and Hog islands to Boston for annual rent. This outline identifies the '+name+' Island component on the illustrated shore. The subsequent order added Spectacle and revised the rent. Massachusetts Bay Records I, p. 115, item 95, April 1 Old Style.',
        harborCourt+'141',ring);
    }
    add(bay,'1635-03-14',next,name+' Island • Boston’s four-island grant','english',
      'The Massachusetts General Court granted Deer, Hog, Long and Spectacle islands to Boston inhabitants and their resident successors for four shillings annually, remitting the previous rent. This is the '+name+' Island part of Boston’s administered island lands. The later record marks a change in documented use. Massachusetts Bay Records I, p. 139, item 200, March 4, 1634/35 Old Style.',
      harborCourt+'165',ring);
  }
  add(bay,'1687',null,'Hog Island • Sewall’s tenant farm','english',
    'Samuel Sewall held Hog Island, later Breed’s Island or Belle Isle, by 1687. Jeremiah Belcher farmed as tenant. The approximate island lies between Noddle’s Island and the Winthrop peninsula. The intervening private allotments remain uncertain.',
    'https://ldsgenealogy.com/MA/books/The-history-of-Winthrop-Massachusetts-1630-1952-part-13.htm',hogIsland);
  add(bay,'1634-08-15',null,'Castle Island • colonial works','english',
    'The court ordered public works on the island east of Dorchester Neck. The island outline marks the site administered by the colony. The later causeway is omitted. Massachusetts Bay Records I, pp. 123–124, August 5 Old Style.',
    harborCourt+'149',[[5720,3459],[5724,3457],[5728,3463],[5720,3470]]);
  add(bay,'1636',null,'Rainsford Island • Raynsford family farm','english',
    'Edward Raynsford purchased the island and established a farm for crops and grazing. He lived here until 1680. The outline follows the island southeast of Long Island. Later tenancy is uncertain. The National Park Service describes the purchase and farm.',
    'https://www.nps.gov/places/rainsford-island.htm',[[5818,3526],[5825,3523],[5828,3520],[5834,3523],[5825,3525],[5822,3529]]);
  add(bay,'1636-09-18',null,'Nix’s Mate • Gallop’s island grant','claim',
    'Massachusetts granted John Gallop and his heirs twelve acres on Nixes Island if it contained that much. He grazed sheep here. Erosion has removed the early island. The point approximates the channel locality north of Gallops Island. Massachusetts Bay Records I, p. 179, item 295, September 8 Old Style.',
    harborCourt+'205',[5847,3479]);
  add(bay,'1633-07-12','1636-07-12','Slate Island • Thomas Lamb’s quarry lease','claim',
    'The Massachusetts court leased ten poles of shore frontage by five inland on Slate Island to Thomas Lambe for three years. The shore segment is unidentified. The point marks the island east of Grape. Massachusetts Bay Records I, p. 106, item 68, July 2 Old Style.',
    harborCourt+'132',[5903,3624]);
  add(bay,'1650-10-26',null,'Slate Island • William Torrey’s conditional award','deed-extent',
    'The General Court awarded Slatt Island to William Torrey for bringing the deputies’ record book up to date within a year, subject to prior grants and free public use of the slate. The outline follows the small island east of Grape. Massachusetts Bay Records III, p. 218, October 16 Old Style.',
    'https://files.accessgenealogy.com/Massachusetts-Bay-volume-3.pdf#page=234',[[5898,3622],[5903,3621],[5907,3625],[5905,3627],[5899,3624]]);
  add(bay,'1680-04-19',null,'Bumpkin Island • Ward’s gift to Harvard','english',
    'Samuel Ward gave Harvard College the island between Hingham and Hull. Harvard’s record describes about thirty acres and rent from the property. The polygon follows the small island north of Grape, excluding tidal flats. College Book III, Suffolk deeds 21, p. 278, instrument of April 9 Old Style.',
    'https://www.colonialsociety.org/node/597',[[5917,3596],[5920,3593],[5924,3594],[5928,3597],[5925,3599],[5918,3598]]);
  add(bay,'1637',null,'Dorchester Neck • Mattapannock pasture','english',
    'Dorchester assigned the peninsula’s pasture privileges to about a hundred proprietors responsible for roads, fences and the causeway. A common section remained available for a grazing fee. This follows the South Boston peninsula before filling, without separating individual holdings or assigning Castle Island. Boston Landmarks Commission, James Collins Mansion study, p. 18.',
    'https://www.cityofboston.gov/images_documents/James%20Collins%20Mansion%20-%20Study%20Report%20249.13_tcm3-45868.pdf#page=18',
    [[5649,3453],[5654,3453],[5673,3466],[5684,3461],[5696,3461],[5705,3464],[5706,3473],[5696,3477],[5685,3485],[5674,3479],[5661,3481],[5657,3488],[5648,3481],[5650,3472]]);
  const hullVillage = [[5889,3541],[5896,3541],[5908,3535],[5917,3535],[5928,3528],[5935,3526],[5927,3536],[5919,3542],[5908,3547],[5900,3554],[5894,3548]];
  const hullOrders = 'https://ldsgenealogy.com/MA/books/History-of-Plymouth-county-Massachusetts-with-biographical-sketches-of-many-of-its-pioneers-and-prominent-men-part-247.htm';
  add(bay,'1638-05-12',null,'Nantasket • James Pemberton’s ten acres','claim',
    'The Massachusetts court granted Pemberton ten acres including his planted ground and adjoining land. The marker identifies Nantasket. The planting ground’s particular location remains uncertain. History of Plymouth County, Hull chapter, court order of May 2 Old Style.',
    hullOrders,[5903,3543]);
  add(bay,'1642-04-19','1644-06-08','Nantasket • fishing plantation home lots','english',
    'Commissioners admitted twelve planters and ordered two-acre home lots between the hills nearest Peddocks, with room for at least 32 lots. The outline approximates the village head of the peninsula. Beaches for fishing stages remained open. Peddocks allotments appear separately. History of Plymouth County, Hull chapter, order of April 9 Old Style.',
    hullOrders,hullVillage);
  add(bay,'1644-06-08',null,'Hull • former Nantasket fishing village','english',
    'The General Court named Nantasket Hull on May 29 Old Style. The outline retains the earlier house-lot district facing Peddocks. The full length of the beach and all outlying islands are outside this village footprint. History of Plymouth County, Hull chapter.',
    hullOrders,hullVillage);
  add(bay,'1633-04-11',null,'Noddle’s Island • Maverick farm and reserved wood rights','english',
    'On April 1 Old Style the court granted Noddle’s Island to Samuel Maverick with an annual rent. Boston and Charlestown inhabitants retained the right to gather wood on its southern side. The red area follows the island across the channel from Shawmut, before the filling of East Boston. The 1640 decision about tidal flats falls outside the drawn land.',
    'https://www.nps.gov/boha/learn/historyculture/timbering.htm',
    [[5715,3343],[5708,3347],[5705,3351],[5675,3352],[5672,3354],[5671,3357],[5673,3360],[5674,3368],
      [5667,3383],[5673,3397],[5678,3402],[5697,3402],[5702,3398],[5702,3394],[5690,3390],[5690,3384],
      [5692,3382],[5696,3381],[5697,3379],[5711,3378],[5718,3376],[5716,3373],[5699,3371],[5699,3370],
      [5705,3369],[5712,3361],[5721,3360],[5725,3356],[5729,3349],[5724,3343]]);
  add(bay,'1635-03-14','1648-05-23','Thompson Island • Dorchester’s twelve-pence grant','claim',
    'The Massachusetts General Court granted the whole island to the inhabitants of Dorchester and their successors on March 4, 1634/5 Old Style for an annual rent of twelve pence. Dorchester later applied its revenues to the school. The court awarded the property to John Thompson in May 1648 on his father’s prior possession. The polygon follows the island as shown on this sheet. Massachusetts Bay Records I, p. 139.',
    'https://files.accessgenealogy.com/Massachusetts-Bay-volume-1.pdf#page=165',thompsonIsland);
  add(bay,'1636-11-07',null,'Lovells Island • conditional fishing grant to Charlestown','claim',
    'The Massachusetts General Court granted Lovels Iland to Charlestown, provided its townspeople used it for fishing or allowed others to fish. The October 28 Old Style heading on p. 182 continues onto p. 183, where the grant is entered. The polygon traces the illustrated island north of Georges and northeast of Gallops, approximating the whole island rather than a measured seventeenth-century shoreline. Massachusetts Bay Records I, pp. 182–183.',
    'https://files.accessgenealogy.com/Massachusetts-Bay-volume-1.pdf#page=209',[[5864,3473],[5868,3473],[5871,3476],[5871,3478],[5873,3480],[5873,3483],[5875,3485],[5875,3488],[5872,3488],[5871,3484],[5864,3480]]);
  add(bay,'1641-06-12',null,'Nantasket fishing plantation • conditional grant of Peddocks and island commons','claim',
    'Massachusetts assigned Nantasket Neck as far as its tidally flooded Hingham beach and assigned Peddocks and the other ungranted islands to the inhabitants and fishermen once they settled. Other fishermen could erect stages and dry fish. Four acres of upland per fishing boat were allowed initially, with meadow apportioned to cattle holders. The outline depicts only the named Peddocks Island component. The earlier pasture lease and later individual allotments are separate. Massachusetts Bay Records I, pp. 326–327.',
    'https://files.accessgenealogy.com/Massachusetts-Bay-volume-1.pdf#page=352',peddocks);
  add(bay,'1634-09-13','1642-04-19','Peddocks Island • Charlestown pasture','english',
    'The September 3 Old Style lease put this island under Charlestown for pasture. The National Park Service records early cattle grazing. A conditional assignment to Nantasket followed in 1641, and commissioners named its planters in 1642. The outline includes the island heads between Houghs Neck and Nantasket, with tidal bars shown as on the artwork.',
    'https://irma.nps.gov/DataStore/FileSource/Get/2288324?filename=BOHA_Peddocks+Island_CLI+Park+Report_2021rev.pdf',peddocks);
  add(bay,'1642-04-19',null,'Peddocks Island • Nantasket planting allotments','english',
    'On April 9 Old Style commissioners authorized Nantasket planters to plant on Peddocks and provided for later four-acre allotments. Compensation was due if the final division moved a planter. Fishing stages remained open for use and part of the island continued as common ground. The change reassigned the same island.',
    'https://upload.wikimedia.org/wikipedia/commons/1/15/Records_of_the_governor_and_company_of_the_Massachusetts_bay_in_New_England_-_Printed_by_order_of_the_legislature_%28IA_cu31924091024582%29.pdf',peddocks);
  add(bay,'1636-11','1675-11-09','Deer Island • Boston woodlot and tenant farm','english',
    'Boston’s November 1636 order regulated the townspeople’s cutting of wood across Deer Island. The town later leased the farm and in 1655 restricted cutting to supply the tenant. The shore below Pulling Point fixes the island’s local extent.',
    'https://www.nps.gov/boha/learn/historyculture/timbering.htm',deerIsland);
  add(bay,'1675-11-09','1677','Deer Island • colonial confinement and release','english',
    'Daniel Gookin dates the forced embarkation of Natick families to October 30 Old Style. The colony imprisoned Indigenous people on Deer and Long islands, where many died from exposure and hunger. In May 1676 the General Court authorized removal to the mainland. People left at different times. This island outline identifies where the colony exercised that power.',
    'https://historicipswich.net/wp-content/uploads/2021/12/894f4-gookin-praying-indians-account.pdf',deerIsland);
  add(bay,'1677',null,'Deer Island • Boston after wartime confinement','english',
    'By 1677 the wartime confinement had ended. Boston continued to administer Deer Island. The island remained significant to the descendants of the Indigenous families imprisoned there in 1675–76.',
    'https://www.nps.gov/places/deer-island.htm',deerIsland);
  add(bay,'1639',null,'Long Island • Boston planting lots','english',
    'Boston’s records locate tenant planting lots on this island by 1639, following the 1634 grant. Farm fields, orchards and pastures are documented through the end of the century. Colonial officials also confined Indigenous families here during the war of 1675–76. The shoreline limits the area of Boston’s administration. Individual leases cannot be separated on this sheet.',
    islandFarms,longHarborIsland);
  add(bay,'1649-04',null,'Spectacle Island • Boston school-rent lots','english',
    'Boston townspeople had cleared land here by 1640. In April 1649 fifteen holders undertook to pay the town sixpence per acre annually for the school or forfeit their lots. The outline follows the two drumlins and their narrow connecting bar. The lot boundaries and the original tidal shoreline remain approximate.',
    'https://upload.wikimedia.org/wikipedia/commons/a/a9/Catalogue_of_the_Boston_Public_Latin_School%2C_established_in_1635_-_with_an_historical_sketch_%28IA_catalogueofbosto00bostrich%29.pdf',
    spectacleIsland);
  add(bay,'1639','1648-05-23','Thompson Island • Dorchester school rents','english',
    'David Thompson established a trading post on the island in 1626. In 1639 Dorchester voted to use the island rent for a school. The outline shows the town-administered island beside the mouth of the Neponset. The precise limits of the earlier post are unknown.',
    'https://ldsgenealogy.com/MA/books/History-of-the-town-of-Dorchester-Massachusetts-part-28.htm',thompsonIsland);
  add(bay,'1648-05-23',null,'Thompson Island • court award to John Thompson','english',
    'The deputies’ record dated May 13 Old Style awarded the island to John Thompson and his heirs under Massachusetts law. It cites his father David’s occupation around 1626 and the delay during John’s minority. Dorchester’s earlier grant and school revenues ended. The court characterized the land as vacant, a colonial characterization that does not establish absence of Indigenous inhabitants or extinguishment of their claims. Massachusetts Bay Records III, pp. 129–130.',
    'https://files.accessgenealogy.com/Massachusetts-Bay-volume-3.pdf#page=145',thompsonIsland);
  add(bay,'1635-09-28',null,'Hingham • Town Street and Broad Cove lots','english',
    'The house lots drawn September 18 Old Style lay along Town Street and extended toward Broad Cove Lane. The town’s harbor history and early lot map place this occupied strip at the head of the inner harbor. The polygon approximates that strip on the artwork.',
    'https://www.hingham-ma.gov/839/History-of-Hingham-Harbor',
    [[5899,3647],[5905,3638],[5929,3640],[5935,3649],[5922,3659],[5904,3657]]);
  add(bay,'1633',null,'Dorchester • Allen’s Plain and Savin Hill','english',
    'The original village ran from the first meetinghouse on Allen’s Plain toward Savin Hill. The survey documents estates on the hill by 1633. The ribbon approximates the early house corridor and ends at the illustrated shore.',
    'https://www.cityofboston.gov/Images_Documents/Guide%20to%20the%20Town%20of%20Dorchester%20records_tcm3-30011.pdf',
    [[5562,3545],[5577,3543],[5594,3550],[5604,3564],[5594,3574],[5577,3569],[5565,3559]]);
  add(bay,'1632',null,'Roxbury • meetinghouse village and Fort Hill','english',
    'The survey locates the early meetinghouse at Eliot Square, the defensive site at Fort Hill and nearby houses above Boston Neck. The polygon represents the occupied ridge around the meetinghouse and fort. The later farms and outlying town lands extend beyond it.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/bos.pdf',
    [[5516,3495],[5531,3493],[5542,3502],[5544,3515],[5530,3526],[5515,3519]]);
  add(bay,'1633','1643-03-17','Scituate • palisaded Kent Street settlement','english',
    'The state survey records nine palisaded houses along Kent Street at the harbor in 1633. The outline follows the settled road behind First Cliff, near the rise at Meeting House Lane. The March 1643 court survey supplies the larger jurisdiction.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/sci.pdf',
    [[6219,3792],[6225,3788],[6229,3796],[6228,3806],[6223,3814],[6219,3812]]);
  add(bay,'1636',null,'Weymouth • North Weymouth settlement','english',
    'The state survey locates the early settlement around North and Sea streets at the head of the harbor between the Fore and Back rivers. The 1630s town incorporated a much larger area. This schematic polygon represents the northern settlement core.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/wey.pdf',
    [[5823,3676],[5834,3675],[5848,3682],[5858,3694],[5849,3703],[5831,3699],[5825,3691]]);
  // Generalized deed extents use the river frontage and approximate inland
  // distances on the artwork. Dashes signal the limits of that reconstruction.
  add(bay,'1653-09',null,'Nonotuck west-bank deed • Northampton','deed-extent',
    'Seven Nonotuck signatories conveyed land from Saukwonk below the Manhan to Masquomp near Capawonk, approximately nine miles west from the river. The outer line and brook mouths are schematic. Pynchon owed sixteen acres of plowed land on the east bank and the deed allowed another spring of planting on the west. The extent depicts the deed and its reservations.',
    'https://historicnorthampton.org/topic/native-histories/nonotuck-to-northampton-recovering-indigenous-stories/',
    [[2672,3370],[2990,3378],[2990,3420],[3010,3458],[2990,3480],[2974,3520],[2956,3554],[2965,3595],[2647,3591]]);
  add(bay,'1659-01-04',null,'Nolwotogg east-bank deed • Hadley','deed-extent',
    'On December 25, 1658 Old Style Chickwallop, Umpanchala and Quonquont conveyed interests to John Pynchon between Fort River and Mohawk Brook, from the Connecticut east about nine to ten miles. The mouths and back line are generalized on the artwork. The signatories retained the cornfield south of Wunnaquickset, land by the swamp and rights to fish, hunt, trap, camp and take firewood.',
    'https://www.digitalamherst.org/exhibits/show/before1759/indiandeeds',
    [[3011,3180],[3335,3175],[3340,3432],[3001,3420],[2989,3380],[2993,3340],[3000,3308],[3013,3280],[3004,3240]]);
  add(bay,'1660-07-20',null,'Cappowoungonuck to Mincomonk deed • Hatfield','deed-extent',
    'On July 10 Old Style Umpanchala conveyed west-bank land to Pynchon with Etowomq’s approval, above Northampton from the Mill River vicinity to Mincomonk, running nine miles west. The marked trees and exact northern river point are unresolved. The schematic deed extent includes reserved planting land and continued hunting, fishing, camping and wood gathering.',
    'https://www.emergingamerica.org/media/source-deed-hadley-1660.pdf',
    [[2681,3177],[2999,3190],[3001,3240],[3010,3280],[2993,3320],[2987,3359],[2990,3378],[2672,3370]]);
  add(bay,'1665',null,'Dedham proprietors’ initial grant • Deerfield','deed-extent',
    'Massachusetts allotted 8,000 acres to the Dedham proprietors and Joshua Fisher surveyed the first tract in the mid-1660s. This schematic footprint locates that original allotment at the Deerfield River floodplain and uses the recorded acreage for scale. Chauk and other Pocumtuck landholders signed separate deeds from 1667. Chauk retained hunting, fishing and gathering. The outline leaves later additions and individual reserves unresolved.',
    source.reoccupation,
    [[2868,2915],[3023,2912],[3044,2966],[3034,3015],[2959,3030],[2872,3010]]);
  add(bay,'1670-04-24',null,'Westfield • surveyed Woronoco township','english',
    'The Springfield committee’s return of April 14 Old Style lays out a five-mile northern line between East and West mountains, a nine-mile south-southwest course and a four-mile southern line. The outline estimates the ridge and the lost tree monuments using the Woronoco valley as the anchor. Alquat’s 1669 conveyance and the subsequent reserved-meadow agreement cover particular land and rights within this jurisdiction.',
    'https://upload.wikimedia.org/wikipedia/commons/6/60/Books_from_the_Library_of_Congress_%28IA_westfieldjubilee00westm%29.pdf',
    [[2494,3749],[2674,3749],[2550,4048],[2406,4048],[2447,3886]]);
  const sudburyHistory = 'https://www.jch.com/sudbury/HudsonSudbury1889.html';
  const waylandAtlas = 'https://www.wayland.ma.us/DocumentCenter/View/15205/Historic-Settlement-Atlas-Wayland-375th-Anniversary-Maps#page=4';
  // Plate 4 shows the separate colonial grants around the Sudbury River,
  // Heard Pond, Dudley Pond and Lake Cochituate. Its dashed town line is modern.
  const jennisonFarm = [[5147,3480],[5160,3483],[5152,3505],[5139,3524],
    [5124,3518],[5128,3509],[5131,3506],[5130,3501],[5137,3494],[5142,3488],[5143,3483]];
  const dunsterFarm = [[5106,3469],[5147,3480],[5143,3483],[5142,3488],
    [5137,3494],[5130,3501],[5131,3506],[5128,3509],[5124,3518],[5116,3517],
    [5108,3521],[5101,3528],[5098,3534],[5093,3534],[5086,3523],[5080,3488],
    [5086,3481],[5091,3481],[5092,3477],[5098,3477],[5101,3475],[5105,3476]];
  const gloverFarm = [[5055,3456],[5106,3469],[5105,3476],[5101,3475],
    [5098,3477],[5092,3477],[5091,3481],[5086,3481],[5080,3488],[5074,3495],
    [5076,3498],[5075,3505],[5081,3510],[5081,3514],[5077,3518],[5075,3523],
    [5071,3524],[5069,3519],[5067,3515],[5063,3519],[5060,3517],[5056,3508],
    [5054,3499],[5056,3491],[5054,3482],[5055,3477],[5059,3473],[5064,3476],
    [5065,3472],[5069,3468],[5067,3467],[5065,3470],[5061,3471],[5058,3467]];
  add(bay,'1638','1657-04-18','Cochituate • Jennison grant','deed-extent',
    'The General Court granted Captain William Jennison 200 acres for service in the Pequot War. Wayland’s settlement atlas locates the tract east of the Pond Farm, between a brook and the old Watertown side. The drawn perimeter is approximate. The grant alone gives no date for occupation.',
    waylandAtlas,jennisonFarm);
  add(bay,'1657-04-18',null,'Cochituate • Rice family holdings on the Jennison tract','english',
    'Edmund Rice purchased Jennison’s tract on April 8 Old Style. The farm formed the eastern part of a group of holdings worked by Rice’s family. Cochituate out-dwellers participated in Sudbury’s town obligations before formal annexation in 1723. The map follows the historical grant outline near the Watertown side. Occupation during wartime evacuations is uncertain.',
    sudburyHistory,jennisonFarm);
  add(bay,'1642-09-23',null,'Cochituate • occupied Dunster Pond Farm','english',
    'Rice’s six-year farm lease dated September 13 Old Style required an increasing annual rent in grain. A later lease and sale kept the farm under English management. The estate lay between Cochituate Pond and the Jennison tract. Sources disagree on the nominal grant acreage and the year of Rice’s subsequent purchase. The outline locates the farm using the settlement atlas. It represents management of fields and woods.',
    'https://tile.loc.gov/storage-services/public/gdcmassbookdig/historyofframing00barry/historyofframing00barry_bw.pdf',dunsterFarm);
  add(bay,'1640-10-17','1647-10-09','Cochituate • Glover court grant','deed-extent',
    'On October 7 Old Style the General Court ordered a 600-acre allowance laid out outside Sudbury’s southern addition, between the town bounds and the Cochituate watercourse. The later farm survey returned a larger acreage. The atlas locates the eventual farm between the Sudbury River, brook and ponds.',
    waylandAtlas,gloverFarm);
  add(bay,'1647-10-09','1657-10-09','Cochituate • John Glover farm under lease','english',
    'The surviving lease gave Edmund Rice the farm from September 29, 1647 through September 29, 1657 Old Style. It specifies the Sudbury line, Cochituate Brook, two ponds, fields, fences and the river. Rice was required to maintain fencing and build. These terms locate an operating farm and distinguish it from the earlier grant.',
    'https://www.colonialsociety.org/node/1203',gloverFarm);
  add(bay,'1657-10-09','1697','Cochituate • Glover and Appleton estate','english',
    'Rice’s documented lease expired. The estate passed through John Glover and Priscilla Appleton, his sister, and was subsequently known as the Appleton Farm. Occupancy by particular tenants between the lease and the next recorded sale is uncertain.',
    sudburyHistory,gloverFarm);
  add(bay,'1697',null,'Cochituate • division of Appleton Farm','english',
    'John Appleton and his wife sold the estate, estimated at 960 acres, to Thomas Brown, Thomas Drury and Caleb Johnson of Sudbury. Subsequent divisions put holdings on both sides of the later Framingham town line. The outline shows the estate acquired jointly. Its internal allotment lines remain unresolved.',
    sudburyHistory,gloverFarm);
  const pelhamFarm = [[5064,3414],[5070,3414],[5075,3412],[5079,3415],
    [5085,3413],[5088,3410],[5092,3410],[5095,3407],[5098,3415],[5101,3420],
    [5098,3428],[5100,3434],[5102,3440],[5096,3439],[5092,3444],[5088,3443],
    [5086,3439],[5088,3436],[5083,3432],[5085,3429],[5084,3425],[5080,3420],
    [5076,3419],[5073,3422],[5073,3428],[5066,3423]];
  add(bay,'1639',null,'Sudbury • Pelham and Walgrave island grant','deed-extent',
    'Herbert Pelham and William Walgrave received the farm between the Great River, the pond later called Heard Pond and the surrounding marshes. The Wayland atlas reconstructs a 400-acre grant. Pelham himself lived in Cambridge. This event records the private grant within the broader Sudbury landscape.',
    waylandAtlas,pelhamFarm);
  add(bay,'1668','1673','Pelham’s Island • leased farm at Heard Pond','english',
    'Thomas Eames leased and lived on the Pelham Farm. Sudbury assessed a contribution to the minister during his tenancy. He took another lease at Mount Wayte in 1669. The outline follows the Wayland atlas grant as an operating estate. Later tenants are uncertain. Hudson identifies the farm in his accounts of Eames and the Pelham grant.',
    sudburyHistory,pelhamFarm);
  add(bay,'1673',null,'Pelham’s Island • Edward Pelham’s estate','english',
    'Herbert Pelham died in 1673. His will left the Sudbury lands to his son Edward. Hudson traces the island to a Pelham family sale in 1711. The approximate farm perimeter follows the earlier grant. Family ownership does not establish which fields were worked during wartime.',
    sudburyHistory,pelhamFarm);
  const riceEnd = [[5071,3524],[5075,3523],[5078,3519],[5081,3515],
    [5083,3510],[5086,3522],[5093,3534],[5083,3527],[5077,3540],[5074,3541],
    [5071,3539],[5069,3541],[5063,3543],[5061,3542],[5060,3536],[5063,3532],[5070,3528]];
  add(bay,'1652','1662','Cochituate Brook • Rice grant','deed-extent',
    'The General Court granted land to Edmund Rice near Cochituate Brook. Wayland’s grant atlas locates Rice’s tract south of the Glover farm at the pond and brook. Framingham histories also distinguish another grant and later property called New Trouble. The outline identifies only the district shown on the atlas.',
    waylandAtlas,riceEnd);
  add(bay,'1662',null,'Cochituate Brook • Rice and Bent farm district','english',
    'Henry Rice held and settled the tract near the brook. In 1662 he sold John Bent land at the ford west of the old Connecticut Path, where Bent built his house. The two farms give evidence of settled and divided land. The exact boundary between them is unresolved. The 1670s war temporarily displaced outlying settlers. Bent subsequently acquired additional land and served in Framingham town government.',
    'https://biographies.framinghamhistory.org/category/17century/',riceEnd);
  add(bay,'1673-03-20',null,'Cochituate Brook • Indigenous deed to Henry Rice','deed-extent',
    'A deed dated March 10, 1672/73 Old Style confirmed an interest in land south of Cochituate Brook to Henry Rice. The English farms predated this transaction. The identity of each grantor and the extent common to the deed and the earlier court grant require the original instrument.',
    'https://archive.org/details/historyofframing00temp',riceEnd);
  // Fit the historical grant diagram to the Sudbury River corridor, the
  // Assabet valley, and the old road below Wayland. Corners are approximate.
  const sudburyOriginal = [[4975,3180],[5146,3237],[5160,3421],
    [5099,3417],[4975,3440]];
  const sudburySouth = [[4975,3440],[5099,3417],[5160,3421],
    [5170,3460],[5033,3471],[4975,3470]];
  const sudburyWest = [[4908,3157],[4975,3180],[4975,3470],[4908,3470]];
  add(bay,'1638-09-16','1639-09-14','Sudbury • first plantation bounds','english',
    'The September 6 Old Style court session authorized the plantation and appointed men to set out its bounds. The outline reconstructs the first grant between Concord, Watertown’s western country and the ridge near Nobscot. The occupied early house lots clustered east of the Sudbury River.',
    sudburyHistory,sudburyOriginal);
  add(bay,'1639-09-14',null,'Sudbury • original township','english',
    'The September 4 Old Style court session named Sudbury and authorized division of land. The outline approximates the original grant in the historical reconstruction. Later additions to the south and west have separate records.',
    sudburyHistory,sudburyOriginal);
  add(bay,'1640-05-23',null,'Sudbury • southern enlargement','deed-extent',
    'The General Court allowed an additional southerly mile after a survey found a deficiency, subject to earlier grants and room for another plantation. The outline follows the Sudbury Historical Society’s grant diagram approximately. Separately granted parcels remain unresolved.',
    'https://jch.com/sudbury/Grants.html',sudburySouth);
  add(bay,'1649','1651-12-07','Sudbury • two-mile western grant','deed-extent',
    'The General Court granted two miles west of Sudbury, subject to William Browne’s prior farm. This is the claimed extension shown in the historical grant diagram. The location of the prior farm’s precise corners is unresolved.',
    sudburyHistory,sudburyWest);
  add(bay,'1651-12-07',null,'Sudbury • western tract under town administration','english',
    'The November 27 Old Style town meeting levied a rate to pay for laying out the two-mile western grant and agreed to an allocation rule. The outline represents the district where the town acted. The lot division and occupation developed over time, and Indigenous proprietors signed a separate instrument in 1684.',
    sudburyHistory,sudburyWest);
  add(bay,'1684-10-25',null,'Sudbury • Indigenous deed for the western tract','deed-extent',
    'An instrument dated July 11 Old Style was acknowledged on October 15, with some other signatures and acknowledgments recorded separately. Named Indigenous proprietors included Jehojakim, John Magnus, Mary Nepamun, Dorothy Wexneto and members of the Speen family. The deed confirms title claimed by the English occupants and applies to the same approximate two-mile district.',
    sudburyHistory,sudburyWest);
  const readingCore = [[5598,3068],[5607,3061],[5615,3065],
    [5623,3076],[5611,3083],[5599,3077]];
  const readingHistory = 'https://wakefieldhistory.org/2016/12/13/history-of-wakefields-old-burying-ground/';
  add(bay,'1639','1644-06-20','Lynn Village • Lake Quannapowitt settlement','english',
    'The first English homes of Lynn Village clustered on the south shore of the Great Pond, present Lake Quannapowitt. The polygon approximates the village near the later meetinghouse and burial ground. The broader plantation and Indigenous use of the area had distinct extents.',
    readingHistory,readingCore);
  add(bay,'1644-06-20',null,'Reading • first town center at Lake Quannapowitt','english',
    'The June 10 Old Style town establishment renamed Lynn Village Reading. The outline retains the documented south-shore core in present Wakefield. It does not represent the larger original town, which also included later Reading and North Reading.',
    'https://www.readingma.gov/DocumentCenter/View/19106/Reading-Arts-and-Culture-Action-Plan-2025-PDF',readingCore);

  // William E. Eaton’s 1647 and 1651 plans (the scans are upside down).
  // The original Reading grant, Woburn, the north-bank addition and Lynn
  // meet along these traces. Pond names on the plan have since changed.
  const ancientReading = 'https://archive.org/details/historicalsketch01eato/page/n';
  const lewisLynn = 'https://tile.loc.gov/storage-services/public/gdcmassbookdig/historyoflynness00lewi/historyoflynness00lewi_bw.pdf#page=';
  const readingSurvey = 'https://docs.fonat.org/propertyrecords/Old%20Maps/Boundary%20Lines%201906.pdf#page=22';
  const readingWoburn = [[5541,3081],[5515,3028],[5497,2973],[5502,2970],[5498,2965]];
  const ipswichHead = [[5508,2959],[5524,2941],[5545,2940],[5554,2929],[5570,2918],[5589,2913],[5599,2914]];
  const ipswichBend = [[5607,2913],[5617,2904],[5635,2908],[5658,2915],[5670,2913],[5684,2920],[5692,2921]];
  const threeCounties = [5645,3119];
  const readingLynn = [[5662,2962],[5647,2994],[5656,3029],[5676,3033],[5703,3035],[5697,3056],
    [5703,3064],[5715,3085],[5691,3099],[5660,3112],threeCounties];
  const greatPondLine = [[5620,3089],[5605,3069],[5604,3032]];
  const readingSouth = [[5609,3112],[5614,3081],[5574,3076]];
  const readingFourMiles = [...readingWoburn,...ipswichHead,...greatPondLine.slice().reverse(),threeCounties,...readingSouth];
  const readingEastern = [ipswichHead.at(-1),...ipswichBend,...readingLynn,...greatPondLine];
  const readingNorth = [[5504,2902],andoverBounds[25],andoverBounds[24],andoverBounds[23],
    [5620,2854],[5635,2883],[5658,2875],[5697,2909]];
  const readingAddition = [readingWoburn.at(-1),...readingNorth,...ipswichBend.slice().reverse(),...ipswichHead.slice().reverse()];
  const readingOldTown = [...readingWoburn,...readingNorth,ipswichBend.at(-1),...readingLynn,...readingSouth];
  const lynnCoast = [[5736,3031],[5837,3051],[5896,3084],[5947,3112],[5938,3125],[5942,3135],
    [5936,3144],[5940,3153],[5926,3176],[5914,3165],[5905,3168],[5899,3156],[5887,3156],
    [5883,3150],[5876,3156],[5860,3170],[5854,3184],[5849,3219],[5847,3184],[5840,3172],
    [5831,3175],[5835,3184],[5817,3179],[5807,3192],[5801,3206],[5791,3197],[5774,3191],
    [5788,3184],[5771,3177],[5756,3175],[5747,3169],[5732,3165],[5706,3165]];
  const lynnMainland = [ipswichBend.at(-1),...lynnCoast,...readingLynn.slice().reverse()];
  add(bay,'1635-05-16',null,'Humphrey’s Pond • John Humfry’s farm and island','claim',
    'Massachusetts granted John Humfry 500 acres, a pond and an island of about two acres northwest of Saugus. The upland had to lie five miles from existing towns. Saugus and Salem retained storage rights on the island. The point marks the Suntaug Lake vicinity where the later town line crossed the island. The farm perimeter remains uncertain. Massachusetts Bay Records I, p. 147, May 6 Old Style.',shawshinCourt+'1.pdf#page=173',[5736,3031]);
  add(bay,'1639-03-23','1640-06-14','Lynn • six miles inland and the Salem line','claim',
    'The General Court allowed Lynn six miles inland. The Salem line ran from the sea by the Marblehead road to the end of Long Pond, the island in Humphrey’s Pond and the Six Men’s Bounds. The point marks the pond district. The western length was measured separately. Massachusetts Bay Records I, pp. 253–254, March 13, 1638/39 Old Style.',shawshinCourt+'1.pdf#page=279',[5736,3031]);
  add(bay,'1640-06-14','1653','Lynn • township before the Reading line','english',
    'Hathorne and Tomlyn reported the six-mile limit from the meetinghouse to the Great Pond, swamp and Ipswich River. The land included the eastern part of later Reading. Lynn had already allotted farmland and retained woodland in common. The ring approximates the town district using the 1639 pond line, later Bride’s Brook line and the illustrated coast. The Nahants have separate records. Eaton, Historical Sketch, pp. 4–5 and 1651 plan, June 4 Old Style. Lewis and Newhall, pp. 169–172.',ancientReading+'28/mode/2up',[...ipswichHead.slice(-1),...ipswichBend,...lynnCoast,threeCounties,...greatPondLine]);
  add(bay,'1653',null,'Lynn • mainland after the Reading agreement','english',
    'Lynn kept the district east of the Great Swamp and Saugus River. Earlier Lynn allottees retained property west of the line. The ring follows the Ipswich, Suntaug Lake, the Brown’s Pond side and the sea, returning by the Rumney marshes. It includes managed commons. The coastal corners, marshes and old marked trees are approximate. Lewis and Newhall, pp. 52, 234, 252, 257, give the March 17 agreement and later boundary walks. The March year convention is uncertain.',lewisLynn+'256',lynnMainland);
  add(bay,'1639-09-19','1644-06-08','Lynn Village • conditional four-mile plantation','claim',
    'The General Court granted Lynn petitioners a four-mile-square inland plantation with two years to make progress in planting. Migrants generally had to relinquish one holding within two years of removal. Eaton’s 1651 plan places this grant west of the earlier Lynn limit and by Smith Pond. The irregular outline uses later lines and makes no claim to cadastral accuracy. Massachusetts Bay Records I, p. 272, September 9 Old Style.',shawshinCourt+'1.pdf#page=298',readingFourMiles);
  add(bay,'1644-06-08','1652','Reading • partition with Woburn','claim',
    'George Cooke and John Oliver’s agreement started at a bend of the brook in Parly Meadow. The line reached the Charlestown head line and ran north by west by compass. The approximate four-mile district follows Eaton’s later plan from the Ipswich tributaries to Reading Pond and Smith Pond. The names on the plan correspond to Quannapowitt and Crystal Lake. Town Boundary Survey, statute of May 29 Old Style. Eaton, pp. 47–48.',readingSurvey,readingFourMiles);
  add(bay,'1647','1653','Reading • first recorded general division','english',
    'Reading divided land among its early settlers. The outline identifies the principal east-shore group from the Great Pond toward the outlet of Smith Pond. Eaton places the Smith, Batchellor and adjoining holdings near the common and Mill River. The plan reconstructs ownership from later deeds and wills. It cannot date every house, fix the lot sidelines or locate all of the division. Eaton, 1647 plan and pp. 19–24.',ancientReading+'62/mode/2up',[[5608,3043],[5618,3044],[5623,3064],[5631,3071],[5629,3087],[5621,3090],[5612,3072]]);
  add(bay,'1652','1660','Reading • second division on the Woburn side','english',
    'The town laid out lots on the Woburn side, including twenty acres each for Nicholas Browne and Richard Walker. The ring shows the approximately bounded original inland grant under Reading’s administration. Most of these grounds were outside the early residential cluster. The eastern edge follows Eaton’s reconstruction of the earlier Lynn line. Eaton, p. 30 and Map of Old Reading, 1651.',ancientReading+'86/mode/2up',readingFourMiles);
  add(bay,'1653','1660','Reading • eastern district by the Saugus River','english',
    'Reading and Lynn set a line from Tobacco Hill past the Great Swamp to the Saugus River, allowing prior Lynn proprietors to keep their holdings. The outline locates this eastern part of the settlement between the pond line and the river toward Three County Bounds. The sawmill crossing and marsh edge are generalized. Eaton, pp. 5, 37–38 and 1651 map. Lewis and Newhall, p. 234.',ancientReading+'32/mode/2up',readingEastern);
  add(bay,'1651-10-24','1658','Reading • two-mile addition at the Ipswich River','claim',
    'Massachusetts granted Reading an addition of about two miles between Bellingham’s farm, the river and the earlier grant. All preceding grants stood. The outline locates the broader northern district from Eaton’s map. The Andover edge was disputed. The seven-course return of 1666 concerns the Bellingham side. Massachusetts Bay Records IV part 1, p. 66, October 14 Old Style.',courtPartOne+'66/mode/2up',readingAddition);
  add(bay,'1658','1660','Reading • meadow division and Andover dispute','claim',
    'Reading apportioned meadows in three rows across the addition and continued through the older district. Andover complained of trees marked a mile or more beyond the proper line. The ring uses the later district containing Martin’s and Swan ponds. The disputed excess and individual lots are untraced. Eaton, pp. 32, 38, 50, Massachusetts Archives 112, p. 99.',ancientReading+'90/mode/2up',readingAddition);
  add(bay,'1660',null,'Reading • district after the Andover agreement','english',
    'Reading settled lines with Andover, Woburn, Charlestown and Lynn. The northern reach includes Martin’s and Swan ponds beyond the Ipswich. The original Reading settlement lay mostly near Quannapowitt. The perimeter generalizes the Great Swamp, Bellingham’s farm and the southern boundary before Greenwood was added. It shows administered land including meadows and woods. Eaton, pp. 37–38, 50–52 and 1651 plan.',ancientReading+'102/mode/2up',readingOldTown);
  add(bay,'1666-06-02',null,'Reading • Hutchinson’s eastern survey return','claim',
    'Massachusetts approved Elisha Hutchinson’s seven-course return for the two-mile addition, protecting prior grants. The 600-rod north course reached a rocky hill. Other calls followed Andover, Bellingham, Thomas Fuller and Salem back to the Ipswich. The point marks the vicinity of Swan Pond. The original trees and western pine cannot be located precisely enough to trace this subset. Massachusetts Bay Records IV part 2, p. 303, May 23 Old Style.', 'https://archive.org/details/recordsofgoverno42mass/page/303/mode/2up',[5652,2871]);
  add(bay,'1686-09-14',null,'Lynn and Reading • joint deed including the two Nahants','deed-extent',
    'David Kunkshamooshaw, Abigail, Cicely (Su George), James Quonopohit and Mary asserted title as Wenepowweekin’s kin despite earlier English claims. They acknowledged £16 and confirmed interests to trustees for Lynn and Reading. The deed follows the neighboring town lines, Bride’s Brook and the sea and expressly includes both Nahants. The mainland perimeter is approximate. The peninsulas are shown separately in Territories. Essex Deeds 18, p. 150, September 4 Old Style. Lewis and Newhall, pp. 51–54.',lewisLynn+'63',[...readingWoburn,...readingNorth,ipswichBend.at(-1),...lynnCoast,threeCounties,...readingSouth]);

  // Woburn shares Reading’s old western edge and the Shawsheen line
  // with Billerica. Leave the previously drawn Waterfield lots intact.
  const frothingham = 'https://tile.loc.gov/storage-services/public/gdcmassbookdig/historyofcharles01frot/historyofcharles01frot.pdf#page=';
  const woburnReport = 'https://www.pelhamnhhistory.org/library/pdffiles/neighbors/histories/woburn_johnson.pdf#page=';
  const woburnCenter = [5477,3132];
  const nodDistrict = [5480,2870];
  const eightMileNorth = [5354,3168];
  const woburnCambridge = [shawshin[9],eightMileNorth,[5396,3202],waterfield[13]];
  const woburnTown = [...readingWoburn.slice().reverse(),...waterfield.slice(0,6).reverse(),
    waterfield[14],...woburnCambridge.slice().reverse(),shawshin[8],shawshin[7],readingNorth[1],readingNorth[0]];
  add(bay,'1640-05-23','1640-10-17','Charlestown • two-mile head-line grant','claim',
    'The Massachusetts General Court granted Charlestown two miles at its head line, excluding Lynn Village, with building required within two years. The point locates the later village rather than a surveyed corner. The October grant included this award. Massachusetts Bay Records I, p. 290, May 13 Old Style.',shawshinCourt+'1.pdf#page=316',woburnCenter);
  add(bay,'1640-10-17','1642-10-07','Charlestown Village • four-mile grant and Coytemore share','claim',
    'The General Court allowed four miles square inclusive of the May award. Thomas Coytemore was to receive 500 acres. The order respected Cambridge, kept a mile clear of the Shawsheen and held the great swamp and pond in common. A June 1641 order named Cooke, Holliocke and Oliver to lay it out. The point marks the later Woburn center. Original corners and the Coytemore parcel are unresolved. Massachusetts Bay Records I, pp. 306, 329, October 7 Old Style.',shawshinCourt+'1.pdf#page=332',woburnCenter);
  add(bay,'1640-11-27','1650-12-26','Charlestown Village • proposed 3,000-acre reserve','claim',
    'A Charlestown committee set aside 3,000 acres at the head of the grant between Cambridge and Lynn. It proposed a division by the ponds, Cradock farm and Lynn Village. The arrangement lacked final assent. The 1650 agreement fixed the exchange toward the Reading side. Frothingham, History of Charlestown, pp. 105–106, November 17 Old Style.',frothingham+'123');
  add(bay,'1642',null,'Land of Nod • original Charlestown shares','claim',
    'Charlestown records assign prospective interests in the northern tract to twelve individuals including Robert Sedgwick, Zachariah Symmes, Thomas Allen, Richard Russell and Francis Willoughby. Some shares were returned. The division into lots came in 1718. The point locates the later Nod district near the Ipswich headwaters. The recorded shares and 3,000-acre exchange do not total alike. Frothingham, pp. 111–112.',frothingham+'130',nodDistrict);
  add(bay,'1650-12-26',null,'Woburn • township after the Charlestown exchange','english',
    'The signed December 16 Old Style settlement joined the Cambridge line near Nowell’s lot, the Symmes and Converse farms and 500 acres of commons. Charlestown received 3,000 acres at the northern end next to Reading. Woburn kept local jurisdiction there. The outline joins the earlier Waterfield lots to the Shawsheen setback and Parly Meadow side, using the later Reading and Andover agreements to approximate the north. It includes woods and commons. Sewall, pp. 28–30. Frothingham, pp. 111–112. Eaton, 1651 plan and pp. 37–38.',woburnReport+'37',woburnTown);
  add(bay,'1652',null,'Land of Nod • Norton’s interest','claim',
    'Charlestown granted Captain Francis Norton 500 acres in Nod while retaining a proprietary interest. Francis Willoughby later acquired the Norton and John Allen shares. The undivided interest cannot be located within the tract. Frothingham, p. 112.',frothingham+'130',nodDistrict);
  add(bay,'1683-05-11',null,'Nena Saawaattawattocks • Hammond to Hull','claim',
    'Lawrence Hammond sold John Hull 1,150 acres of rights in Nod derived from Francis Willoughby. Charlestown disputed the proprietary chain. A later inquiry also records a competing deed from Sam Johnson, Tahattawon’s grandson, to five Andover men. The date and extent of that separate deed are unresolved. The point represents the northern district. Frothingham, p. 112, May 1 Old Style.',frothingham+'130',nodDistrict);

  // MacLean’s plan of ancient Cambridge in the Nelson Farm report,
  // fig. 15. Retain the old Eight Mile Line until the 1683 division.
  const nelsonFarm = 'https://npshistory.com/publications/mima/results_of_research_conducted_on_the_thomas_nelson_farm_site.pdf#page=';
  const lexingtonHistory = 'https://tile.loc.gov/storage-services/public/gdcmassbookdig/historyoftownofl00hudsa/historyoftownofl00hudsa_bw.pdf#page=';
  const cambridgeHistory = 'https://upload.wikimedia.org/wikipedia/commons/3/3f/History_of_Cambridge%2C_Massachusetts._1630-1877._With_a_genealogical_register_%28IA_cu31924028819568%29.pdf#page=';
  const vineBrook = [5339,3210];
  const eightMileSouth = [5267,3281];
  const farmLine = [...woburnCambridge.slice(1),waterfield[12],waterfield[11],[5374,3324],eightMileSouth];
  const concordJunction = [5155,3159+(5214-5155)*(3324-3159)/(5214-5076)];
  const westFarmLine = [concordJunction,shawshin[12],shawshin[11],shawshin[10],shawshin[9]];
  const remoteLots = [...westFarmLine,eightMileNorth,eightMileSouth];
  const cambridgeFarms = [...westFarmLine,...farmLine];
  add(bay,'1636-03-13','1645','Newtowne • Eight Mile Line at Cambridge Farms','claim',
    'Massachusetts extended Newtowne eight miles from its meetinghouse. This ring shows only the upper part of the grant, between Woburn and Watertown in the later Farms district. The diagonal passes near Granger’s Pond, the old burying ground and the Lexington town pound. The opposite limit uses the later parish line to locate this portion. Massachusetts Bay Records I, p. 166, March 3, 1635/36 Old Style. Hudson, p. 18, note 1. MacLean, Plan of Ancient Cambridge.',shawshinCourt+'1.pdf#page=192',farmLine);
  add(bay,'1637-01-12','1638-04-12','Vine Brook • Richard Harlakenden’s conditional farm','claim',
    'Newtowne granted Richard Harlakenden 600 acres of meadow and upland between Newtowne and Concord. It required early improvement and his arrival from England. The conditions were unmet. The point locates the later Lexington center on Vine Brook. Paige, History of Cambridge, pp. 40–41, January 2, 1636/37 Old Style.',cambridgeHistory+'72',vineBrook);
  add(bay,'1638-04-12',null,'Vine Brook • reassignment to Roger Harlakenden','claim',
    'The town reassigned the 600 acres to Roger Harlakenden in place of his former 500-acre grant south of the Charles. After his death his widow married Herbert Pelham. The farm became known as Pelham’s. The point marks its central district. Its full sidelines are uncertain. Paige, pp. 40–41, 119, April 2 Old Style.',cambridgeHistory+'73',vineBrook);
  add(bay,'1644-03-17','1683','Cambridge Farms • addition west to Concord','claim',
    'This is the western component of the March 7, 1643/44 Old Style Shawshin order. Cambridge received the land between its old line and Concord subject to prior grants and retention of its church and elders. The ring approximates the district between the Eight Mile Line, the Concord angle, Billerica and Watertown. Prior owners and common hay rights remained within it. Massachusetts Bay Records II, p. 62. Nelson Farm study, pp. 24–26 and fig. 15.',nelsonFarm+'32',remoteLots);
  add(bay,'1645','1691-12-25','Cambridge Farms • eastern farm district','english',
    'By 1645 smaller farms occupied much of the Eight Mile Grant in East Lexington. Landholders also worked hayfields and woodlots from Cambridge. This partial district runs from the old diagonal to the vicinity of the later dividing line near Whitmore’s house. The old routes through Vine Brook and Mill Brook help place the farms. The connecting edges are approximate. Nelson Farm study, pp. 24–26 and fig. 15. Worthen, Early Grants at The Farms, 1650.',nelsonFarm+'31',farmLine);
  add(bay,'1647',null,'Cambridge Farms • Gregory Stone’s first western grant','claim',
    'Cambridge allotted Gregory Stone 200 acres beyond the Eight Mile Line near the Concord road, mostly in the later Lincoln district. The point approximates Stone’s position on MacLean’s plan. The deed corners are unregistered. Nelson Farm study, pp. 24–25 and fig. 15.',nelsonFarm+'31',[5258,3244]);
  add(bay,'1652',null,'Cambridge Farms • Gregory Stone’s enlargement','claim',
    'Stone acquired 100 more acres next to his earlier 200-acre Cambridge award. The common location is shown because the boundary separating the two grants is uncertain. Nelson Farm study, pp. 24–25 and fig. 15.',nelsonFarm+'31',[5258,3244]);
  add(bay,'1665',null,'Cambridge Farms • house and land to David Stone','claim',
    'Gregory Stone conveyed a house and 28 acres to his son David within the western farm district. The point marks the parent holding, as the internal division is unclear. Nelson Farm study, pp. 24–25 and fig. 15.',nelsonFarm+'31',[5258,3244]);
  add(bay,'1683','1691-12-25','Cambridge Farms • Fiske’s western division','english',
    'David Fiske surveyed the remote land between Concord and the Eight Mile Line for Cambridge. Nine groups of lots about 80 rods wide were separated by roads parallel to the old diagonal. Some land had already been farmed. The ring shows the approximate district with earlier farms included. It does not place the internal roads or individual cow-common shares. Nelson Farm study, pp. 24–26 and fig. 15.',nelsonFarm+'32',remoteLots);
  add(bay,'1691-12-25',null,'Cambridge Farms • separate parish district','english',
    'On December 15 Old Style the General Court authorized separate ministry assessments and a collector. Other Cambridge taxes continued. The 1684 line ran northeast and southwest from a wet crossing near Francis Whitmore’s house. Its endpoints are approximate. This reunites the farm districts assigned on either side of the old Eight Mile Line. Lexington became independent only later. Hudson, History of Lexington, pp. 29–31. Worthen, Early Grants at The Farms.',lexingtonHistory+'64',cambridgeFarms);
  add(bay,'1693-11-07',null,'Pelham’s Farm • conveyances to Muzzey and Poulter','claim',
    'Edward Pelham conveyed 206 acres to Benjamin Muzzey and 212 to John Poulter from the former Harlakenden property. The point marks the parent tract in the Vine Brook district. Paige, p. 119, gives the October 28 Old Style deeds without a shared partition survey.',cambridgeHistory+'151',vineBrook);

  // Lower Merrimack, north bank. Danforth’s early farm surveys, compared
  // with the diagram in Hawk Valley Farm, fig. 5, and the Drawcutt plan
  // copied in Coburn, p. 97. The two farm groups flank Pawtucket land.
  const dracutHistory = 'https://www.pelhamnhhistory.org/library/pdffiles/neighbors/histories/dracut_coburn.pdf#page=';
  const varnumHistory = 'https://www.dracutlibrary.org/wp-content/uploads/2019/01/The-Varnums-of-Dracut-John-Marshall-Varnum.pdf#page=';
  const hawkValley = 'https://lowelllandtrust.org/wp-content/uploads/2016/11/Hawk-Valley-Farm-Final-Report-Fitzsimons.pdf#page=';
  const courtReturn = p => 'https://archive.org/details/recordsofgoverno42mass/page/'+p+'/mode/2up';
  const wicasseeBank = [5060,2728];
  const webbCorner = [5082,2705];
  const webbFarm = [wicasseeBank,webbCorner,[5135,2735],[5148,2736],[5149,2753],
    [5134,2757],[5113,2762],[5101,2760],[5093,2756],[5085,2739],[5080,2737],[5066,2739]];
  const dummerFarm = [wicasseeBank,webbCorner,[5079,2701],[5054,2683],[5025,2685],
    [5039,2694],[5044,2701],[5051,2716]];
  const mascup = [webbCorner,dummerFarm[2],[5075,2696],[5078,2678],[5086,2661],[5106,2653],
    [5134,2698],[5094,2712]];
  const clayPit = [5141,2743];
  const pawtucketNorth = [5175,2714];
  const martynLot = [webbFarm[2],webbFarm[3],webbFarm[4],[5160,2748],[5157,2732]];
  // Russell and Billerica share both the diagonal and the east baseline.
  // The 1667 plat, north toward lower left, shows the offset at the head.
  const beaverBend = [[5143,2667],[5145,2677],[5151,2680],[5159,2684]];
  const russellHead = [beaverBend.at(-1),[5193,2641],[5211,2635]];
  const russellFarm = [...russellHead,[5221,2739],[5213,2738],[5201,2728],[5190,2721],
    [5186,2714],[5184,2705],[5177,2692],[5169,2692]];
  const beaverFarm = [...beaverBend.slice(0,-1),...russellHead,[5209,2613],[5191,2619]];
  const navyYard = [5195,2704];
  add(bay,'1653-05-28',null,'Pawtucket • plantation north of the falls','claim',
    'The General Court approved the Indigenous plantation requested by John Eliot and directed Willard and Johnson to lay out both plantations at Pawtucket. The 1664 Martyn return confirms the neighboring Indigenous lands north of the Merrimack. Later Wamesit deeds identify 500 acres west of Beaver Brook. A 1702 plan marks the falls, but the original inland extent remains uncertain. The point represents the north bank. Massachusetts Bay Records IV part 1, pp. 136–137, May 18 Old Style. Coburn, pp. 69, 97.',courtPartOne+'136/mode/2up',pawtucketNorth);
  add(bay,'1659-06-07',null,'Massachusetts • conditional farm grants to Savage and associates','claim',
    'The General Court awarded 250 acres each to Thomas Savage, Peter Oliver, James Oliver, James Johnson, William Hudson, Jeremiah Houchin and John Evered, protecting sites suitable for future towns. Only four shares appear in the subsequent Nahamkege return. The other locations remain open. Massachusetts Bay Records IV part 1, p. 375, May 28 Old Style.',courtPartOne+'375/mode/2up');
  add(bay,'1659-06-17','1665-01-20','Nahamkege • four military farms on the Merrimack','claim',
    'Jonathan Danforth laid out 1,000 acres together for Peter and James Oliver, James Johnson and John Evered, also called Webb. The June 7 Old Style survey was accepted in November. The outline runs from the eastern channel of Wicassee across Scarlet Brook and back toward Clay Pit Brook. The inland bends use Coburn’s reconstruction. The individual shares are unlocated. Massachusetts Bay Records IV part 1, p. 399. Coburn, pp. 66–67.',courtPartOne+'399/mode/2up',webbFarm);
  add(bay,'1659-11-22',null,'Weekasoake Brook • Richard Dummer’s farm','claim',
    'Massachusetts accepted Danforth’s 800 acres for Richard Dummer with a 50-acre tolerance. Weekasoake Brook and the Merrimack bounded the west, the Oliver and Evered holdings the south. The envelope joins those farms to the later Mascuppet survey. The upstream limit is approximate and the island excluded. Massachusetts Bay Records IV part 1, p. 400, November 12 Old Style. Hawk Valley Farm, fig. 5.',courtPartOne+'400/mode/2up',dummerFarm);
  add(bay,'1650',null,'Saltonstall • original 3,000-acre entitlement','claim',
    'The General Court granted Robert Saltonstall land in right of Sir Richard Saltonstall’s £400 investment. In 1659 it approved 1,600 acres for Richard Russell against this award. No evidence locates all 3,000 acres in Dracut. Massachusetts Bay Records IV part 1, p. 398, reciting the original grant. Coburn, pp. 70–71.',courtPartOne+'398/mode/2up');
  add(bay,'1659-11-22','1687','Wajmesicke • Russell farm opposite Wamesit','claim',
    'Massachusetts approved 1,600 acres for Treasurer Richard Russell in partial satisfaction of Saltonstall’s grant. Russell bore the risk of competing Saltonstall claims. The outline follows the Merrimack, Beaver Brook and the Christian Hill to Marsh Hill line identified by Coburn. The 1667 Billerica return fixes the northern joins. A reported thirty acres west of the brook cannot be placed and is omitted. Massachusetts Bay Records IV part 1, p. 398, November 12 Old Style. Coburn, pp. 70–72.',courtPartOne+'398/mode/2up',russellFarm);
  add(bay,'1662-05',null,'Double Brook Meadow • Batter’s grant to Long Pond','claim',
    'Massachusetts accepted Jonathan Danforth’s May layout of 250 acres for Edmond Batter of Salem, capped at 260. The meadow followed Beaver Brook for 62 poles and ran by Alewife Brook to Long Pond. The line between the pond outlet and lower Double Brook is approximate. The brook identification remains uncertain. Massachusetts Bay Records IV part 2, p. 57. Coburn, p. 68.',courtReturn(57),[mascup[5],[5111,2646],[5122,2659],[5144,2670],[5145,2677],[5127,2669]]);
  add(bay,'1663-06-16',null,'Mascuppet Pond • Billerica’s 800-acre survey','claim',
    'Massachusetts accepted Danforth, Johnson and Addams’s layout north of the Merrimack adjoining Dummer’s and Webb’s farms. The ring follows Mascuppet (Tyngs Pond), the south end of Long Pond near Batter’s farm and the spruce swamp tract. Tray Table Rock, the easterly corner and the short offsets between the earlier farms are approximate. Massachusetts Bay Records IV part 2, pp. 79–80, June 6 Old Style. Hazen, pp. 48–49. Coburn, pp. 67–68. Compare Danforth’s Shatswell–Varnum plan.',courtReturn(79),mascup);
  add(bay,'1663-10-31','1664-05-28','Patucket • initial Martyn award','claim',
    'Massachusetts granted John Martyn 100 acres of upland beside John Evered’s land. The point marks the later farm near Clay Pit Brook. Massachusetts Bay Records IV part 2, p. 95, October 21 Old Style.',courtReturn(95),clayPit);
  add(bay,'1664-05-28',null,'Patucket • Martyn’s riverfront survey','claim',
    'The court accepted Jonathan Danforth’s layout of John Martyn’s 100 acres between Webb’s farm and the Indigenous plantation. It ran 97 poles on the Merrimack, 143 alongside the plantation and 210 toward Webb. The outline places the parcel near the hospital and Flag Meadow reach, with approximate inland corners. Massachusetts Bay Records IV part 2, p. 107, May 18 Old Style. Coburn, pp. 68–69.',courtReturn(107),martynLot);
  add(bay,'1664',null,'Nahamkege • Oliver and Johnson shares to Evered','claim',
    'Peter and James Oliver and James Johnson, with their wives, transferred their combined 750 acres to John Evered in exchange for a warehouse. The point marks the parent holding. Coburn, p. 66, prints inconsistent June 7 and June 27 dates and a conflicting regnal year. The deed is placed by reported year only.',dracutHistory+'77',clayPit);
  add(bay,'1665-01-20',null,'Drawcutt • cultivated Webb, Shatswell and Varnum farm','english',
    'John Evered and Richard Shatswell and Samuel Varnum agreed on half of the larger Drawcutt estate, estimated at least 1,100 acres, reserving buildings, garden and fields. The outline shows only the earlier 1,000-acre farm as an operating estate. It includes woodland. It does not delimit the half interest or assume residence on this bank. The family farmed across the river even during the war. Clay Pit Brook and the Wicassee channel are approximate. Varnum, pp. 17–19, January 10, 1664/65 Old Style. Coburn, pp. 66–67. Hawk Valley Farm, pp. 12–15.',varnumHistory+'35',webbFarm);
  add(bay,'1665-05-06','1665-08-29','Augumtoocook • Bess’s covenant with Webb','claim',
    'Bess of Wamesit, wife of Nobb How, agreed to execute a conveyance concerning land already held by John Evered alias Webb, for four yards of duffel and a pound of tobacco. Shatswell and Varnum witnessed it. The point identifies the farm district. The agreement preceded the separate deed. Coburn, History of Dracut, pp. 40–41, April 26 Old Style.',dracutHistory+'51',clayPit);
  add(bay,'1665-08-29',null,'Augumtoocook • Manumusett, Nonatoonamit and Bess deed','claim',
    'Manumusett (Annansauge), Nonatoonamit and Bess conveyed their interests in the land held by John Evered, his assigns and tenants at Drawcutt. The deed describes occupancy without an independent survey. The point marks the farm. It does not extend the transfer to the neighboring Pawtucket plantation. Acknowledged before Daniel Gookin in 1666. Coburn, pp. 41–43, August 19 Old Style.',dracutHistory+'52',clayPit);
  add(bay,'1667-10-25',null,'Billerica • final 500-acre Beaver Brook farm survey','claim',
    'Massachusetts approved the final 500 acres of a 4,000-acre town award. Danforth’s May plat places the lot east of Beaver Brook below Pawtucket, sharing two sides with Richard Russell. The 196-pole east line continued Russell’s boundary. The 160- and 487-pole lines returned to the brook. The river bends and Marsh Hill endpoint are approximate. Massachusetts Maps and Plans I, p. 34, in New Hampshire State Papers XXIV, pp. 165–166. Magistrates’ consent October 15 Old Style. Compare Massachusetts Bay Records IV part 2, p. 352.', 'https://www.pelhamnhhistory.org/library/pdffiles/statepapers/NHSP-V24.pdf#page=170',beaverFarm);
  add(bay,'1668-10-10',null,'Drawcutt • Webb remainder to Edward Colburn','claim',
    'John and Mary Webb sold the remainder of their Dracut lands to Edward Colburn of Ipswich. The Merrimack bounded the south and Shatswell and Varnum the east and northeast. The point marks the western riverfront. The agreement does not fix the internal line. Coburn, pp. 67, 69–70, September 30 Old Style.',dracutHistory+'78',[5096,2739]);
  add(bay,'1671',null,'Russell Farm • half interest to Alcock','claim',
    'Richard Russell sold half his farm to John Alcock. The point locates the parent farm before partition, without assigning either party an exclusive half. Coburn, p. 71.',dracutHistory+'82',navyYard);
  add(bay,'1687',null,'Russell Farm • partition of the working estate','english',
    'Surveyors divided the farm between James Russell and John Alcock’s heirs. The 1701 deed records John Whittacur working it for the partners before and after partition. The outer estate, including woodland, is shown from the Merrimack toward Marsh Hill. The uncertain thirty acres across Beaver Brook and internal division are omitted. This dates the documented partition, not Whittacur’s arrival. Coburn, pp. 71–72.',dracutHistory+'82',russellFarm);

  add(bay,'1656-05-24',null,'Woburn • Coytmore heirs’ layout order','claim',
    'On John Coggan’s petition for Martha, the court appointed a committee to mark off the 500 acres granted to Thomas Coytmore in 1640. The identity of the heir was still disputed. No corners appear in this order. Massachusetts Bay Records IV part 1, pp. 272–273, May 14 Old Style.',courtPartOne+'272/mode/2up');
  add(bay,'1656-05-24','1657-05-24','Richard Dummer • conditional 800-acre award','claim',
    'Massachusetts allowed Richard Dummer 800 acres for £73 contributed in 1637 and 1639. A return was required within a year, clear of earlier grants and plantation sites. The mapped Weekasoake return was accepted in 1659. The intervening authorization remains uncertain. Massachusetts Bay Records IV part 1, p. 272, May 14 Old Style.',courtPartOne+'272/mode/2up');
  add(bay,'1659-11-22','1662-05','Arthur Mason • award for injury','claim',
    'The court allowed Arthur Mason 100 acres following loss of an arm, to adjoin existing surveys. No location was selected until the later Merrimack return. Massachusetts Bay Records IV part 1, p. 396, November 12 Old Style.',courtPartOne+'396/mode/2up');
  add(bay,'1662-05',null,'Merrimack • Arthur Mason’s hundred acres','claim',
    'Massachusetts approved Danforth’s survey east of the river, with 108 poles against Dummer on the south and 178 against Billerica land on the north. The point marks the river upstream of the Wicassee channel. The northern tract is uncertain. Massachusetts Bay Records IV part 2, p. 57, May session.',courtReturn(57),[5025,2677]);
  add(nh,'1660-10-26',null,'Salmon Brook • John Whiting’s 400-acre farm','claim',
    'The court approved Jonathan Danforth’s survey from the mouth of Salmon Brook one and a half miles upstream on the west side of the Merrimack. A northern upland edge and marked trees completed the return. The confluence is beyond the continuous artwork. Massachusetts Bay Records IV part 1, p. 442, October 16 Old Style.',courtPartOne+'442/mode/2up');
  add(nh,'1660-10-26',null,'Masheshattuck • John Endecott Jr.’s 400-acre farm','claim',
    'Massachusetts accepted a tract between two hills west of Beaver Brook near Pemmemittequonnitt Pond, estimated six miles north of Pawtucket Falls and within a mile of the brook. The hill pair is uncertain near the edge of the sheet. This is distinct from the later Pennicook farm. Massachusetts Bay Records IV part 1, p. 444, October 16 Old Style.',courtPartOne+'444/mode/2up');
  add(bay,'1660-10-26',null,'Old Meadows • Edward Tyng’s 250-acre farm','claim',
    'The court accepted Jonathan Danforth’s return for Edward Tyng (Ting) of Boston. It names Russell on the southeast. Coburn places it farther north near the New Hampshire line, separated from Russell by the later Billerica grant. The point marks the Old Meadows district. The competing readings prevent a closed outline. Massachusetts Bay Records IV part 1, p. 442, October 16 Old Style. Coburn, pp. 74–75.',courtPartOne+'442/mode/2up',[5194,2584]);
  add(bay,'1664',null,'Old Meadows • exchange of Tyng and Webb farms','claim',
    'Edward Tyng exchanged his 250 acres with John Evered for land near Salmon Brook. Shatswell and Varnum acquired the eastern share. Coburn identifies a division plan but calls the southern line conjectural. The point identifies the parent farm district. Coburn, p. 74.',dracutHistory+'85',[5194,2584]);
  add(bay,'1667-05-25',null,'Beaver Brook • Webb’s replacement for Wicosacke','claim',
    'Massachusetts approved 500 acres laid out by John Parker and Jonathan Danforth around the Tyng farm, now held by Webb. Forty acres lay by its west angle, 420 on its east and 40 on its north. About 22 acres remained common near Beaver Brook. The point marks the Old Meadows district. The survey supplied no recoverable perimeter for the separate pieces. See the conditional 1665 island restoration. Massachusetts Bay Records IV part 2, p. 343, May 15 Old Style. Coburn, pp. 75–76.',courtReturn(343),[5194,2584]);
  add(bay,'1671-06-18','1674-06-01','Roger Conant • conditional 200-acre grant','claim',
    'Massachusetts awarded Roger Conant (Connant) 200 acres subject to earlier grants. His petition supplied no fixed locality. Massachusetts Bay Records IV part 2, p. 504, June 8 Old Style.',courtReturn(504));
  const conantCorner = [5171,2598];
  add(bay,'1674-06-01','1679-06-07','Beaver Brook • Conant’s farm layout','claim',
    'Danforth surveyed a long quadrilateral from the pine at Tyng’s northwest corner to Beaver Brook. The calls include sides of 130, 250 and 132 poles. The point identifies the crossing district near Pelham, not the original pine. The date is the survey of May 22 Old Style. Massachusetts Bay Records V, p. 227. Coburn, pp. 76–77.','https://archive.org/details/recordsofgoverno05mass/page/227/mode/2up',conantCorner);
  add(bay,'1679-06-07',null,'Beaver Brook • approval of the Conant return','claim',
    'The General Court approved the 1674 layout of Roger Conant’s 200 acres beside Webb’s land. The printed journal files the approval in the May 28, 1679 Old Style session. A later Ingalls division is reported, but the southwest angle and Tyng line remain uncertain. The point marks the district of the later Connet Farm. Massachusetts Bay Records V, p. 227. Coburn, pp. 76–77.','https://archive.org/details/recordsofgoverno05mass/page/227/mode/2up',conantCorner);
  add(nh,'1668-06-06','1669-05-29','Jonathan Negus • original farm award','claim',
    'Massachusetts granted Jonathan Negus 200 acres clear of former grants. The Pelham locality follows the next year’s return. The first order supplied no site. Massachusetts Bay Records IV part 2, p. 381, May 27 Old Style.',courtReturn(381));
  add(nh,'1669-05-29',null,'Goulding’s Brook • Jonathan Negus return','claim',
    'Danforth surveyed 200 acres on a branch of Beaver Brook next to Collicot. The boundary extended 68 poles beyond the adjoining farm, then ran 156, 212 and 190 poles. The maple swamp and rocky hill near Pelham remain unidentified. Peter Goulding bought and resold the farm in 1682. Massachusetts Bay Records IV part 2, p. 428, May 19 Old Style. Coburn, pp. 79–80.',courtReturn(428));
  add(nh,'1669-05',null,'Beaver Brook • Richard Collicot return','claim',
    'The court accepted 200 acres for Richard Collicot (Collecott or Caldicot) at the mouth of a tributary about seven miles from the Merrimack. The line followed Beaver Brook 230 poles and returned by the Negus land. Coburn identifies Goulding’s Brook near Pelham, but the bounds lie near or beyond the top of the artwork. Massachusetts Bay Records IV part 2, p. 429, May return. Coburn, p. 79.',courtReturn(429));
  add(bay,'1662-05-17',null,'Pophessgosquockogg • Symonds farm at Kenwood','claim',
    'Massachusetts accepted 500 acres for Samuel Symonds opposite Margaret Winthrop’s grant. The 470-acre main farm started 146 poles downriver of Richardson’s Brook. The measured sides ran 494, 194 and 373 poles back to the river. The outline approximates the frontage by the joined Trout and Potash branches and the Loon Hill side. It omits 30 acres of separate meadow. The holding later became Deane Winthrop’s farm. Massachusetts Bay Records IV part 2, p. 57, May 7 Old Style. Coburn, pp. 77–79, 319.',courtReturn(57),[[5297,2712],[5266,2665],[5247,2677],[5273,2716],[5281,2713]]);
  add(bay,'1659-04-07',null,'Pawtucket to Jeremy’s Hill • Nedacockett deed','claim',
    'Nedacockett conveyed his interest to Jeremiah Belcher against an outstanding debt. The description ran toward Haverhill as far as Old William’s wigwam and inland to Jeremy’s Hill near Pelham. The deed was recorded in 1679. The stops and authority over this broad tract remain uncertain. The 1710 order for 300 acres cannot be projected back onto this deed. Coburn, pp. 51, 61, March 28 Old Style.',dracutHistory+'61');
  add(bay,'1663-10-31','1665-10-24','Wonnalancet • hundred acres at his planting hill','claim',
    'Massachusetts granted Nanaleucet, a son of Passaconaway, 100 acres at the partly planted hill by a large pond about twelve miles from John Evered’s house. Transfer required court consent. Evered and Thomas Hinchman were to lay out the land. The 1665 island order required surrender of a 100-acre grant. The hill and completion of the exchange remain uncertain. Massachusetts Bay Records IV part 2, p. 95, October 21 Old Style.',courtReturn(95));
  add(bay,'1684-05-09',null,'Wekasook • Bess Numphow to Samuel Sewall','claim',
    'Bess Numphow of Wamesit conveyed her interest in 300 to 400 acres to Samuel Sewall. The deed names the Merrimack, Samuel Varnum and the former Scarlett farm, and recites John Hull’s purchase from Thomas Hinchman. The point marks the eastern channel near the western end of the Webb farm. Its overlap with the older military and Billerica awards remains uncertain. Coburn, pp. 60–61, April 29 Old Style.',dracutHistory+'71',wicasseeBank);
  add(bay,'1686-09-16',null,'Pawtucket Falls • north-bank part of the Wamesit deed','claim',
    'The Tyng–Hinchman purchase also included 500 acres north of the Merrimack near Pawtucket Falls and Beaver Brook. The Wamesit grantors, heirs and associates retained fishing and regulated timber rights. The 1702 plan and Coburn’s earlier reconstruction differ over the reach toward Long Pond. This point identifies the northern component of the same Wamesit Neck deed. Middlesex North Registry, Proprietors of Wamesit Neck, scan 2, September 6 Old Style. Waters, pp. 518–519.',wamesitProprietors+'#page=2',pawtucketNorth);
  add(bay,'1689-12-10',null,'Drawcutt • Richardson’s eight-acre meadow','claim',
    'Thomas Richardson transferred eight acres of meadow from the former Evered holding to Samuel Varnum in exchange for a horse valued at £8. The meadow within the farm is unidentified. Varnum, p. 21, November 30 Old Style.',varnumHistory+'39');
  add(bay,'1693-11-17',null,'Pautuecott Falls • Kidder interest to John Varnum','claim',
    'John Kidder conveyed an interest in the northern 500-acre purchase to John Varnum for six bushels of corn. Other shares remained outstanding into the following century. The point marks the falls district and does not imply that Kidder alone held all 500 acres. Varnum, pp. 21–22, November 7 Old Style.',varnumHistory+'39',pawtucketNorth);
  add(bay,'1693-12-07',null,'Drawcutt • fourteen petitioners’ common land','claim',
    'The court granted Thomas Varnum, Edward Coburne and twelve fellow petitioners woodland between farms and meadows for pasture and fuel. The estimate was 200 acres. The petition sketch names the 500 acres of Chelmsford land separately. Coburn’s wider interpretation reaches both banks of Beaver Brook and includes lots divided as late as 1718. The point marks the Long Pond vicinity. It does not assign those later divisions to 1693. Coburn, pp. 80–82, November 27 Old Style.',dracutHistory+'91',[5125,2620]);
  add(bay,'1696-07-27',null,'Pawtucket Falls • Proctor and Hides to the Varnums','claim',
    'Peter Proctor and Joseph Hides conveyed their interest north of the Merrimack to Thomas and Joseph Varnum. The land had been purchased with other Chelmsford associates. The point identifies the Wamesit purchase district. The internal shares are unlocated. Varnum, p. 22, July 17 Old Style.',varnumHistory+'40',pawtucketNorth);
  add(bay,'1698-12-05',null,'Drawcutt • Varnum and Coleburn partition','claim',
    'Thomas, John and Joseph Varnum divided land with Thomas, Daniel, Ezra and Joseph Coleburn. The brief abstract does not distinguish the farms or locate the division lines. Varnum, p. 22, November 25 Old Style.',varnumHistory+'40');
  add(bay,'1699-11-11',null,'Drawcutt • three family farm divisions','claim',
    'Thomas, John and Joseph Varnum divided the house, fields, pastures and meadow conveyed by Samuel. Joseph took the upper, Thomas the middle and John the lower division. The point identifies the farm near Clay Pit Brook. The individual sidelines remain untraced. Varnum, p. 22, November 1 Old Style.',varnumHistory+'40',clayPit);

  // Rowley’s grants ran to two different rivers. Use the approved
  // 1656 Easton crossing, old course north of Crane Pond, and 1685
  // Great Meadow agreement, not the later Georgetown or Groveland lines.
  // The Merrimack sequence shares the bank of Haverhill and Amesbury.
  const rowleyBook = 'https://historicmassachusetts.org/wp-content/uploads/2021/01/rowleyhistory-gage.pdf#page=';
  const newburyBook = 'https://tile.loc.gov/storage-services/public/gdcmassbookdig/sketchofhistoryo02coff/sketchofhistoryo02coff_bw.pdf#page=';
  const essexSurvey = 'https://archives.lib.state.ma.us/server/api/core/bitstreams/6543fcb4-1ff7-4d9f-be41-1a931745d4d8/content#page=';
  const boxfordBook = 'https://upload.wikimedia.org/wikipedia/commons/0/02/Essex_Institute_historical_collections_%28IA_essexinstitutehiv36esse%29.pdf#page=';
  const rowleyCenter = [5956,2546];
  const eastonCrossing = [5928,2503];
  const artichoke = [5847,2325];
  const eastonLine = [[5702,2399],[5810,2460],[5890,2505],eastonCrossing,[5941,2493],
    [5954,2499],[5963,2492],[5990,2493],[6000,2497],[6022,2490],[6032,2496],[6046,2491],[6061,2493]];
  const newburyRiver = [eastonLine[0],[5707,2394],[5719,2389],[5733,2371],[5734,2355],[5732,2350],
    [5741,2338],[5760,2331],[5775,2332],[5780,2337],[5794,2337],[5800,2340],[5820,2337],
    [5830,2332],[5836,2326],[5847,2303],[5867,2286],[5868,2279],[5877,2274],
    [5892,2297],[5903,2296],[5914,2302],[5924,2319],[5941,2328],[5956,2348],[5990,2360],[6029,2366]];
  const newburyCoast = [[6043,2384],[6051,2402],[6060,2412],[6056,2432],[6051,2449],[6060,2458],[6061,2478]];
  const newburyTown = [...newburyRiver,...newburyCoast,...eastonLine.slice(1).reverse()];
  const bradfordRiver = [andoverBounds[17],[5535,2512],[5520,2484],[5520,2477],[5512,2455],[5513,2447],
    [5518,2444],[5531,2455],[5543,2458],[5547,2462],[5565,2470],[5570,2469],[5590,2447],
    [5598,2445],[5612,2446],[5625,2456],[5629,2465],[5639,2475],[5650,2480],[5663,2479],
    [5674,2468],[5693,2435],[5693,2421],eastonLine[0]];
  const bradfordCorner = [5567,2524+(5567-5536)*(2596-2524)/(5607-5536)];
  const pickardOak = [5694,2519];
  const bradfordSouth = [eastonLine[1],[5740,2492],[5713,2506],pickardOak,[5649,2540],[5612,2540],bradfordCorner];
  const bradfordTown = [...bradfordRiver,...bradfordSouth];
  const bradfordFerry = [5604,2452];
  const bradfordNeck = [...bradfordRiver.slice(0,10),[5559,2481],[5560,2507],[5542,2524+6*72/71]];
  const rowleyVillageLine = [pickardOak,[5721,2607],[5774,2625],[5796,2642],[5810,2651]];
  const rowleyRiver = [[6062,2510],[6069,2537],[6070,2569],[6054,2556],[6044,2546],
    [6023,2538],[6012,2542],[5996,2550],[5983,2555],[5979,2570],[5973,2582],[5966,2584],[5907,2610]];
  const rowleyTown = [...eastonLine.slice(1),...rowleyRiver,...rowleyVillageLine.slice().reverse(),...bradfordSouth.slice(1,3).reverse()];
  const villageIpswich = [[5815,2661],[5829,2708],[5809,2728],[5791,2758],[5787,2778],[5797,2786],
    [5786,2795],[5777,2799],[5764,2798],[5742,2789],[5728,2781],[5718,2774]];
  const rowleyVillage = [...bradfordSouth.slice(3).reverse(),...rowleyVillageLine.slice(1),
    ...villageIpswich,andoverBounds[20],andoverBounds[19],andoverBounds[18]];
  const oldRowley = [...bradfordRiver,...eastonLine.slice(1),...rowleyRiver,rowleyVillageLine.at(-1),
    ...villageIpswich,andoverBounds[20],andoverBounds[19],andoverBounds[18]];
  add(bay,'1635-05-16','1656-05-24','Wessacucon • Newbury plantation','claim',
    'The General Court established Newbury, also Newberry, by the Parker River. The plantation originally included lands subsequently assigned to Rogers’s company. The point identifies the first landing. The later Rowley line does not place those original limits. Essex boundary atlas, folio B, May 6 Old Style.',essexSurvey+'5',[6000,2460]);
  add(bay,'1639-03-23','1640-05-23','Rogers plantation • original inland allowance','claim',
    'Massachusetts allowed Ezekiel Rogers, John Philips and their company eight miles inland where compatible with established plantations. The court named it Rowley on September 4 Old Style. The point marks the village, since the original grant did not set radial limits against prior grants. Massachusetts Bay Records I, pp. 253, 271, March 13, 1638/39 Old Style.',shawshinCourt+'1.pdf#page=279',rowleyCenter);
  add(bay,'1639','1656-05-24','Newbury • conditional grant to Rogers’s company','claim',
    'Newbury’s freemen ceded common upland, meadow and marsh toward Ipswich, reserving reversion if the plantation failed. The calls include Osgood’s creek, Easton’s river, a mile west and a northwest line clear of Dummer’s farm. The vote is undated. The point marks the Easton crossing district in the settlement year. Private farm purchases were distinct. Newbury Proprietors’ Records, pp. 7–8, transcribed by Coffin, pp. 29–30.',newburyBook+'35',eastonCrossing);
  add(bay,'1639-03-23','1649-10-27','Plum Island • interim use by three plantations','claim',
    'The court retained the island and allowed Ipswich, Newbury and the new plantation to use it pending disposition. The point locates the island. The permanent two-fifths, two-fifths and one-fifth division is dated separately in 1649. Gage, History of Rowley, pp. 134, 136, March 13, 1638/39 Old Style.',rowleyBook+'152',[6090,2526]);
  add(bay,'1640-05-23','1640-10-17','Rowley • eight-mile line from the meetinghouse','claim',
    'The General Court specified a straight eight-mile line from the meetinghouse, then a transverse line between the Ipswich and Merrimack rivers without prejudice to earlier awards. The point marks the starting district. The October amendment addressed the omitted neck. Gage, p. 134, May 13 Old Style.',rowleyBook+'152',rowleyCenter);
  add(bay,'1640-10-17','1656-05-24','Rowley • addition of the neck toward Cochichawick','claim',
    'The court added the Merrimack neck near Gage’s Ferry and carried the line toward the Ipswich River by the eight-mile station. Prior Ipswich River grants, expressly including John Endicott’s, remained. The outline approximates the enlarged claim using the later Andover and Newbury settlements, excluding the disputed 500–600 acres retained by Andover in 1652. It cannot locate the excluded private farm lines. Gage, pp. 134–136, October 7 Old Style.',rowleyBook+'152',oldRowley);
  add(bay,'1642',null,'Newbury • three cattle commons and upper woods','claim',
    'The proprietors assigned cattle rights in three pastures and directed that land above Rawson’s and Dummer’s farms toward the Rowley line remain common, excepting meadows. School, ferry and town shares were set aside. The point locates the upper pasture district. Coffin, pp. 35–36, places both March votes under 1642.',newburyBook+'42',[5802,2399]);
  add(bay,'1644-04-20',null,'Artichoke River • John Emery Jr.’s upland','claim',
    'Newbury laid out about 80 acres west of the Artichoke mouth, with the Merrimack to the north. The sides ran about 132, 100 and 156 rods and the river side about 80. The outline fits the two banks at the head of the cove. The marked swamp tree and inland corner are approximate. Coffin, p. 41, April 10 Old Style.',newburyBook+'47',[newburyRiver[14],newburyRiver[15],[5844,2316],[5836,2327],[5829,2328]]);
  add(bay,'1655-11-23','1656-05-24','Rowley and Newbury • division referred to committee','claim',
    'The court appointed John Whipple, Samuel Hall and Thomas Howlet to inspect the disputed division under Newbury’s grant. Any two could determine its course. The point marks the later oak crossing. Massachusetts Bay Records IV part 1, p. 249, November 13 Old Style.',courtPartOne+'249/mode/2up',eastonCrossing);
  add(bay,'1656-05-24',null,'Newbury • Merrimack, Parker and upper commons','english',
    'The court accepted the Easton’s River crossing, a mile west to stones and a northwest line to the Merrimack. Newbury had already regulated pasture through the upper woods. This outline follows the Merrimack, intervening estuary and that adjudicated division. It includes the later West Newbury and Newburyport districts, excluding Plum Island. Marsh creeks, the oak and mile-end stones are approximate. Massachusetts Bay Records IV part 1, p. 263, May 14 Old Style. Coffin, pp. 29–31, 36, 144–147.',courtPartOne+'263/mode/2up',newburyTown);
  add(bay,'1656-05-24',null,'Rowley • coastal town and inland commons','english',
    'Whipple, Hall and Howlet’s confirmed line separated Rowley from Newbury. The outline follows the Rowley River on the Ipswich side, Mill River district toward Newbury and inland allotments near Pen Brook. The western and northern edges approximate the later documented divisions with Rowley Village and the Merrimack Lands, which appear separately. The Crane Pond addition of 1701 is excluded from Bradford. Shore channels and inland trees are generalized. Massachusetts Bay Records IV part 1, p. 263, May 14 Old Style. Gage, pp. 320–322, 349–350, 367–368.',courtPartOne+'263/mode/2up',rowleyTown);
  add(bay,'1678-11-22',null,'Artichoke River • conditional mill site','claim',
    'Newbury granted John Emery Jr. twelve acres for a gristmill. The March vote printed under 1679 required a corn mill on the west bank within eighteen months. The point marks the lower river, since the exact mill lot is unresolved. Coffin, p. 121, November 12 Old Style.',newburyBook+'127',artichoke);
  add(bay,'1686-10-30',null,'Newbury • division of the upper and lower commons','claim',
    'The town assigned half of 6,000 acres of upper common equally to freeholders and half according to assessed rates. About 1,100 acres of lower common were also divided. The first range ran from Emery’s farm along the Merrimack to Gerrish near Bradford. The Indian River tidal passage was reserved. No independent 6,000-acre perimeter or internal lots are inferred. Coffin, pp. 144–147, October 20 Old Style.',newburyBook+'151',[5802,2399]);

  const johnsonCreek = [5661,2483];
  const easternRiverLots = [bradfordRiver[21],...bradfordRiver.slice(22),...bradfordSouth.slice(0,4)];
  add(bay,'1649','1669-03-02','Merrimack Lands • Heseltine and Wild settlement','english',
    'Rowley contracted with Robert and John Heseltine and William Wild to establish three tenements, herd cattle and accommodate herdsmen. Each received rights to 40 acres of upland, 20 of meadow and commons for twenty cattle. The outline shows the occupied south-bank reach around Haverhill Ferry. It excludes remote meadows and cannot distinguish the later 455-acre upland layout from the first promises. Gage, pp. 341–345.',rowleyBook+'360',[...bradfordRiver.slice(12,17),[5617,2470],[5608,2463],[5589,2458]]);
  add(bay,'1652-12-13',null,'Merrimack Lands • written pasture covenant','claim',
    'The Rowley committee and the three settlers signed the terms of their 1649 agreement. The town allowed timber for building and fencing, limited each family to 1,000 pipe staves yearly and specified seven years of herding service. This is a record of the earlier award, not a second acreage. The point identifies the ferry district. Gage, pp. 341–345, signed December 3 Old Style.',rowleyBook+'363',bradfordFerry);
  add(bay,'1652',null,'Pen Brook • Mighill’s lots at New Rowley','claim',
    'Rowley allotted Thomas Mighill land adjoining Elder Rainer’s earlier holding, meadow bounded west by Pen Brook and land on the Rocky Hills. The point locates the Pen Brook district. The several parcels and Rainer’s earlier grant lack measured boundaries. Gage, p. 320.',rowleyBook+'338',[5758,2557]);
  add(bay,'1658-12-30','1668-06-06','Bradford Neck • Joseph Jewett exchange','deed-extent',
    'Rowley voted 960 acres on the Merrimack neck and 40 acres of separate meadow to Joseph Jewett for 3,000 acres near the Bald Hills. The perimeter follows the Merrimack to the small stream on the east and back toward the Andover line. The runnel and white oak are approximate. The outlying meadow is omitted. Gage, p. 346, December 20 Old Style. Memorial History of Bradford, p. 10.',rowleyBook+'365',bradfordNeck);
  add(bay,'1661',null,'Pen Brook • Brocklebank upland and meadow grants','claim',
    'Rowley sold ten upland acres to John Brocklebank to help pay a legacy. The town also laid out 72 acres for Samuel Brocklebank west of Pen Brook toward Rainer meadow. The point identifies the brook district. The two lots cannot be individually traced. Gage, pp. 320–321.',rowleyBook+'338',[5758,2557]);
  add(bay,'1661',null,'Pentucket Pond • Mary Rogers’s two Barker lots','claim',
    'The allotment account associated with 1661 records two holdings for Mrs. Rogers in right of Thomas Barker. One adjoined the south bank and the other comprised 370 acres between the great rock and the brook entering Crane meadow. The point marks the pond district. The tree and exact rock are unresolved. Gage, p. 321.',rowleyBook+'340',[5727,2547]);
  add(bay,'1668-06-06','1669-03-02','Rowley opposite Haverhill • conditional township','claim',
    'After reviewing Rowley’s grant, the General Court allowed a separate township if the inhabitants obtained and maintained a minister. Otherwise the district would remain part of Rowley. The lines generalize the later recorded division of the Merrimack lands, retaining Crane Pond on the Rowley side. Massachusetts Bay Records IV part 2, p. 380, May 27 Old Style. Gage, pp. 349–350.',courtReturn(380),bradfordTown);
  add(bay,'1669-03-02','1673-01-17','Merrimack • self-governing river district','english',
    'The first surviving meeting elected selectmen and officers, appointed surveyors for highways and authorized a minister’s house. The outline follows the south bank, the Newbury line, the course north of Crane Pond and the old Johnson’s Pond district toward Andover. The marked trees and local stream crossing are approximate. The 1668 order was conditional. Gage, pp. 349–355, February 20, 1668/69 Old Style.',rowleyBook+'372',bradfordTown);
  add(bay,'1670',null,'Merrimack • downstream lots toward Newbury','claim',
    'The proprietors laid out lots between the Newbury line and Ezekiel Rogers’s farm. The envelope shows the approximate downstream reach rather than individual claims. Philip Nelson’s first 483 acres ran 67 rods on the river. Samuel Worcester’s holding and the Jewett burial-ground site were in this division. The southern ends varied. The earlier 300-acre farms of Samuel Phillips and Rogers lay just downstream from Johnson’s Creek. Gage, pp. 346–349.',rowleyBook+'366',easternRiverLots);
  add(bay,'1671',null,'Merrimack • Glover to Heseltine river division','claim',
    'The March layout ran downstream from Glover’s farm to the earlier settlers. Joseph Chaplin, John Simmons, Abraham Foster, Jonathan Hopkinson, Samuel Boswell, James Dickinson, Deacon Jewett, Mrs. Kimball, James Canada, James Barker Jr. and John Boynton drew frontage. The point identifies the reach below the neck. Gage warns that the sequence and completeness of the surviving lists are uncertain. Gage, pp. 347–348. Memorial History of Bradford, p. 10.',rowleyBook+'366',[5577,2469]);
  add(bay,'1671',null,'Johnson’s Creek • four downstream holdings','claim',
    'John Watson in right of Thomas Abbot received 50 acres, Widow Ann Mighill 215, Thomas Kimball an unreported acreage and Widow Ann Hobson 260 acres. The parcels lay between the Heseltine land and Johnson’s Creek above the Phillips and Rogers holdings. The point marks the creek vicinity. Gage, p. 347, March layout. Memorial History of Bradford, p. 10.',rowleyBook+'366',johnsonCreek);
  add(bay,'1673-01-17',null,'Bradford • district formerly called Merrimack','english',
    'The inhabitants voted the name Bradford on January 7, 1672/73 Old Style. The 1675 tax act used that name. This is the existing district opposite Haverhill, including the area later called Groveland. Approximate limits use the original line north of Crane Pond and the stream above Philistine Hill. Later heirs of Masconomet asserted rights here. Their deed excepted the Phillips farm and was executed after 1700. Gage, pp. 349–352, 373–377. Essex boundary atlas, folio C.',rowleyBook+'371',bradfordTown);
  add(bay,'1681-03-25',null,'Rock Pond • hay allowance for Bradford’s minister','claim',
    'In response to Bradford’s request for land Rowley permitted Mr. Sims to take six or seven loads of hay annually from Rock Pond meadow until further order. The point marks the pond vicinity. This use right did not move the township line. Gage, pp. 349–350, March 15, 1680/81 Old Style.',rowleyBook+'368',[5740,2543]);

  // Gage dates this single account to 1666 or 1667. Use the later
  // year as a by-date for the layout. No individual sidelines are drawn.
  const villageFarm = [5717,2608];
  const fishingBrook = [5763,2744];
  const eightMileTree = andoverBounds[20];
  add(bay,'1667','1685-08-22','Rowley Village • Pickard and Northend layout','english',
    'John Pickard and Ezekiel Northend laid out the village lands in 1666 or 1667. The date uses the end of that range. Residents paid ministerial rates and Rowley managed the village farm by 1667. The outline approximates their district from the Merrimack Lands through Baldpate and the Eight Mile Tree toward Fishing Brook and the Ipswich River. The later division agreement locates the eastern edge. Undivided land remained common. Gage, pp. 356–361, 367–368.',rowleyBook+'375',rowleyVillage);
  const rowleyLots = [
    ['Zacheus Gould','3,200 acres by Fishing Brook, the Ipswich River and Eight Mile Tree. The perimeter included John Endicott’s earlier 550 acres, expressly protected in 1640.',[5744,2767],356],
    ['Town of Rowley','3,000 acres between the Merrimack lands, the town division and Elder’s or Baldpate Pond. Gould’s rights had passed to Joseph Jewett, who exchanged them with Rowley in 1658.',villageFarm,356],
    ['John Remington','80 acres between Topsfield and Gould.',fishingBrook,357],
    ['John Lambert','80 acres next to Gould by Fishing Brook and Wade’s Neck.',fishingBrook,357],
    ['Abel Longley','80 acres by Lambert, Gould and Fishing Brook and 120 more by Baker’s meadow on Pye Brook.',fishingBrook,357],
    ['Samuel Brocklebank','200 acres adjoining Topsfield and Baker’s meadow on Pye Brook.',null,357],
    ['Ezekiel Northend','300 acres in two parcels on the Village plains and by Elder’s Pond.',villageFarm,357],
    ['Thomas Dickinson','200 acres by Andover way and the Topsfield men, plus 100 acres near Great Pond, Sedgy meadow and the minister’s farm.',null,357],
    ['John Pickard','Two 400-acre lots and one of 100 eastward from Elder’s Pond plus 250 by Johnson’s Pond and the Merrimack line.',villageFarm,357],
    ['Six Topsfield men','1,200 acres between Fishing Brook, Pickard, Northend and Longley. The account names Dorman and Peabody among the grantees.',fishingBrook,358],
    ['Thomas Leaver','67 acres adjoining Johnson’s Pond and Pickard’s land.',[5651,2542],358],
    ['John Sandys','200 acres in right of Henry Sandy adjoining the Merrimack line and a pond.',null,358],
    ['Stickney and associates','William Stickney, William Tenney, Thomas Palmer, John Burbank, Peter Cooper and William Scales received 67 acres each. Richard Langhorn received 100 in the same group on both sides of Andover way.',null,358],
    ['Dorman, Cummins and Stiles','400 acres along the Andover line north of Humphrey’s Pond including Nelson’s earlier Frye meadow interest.',null,359],
    ['Peabody, Bixbie, Reddington and Foster','800 acres by the Andover line and Wade’s Brook, south of Dorman and associates.',null,359],
    ['Mary Rogers','1,000 acres in right of Thomas Barker between Heseltine meadow and the road from Topsfield to Andover.',null,359],
    ['Johnson, Brown and Wicom','John Johnson, Charles Brown and Richard Wicom received 67 acres each south of Heseltine meadow toward Andover.',null,360],
    ['Spafford, Swan, Chaplin and Dresser','67 acres apiece on the Andover line. Richard Swan represented Michael Hopkinson and Joseph Chaplin held in right of Hugh Chaplin.',null,360],
    ['Philip Nelson','2,000 acres by Andover and the Merrimack land, including some meadow previously allotted to Joseph Jewett. The return names Little Pond and John Sandy.',null,360],
    ['John Trumble','70 acres adjoining Johnson’s Pond.',[5651,2542],360]
  ];
  for (const [owner, description, locality, page] of rowleyLots) {
    add(bay,'1667',null,'Rowley Village • '+owner+' allotment','claim',
      description+' Rowley’s surveyors Pickard and Northend recorded these holdings in 1666 or 1667. The map uses the later year. '+(locality ? 'The point identifies the district, not a lot corner.' : 'The individual boundaries cannot be located.')+' Gage, History of Rowley, pp. '+page+'–'+(page+1)+'.',rowleyBook+(page+19),locality);
  }
  add(bay,'1685-07-17','1685-08-22','Rowley Village • Great Meadow division agreement','claim',
    'Committees agreed to a partition by the cart path and Great Meadow bridge, Rainer meadow, the 3,000-acre tract and Pickard’s corner in the Bradford line. Undivided commons stayed with Rowley except the minister’s farm. The envelope uses those relative positions. The precise path junction and trees are unresolved. Boxford Town Records, Essex Institute Historical Collections XXXVI, pp. 41–42, 69–70, July 7 Old Style.',boxfordBook+'89',rowleyVillage);
  add(bay,'1685-08-22',null,'Boxford • separate township of Rowley Village','english',
    'Massachusetts established Rowley Village as a town. The outline follows the earlier farm district, preserving Rowley’s rights in undivided land except the minister’s farm. The southeast toward Topsfield remained disputed. The 1685 partition and 1700 Ipswich walk locate the vicinity of the east line. The heirs of Masconomet asserted a separate claim, with deeds after the timeline. Essex boundary atlas, folios C–D, August 12 Old Style. Boxford Town Records, pp. 41–42, 69–78.',essexSurvey+'6',rowleyVillage);
  add(bay,'1699-05-26',null,'Boxford • power to settle the old Rowley bounds','claim',
    'Rowley confirmed authority for Boxford to agree lines with neighboring towns and farms. Rowley retained the proprietary commons and the ministerial payment. No further acreage was conveyed. The point identifies the village district. Boxford Town Records, pp. 70–71, instrument of May 12, confirmed May 16 Old Style.',boxfordBook+'91',villageFarm);
  add(bay,'1700-04-18',null,'Ipswich and Boxford • bounds perambulation','claim',
    'The towns walked the line by a swamp and stone heaps to Perley’s meadow and field, white and red oaks and the highway. The point marks the division district. The markers and old road alignment are untraced. The separate Topsfield controversy continued. Boxford Town Records, pp. 71–73, April 8 Old Style.',boxfordBook+'91',rowleyVillageLine.at(-1));

  // The coast ends at y=2177 on the artwork, well south of Bound Rock.
  // Copy the Powow vertices of the existing Amesbury return at this seam.
  const salisburyRecord = 'https://upload.wikimedia.org/wikipedia/commons/6/6e/History_of_Amesbury%2C_including_the_first_seventeen_years_of_Salisbury%2C_to_the_separation_in_1654%3B_and_Merrimac%2C_from_its_incorporation_in_1876%3B_%28IA_historyofamesbur00merr_0%29.pdf#page=';
  const hamptonLine = 'https://history.lanememoriallibrary.org/hampton/history/dow/chap7/dow7_1.htm';
  const salisburyGreen = [5981,2304];
  const powowMill = [5864,2267];
  const powowEast = [[5877,2274],[5871,2272],[5867,2267],powowMill,[5862,2252],[5861,2246],
    [5865,2238],[5870,2226],[5874,2215],[5883,2197],[5894,2184],[5898,2177]];
  const sweepageOcean = [[6054,2177],[6048,2194],[6051,2225],[6048,2247],[6051,2280],[6058,2314],[6054,2331],[6042,2337]];
  const sweepage = [...sweepageOcean,[6044,2323],[6037,2319],[6046,2305],[6046,2293],[6034,2281],
    [6038,2259],[6043,2249],[6034,2236],[6034,2221],[6042,2221],[6038,2204],[6019,2197],[6034,2177]];
  const salisburyEast = [...powowEast,...sweepageOcean,[6034,2334],[6003,2338],[5970,2349],
    [5953,2341],[5940,2319],[5920,2311],[5904,2297],[5892,2297]];
  add(bay,'1638-09-16','1654-05-11','Merrimac plantation • Colchester or Salisbury','claim',
    'Massachusetts allowed Bradstreet, Dudley Jr., Batter, Winsley, Dennison, Clarke, Woodbridge, Batt, Henry Bilye, Giles Firman, Richard Kent and John Saunders a plantation. The court called it Colchester in 1639 and Salisbury in 1640. The Merrimack and ocean were known. The Hampton and Haverhill divisions were unresolved. The point marks the first settlement. Salisbury’s Earliest Settlers, scan 10, September 6 Old Style. Compare Essex boundary atlas, folio C.','https://www.salisburylibrary.org/uploads/3/1/1/0/31105609/salisburys_earliest_settlers.pdf#page=10',salisburyGreen);
  add(bay,'1639','1654-05-11','Colchester • sweepage lots from Black Rocks','english',
    'Settlers divided the shore into numbered lots from Black Rocks to Hampton River, bounded inland by Black Rock Creek and Dead Creek. The outline marks the visible beach and adjoining meadow. The northern crop is the edge of the artwork. The remaining shore and individual lot lines are untraced. Merrill, History of Amesbury, pp. 15–16.',salisburyRecord+'51',sweepage);
  add(bay,'1641-05-01',null,'Pawaws River • Osgood’s mill grant','claim',
    'Salisbury granted William Osgood 50 upland acres toward the landing and ten of meadow on condition that he build a mill by September 10 Old Style. The sawmill operated for years. The point locates the mill branch of the Powow. No inland width is given. Merrill, pp. 19–20, April 21 Old Style.',salisburyRecord+'55',powowMill);
  add(bay,'1641-06-12',null,'Salisbury and Pentucket • conditional division order','claim',
    'Massachusetts appointed Woodbridge, Boyse, Crosse and Gittings to establish the bounds of Ward’s plantation toward Salisbury subject to six houses by the October court. The order did not fix the later Holt’s Rocks line. Massachusetts Bay Records I, p. 319, June 2 Old Style. Merrill, p. 21.',salisburyRecord+'57');
  add(bay,'1642',null,'Powow • William Sargent planting lot','claim',
    'Salisbury granted William Sargent six acres against the river next to the mill. The point locates the mill reach. The lot frontage is missing. Merrill, p. 22, places the January 11 vote under 1642.',salisburyRecord+'58',powowMill);
  add(bay,'1642',null,'Powow • Morrill and Saywood corn mill','claim',
    'Salisbury granted Abraham Morrill and Henry Saywood 60 acres to build a corn mill, protecting its operation while it met local needs. The point identifies the river’s mill reach. The gristmill tract was separate from Osgood’s sawmill grant. Merrill, p. 23, January 25 under 1642.',salisburyRecord+'59',powowMill);
  add(bay,'1642',null,'Powow Hill • four small grants','claim',
    'Salisbury granted Thomas Rowell, Samuel Fellows, Henry Brown and Richard Currier four acres each near Powow Hill. The point identifies the hill district, without individual limits. Merrill, p. 23, January meeting under 1642.',salisburyRecord+'59',[5861,2256]);
  add(bay,'1643-01-05',null,'West of Powow • thirty-household removal vote','claim',
    'Salisbury directed thirty families to move west of the river. The directive concerned previously allotted land. Merrill found no immediate general move. The point identifies the west bank near the early crossing. Merrill, pp. 24–25, December 26 Old Style.',salisburyRecord+'60',[5856,2270]);
  add(bay,'1643',null,'Great Creek • Goodale’s meadow','claim',
    'Salisbury granted Richard Goodale meadow west of Great Creek while keeping a strip one rod wide along the creek for drying nets and fishing. The meadow frontage and the exact channel are unlocated. Merrill, p. 29.',salisburyRecord+'65');
  add(bay,'1644',null,'Powow • western grazing and fencing rights','claim',
    'Salisbury gave people moving to the west side exclusive grazing there for a year and power to regulate fencing. Improved lands were assessed at half rate until a minister settled. The point marks the crossing. Merrill, p. 29, January 15 under 1644.',salisburyRecord+'65',[5856,2270]);
  add(bay,'1649-10-13',null,'West of Powow • Macy to George Martyn','claim',
    'George Martyn purchased ten acres west of the Powow from Thomas Macy and built a house. The conveyance establishes use before the later division. The point locates the west bank. Merrill, p. 50, October 3 Old Style.',salisburyRecord+'86',[5856,2270]);
  add(bay,'1650-12-03',null,'Salisbury • Osgood’s conditional pine rights','claim',
    'The town allowed William Osgood pine on the commons west of the Exeter path if he built a second mill before the end of May 1652. A share of sawn timber went to the town. Others retained specified uses. This was a timber right. The mill location and performance of the condition are uncertain. Merrill, p. 44, November 23 Old Style.',salisburyRecord+'80');
  add(bay,'1651',null,'Ring’s Island • Batt and Nuland fishing reserve','claim',
    'Salisbury granted Richard Batt and Anthony Nuland six acres on Ring’s Island. The town retained the right to set up fishing stages and flakes. The point marks the northern landing opposite Newbury. The six-acre perimeter is unknown. Merrill, p. 45, March 20 under 1651.',salisburyRecord+'81',[5951,2327]);
  add(nh,'1653-09-20',null,'Hampton • western boundary toward Exeter','claim',
    'Massachusetts accepted Winsley, Bradbury and Pyke’s return via the highway at Asse Brook, a station one and a half miles south of Exeter Falls and a west-by-north course toward Salisbury. These points lie above the continuous coastal artwork. Massachusetts Bay Records IV part 1, p. 175, September 10 Old Style.',courtPartOne+'175/mode/2up');
  add(bay,'1654-05-11',null,'Old Salisbury • eastern Powow commons','english',
    'The two communities signed articles dividing the commons by the Powow mill branch on May 1 Old Style. Old Salisbury retained the eastern district. Assessments followed existing owners and sawmill rent was split three to one. The outline follows the Powow, Merrimack and ocean, stopping at the northern edge of the printed shore before the disputed Hampton line. The islands and ferry rights are separate. Merrill, pp. 50–53. Sargent, map of Old Norfolk County, p. ix.',salisburyRecord+'86',salisburyEast);
  add(bay,'1654-05-11','1667-05-25','Salisbury New Town • western share of the commons','claim',
    'The signatories assigned New Town the western commons up to Haverhill. Private assessments, meadow use and mill rights survived the partition. The point marks the mill branch. The distant western limit cannot be carried back from the 1667 confirmation. New Town organized separately before legal incorporation. Merrill, pp. 50–53, May 1 Old Style.',salisburyRecord+'87',powowMill);
  add(nh,'1655-05-25','1657-11-02','Hampton and Salisbury • Fletcher’s upper line','claim',
    'The two committees directed Fletcher to run westward from Bachiler’s farm to Haverhill according to the course of the Merrimack. They accepted the upper line at that stage but left the shore section undecided. The historic boundary is north of the illustrated coastal strip. Dow, History of Hampton, chapter VII, Hampton Records, May 15 Old Style.',hamptonLine);
  add(nh,'1657-04-17','1657-11-02','Hampton River • unconfirmed forty-acre allowance','claim',
    'The committee proposed a straight line from the corner of Bachiler’s farm to mid-mouth of the Hampton River and 40 acres of marsh to Salisbury north of it. The court required a properly drawn plat. The later award differed. The lower reach is outside the artwork. Dow, chapter VII, April 7 Old Style.',hamptonLine);
  add(nh,'1657-11-02',null,'Salisbury and Hampton • Shapleigh line and marsh award','claim',
    'The court approved the July 3 return from the middle of the Hampton River mouth northwestward to the upper corner of Bachiler’s farm, then west by north toward Haverhill. Salisbury received 30 acres on the Hampton side, counting prior individual allotments. Bound Rock and this coastal marsh are beyond the top of the illustration. Massachusetts Bay Records IV part 1, pp. 315–316, October 23 Old Style. Compare Dow, chapter VII.',courtPartOne+'315/mode/2up');
  add(bay,'1657-11-30',null,'Mill River • Nathan Gold conditional lot','claim',
    'The New Town inhabitants granted Nathan Gold eight acres near Joseph Peaslee’s projected land, subject to forfeiture on departure before improvement and town preemption afterward. They admitted him on the same conditions nine days later. The precise mill site is uncertain. Merrill, p. 58, November 20 Old Style.',salisburyRecord+'94');
  add(bay,'1658',null,'Great Swamp • New Town wood lots','claim',
    'The inhabitants ordered division of the Great Swamp with forty rods at the Powow end reserved for public use. Merrill reports that division was delayed until 1664. The point identifies the river district. The swamp limits and reserved strip are uncertain. Merrill, pp. 58–59, January 1 under 1658.',salisburyRecord+'94',[5856,2270]);
  add(bay,'1660-10-26',null,'Salisbury • petition for intervening Hampton land','claim',
    'Salisbury sought land between its own and Hampton’s bounds. Massachusetts sent Woodman, Pike and Hussey to inspect and report quantity and quality. This order authorized inspection only. The petition supplies no traceable perimeter. Massachusetts Bay Records IV part 1, p. 440, October 16 Old Style.',courtPartOne+'440/mode/2up');
  add(bay,'1662-05-09',null,'Salisbury Beach • Rowell to Haddon','claim',
    'Jarrot Haddon purchased Valentine Rowell’s sweepage lot. The subdivision cannot be placed within the beach frontage. Merrill, p. 15, April 29 Old Style.',salisburyRecord+'51');
  add(bay,'1663-05-06',null,'Salisbury Beach • lot 45 to Eastman','claim',
    'William Barnes transferred sweepage lot 45 to John Eastman. It contained four acres and 116 square rods. The lot number alone does not fix its place along the beach. Merrill, p. 15, April 26 Old Style.',salisburyRecord+'51');
  add(bay,'1674-10-30',null,'Salisbury Beach • Philip Grele’s sale of lot 60','claim',
    'Grele sold lot 60, formerly his father-in-law John Ilsley’s sweepage lot, measuring three acres and 150 square rods. Merrill gives no buyer or usable survey in the abstract. Merrill, p. 15, October 20 Old Style.',salisburyRecord+'51');
  add(bay,'1679-05-23',null,'Hampton River beach • lot 58 to Joseph French','claim',
    'Robert Downer conveyed William Partridge’s former sweepage lot between William Buswell and Joseph French to French. The five acres and 124 square rods abutted both beach and river. Its position near Hampton River exceeds the printed coastal strip. Merrill, p. 15, May 13 Old Style.',salisburyRecord+'51');

  // Both necks feature in the same January vote. Refer the later grants
  // to geographic features rather than extending a village to the coast.
  const jeffreysNeck = [[6050,2606],[6055,2598],[6071,2586],[6089,2585],[6097,2591],
    [6106,2614],[6099,2626],[6086,2626],[6068,2620],[6058,2614]];
  const castleNeck = [[6103,2640],[6110,2630],[6159,2641],[6188,2654],[6211,2679],
    [6209,2696],[6195,2688],[6150,2669],[6123,2677],[6110,2678],[6111,2658]];
  const crossIsland = [[6144,2701],[6159,2701],[6175,2696],[6171,2702],[6156,2714]];
  const hogEssex = [[6144,2672],[6162,2676],[6179,2684],[6178,2691],[6160,2701],[6145,2698]];
  const castleHill = [6117,2642];
  const chebacco = [6147,2715];
  const craneEstate = 'https://historicipswich.net/crane-estate/';
  add(bay,'1635-01-15',null,'Ipswich • Jeffreys Neck common pasture','english',
    'Ipswich set aside the neck adjoining Robert Coles’s land for common use. The 1638 fence and 1640 gate orders confirm the livestock district on Jeffreys Neck, also Great Neck. The outline follows the headland between Plum Island Sound and the Ipswich mouth. The Coles lot and neck entrance are approximate. Ancient Records of Ipswich I, January 5, 1634/35 Old Style, first of two reserves.',source.deed+'#page=15',jeffreysNeck);
  add(bay,'1635-01-15',null,'Ipswich • Castle Neck commons and subsequent farms','english',
    'Ipswich reserved the neck bearing Castle Hill on the other side of the river. The town subsequently granted the hill to Winthrop, kept livestock on the neck and contested title in 1647. This outline shows the English district through those changes, along the river mouth, beach and Castle Neck River, with the connection near Fox Creek approximate. The town vote predates Masconomet’s 1638 deed. Ancient Records of Ipswich I, January 5, 1634/35 Old Style, second reserve.',source.deed+'#page=15',castleNeck);
  add(bay,'1635-01-15',null,'Ipswich • Henry Sewell south-bank enlargement','claim',
    'Ipswich granted Henry Sewell forty acres south of John Spencer and Nicholas Easton across the river, with a road through their land if practicable. The point locates the south bank only. Ancient Records I, January 5, 1634/35 Old Style.',source.deed+'#page=15',[6028,2673]);
  add(bay,'1635-01-15',null,'Ipswich • seven northern meadow shares','claim',
    'Ipswich granted John Webster, Mathias Curren, Philip Fowler, William Mouedy, Thomas Dorman, Christopher Osgood and Joseph Medcalfe four acres apiece in the meadow and marsh north of town. The order describes forty rods at the landward edge but leaves the marsh unbounded. Ancient Records I, January 5, 1634/35 Old Style.',source.deed+'#page=15');
  add(bay,'1638-01-20',null,'Ipswich • common fence toward Egypt River and Jeffreys Neck','claim',
    'The town required a common enclosure, with the eastern stretch from John Perkins’s fence toward William Foster’s marsh creek. Norton’s farm was excepted. The point marks the approach to the neck. The two fence termini remain uncertain. Ancient Records I, January 10, 1637/38 Old Style.',source.deed+'#page=33',[6049,2610]);
  add(bay,'1638-01-23',null,'Castle Hill • conditional grant to John Winthrop Jr.','claim',
    'The town granted Winthrop Castle Hill and the meadow and marsh within the creek, subject to residence and a town reservation for fort construction. The hill is located, the full creek limits uncertain. Samuel Symonds later acquired an interest. The town’s 1647 challenge remains separate. Ancient Records I, under January 13, 1637/38 Old Style.',source.deed+'#page=34',castleHill);
  add(bay,'1638-01-23',null,'Chebacco • Jonathan Wade’s 200 acres','claim',
    'Ipswich granted Wade 200 acres northwest of Chebacco Creek between the lands of Samuel Dudley and John Winthrop. The point locates the estuary only. The abutters’ lines are unresolved. Ancient Records I, under January 13, 1637/38 Old Style.',source.deed+'#page=34',[6121,2699]);
  add(bay,'1638-02-11',null,'Chebacco • John Perkins Jr. on Cross Island','english',
    'Ipswich granted John Perkins Jr. the island immediately south of Hog Island. The Chebacco River, its northern arm, the bay and a western creek junction identify Cross Island. The small island is simplified within the illustrated channels. The transaction predates Masconomet’s deed. Ancient Records I, possession entry citing February 1, 1637/38 Old Style.',source.deed+'#page=39',crossIsland);
  add(bay,'1640-01-23',null,'Jeffreys Neck • gate and common cattle rights','claim',
    'The town directed Payne, Tuttell and John Perkins the elder to provide a gate and fence over the creek by April 20, charged to cattle owners. The point places the neck entrance approximately. Ancient Records I, January 13, 1639/40 Old Style.',source.deed+'#page=75',[6052,2606]);
  add(bay,'1640-04-20',null,'Chebacco • Hog Island or Choate Island pasture','english',
    'The Ipswich agreement of March 26 Old Style placed James Pitney and John Browne in charge of swine on Castle Neck and Hog Island from April 10 to harvest. This is the start of documented town use shown here. Common rights were later divided and portions passed into private farms. The island between Castle Neck and Cross Island is approximate. Ancient Records I, first month 1640. See also the 1665 division.',source.deed+'#page=78',hogEssex);
  add(bay,'1640-07-17',null,'Chebacco • John Perkins Jr. opposite Cross Island','claim',
    'Ipswich granted about seventy acres across the river opposite Perkins’s island, subject to compensation and surrender for a new village within four years and protection from livestock on the neighboring common. The point marks the facing shore. Ancient Records I, July 7 Old Style.',source.deed+'#page=78',chebacco);
  add(bay,'1647-06',null,'Castle Neck • town challenge to the title','claim',
    'The freemen asserted a claim to the neck and appointed Denison, Wade, Firman, Medcalfe and Shatswell to try the title. The point identifies the disputed locality. No decision is inferred from the vote. Ancient Records I, fourth month 1647.',source.deed+'#page=124',castleHill);
  add(bay,'1660',null,'Castle Hill • Symonds to Daniel Eppes','deed-extent',
    'Samuel Symonds sold Castle Hill and part of Castle Neck to his stepson Daniel Eppes. The estate history gives 300 acres. The point marks the hill because no specific inland line has been established. Historic Ipswich, Crane Estate chronology, 1660.',craneEstate,castleHill);
  add(bay,'1665',null,'Ipswich • Plum Island, Hog Island and Castle Neck commoners','claim',
    'Ipswich voted a division among commoners. This affected the Ipswich share of Plum Island only, in addition to rights on Hog Island and Castle Neck. The point identifies the meeting town. Division lines remain unplaced. Historic Ipswich, Crane Estate chronology, 1665.',craneEstate,ipswich);

  // Cape Ann and Jeffreys Creek. Use the original meetinghouse ratio
  // and water features. The 1903 compromise is outside this time span.
  const capeCourt = 'https://files.accessgenealogy.com/Massachusetts-Bay-volume-2.pdf#page=';
  const capeHistory = 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/glo.pdf';
  const jeffreysHistory = 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/man.pdf';
  const jeffreysLanding = [6133,2902];
  const chebaccoOak = [6191,2741];
  const capeShore = [[6292,2811],[6297,2790],[6294,2761],[6298,2736],[6302,2725],
    [6305,2704],[6299,2685],[6309,2640],[6348,2624],[6397,2622],[6405,2660],
    [6393,2694],[6441,2698],[6446,2736],[6448,2760],[6391,2795],[6382,2843],
    [6357,2894],[6312,2888],[6306,2858]];
  const capeBreak = [6167,2774];
  const capePine = [6187,2833];
  const capeCreek = [6224,2898];
  const gardinerOak = [6195,2852];
  const westCape = [[6292,2811],[6297,2790],[6294,2761],[6298,2736],[6302,2725],
    [6305,2704],[6299,2685],[6225,2688],chebaccoOak,capeBreak,capePine,gardinerOak,
    capeCreek,[6273,2883],[6306,2858]];
  add(bay,'1623','1626','Cape Ann • Dorchester Company at Fishermen’s Field','english',
    'The Dorchester Company left fourteen men to winter at the fishery, now Stage Fort Park. The tiny outline locates the west shore of Gloucester Harbor near the stages. The site also contains evidence of Pawtucket settlement. Gloucester Historical Commission dates dissolution of the venture to 1626. This is a dated occupation, with no general Cape Ann boundary.', 'https://gloucester-ma.gov/1513/Tercentenary-Markers',[[6280,2830],[6288,2827],[6293,2835],[6286,2842],[6279,2838]]);
  add(bay,'1623','1626','Cape Ann • Plymouth’s competing seasonal fishery','claim',
    'Plymouth used Gloucester Harbor as a temporary station and contested the Dorchester Company’s stages in 1624–25. The point locates the harbor district. Exclusive possession and an independent tract cannot be established. Massachusetts Historical Commission, Gloucester, Plantation period.',capeHistory+'#page=7',[6288,2834]);
  add(bay,'1637-03-19',null,'Thacher Island • Anthony Thacher’s inheritance','claim',
    'The General Court granted Anthony Thacher the island off Cape Ann where he survived shipwreck. The illustration distinguishes the larger offshore island east of the cape from Straitsmouth and Milk islands. The grant describes inherited rights without documenting a resident settlement. Massachusetts Bay Records I, p. 191, March 9, 1636/37 Old Style.',harborCourt+'217',[[6460,2761],[6462,2754],[6479,2746],[6481,2760],[6472,2766]]);
  add(bay,'1637',null,'Jeffreys Creek • Four Hundred Acres and town landing','english',
    'Salem assigned nine grants in 1636–37, with lots of forty, fifty and sixty acres. Common land remained undivided. The outline locates the occupied cove and creek head by 1637. It excludes unresolved backlands and does not partition the shares. Massachusetts Historical Commission, Manchester, Plantation period, settlement pattern.',jeffreysHistory+'#page=7',
    [[6114,2908],[6120,2898],[6134,2893],[6143,2897],[6148,2906],[6131,2917],[6119,2918]]);
  add(bay,'1639-06-01',null,'Cape Ann • Morrice Tomson fishing plantation','claim',
    'Massachusetts authorized Tomson and other fishermen to receive house, stage, cattle and corn land. Endecott and fellow commissioners were to allot it. The harbor point identifies the venture. The court gave no complete bounds or acreage. Massachusetts Bay Records I, pp. 256–257, May 22 Old Style.',harborCourt+'282',[6299,2823]);
  add(bay,'1640-05-23',null,'Jeffreys Creek • Salem church village grant','claim',
    'The General Court granted William Walton, John Blacke, William Allen, Samuel Orchard, George Norton and company land available for a village. Prior plantations were protected. Winthrop Jr. and Bradstreet were to set bounds. The locality is Manchester Harbor. Massachusetts Bay Records I, pp. 288–289, May 13 Old Style.',harborCourt+'314',jeffreysLanding);
  add(bay,'1640-10-17','1642-05-30','Cape Ann • three-plantation boundary commission','claim',
    'The General Court appointed a committee to bound Ipswich, Jeffreys Creek and Cape Ann. The order contains no measured line. The first apportionment and marked tree follow separately. Massachusetts Bay Records I, p. 304, October 7 Old Style.',harborCourt+'330');
  add(bay,'1642-05-13','1642-05-30','Cape Ann • proportional division between meetinghouses','claim',
    'Hathorne, Holioke and Boyes assigned Ipswich six miles and Cape Ann four, proportionally three to two for shorter distances. Any excess over ten miles went to Jeffreys Creek. This agreement precedes measurement. Ancient Records of Ipswich I, May 3 Old Style.',source.deed+'#page=104');
  add(bay,'1642-05-28',null,'Gloucester • Cape Ann east of the Annisquam','english',
    'The General Court named Gloucester and appointed John Sadler constable. This eastern portion includes the later Rockport area. The Annisquam separates it from the contested western district. The center lay near Trynall Cove. Scattered occupation and common rights never meant that every inland parcel had been occupied or conveyed by Indigenous owners. Water shapes follow the illustrated coast. Massachusetts Bay Records II, p. 2, May 18 Old Style.',capeCourt+'12',capeShore);
  add(bay,'1642-05-30',null,'Chebacco marsh • Ipswich and Gloucester oak return','claim',
    'The May 19 Old Style return entered under May 20 ran northeast by north and southwest by south through a marked oak south of Chebacco marsh. The point uses the three-fifths station between the meetinghouses near Lufkins Hill. The tree itself is lost. The Manchester side remained disputed. Massachusetts Bay Records II, p. 4. Compare Ancient Records of Ipswich I, scan 104.',capeCourt+'14',chebaccoOak);
  add(bay,'1643-04-06',null,'Ipswich and Salem • Fairfield house line','claim',
    'The towns selected the marked tree by John Fairfield’s house as the origin of opposing west-northwest and east-southeast courses, each adjusted by half a point. A 1652 return identifies the Pleasant Pond sector. Fairfield’s tree is unresolved. Ancient Records of Ipswich I, March 27 Old Style.',source.deed+'#page=105');
  add(bay,'1645-05-24',null,'Manchester • town named at Jeffreys Creek','english',
    'The General Court named the existing village Manchester. The point marks the landing near the later meetinghouse. The 1640 grant and the subsequent Gloucester settlement of bounds are separate. Massachusetts Bay Records II, p. 109, May 14 Old Style.',capeCourt+'119',jeffreysLanding).timelineEvent = true;
  add(bay,'1652-05-07',null,'Ipswich and Wenham • Pleasant Pond return','claim',
    'Town representatives re-ran the 1643 division from the center tree near Fairfield’s former house through the corner of Pleasant Pond, then to a white oak between pond and swamp. The point identifies the pond vicinity only. Ancient Records of Ipswich I, April 27 Old Style.',source.deed+'#page=105',[6052,2859]);
  add(bay,'1671-06-18','1672-05-25','Gloucester and Manchester • disputed west line','claim',
    'Massachusetts assigned Lathrop, Appleton and Gardiner to hear the competing towns and return a boundary. The dispute lay west of Gloucester Harbor. No new division was made at this hearing. Massachusetts Bay Records IV part 2, p. 504, June 8 Old Style.',courtReturn(504),capePine);
  add(bay,'1671-09-29','1672-05-25','Cape Ann • Lathrop and Gardiner field return','claim',
    'The committee met at Gloucester and ran four miles west-southwest from its meetinghouse to a pine, thence to Gardiner’s oak and another oak by a beach creek. The western district is shown approximately pending approval. The northern part follows the earlier Chebacco calls. Massachusetts Bay Records IV part 2, pp. 520–521, September 19 Old Style.',courtReturn(520),westCape);
  add(bay,'1672-05-25',null,'Gloucester • western farms to Chebacco and Manchester','english',
    'The General Court approved the four-mile line and beach-creek terminus. The outline links the Chebacco marsh line to the plantation farms west of the Annisquam. It uses the Trynall Cove meetinghouse, the four-mile west-southwest pine and the creek by the Magnolia shore. Lost marked trees and the join to Ipswich are approximate. This is a settlement of bounds over pre-existing farms. Massachusetts Bay Records IV part 2, pp. 520–521, May 15 Old Style.',courtReturn(520),westCape);

  const essexReturns = 'https://archives.lib.state.ma.us/server/api/core/bitstreams/6543fcb4-1ff7-4d9f-be41-1a931745d4d8/content#page=24';
  const pleasantPond = [6052,2859];
  add(bay,'1679-06-07',null,'Manchester • coastal district from Chubb’s Creek to the Gloucester line','english',
    'The May 28 Old Style return describes Manchester’s western line from the east end of Pleasant Pond to Chubb’s Creek. Together with the approved 1672 Gloucester line this places the settled coastal strip around Jeffreys Creek, Norton’s Point and Kettle Cove. The inland join below Chebacco Lake is generalized. Northern woodland limits remain uncertain. Beverly’s meadow rights and Wenham’s common were expressly protected. Massachusetts Bay Records V, p. 223. See also the Manchester town survey.',courtVolumeFive+'/page/223/mode/2up',
    [pleasantPond,[6078,2857],[6142,2845],capePine,gardinerOak,capeCreek,[6206,2903],[6164,2931],[6132,2944],[6090,2946],[6082,2915]]);
  add(bay,'1679-06-07',null,'Wenham • Salem’s six hundred acres protected','claim',
    'The Beverly and Wenham return preserved Salem’s earlier 600-acre grant to Wenham and Beverly’s meadows east of Longham bridge. The point identifies Pleasant Pond. The grant date and all six hundred acres are unresolved. Massachusetts Bay Records V, p. 223, May 28 Old Style.',courtVolumeFive+'/page/223/mode/2up',pleasantPond);
  add(bay,'1680-11-01',null,'Wenham and Beverly • agreement to set off the common','claim',
    'Wenham and Beverly agreed to lay off six hundred acres of common. This agreement is recited in the 1682 return. The text gives no separate survey of the whole. Wenham Records I, October 22 Old Style, in the Essex boundary atlas, statutes.',essexReturns);
  add(bay,'1680-11-16',null,'Beverly and Wenham • village line return','claim',
    'The town representatives returned the village end of their boundary, allowing correction of a small oak marked with stones if it proved off the village line. The tree is unresolved. Essex boundary atlas, statutes, November 6 Old Style.',essexReturns);
  add(bay,'1682-04',null,'Wenham • Pleasant Pond and Longham Meadow layout','claim',
    'A joint survey identified about 360 acres of the 600 between Richard Dodge’s farm, Pleasant Pond, Ipswich and Longham Meadow. The return measures roughly 169 poles along the Manchester line and names Thomas West’s oaks and Gravelly Ridge. The pond locates the portion only. Wenham Records I, second month 1682, in the Essex boundary atlas.',essexReturns,pleasantPond);
  add(bay,'1684',null,'Topsfield and Ipswich • Baker’s Pond agreement','claim',
    'The town committees described Thomas Perley’s field, marked oaks, Baker’s Pond and the former Symonds farm. The Ipswich town book entry was upheld in a later February 28 order printed under 1694, with the whole Symonds farm assigned to Topsfield despite subdivisions. The old corner trees remain unlocated. Essex boundary atlas, statutes, Ipswich–Topsfield.',essexReturns);
  add(bay,'1700-10-20',null,'Boxford and Topsfield • Endicott farms proposal','claim',
    'Browne, Burrill and Jewett recommended assigning Endicott’s farms north of the great river and west of Fishing Brook to Boxford, with other General Court grants joining its line. Gold’s lands on the Topsfield side were to stay there. The proposal did not itself transfer jurisdiction. Council action and confirmation followed outside the timeline. Essex boundary atlas, statutes, October 9 Old Style.',essexReturns);

  window.authorityRecords.push(...records);
}

// The Penobscot and Pemaquid estuaries have no registerable coastline on the
// main sheet. The regional index preserves their governments and separate dates.
{
  const region = 'Maine';
  const castine = 'https://www.walkwhere.org/archives/fort-pentagoet-contested-territory';
  const pemaquid = 'https://www.maine.gov/dacf/parksearch/PropertyGuides/PDF_GUIDE/colonialpemaquidbrochure.pdf';
  const papers = 'https://www.maine.gov/dacf/parks/discover_history_explore_nature/history/colonialpemaquid/research/books/Papers_Relating_to_Pemaquid_and_Parts_Ad.pdf';
  for (const [from, until, name, status, detail, url] of [
    ['1629','1635','Plymouth trading house on the Bagaduce','english','Plymouth traders operated on the Penobscot estuary. The excavated post provides a locality within Penobscot country.', 'https://www.maine.gov/dacf/municipalplanning/comp_plans/Castine_2024.pdf'],
    ['1635','1654','French trading fort at Pentagoet','french','Archaeology identifies a fortified commercial post where the Bagaduce meets the Penobscot. Its garrison governed the post. Penobscot people continued to control access and exchange in the wider river country.',castine],
    ['1654','1670','English possession of Pentagoet','english','English forces captured the French post in 1654. Local occupation was intermittent. The return provided for at Breda in 1667 took place in 1670.',castine],
    ['1670','1674','Acadian government at Pentagoet','french','Grandfontaine reoccupied the fort and maintained a small garrison. Chambly succeeded him. The defensible extent is the post on the estuary.','https://www.biographi.ca/en/bio/22?revision_id=13'],
    ['1674','1675','Dutch seizure of Pentagoet','contested','Aernoutsz’s privateers captured the fort and removed the French governor. Its destruction and the failure to maintain a garrison leave no evidence of sustained Dutch administration on the Penobscot.','https://www.atlasofmutualheritage.nl/page/9563/pentagouet-fort'],
    ['1675','1699','Madockawando, Saint-Castin and the Penobscot','indigenous','Kinship, trade and diplomacy at the estuary linked Saint-Castin with Madockawando. Both led Penobscot forces in 1690. English and French claims did not settle which government could dispose of Penobscot land.','https://www.biographi.ca/en/bio/594?revision_id=31736'],
    ['1500','1676','Wawenock communities of the Damariscotta estuary','indigenous','Long occupation and the oyster middens locate Indigenous communities at the river. French and English fisheries appeared along the coast. The earlier distributions of authority between neighboring estuaries are unresolved.','https://www.damariscotta.maine.gov/277/Town-History'],
    ['1664','1677','Duke of York’s Pemaquid claim','claim','The grant included Pemaquid. Massachusetts asserted a competing jurisdiction during the Dutch restoration at New York. An English garrison under New York authority followed only after wartime abandonment.',papers],
    ['1676','1677','Wabanaki attacks and evacuation at Pemaquid','contested','Warfare forced the colonists to leave the river settlement. No survey distinguishes control of particular houses, fields or fishing stations after the evacuation.',pemaquid],
    ['1677','1687','Fort Charles and Pemaquid under New York','english','A garrison protected a resettled local community. The 1683 county act provided for representation from Cornwall. The royal transfer to the Dominion came later.',papers],
    ['1687','1689','Pemaquid under Dominion officials','english','The royal order transferring the fort and country from New York to the Dominion was implemented by 1687. The fortified settlement marks the extent securely occupied.','https://publications.newberry.org/ahcb/documents/ME_Consolidated_Chronology.htm'],
    ['1689','1692','Wabanaki capture of Fort Charles','contested','Wabanaki forces took the fort and the English abandoned the settlement for three years. This military outcome leaves inland boundaries unresolved.','https://www.maine.gov/dacf/parks/discover_history_explore_nature/history/colonialpemaquid/fort_charles.shtml'],
    ['1692','1696','Massachusetts garrison at Fort William Henry','english','Massachusetts built a new fort on the Pemaquid River. Its garrison held the site until 1696.',pemaquid],
    ['1696',null,'Wabanaki and French victory at Pemaquid','contested','French and Wabanaki forces took Fort William Henry. English garrison occupation ended, and the settlement remained abandoned through 1700. The victory supplies no division of the surrounding coast.',pemaquid],
  ]) window.authorityRecords.push({region, from, until, name, status, detail, url});
}

{
  const region = 'Northern edge';
  for (const [from, until, name, status, detail, url] of [
    ['1609','1610','Champlain and Indigenous allies at Bitawbagw','claim','Champlain traveled with Indigenous allies and claimed the region for France. A military encounter near the lake documents an alliance and conflict. There was no resident French garrison on the lake at this date.','https://vermonthistory.org/new-frontier-the-french-in-vermont'],
    ['1666-07','1669','French garrison at Fort Sainte Anne','french','The Carignan-Salières regiment built this post on Isle La Motte. Excavation and records locate the garrison on one island in a lake used by Western Abenaki and Mohawk communities. The island cannot be registered on this sheet.','https://vtarchaeology.org/wp-content/uploads/VAS_Vol15_Jamison.pdf'],
    ['1669','1690','Isle La Motte after the last documented occupation','unresolved','Evidence of garrison occupation ends around 1668. Accounts differ on the year of abandonment. By 1690 the fort was in ruins. No continuous French occupation is inferred from the earlier garrison.','https://www.vtarchaeology.org/wp-content/uploads/v7_ch3_reduced.pdf'],
  ]) window.authorityRecords.push({region, name, from, until, status, detail, url});
}

{
  const deeds = 'https://tile.loc.gov/storage-services/public/gdcmassbookdig/historyofstraffo00lcscal/historyofstraffo00lcscal.pdf#page=166';
  const hayes = 'https://www.seekingmyroots.com/members/files/G003316.pdf#page=30';
  const tracts = [
    ['1642','Back River lot 16 — Robert Huckins (Huggins)','Dover allotted twenty acres. Robert Huckins’s grandson conveyed the property to John Drew on 6 June 1698, calling the west-bank boundaries Drew to the south, Thomas Whitehouse to the north, Back River east and the commons west. Scales, History of Strafford County, p. 160.',deeds],
    ['1642','Back River lot 17 — William Pomfrett','Dover allotted William Pomfrett twenty acres on the west bank of Back River. The 1642 list appears in Wadleigh, p. 24. His grandson Pomfret Whitehouse sold lot 17 to John Drew on 5 February 1701/2. Scales, History of Strafford County, p. 161.',deeds],
    ['1658','Back River upper lots — Israel Hogsdon (Hodgdon)','Dover granted Israel Hogsdon twenty acres west of Back River, inland from the older twenty-acre lots. John Roberts’s contemporary lot lay to the north and Ralph Hall’s twenty acres adjoined on the other side. Hogsdon’s deed to John Drew on 16 June 1702 recites the original grant. Scales, History of Strafford County, p. 161.',deeds],
    ['1658','Back River upper lots — John Roberts','The Dover lot layers set out twenty acres for John Roberts directly north of Israel Hogsdon’s lot. Hogsdon’s deed to John Drew on 16 June 1702 says both lots were laid out together in 1658, above the old west-bank lots. Scales, History of Strafford County, p. 161.',deeds],
    ['1694','Dry Pines lot — Zachariah Pitman','Dover granted twenty acres between John Knight and Zachariah Field at the Dry Pines. Pitman’s conveyance to John Drew on 16 August 1697 identifies the year of grant, grantee and neighbors. It was recorded 29 December 1699. Scales, History of Strafford County, p. 160.',deeds],
    ['1694-03-29','John Hayes at Tole End (Tolend, Ash Swamp, Barbadoes)','Dover’s committee granted John Hayes and his heirs twenty acres on 19 March 1693/4 Old Style. The 4 November 1702 return begins at a marked white pine north of the path from Broad Turn to Barbadoes and measures to walnut, beech and maple markers. Dover town book 1694–1757, transcribed in John Hayes of Dover, New Hampshire, pp. 27–28.',hayes],
    ['1694-04-12','Dover confirmation of John Hayes’s Tole End grant','The general town meeting confirmed the freeholders’ committee grant of 19 March on 2 April 1694 Old Style. The twenty acres between Tole End and Ash Swamp were surveyed in 1702. Dover town book 1694–1757, transcribed in John Hayes of Dover, New Hampshire, pp. 27–28.',hayes]
  ];
  for (const [from, name, evidence, url] of tracts) {
    window.authorityRecords.push({region:'New Hampshire', from, until:null, name, status:'claim',
      detail:evidence + ' The Dover locality falls under the map inset and the survey markers cannot be placed on the illustrated sheet.', url});
  }
}
{
  const sources = {
    college: 'https://www.colonialsociety.org/publications/586/harvard-college-records-college-book-iii',
    adverse: 'https://www.colonialsociety.org/node/1694',
    wabanaki: 'https://beyondborders.mainememory.net/page/5084/print.html',
    scottow: 'https://upload.wikimedia.org/wikipedia/commons/0/0a/York_deeds_%28IA_yorkdeeds16871703main%29.pdf#page=38',
    deed: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/York_deeds_%28IA_yorkdeeds16801699main%29.pdf#page=177',
    addition: 'https://upload.wikimedia.org/wikipedia/commons/0/0a/York_deeds_%28IA_yorkdeeds16871703main%29.pdf#page=90'
  };
  const claims = [
    ["1672-12-06",null,"Merricaneag Neck • Cole and Purrington deed claim","A deed attributed to Sagatawon and Robbin Hood named Nicholas Cole and John Purrington, whose heirs claimed the tract between the two carrying places. Harvard’s later adverse statement dates the instrument 26 November 1672 Old Style and disputes its proof. It was only recorded in 1726/7.","adverse"],
    ["1683-02-17",null,"Merricaneag Neck (Mericoneag) and adjoining land • Harvard College grant","Massachusetts General Court granted the President and Fellows the neck in Casco Bay and 1,000 additional adjoining acres. The Maine president was to set the bounds. March instructions to the agents in England reserved this claim if the province were surrendered. Other claimants disputed Harvard’s title.","college"],
    ["1683-07-14",null,"Merricaneag • Shapleigh conveyance to Wharton","John Shapleigh conveyed his claimed interest in the neck and other lands to Richard Wharton. Francis Small and his wife had testified that Small purchased the neck about 1660 for Nicholas Shapleigh. Harvard reported that neither an earlier deed nor names of its Indigenous grantors were supplied. Separate from the 1684 confirmation.","adverse"],
    ["1684-07-17",null,"Merricaneag • Indigenous confirmation to Richard Wharton","Warumbee, Derumkine, Wehikermell, Wedon-Domhegon, Neonongassett and Wimbanewett confirmed a tract extending from the upper Androscoggin falls toward Maquoit, Merrymeeting Bay and the Kennebec, including Merricaneag Neck and Sebascodegan Island. They retained traditional planting places, hunting on unenclosed land and fishing for food subject to the English fishery. Earlier English holdings were also excepted. Harvard disputed Wharton’s claim. Maine Historical Society, Pejepscot Proprietors Papers, deed of 7 July 1684 Old Style.","wabanaki"],
    ["1684","1690-04-08","Joshua Scottow • five-hundred-acre Maine grant","Massachusetts awarded Scottow 500 acres to settle his wartime expense claims. The vote was initially unrecorded and allowed him to choose ungranted land. Its eventual Merricaneag layout conflicted with the grant to Harvard. York Deeds VI, copy of the later confirming vote.","scottow"],
    ["1685-06-06","1690-04-08","Scottow • confirmation of the 1684 Maine award","Massachusetts confirmed the original 500 acres on 27 May Old Style. Edward Tyng and Dominicus Jordan were authorized to locate the grant. The actual return was signed by Tyng and Sylvanus Davis, acting for Jordan. The same instrument appears in the separate research inventory under Massachusetts court records V, pp. 489–490.","scottow"],
    ["1686-04-16","1690-04-08","Scottow • survey at Merricaneag or Maricaneeg Neck","Tyng and Davis returned 500 acres near North Yarmouth in Casco Bay. The survey began opposite Pulpit Island, crossing a creek toward Little or Crooked Lane and following the bay shore to Sandy Point and its marsh. The 1690 sale recites the dated 6 April 1686 survey and its boundary calls.","deed"],
    ["1686-05-22",null,"Scottow • second award adjoining his former grant","Massachusetts voted a further 500 acres to Joshua Scottow, at the same place and on the same conditions as the earlier 500. Recorded copy dated 12 April 1689. The boundaries of this additional tract and its later disposition remain unresolved. York Deeds VI, fol. 37.","addition"],
    ["1690-04-08","1696-05-04","Scottow’s Merricaneag parcel • conveyance to Samuel Sewall","Joshua Scottow conveyed the surveyed 500 acres to Samuel Sewall on 29 March Old Style. The deed sets out the red oak, Crooked Lane and Sandy Point calls and describes the authority for its survey. The Sewalls later released the disputed title to Harvard.","deed"],
    ["1693-11-18","1696-05-04","Samuel and Hannah Sewall • Merriconeag Neck grant","Massachusetts assigned the Sewalls 1,000 acres against a former Endicott award held by Hannah’s father, John Hull. It overlapped Harvard’s claim and was distinct from the 500 acres purchased from Scottow. A 500-acre Pennicook award followed.","college"],
    ["1696-05-04",null,"Sewall release to Harvard • two disputed Merricaneag holdings","Samuel and Hannah Sewall released the 500 acres obtained through Scottow and the separate 1,000-acre Massachusetts grant to Harvard. Their release addresses these two chains. The competing claims of Cole–Purrington and Wharton continued.","college"]
  ];
  for (const [from, until, name, evidence, source] of claims) {
    const citation = source === 'adverse' ? ' Harvard College Papers, Merricaneag Neck Papers, item 384.' :
      source === 'college' ? ' Harvard College Book III, pp. 101–102.' : '';
    window.authorityRecords.push({region: 'Maine', from, until, name, status: 'claim',
      detail: evidence + citation + ' Casco Bay lies beyond the registered shore of this sheet.', url: sources[source]});
  }
}

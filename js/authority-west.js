// Geometry is in zoom-5 artwork pixels. See reports/authority-west.md for registration.
// The visible Staten Island landmass, clipped to the illustrated sheet.
// The northwestern edge follows the Kill van Kull and the Arthur Kill.
const statenIslandGrantRing = [[65,7380],[91,7353],[128,7335],[171,7343],
  [204,7341],[246,7328],[283,7324],[323,7326],[337,7363],
  [348,7405],[351,7444],[326,7492],[303,7545],[254,7561],
  [226,7595],[151,7632],[65,7636]];
const pagganckShore = [[421,7229],[428,7225],[432,7226],[435,7229],[435,7234],
  [432,7238],[426,7239],[424,7237],[425,7231],[422,7233]];
{
  const hudson = 'Hudson Valley and Manhattan';
  const island = 'Long Island';
  const archive = 'https://encyclopedia.nahc-mapping.org/document/';
  const mohican = 'https://www.mohican.com/wp-content/uploads/2025/07/Tribal-History-Timeline_Mohican.Com_.pdf';
  const montauk = 'https://preservationlongisland.org/wp-content/uploads/2018/08/McGovern-2015-Disrupting-the-Narrative_-Labor-and-Survivance-for-the-Montaukett.pdf';
  const fortCourt = 'https://www.newnetherlandinstitute.org/application/files/4616/8372/5016/Fort_Orange_Records_16561678.pdf';
  const transfer = 'https://www.archives.nyc/blog/2017/5/4/the-dutch-the-english-part-4-invasion';
  const restored = 'https://www.archontology.org/nations/us/new_york/01_polity_1673_74.php';
  const localCourts = 'https://history.nycourts.gov/about_period/local-courts-in-new-netherland/';
  const oaths = archive + 'minute-qualifying-magistrates-several-towns';
  const districtInstructions = archive + 'minute-instructions-schout-and-magistrates-have-been-sent-long-island-south-river-esopus';
  const summons = archive + 'summons-english-towns-long-island-and-westchester-send-delegates-new-orange';
  const refusal = archive + 'answer-town-southampton-refusing-swear-allegiance-dutch-government';
  const delegates = archive + 'answer-dutch-authorities-petition-delegates-five-english-towns-long-island';
  const laws = 'https://history.nycourts.gov/about_period/hempstead-convention/';
  const southampton = 'https://ny-southampton.civicplus.com/207/Historic-Documents';
  const commissioners = 'https://upload.wikimedia.org/wikipedia/commons/d/d6/Report_of_the_regents_of_the_University%2C_on_the_boundaries_of_the_state_of_New_York_%28IA_reportofregentso03univ%29.pdf';
  const eastTowns = 'https://www.cga.ct.gov/hco/books/The_Judicial_and_Civil_History_of_CT.pdf';
  const shinnecock = 'https://www.bia.gov/sites/default/files/media_document/004_pf.pdf';
  const revolt = 'https://www.originalsources.com/Document.aspx?DocID=UF5Y36TM532PGB7';
  const esopus = 'https://clerk.ulstercountyny.gov/sites/default/files/resources/Nicolls%20Esopus%20Peace%20Treaty_2015.pdf';
  const lenape = 'https://americanindian.si.edu/nk360/lenape-homeland/new-york/pdf/Lenape-Classroom-Connections.pdf';
  const towns = 'https://documents.dps.ny.gov/public/Common/ViewDoc.aspx?DocRefId=%7BCFF0AF6B-E944-4FC5-B769-FEE4F6F3E414%7D';
  const eastOfFortPond = [[4097,6375],[4116,6446],[4121,6490],[4307,6442],[4307,6328],[4140,6324]];
  // The shoreline mask supplies the estuary and the irregular south end of Manhattan.
  const wallCore = [[423,7183],[461,7188],[466,7196],[444,7208],[417,7208]];
  const manhattan = [[614,6831],[590,6833],[582,6839],[573,6862],[555,6883],[556,6895],[547,6926],[532,6941],[473,7052],[463,7057],[450,7092],[437,7115],[427,7189],[428,7203],[434,7203],[460,7186],[487,7182],[500,7173],[500,7150],[505,7140],[498,7133],[498,7125],[503,7111],[516,7091],[538,7070],[553,7050],[559,7037],[556,7023],[567,7015],[568,7005],[583,6993],[583,6984],[575,6967],[576,6925],[571,6913],[573,6904],[595,6868],[594,6863],[602,6862],[618,6841],[616,6831]];
  const nicollsCharter = 'https://upload.wikimedia.org/wikipedia/commons/a/a3/Treatise_upon_the_estate_and_rights_of_the_corporation_of_the_city_of_New_York%2C_as_proprietors_%28IA_cu31924070686773%29.pdf';
  const ehRecords = 'https://ehtrustees.com/about/history/1600s/';
  const ehNicolls = 'https://www.digitallongisland.org/record/2159';
  const ehDongan = 'https://ehtrustees.com/about/dongan-patent/dongan-patent-text/';
  const shRecords = 'https://narf.org/nill/bulletins/federal/documents/shinnecock_indian_nation.html';
  const countyAct = 'https://empirestateplaza.ny.gov/1683-act';
  const shNation = 'https://www.shinnecock-nsn.gov/who-we-are';
  const gardiner = 'https://www.newyorkfamilyhistory.org/knowledgebase/manors-new-york-part-one';
  const gardinersIsland = [[3764,6228],[3780,6228],[3899,6320],[3900,6342],[3880,6416],[3856,6462],[3840,6462],[3847,6415],[3767,6344]];
  const smith = 'https://upload.wikimedia.org/wikipedia/commons/4/47/Records_of_the_town_of_Smithtown%2C_Long_Island%2C_N.Y._-_with_other_ancient_documents_of_historic_value_%28IA_recordsoftowno00smit%29.pdf';
  const upperTransfer = 'https://www.newnetherlandinstitute.org/application/files/2616/8372/5025/Court_Minutes_of_Albany_Rennselaerswyck_and_Schenectady_1668-1673_Vol_I.pdf';
  const leisler = 'https://history.nycourts.gov/case/jacob-leisler-treason-trial/';
  const southold = 'https://www.southoldtownny.gov/DocumentCenter/View/12030/European-Settlement-of-Southold';
  const northFork = [[2510,6580],[2900,6500],[3440,6150],[3750,6100],[3750,6200],[3540,6301],[3449,6302],[3400,6329],[3367,6379],[3334,6393],[3325,6411],[3355,6429],[3352,6484],[3220,6570],[3110,6600],[2986,6716],[2820,6719],[2530,6670],[2517,6610]];
  const staten = 'https://s-media.nyc.gov/agencies/lpc/arch_reports/1613.pdf';
  const southForkWest = [[3509,6533],[3586,6730]];
  // Straight town division runs from the Sag Harbor vicinity to the ocean.
  // Follow open water closely enough to exclude Shelter and Gardiners islands.
  const eastHampton = [...southForkWest,[4330,6430],[4310,6330],[4110,6340],[3922,6460],[3795,6470],[3760,6415],[3575,6429],[3550,6517]];
  const initialEastHampton = [...southForkWest,[4015,6540],[3984,6487],[3922,6460],[3795,6470],[3760,6415],[3575,6429],[3550,6517]];
  const southamptonTown = [...southForkWest,[3180,6900],[2591,7093],[2591,7008],[2840,6717],[2900,6720],[3006,6715],[3131,6772],[3190,6754],[3251,6683],[3333,6641],[3370,6564],[3410,6540],[3470,6540]];
  const records = [];
  function add(region, from, until, name, status, detail, url, geometry, options) {
    const record = {region, from, until, name, status, detail, url, ...options};
    if (geometry) record[Array.isArray(geometry[0]) ? 'ring' : 'point'] = geometry;
    records.push(record);
  }
  function h(...args) { add(hudson, ...args); }
  function li(...args) { add(island, ...args); }

  const plumIsland = [[3658,6171],[3662,6168],[3662,6163],[3668,6156],[3682,6154],[3685,6148],[3692,6144],[3692,6142],[3703,6137],[3723,6143],[3727,6142],[3734,6134],[3743,6135],[3739,6140],[3733,6141],[3730,6144],[3724,6144],[3719,6147],[3704,6147],[3699,6152],[3699,6160],[3682,6192],[3679,6191],[3677,6183],[3672,6178],[3660,6176]];
  li('1659-05-07',null,'Plum / Plumb Island • Wyandanch deed to Samuel Wyllys','deed-extent',
    'Wyandanch conveyed the island to Samuel Wyllys of Hartford. Southold proprietors also asserted shares through their own conveyances. The mapped shore follows the island opposite Orient Point in the source artwork, with the smaller coastal features generalized. Andros confirmed Wyllys’s claim in 1675. Albany Deed Book I, p. 15, April 27 Old Style.',
    'https://lihj.cc.stonybrook.edu/2022/articles/wyandanch-and-the-dispossession-of-indian-land-on-long-island-new-yorkgrand-sachem-puppet-or-culture-broker/',plumIsland);
  li('1666-06-01',null,'Plum Island and Wading Creek • Southold shares to John Youngs','deed-extent',
    'Gidion and Joseph Youngs, Robert Tresteane, Barnabas Winnes, Mary Reeve, Thomas Mapes, Samuell King and fellow proprietors conveyed their shares in Plum Island and the Pauquaconsuck meadows to John Youngs. The outline places the island in which they claimed undivided interests; their fractional shares and the meadows have no separate bounds. Wyllys claimed the island independently. Southold Town Records, Liber A, pp. 76 and 105, copies of one May 22 Old Style deed.',
    'https://thereevesproject.org/data/tiki-index.php?page=1651-1682_NY_Southold_Town_Records_Liber_A',plumIsland);
  li('1675-04-12',null,'Plum Island • Wyllys manor and successor farms','english',
    'Governor Edmund Andros granted Samuel Wyllys of Hartford manorial rights on April 2 Old Style. Wyllys grazed livestock here while living elsewhere. Later sales divided the estate into farms. The shoreline places Plum Island only. Great Gull, included in the combined 820 acres reported by French, is omitted. The competing Southold interests and Wyandanch’s earlier conveyance remain separate. New York Land Patents IV, pp. 97–98.',
    'https://www.newyorkfamilyhistory.org/knowledgebase/manors-new-york-part-two',plumIsland);
  const brookhavenBookOne = 'https://upload.wikimedia.org/wikipedia/commons/0/00/Records_of_the_town_of_Brookhaven%2C_Suffolk_County%2C_N._Y._.._%28IA_cu31924064122769%29.pdf';
  li('1664-06-20',null,'Old Man’s to Wading River • grazing and timber rights','claim',
    'Mayhew of Setawke granted the use of pasture and timber between Old Man’s and Wading River to the Connecticut committee for Setauket. The town book identifies these specific rights and records goods ordered for Mayhew. The inland limit is absent. The point places Setauket, the beneficiary town. Brookhaven Town Records, Book A, p. 9, printed pp. 12–13, June 10 Old Style.',brookhavenBookOne+'#page=32',[2010,6683]);
  li('1664-06-20',null,'Old Man’s • Massetewse and Sunke Squaw deed','claim',
    'Massetewse and the Sunke Squaw transferred their interest in the tract called Old Man’s to the inhabitants of Setauket for goods. The adjoining receipt acknowledged that some items remained undelivered. This deed is separate from Mayhew’s pasture and timber grant of the same day. The point places Setauket; the limits of Old Man’s were not stated. Brookhaven Town Records, pp. 12–13, June 10 Old Style.',brookhavenBookOne+'#page=32',[2010,6683]);
  li('1664-06-20',null,'Oacambamack • Tobaccus’s south-side purchase','claim',
    'Unkechaug sachem Tobaccus conveyed south-side lands and meadows to the Brookhaven purchasers. In March 1665 he acknowledged payment through Daniell Lane of six pounds ten shillings and four coats and denied having sold land to John Scott. The Fire Place and Carmans River vicinity locates the transaction, but its corners have not been registered. Brookhaven Town Records, pp. 14–15, bill of sale dated June 10 Old Style.',brookhavenBookOne+'#page=34');

  const wappingDeeds = 'https://exhibitions.nysm.nysed.gov/publications/bulletin/511-20361.pdf#page=78';
  const poughkeepsieVicinity = [476,4760];
  h('1680-06-25',null,'Pietawickquassik / Wynachkee • Viele gift','claim',
    'Kashekan (Calkoen), Waspacheek (Spek) and Pillippuwas, acting also for Awannis, made a gift to Arnout Cornelise Viele. It included three flats near Casper Creek, adjoining woods and waters extending to the second falls of Wappinger Creek, Matapan. The point places the Poughkeepsie vicinity. Early Records of Albany II, pp. 84–85, June 15 Old Style.',wappingDeeds,poughkeepsieVicinity);
  h('1683-05-15',null,'Pooghkepesingh / Minnissingh • Massany’s farm and waterfall gifts','claim',
    'Massany declared before notary Adrien van Ilpendam that he had given a farm each to Pieter Lansingh and Jan Smeedes and a waterfall for a mill. Witnesses testified concerning his right to convey the land. The point marks Poughkeepsie, without assigning the lost farm boundaries. New York Colonial Documents XIII, p. 571, May 5 Old Style.',wappingDeeds,poughkeepsieVicinity);
  h('1685-08-09',null,'Minnisink • owners’ deed to Sanders and Harmense','claim',
    'Paighew, Bissocohquesn, Seen-erwach, Packhasn, Tangontito, Greveraet, Meraquaes, Misquenerose and Lames conveyed land to Robert Sanders and Myndert Harmense. The tract lay on the east bank north of Saveryn’s land. The later patent overlapped the Rombout claim between Casper and Wappinger creeks. Poughkeepsie locality point. Land Patents V, pp. 575–578, July 30 Old Style.',wappingDeeds,poughkeepsieVicinity);
  h('1686-05-30',null,'Long Reach / Keeckachhameck • owners’ deed to Maria Sanders','claim',
    'Napihamptett, Quach, Nackenwow, Wauwe, Woot, Rockquamoke, Sinnick and Tochquamin conveyed land to Maria Sanders. The calls run up Wappinger Creek to Keeckachhameck and west to Aquawresinck on the Hudson. It contributed to the later Minisinck patent. The point marks the Poughkeepsie vicinity. Land Patents V, pp. 578–580, May 20 Old Style.',wappingDeeds,poughkeepsieVicinity);
  h('1688-05-06',null,'Kaghqueront’s conveyance • inland Poughkeepsie lands','claim',
    'Kaghqueront and other owners conveyed lands inland of the Hudson under a Dongan purchase license. The recital locates them among the Sanders–Harmense, Schuyler, Rombout and Peter the Brewer holdings. The state museum identifies them with the later Cuyler patent. The abstract does not specify the buyers’ names. The point locates the Poughkeepsie vicinity. Land Patents VII, pp. 143–145, April 26 Old Style.',wappingDeeds,poughkeepsieVicinity);
  h('1696-07-04',null,'Aquasing / Crum Elbow Creek • Ten Eyck deed','claim',
    'Ninham, Willem, Mattasiwanck, Quagan and Rapawees conveyed land and water from the Hudson along Aquasing eastward toward the Valkil (Fall Kill) to Hendrick Ten Eyck. The tract entered the Great Nine Partners claim in 1697. The river and inland corners are unregistered. FDR Heritage Museum deed, June 24 Old Style, cited by Smith, New York State Museum Bulletin 511, p. 66.',wappingDeeds);

  const mattituckDeed = 'https://static1.squarespace.com/static/590be125ff7c502a07752a5b/t/5e12601b62ad5d43f3ca4026/1578262584155/Craven%2C%2BCharles%2BEdmiston%2C%2BA%2BHistory%2Bof%2BMattituck%2C%2BLong%2BIsland%2C%2BN.Y..pdf#page=11';
  const corchaugRecords = 'https://www.southoldtownny.gov/DocumentCenter/View/12029/Amanhansuck-or-Corchaug-the-History-of-Southolds-Original-People';
  const robinsIsland = [[3187,6587],[3189,6583],[3192,6583],[3192,6591],[3209,6589],[3216,6594],[3217,6603],[3215,6609],[3220,6617],[3222,6631],[3216,6626],[3206,6624],[3200,6620],[3193,6607],[3194,6603],[3197,6604],[3199,6596],[3191,6598],[3188,6595]];
  li('1649-03-31',null,'Mattatuck • Uxsquepassem and brothers’ deed','claim',
    'Uxsquepassem, Weewacup, Nowconneey and Neesantquaggus conveyed Mattatuck to Theophilus Eaton and Stephen Goodyear for New Haven. The deed followed Conegums Creek and the canoe portage east, between the Sound and bay, west toward Ucquebaak as far as the sellers held rights. It preserved the sachem’s ancestral rights to deer skins from Indigenous water hunts and canoes drawn ashore. The point locates Mattituck generally. The English deed gives March 21, 1648, interpreted in the contemporary legal year. Brookhaven Printed Records I, p. 76.',mattituckDeed,[3050,6570]);
  li('1658-06-05',null,'Mattatock and Akkabawke • New Haven grant to Southold','claim',
    'The New Haven court accepted Southold’s request to acquire the lands from the jurisdiction for seven pounds. The deputies accepted the terms and the town paid in wampum the next year. The western extent of the earlier purchase remains indefinite. Point at Mattituck. New Haven General Court, May 26, 1658 Old Style, quoted by Craven, p. 16.',mattituckDeed,[3050,6570]);
  li('1665-12-17',null,'Southold / Corchaug • North Fork confirming deed','claim',
    'Forty-three Corchaug signatories, including Ambusco and Paucamp, confirmed prior purchases to John Yongs, Barnabas Horton and Thomas Mapes on behalf of Southold. The bounds run from Wading Creek (Pauquaconsuk) to Plum Island, between the Sound and the Peconic waters, including Corchaug and Mattatuck. The approximate outline reuses the same geographic calls as the 1676 provincial patent. Household occupation, Corchaug planting rights and rights in individual islands had separate histories. December 7 Old Style. Southold Town Records II, pp. 6–8.',corchaugRecords+'#page=9',northFork);
  li('1641',null,'Robins Island • Farrett transfer to Goodyear','deed-extent',
    'James Farrett selected Robins Island as part of his 12,000-acre allowance from the Earl of Stirling and conveyed his interest to Stephen Goodyear of New Haven. Goodyear later transferred the island to Nathaniel Sylvester and associates. The artwork supplies the shoreline. The 1665 Corchaug release is a separate instrument.',
    'https://ldsgenealogy.com/NY/books/History-of-Suffolk-county-New-York-1683-part-105.htm',robinsIsland);
  li('1665',null,'Roberts / Robins Island • Corchaug quitclaim','claim',
    'Corchaug signatories relinquished their claim to Roberts Island to confirm Poggatacut’s earlier conveyance to Nathaniel Sylvester. The ring follows the island shown in Peconic Bay, generalized from the artwork’s shoreline. The exact execution day and the relationship to older purchases through Goodyear require comparison with the recorded instrument. Southold Town Records I, pp. 255–256.',corchaugRecords+'#page=9',robinsIsland);
  li('1664',null,'Hog Neck • Corchaug planting rights','claim',
    'Southold’s town meeting assigned Corchaug families planting ground at Hog Neck, conditional on a fence around their corn acceptable to the town viewers. The land available was near South Harbor. The point locates the Southold vicinity. The extent of the 1664 ground is uncertain. Southold Town Records I, p. 365.',corchaugRecords+'#page=8',[3232,6427]);
  li('1685-08',null,'Corchaug Pond / South Harbor • 120 acres reserved','claim',
    'Southold set aside 120 acres for Corchaug use, required fencing and restricted use of the surrounding common woodland. Corchaug residents claimed the whole neck. A reported 1691 oral arrangement involved Indian Neck, and evidence for abandoning South Harbor is disputed. The point places the Southold vicinity. Southold Town Records II, p. 482 and town historian’s discussion.',corchaugRecords+'#page=11',[3232,6427]);
  li('1667-07-11',null,'Momeweta / Little Hog Neck • Wells grant','claim',
    'Southold’s town officers conveyed Little Hog Neck (Nassau Point) and a half interest in the beach leading to it to William Wells in settlement of a cattle claim. The point locates the peninsula. The beach share and location of its inland limit remain unresolved. July 1 Old Style. Southold Town Records I, p. 229.',corchaugRecords+'#page=9',[3250,6553]);

  const livingstonPapers = 'https://findingaids.library.nyu.edu/cbh/arms_1974_018_robert_livingston/contents/aspace_f7ce7a14eb6b69062534219545ddc0ce/';
  const livingstonPatents = 'https://www.e-rara.ch/download/pdf/24036980.pdf#page=52';
  const saratogaPatent = 'https://upload.wikimedia.org/wikipedia/commons/a/a4/Our_county_and_its_people-_a_descriptive_and_biographical_record_of_Saratoga_County%2C_New_York_%28IA_ourcountyitspeop00ande%29.pdf#page=33';
  h('1683-08-05',null,'Sarachtogoe / Ochseratongue / Amissohaendiek • Indigenous deed','claim',
    'Mohawk proprietors conveyed lands on both sides of the Hudson to Cornelius van Dyck, Peter Schuyler, Jan Jansen Bleecker and Johannes Wendell. Contemporary names for the tract also include Ochsechrage. The Hoosic and Batten Kill valleys establish the river reach. The transverse extent followed the owners’ title. Mohican participation and claims are documented separately. July 26 Old Style, recited in the subsequent patent. Land Patents V, p. 159.',saratogaPatent);
  h('1684-11-14',null,'Saratoga • Dongan patent','claim',
    'Governor Dongan patented the Hudson lands and islands recited in the 1683 deed to Cornelius van Dyck, Jan Jansen Bleecker, Peter Schuyler, Johannes Wendell, Dirck Wessels, David Schuyler and Robert Livingston. Woodlands and tributaries were included. The inland reach is unresolved. The patent was reissued in 1708. November 4 Old Style. New York Land Patents V, p. 159.',saratogaPatent);
  h('1649-05-27',null,'Claverack • Potamkasik Patkock and Stichsoock deed','claim',
    'Mohican owners Keeseway and Skinaias signed the sale to Brandt van Slichtenhorst for the patroon of Rensselaerswyck. The July 1649 marginal note and later notarial confirmation are on the same sheet. The place names do not establish parcel corners. Robert Livingston Papers, 1974.018, series 1, box 1 folder 3.',livingstonPapers);
  h('1670-06',null,'Claverack • notarial confirmation of the Keeseway sale','claim',
    'Keeseway, Anahamet, Andries Toller, Jeremias van Rensselaer and others signed a notarial record confirming the 1649 Potamkasik Patkock and Stichsoock sale. Robert Livingston certified the copy. The Dutch copy is dated June 15; the calendar is unverified. Robert Livingston Papers, series 1, box 1 folder 3.',livingstonPapers);
  h('1683-07',null,'Roeloff Jansen’s Kill • Livingston purchase','claim',
    'The Indigenous proprietors conveyed the river flats to Robert Livingston. The archival collection preserves Dutch and English copies, the goods account and a map sketch. Dates differ among later recitals. The subsequent patent describes approximately 2,000 acres. The sheet omits the creek. Robert Livingston Papers, series 1, box 1 folders 5–6.',livingstonPapers);
  h('1684',null,'Roeloff Jansen’s Kill • round and long flats division','claim',
    'Robert Livingston and Gerritt Teunisse and Maste Cornelis, acting for Dirck Wessels, divided the inland flats. Livingston took the round flat and Wessels the long flats. The signed Dutch agreement survives with damage at its central fold. The document description does not identify acreage or surveyed corners. Robert Livingston Papers, series 1, box 1 folder 7.',livingstonPapers);
  h('1684-11-14',null,'Roeloff Jansen’s Kill • Dongan patent to Livingston','claim',
    'Governor Dongan patented the upper Hudson tract purchased by Robert Livingston in 1683, described as roughly 2,000 acres near the creek. The subsequent Manor of Livingston combined these lands with Tackanick and intervening territory. This instrument is separately recited in the later manor proceedings. November 4 Old Style.',livingstonPatents);
  h('1685-08',null,'Tachkanak / Taghkanic • survey and preliminary agreement','claim',
    'The Tachkanak articles include a survey return, a list of measurements and an agreement with the Indigenous owners listing goods. Joris Aertsen van den Baast, Johannis Benson and Teunis signed. The Dutch papers bear August 1, with calendar unverified. The sealed contract followed at Albany. Robert Livingston Papers, series 1, box 1 folder 10.',livingstonPapers);
  h('1685-08-20',null,'Tachkanak / Taghkanic • owners’ sealed contract of sale','claim',
    'Tataemshatt, Machwe, Tawihaes, Niehotowaw, Minasees, Tantanenowa (wife of Netipo) and Mamattittawawpe signed the contract with Robert Livingston at Albany. Robert Sanders interpreted. The tract comprised about 300 acres of meadow. August 10 Old Style. Robert Livingston Papers, series 1, box 1 folder 11.',livingstonPapers);
  h('1685-09-06',null,'Tackanick / Tachkanak • Dongan patent to Livingston','claim',
    'Governor Dongan patented the meadow tract to Robert Livingston after the August purchase. The earlier June authorization and survey preceded this patent. The grant was subsequently recited in proceedings concerning Livingston Manor. August 27 Old Style.',livingstonPatents);
  h('1688-02-27',null,'Quisichkook • Claverack contract of sale','claim',
    'Tataemshatt, Manetipo, Nekantakos, Tatapenowa and Michiel signed the Claverack agreement with Robert Livingston for land behind Tachkanak. Alida Livingston had received a separate January license to purchase 400 acres for her son Phillip; the license alone does not establish the size of this deed. Two aldermen endorsed the contract in June. February 17, 1687/8 Old Style. Robert Livingston Papers, series 1, box 1 folder 13.',livingstonPapers);
  h('1697-07-17',null,'Roeloff Jansen’s Kill • My Lady and Manhagh agreement','claim',
    'My Lady and Manhagh executed the Albany agreement with Robert Livingston concerning land on the creek. Goose confirmed it in August. A later unsigned note recounts a complaint by Manhagh’s son Trioas and a renewed confirmation in 1725. No survey is given. July 7 Old Style. Robert Livingston Papers, series 1, box 1 folder 15.',livingstonPapers);

  const mohawkFlats = 'https://mail.schenectadyhistory.org/resources/patent/06.html';
  const mohawkIslandVicinity = [683,2285];
  h('1664',null,'Schenectady Great Flat • farms no. 1 Dutch grant','claim',
    'The later English confirmation recites a 1664 Stuyvesant grant. The first tract lay west of Van Curler’s farm beside a kill and creek, and the second between river and woodland. The Dutch instrument’s exact date and named grantee need verification. The later confirmation names Catalyntje, Arent Bratt’s widow. The point places the settlement. Schenectady County Historical Society, D 906.',
    'https://schenectadyhistorical.org/wp-content/uploads/2022/07/Historic-Manuscripts-Collection-Deeds-2021.pdf#page=62',mohawkIslandVicinity);
  h('1685-11-19',null,'De Willegen / Willow Flat • Van Olinda and Van Coppernol','claim',
    'Governor Dongan granted Pieter Van Olinda and Claas Willemse Van Coppernol the flat at Stone Creek. The call runs downstream 349 rods. Pearson records 33 morgens (66 acres and 90 rods) with 200 acres of adjoining woods. Van Coppernol had the western half and Van Olinda the eastern. The farm is below Port Jackson, outside the map’s registered river detail. November 9 Old Style. Pearson, Schenectady Patent, p. 185, note 4.',
    'https://www.schenectadyhistory.org/resources/patent/vanolinda.html');
  const greatFlatFarms = [
    [3,'Sander Leendertse Glen',null,null],
    [5,'Willem Teller','1667-07-09','491'],
    [6,'Gerrit Bancker','1667-05-07','382'],
    [7,'Pieter Jacobse Bosboom','1668-05-19','552'],
    [8,'Marten Cornelise van Isselsteyn','1668-04-23','527'],
    [9,'Simon Volckertse Veeder','1667-01-25','310'],
    [10,'Teunis Cornelise Swart','1667-01-26','309']
  ];
  for (const [number, grantee, confirmed, reference] of greatFlatFarms) {
    const tract = 'Schenectady Great Flat • farms no. ' + number;
    const bounds = 'The paired farms lay in the Great Flat west of Arent van Curler’s farm. The point places Schenectady. Individual farm lines are unresolved on the illustrated sheet.';
    const citation = ' Pearson, Schenectady Patent, ch. VI, farms no. ' + number + (reference ? ', citing Patents ' + reference : '') + '.';
    h('1664-06-16',null,tract + ' • Dutch patent','claim',
      'Petrus Stuyvesant granted the paired farms to ' + grantee + '. ' + bounds + citation,mohawkFlats,mohawkIslandVicinity);
    if (confirmed) h(confirmed,null,tract + ' • Nicolls confirmation','claim',
      'Governor Richard Nicolls confirmed the earlier Dutch grant to ' + grantee + '. ' + bounds + citation,mohawkFlats,mohawkIslandVicinity);
  }
  h('1668-06-12',null,'Schenectady Great Flat • Catelyn de Vos, farms no. 1','claim',
    'Governor Nicolls patented the two farms west of Van Curler’s land to Catelyn de Vos, widow of Arent Bratt. An archival copy recites a 1664 Dutch grant and identifies creek, river and woodland boundaries. It describes 27 and 22 acres. Her much later will gives different areas. June 2 Old Style. Patents 590, Pearson, p. 63, and Schenectady Historical Society D 906.',mohawkFlats,mohawkIslandVicinity);
  h('1668-06-25',null,'Schenectady Great Flat • de Vos and Van Ditmars replacement patent','claim',
    'Governor Nicolls issued a new patent for the two no. 1 farms to Catelyn de Vos and her husband Barent Janse van Ditmars on June 15 Old Style. The point places Schenectady. Patents 593, Pearson, p. 63.',mohawkFlats,mohawkIslandVicinity);
  h('1667-05-09',null,'Schenectady Great Flat • Van Eps farms no. 2 confirmation','claim',
    'Governor Nicolls confirmed the administrators’ April 29, 1664 sale of Brouwer’s paired farms to Cornelis van Ness for Jan Dirkse van Eps. The point places Schenectady near the Great Flat. April 29 Old Style. Patents 392 and Deeds II:469, Pearson, p. 63.',mohawkFlats,mohawkIslandVicinity);
  h('1667-06-15',null,'Schenectady Great Flat • Van Woggelum farms no. 4','claim',
    'Governor Nicolls patented the foremost and hindmost farms to Pieter Adrianse Soegemakelyk (Van Woggelum), fourteen and twelve morgens respectively. The point places Schenectady near the Great Flat. June 5 Old Style. Patents 478, Pearson, p. 64.',mohawkFlats,mohawkIslandVicinity);
  h('1672-08-31',null,'Tawalsuntha / Normans Kill • Van Baal patent','claim',
    'Governor Lovelace granted Jan Hendrickse van Baal land on both banks, from the Sandy Hills northwest to a projecting tract, including woods and meadow. Later Albany deeds recite August 21 Old Style. The historical society indexes its copy one day earlier. Rensselaerswyck surrounded the patented land. The corners are unregistered. Albany Deed Book 17, pp. 376–381, and Schenectady Historical Society D 743.',
    'https://mckownville.org/historypdfs/1deeds/bk17p376-81transcript.pdf#page=1');
  h('1667-05-11',null,'Beverwyck • Schermerhorn’s two lots and courtyard','claim',
    'Governor Nicolls confirmed Jacob Hansen Schermerhorn’s two house lots and courtyard in Beverwyck on May 1 Old Style. The photostat catalogue gives an impossible sixteenth-century date for the underlying Stuyvesant grant. The point locates Beverwyck. Schenectady County Historical Society, Historic Manuscripts D 727.',
    'https://schenectadyhistorical.org/wp-content/uploads/2022/07/Historic-Manuscripts-Collection-Deeds-2021.pdf',[1007,2701]);
  h('1662-11-12',null,'Marten’s / Van Slyck’s / Wemp’s Island • Stuyvesant patent','claim',
    'Stuyvesant patented the Mohawk River island across the Binnen Kil from Schenectady to Jan Barentse Wemp and Jacques Cornelise Van Slyck, heir of his brother Marten. The Schenectady Historical Society has a photograph of the original (D 348A) and a translation (D 2122). The point marks the adjacent settlement. The island shore is absent.',
    'https://schenectadyhistorical.org/wp-content/uploads/2022/07/Historic-Manuscripts-Collection-Deeds-2021.pdf#page=25',mohawkIslandVicinity);
  h('1667-04-23',null,'Marten’s Island • Nicolls confirmation','claim',
    'Governor Nicolls confirmed shares to Jacques Cornelise Van Slyck and Sweer Theunissen, husband of Wemp’s widow. The main island and smaller island comprised about 82 acres. The patent set aside twelve acres for Theunissen before the division. The point marks Schenectady opposite the islands. April 13 Old Style. Pearson, Schenectady Patent, p. 77, citing Patents 357, 1469 and 1474.',mohawkFlats,mohawkIslandVicinity);
  h('1694-09-23',null,'Marten’s Island • Theunissen heirs’ share','claim',
    'An English confirmatory patent granted Sweer Teunise’s heirs the specified island share and the smaller island behind it across a creek, together 22 morgens (44 acres). The point marks the neighboring Schenectady settlement. September 13 Old Style. Pearson, Schenectady Patent, pp. 77–78.',mohawkFlats,mohawkIslandVicinity);
  h('1670-11-19',null,'Varkens / Hog Island • Bosboom confirmation','claim',
    'The English patent confirmed Pieter Jacobse Bosboom’s claim to the small island north of Van Slyck’s Island, adjoining Sweer Teunise and Jacques Cornelise, about three morgens or six acres. In 1694 Mohawk sachem Rodè testified that Mohawk owners had granted Varkens Island to Marten Cornelise. The point marks nearby Schenectady. November 9 Old Style. Patents 651 and Colonial Manuscripts XXXIX:216, in Pearson, p. 79.',mohawkFlats,mohawkIslandVicinity);
  h('1699-01-12',null,'Kruysbessen / Gooseberry Island • Schenectady allotment','claim',
    'Justice Johannes Sanderse Glen and Schenectady’s common council conveyed this north-side island west of Spuyten Duyvel Island to Gysbert Gerritse Van Brakel. The price was 32 beavers, payable over three years. A conveyance to Jellis Fonda followed in 1702. The point marks the town near the islands. January 2, 1698/9 Old Style. Pearson, Schenectady Patent, p. 78, Toll Papers.',mohawkFlats,mohawkIslandVicinity);
  h('1667-06',null,'Great Island at Niskayuna • Mohawk conveyance to Hilletie','claim',
    'Mohawk owners conveyed the Great Island in the Mohawk River to Hilletie Cornelise Van Slyck (Van Olinda). Pearson gives June 1 and June 11 in different chapters. Month precision preserves the uncertainty. The island covered about 80 acres in Pearson’s account. Its outline is unavailable on this sheet. Pearson, Schenectady Patent, pp. 77 and 185.',mohawkFlats);
  h('1668-05-18',null,'Great Island at Niskayuna • Nicolls confirmation','claim',
    'Governor Richard Nicolls confirmed Hilletie Van Olinda’s island title after the Mohawk conveyance. May 8 Old Style. The island later passed to Johannes Clute. Pearson, Schenectady Patent, pp. 77 and 185.',
    'https://www.schenectadyhistory.org/resources/patent/vanolinda.html');
  h('1671-08-12',null,'Great Island at Niskayuna • ratification for Johannes Clute','claim',
    'The New York governor and council ratified Hilletie and Pieter Van Olinda’s conveyance of the island to Johannes Clute. The deed is reported under March 4, 1669; the couple conveyed again in 1705/6. August 2 Old Style. General Entries IV, p. 283, in Pearson, Schenectady Patent, p. 77.',mohawkFlats);

  const albanyManuscripts = 'https://newnetherlandinstitute.org/wp-content/uploads/2025/05/A_Guide_to_Dutch_Manuscripts_Relating_to_New_Netherland_in_United_States_Repositories_2015_update.pdf#page=44';
  h('1665-03-31',null,'Moordenaers Kil • purchase by Teunissen, Cloet and Bruyn','claim',
    'Indigenous sellers contracted with Juriaen Teunissen, Jan Cloet and Jan Hendrickssen Bruyn for land on the Moordenaers Kil. New York State Library manuscript 12303 preserves a photostat with a map. The guide gives March 21/31 and leaves the sellers unnamed. The accompanying plan has yet to be matched to the sheet. Gehring, Guide to Dutch Manuscripts, item 171.',albanyManuscripts);
  h('1665-09',null,'Anahemsicos / Long Island • Van Schaeick and Schuyler deed','claim',
    'An Indigenous deed to Goosten Gerritsz van Schaeick and Phillip Pietersz Schuyler identifies this island between the Second and Third Kils. The upper river and island are absent from the artwork. The manuscript guide gives September 11 without identifying the calendar. The inventory retains month precision. NYSL manuscript 13308, photostat, original unlocated. Gehring, Guide to Dutch Manuscripts, item 172.',albanyManuscripts);
  h('1667-08-05',null,'Conestagioene / Niskayuna • two Mohawk River flats','claim',
    'Mohawk owners conveyed two flats at Conestagioene to Barent Reyndertsz and Harmen Vedder on July 26 / August 5. The archived description identifies neither flat’s corners. A later confirmation addressed hunting and pasture rights. NYSL Albany Notarial Papers SC10031, box 1, A6. Dutch Settlers Society of Albany Yearbook VI, p. 17.',
    'https://nysl.nysed.gov/msscfa/sc10031');
  h('1682-03-14',null,'Conestagioene • confirmation reserving hunting rights','claim',
    'Theodorake and the sachems Rhode and Saggodio confirmed the earlier conveyance to Claes van Bockhooven and titles to portions held by Barent Ryndertse and Harme Vedder. Theodorake released her reserved pasture right. Indigenous hunting rights remained expressly reserved. Robert Livingston certified the Dutch copy on March 4, 1681/2 Old Style. NYSL Fort Family Papers, SC11592, dated deed and translation.',
    'https://nysl.nysed.gov/msscfa/sc11592-0');

  li('1652-12-01',null,'Naiecq / Nyack • agreement with Van Werckhoven','claim',
    'Mattano, Mattaveno and Cossikan agreed with Cornelis van Werckhoven on specified goods and a condition requiring the inhabitants to leave Naiecq. This supplements the November 22 conveyance. The point locates the Fort Hamilton vicinity. The written condition did not end Indigenous residence. Jasper Danckaerts described a Nyack village in 1679. NYSA A1810, XI:74b, Gehring, Correspondence, p. 187.',
    'https://encyclopedia.nahc-mapping.org/document/indian-deed-nyack-long-island',[400,7365]);
  h('1661-01-25',null,'Nanoseck / Little Cooper’s Island and Binnen Kil island share','claim',
    'Syne, Capachick and Nachoman conveyed their interest in one half of an island opposite the farm of Volckert Jansen and Jan Thomassen, together with nearby Nanoseck. Abraham Staats and Rutger Jacobsz interpreted. The geographical identification is disputed in the printed edition. Early Records of Albany III, pp. 50–51, notarial papers fol. 52.',
    'https://upload.wikimedia.org/wikipedia/commons/b/b9/Early_records_of_the_city_and_county_of_Albany_%28IA_earlyrecordsofci03alba%29.pdf#page=56');
  h('1661-02-08',null,'Pachonakellick / Mahikanders Island • owners’ conveyance','claim',
    'Maghsapeet (Machackniemanauw), Sansewanouwe, Paneenseen and Nipapoa conveyed their jointly held Hudson island opposite Bethlehem to Andries Herbertsen and Rutger Jacobsen. The subsequent March 10 provincial patent required surrender for compensation if the island fell within Rensselaerswyck. The sheet omits this island. NYSA A1809, IX:553–554. Fort Orange deeds and wills II, p. 285 records the same conveyance.',
    'https://digitalcollections.archives.nysed.gov/index.php/Detail/objects/53722');
  h('1663-10-04',null,'Schotack / Aepje’s Island and east-bank land • Wattavit conveyance','claim',
    'Wattavit (Wattawit) and his mother Pepewits conveyed land to Jan Tomassen and Volckert Jansen Douw. Four witnesses later affirmed Wattavit’s title to the mainland where Machack Notas’s house stood. The purchasers reported that Rensselaer had forbidden their tenant to continue tilling the island. This sheet omits the island. Fort Orange declaration of May 14, 1664, Albany County Records, printed in Collections on the History of Albany IV, p. 353.',
    'https://mckownville.org/historypages/3VanBaelsources/Page353collectionsonhis00muns-6.pdf#page=1');
  h('1663-11-03',null,'Schotack / Aepjes Island • provincial patent','claim',
    'The New Netherland government patented the island at Gooyers Kil and the east-bank parcel at Machak Notas’s former house to Volckert Jansen and Jan Tomassen. Rensselaer disputed cultivation in May 1664. The upper Hudson islands are absent from this sheet. Gehring, Guide to Dutch Manuscripts, item 170, manuscript 14008.',
    'https://www.newnetherlandinstitute.org/application/files/7116/8372/5034/Guide_to_Dutch_Manuscripts.pdf#page=38');

  h('1500','1620','Mohican council country on the upper Hudson','indigenous','Stockbridge-Munsee history locates the central fire at Schodack Island and Mohican communities along the tidal river. The early date opens the map within that longer history. The artwork omits the upper river channel and its islands.',mohican);
  h('1620',null,'Mohican communities and the Hudson trade','indigenous','The Nation dates the wars with the Mohawk, epidemics and successive colonial land agreements to the 1620s–1700. These changed control of trade and settlement. The sources do not delineate one new border after the fighting.',mohican);
  h('1500',null,'Mohawk Valley and shared upland hunting grounds','indigenous','Mohawk villages moved within the Mohawk Valley. Mohawk and Mohican families also used the Adirondack uplands. Archaeology and oral history describe overlapping hunting and travel, with no surveyed division at the western edge.','https://home.nps.gov/articles/adirondacks-native-americans.htm');
  h('1677',null,'Haudenosaunee–English Covenant Chain councils','indigenous','Mohawk and other Haudenosaunee diplomats negotiated at Albany in 1677. The council established obligations between governments. No line of territorial cession follows from the alliance.','https://nysm.nysed.gov/sites/default/files/onondaga_and_empire_a.pdf');
  h('1600','1675','Wappinger and Esopus communities of the middle Hudson','indigenous','Munsee-speaking communities including Wappinger on the east bank and Esopus on the west used the middle valley and tributaries. The written names describe shifting associations. A riverbank alone would overstate their territorial separation.','https://documents.dps.ny.gov/public/Common/ViewDoc.aspx?DocRefId=%7BC8F24162-F1BD-4EF4-B054-92AC3D00D0D1%7D');
  h('1675',null,'Mohican, Wappinger and Highlands alliances','indigenous','By 1675 a Mohican-led alliance involved Wappinger and Housatonic communities. Membership establishes diplomacy across the Highlands. The extent and duration of authority over individual valleys remain unresolved.','https://documents.dps.ny.gov/public/Common/ViewDoc.aspx?DocRefId=%7BC8F24162-F1BD-4EF4-B054-92AC3D00D0D1%7D');
  h('1683-08-18','1685-10-27','Wappinger agreement • Fishkill to Wappingers Creek','claim','Megriesken and other Wappinger signatories conveyed a tract on the east bank of the Hudson to Francis Rombout and Gulian Verplanck. The creek mouths identify its river setting on the extended base map. The time spent traveling inland does not establish a surveyed inland perimeter. The Crown issued the related patent in 1685. Deed of 8 August 1683 Old Style, Book of Patents V, p. 72, transcribed in Hasbrouck, History of Dutchess County, pp. 35–37.','https://flexpub.com/epubs/history/epub/chap_0001_split_000');
  h('1685-10-27',null,'Rombout Patent (Rumbout) • eastern Hudson bank','claim',
    'New York letters patent confirmed the Fishkill tract to Francis Rombout, Jacobus Kip and Stephanus Van Cortlandt after the separate 1683 Wappinger deed. A Dutchess County historical reconstruction puts the tract at about 85,000 acres. The east-bank line extends from the Fishkill vicinity to Wappinger Creek and resumes north of the creek. Its endpoint approximates the patent’s 500 rods along the generalized modern bank from the north side of the mouth. Holwell’s 1689 survey depicts Native fields and dwellings. The sixteen-mile inland reach remains open. The 1753 dispute map and later Plum Point ruling document competing or later southern lines. Columbia, Philipse–Gouverneur family papers, item 131, certified copy dated 17 October 1685 Old Style.',
    'https://genealogytrails.com/ny/putnam/history/pellatreau/introductorychapter.html',null,
    {boundary: [
      [[403,5064],[408,5044],[417,5041],[412,5014],[403,5010],[412,5004],
        [412,4993],[420,4924],[431,4913],[451,4857],[489,4820],[509,4788],[510,4777]],
      [[511,4772],[509,4763],[506,4761],[502,4763],[501,4757],[502,4751],
        [509,4745],[512,4737],[517,4728],[517,4718]],
    ]});
  h('1500','1626','Lenape communities of Manhattan and the estuary','indigenous','Lenape accounts identify this estuary as homeland. Seasonal gathering at Pagganck and travel on both rivers connect distinct local communities. The sources give no perimeter for an individual 1500 sachemship.',lenape);
  h('1500','1626','Lenape communities on Manahatta','indigenous','Lenape communities lived and tended fields on the island before contact. Other communities traveled here to trade and harvest. The shoreline locates that part of their homeland. Individual village territories and leadership in 1500 remain unresolved.','https://americanindian.si.edu/nk360/manhattan/native-people/native-people.cshtml',manhattan);
  h('1626','1643','Lenape communities in northern Manhattan','indigenous','Dutch accounts continue to place Indigenous communities on the north end after the reported purchase. Their village bounds and the extent of shared use across the rest of the island are unknown.','https://history.nycourts.gov/about_period/dutch-charters/',[570,6908]);
  h('1626-11-05','1664-09-08','Manhattes agreement and continuing Lenape interests','claim','On 5 November 1626 Schaghen reported receiving news of a purchase. The shore locates the island named in his letter. It omits the signers, terms and limits of actual settlement. Lenape interpretations emphasize shared use.','https://nysl.nysed.gov/newnetherland/schaghentrans',manhattan);
  h('1664-09-08',null,'Lenape land interests under English rule','unresolved','The European transfer records specify changes in provincial authority. They supply no reconstruction of Lenape tenure on particular Manhattan parcels, or of continuing access around the harbor.',lenape);
  h('1630','1661','Staten Island • patroon grants and failed settlements','claim','The West India Company granted land to Pauw. Several subsequent attempts at settlement were destroyed amid conflict with local communities. No continuous administration across the island follows from the grant.',staten);
  h('1630-08-10',null,'Staten Island • recorded conveyance to Michiel Pauw','claim',
    'The Dutch register records Krahorat, Tamekap, Tetemakwemama, Wieromies, Siearewach, Sackwewew, Wissipoock and Saheinsios conveying an interest for merchandise to Michiel Pauw. The ring follows the visible island on the artwork. Subsequent patroonships and continuing Lenape interests had distinct histories. NYSA A1880, GG:6.',
    archive+'patent-michael-pauw-staten-island',statenIslandGrantRing);
  const oudeDorpLots = [[304,7454],[313,7456],[310,7464],[304,7472],[297,7468],[298,7462]];
  const oldTownPlan = 'https://s-media.nyc.gov/agencies/lpc/arch_reports/1613.pdf#page=83';
  h('1661-08-22',null,'Staten Island • Billou and other immigrants petition for land','claim',
    'Pierre Billou and other newly arrived immigrants petitioned the Dutch council for land. The point marks the eventual Old Town settlement near northern South Beach. The petition preceded the occupied village and gives no lot perimeter. NYSA A1809, 9:735.',
    archive+'petition-several-recently-arrived-immigrants-land-staten-island',[304,7463]);
  h('1662','1664-09-08','Oude Dorp on Staten Island','dutch',
    'Stuyvesant reported in April 1664 that twelve to fourteen Dutch and French households had settled here about two years earlier. McMillen’s lot reconstruction, archaeological report figure 3.11, places them along Old Town Road near Old Town Creek and the northern end of South Beach. The outline generalizes that shore-side village cluster. The blockhouse and individual farms are below the resolution of the artwork.',
    oldTownPlan,oudeDorpLots);
  h('1664-09-08','1673-08-09','Oude Dorp under English government','english',
    'The existing village passed to English provincial government. The outline retains the documented Old Town locality, while the 1670 conveyance concerned broader island title.',
    oldTownPlan,oudeDorpLots);
  h('1670',null,'Staten Island conveyance by several sachems','deed-extent','Thirteen sachems and representatives from several Lenape communities took part in the island conveyance. The polygon shows the portion of the island visible on this sheet. Its effects on continuing settlement and use require separate evidence.','https://www.nps.gov/pagr/learn/historyculture/upload/Paterson-Great-Falls-Historic-Resource-Study-2020-Final508-2.pdf',statenIslandGrantRing);
  h('1673-08-09','1673-08-13','Staten Island • provincial handover','unresolved','The English fort on Manhattan had fallen. A Dutch council minute dated August 13 records that the island’s deputies had already submitted. The day of their appearance is uncertain.',archive+'minute-submission-dutch-towns-long-island-and-staten-island',[294,7445]);
  h('1673-08-13','1673-08-25','Staten Island • local Dutch magistracy','dutch',
    'The council recorded the islanders’ submission by August 13 and called for nominations for local offices. The outline locates the occupied district of Old Town. The minute supplies no bounds for the island magistracy.',
    archive+'minute-submission-dutch-towns-long-island-and-staten-island',oudeDorpLots);
  h('1673-08-25','1674-11-10','Oude Dorp • restored Dutch administration','dutch',
    'On August 25 the Dutch council appointed magistrates for Staten Island. The outline locates Old Town on the reconstructed house-lot plan. The officers represented island inhabitants outside this village as well. NYSA A1881, 23:32.',
    archive+'order-towns-east-end-long-island-nominate-magistrates-appointment-magistrates-staten-island',oudeDorpLots);
  h('1674-11-10','1683-11-11','Staten Island • settlements under New York','english','English provincial government resumed. In 1679 Jasper Danckaerts visited both Old Town, where several houses stood empty, and New Dorp, then continued among individual plantations. His itinerary supports continued settlement with gaps between occupied places.','https://tile.loc.gov/storage-services/service/gdc/lhbtn/13556/13556.pdf',[294,7445]);
  h('1674-11-10','1683-11-11','Oude Dorp • English administration restored','english',
    'New York resumed provincial government. Jasper Danckaerts’s 1679 itinerary distinguishes Old Town, where some houses stood empty, from New Dorp. The outline retains the Old Town locality and ends when the county act established the broader Richmond jurisdiction.',
    'https://tile.loc.gov/storage-services/service/gdc/lhbtn/13556/13556.pdf',oudeDorpLots);
  h('1683-11-11',null,'Richmond County • Staten Island','english','The November 1 Old Style county act assigned all Staten Island to Richmond County. The fill follows the visible mainland of the island, clipped at the southwest artwork edge. The act also names several small offshore islands whose individual positions are unresolved here. The 1670 conveyance by Lenape leaders remains a distinct event.',countyAct,statenIslandGrantRing);
  h('1600',null,'Hackensack and Tappan communities','indigenous','The Hackensack and lower Passaic valleys, and the corridor between Hackensack and Hudson, appear in seventeenth-century records. Leaders from several communities later joined in the Staten Island conveyance. Their separate territorial limits remain unresolved.','https://www.nps.gov/pagr/learn/historyculture/upload/Paterson-Great-Falls-Historic-Resource-Study-2020-Final508-2.pdf');
  h('1643','1646','Lenape communities and New Netherland during Kieft’s War','contested','Massacres at Pavonia and Corlear’s Hook and attacks on outlying farms disrupted colonial settlement throughout the lower estuary. The 1645 peace did not establish a single new boundary.','https://www.nps.gov/sapa/planyourvisit/new-netherland-the-dutch-commercial-colony.htm');
  // Budke's outline, fitted to eight places on both sides of the later
  // provincial boundary. See grants-west.md for the disputed western reach.
  // The first Orange County grants crossed the disputed East Jersey line.
  // The later New York confirmations and local occupations are separate.
  const coleRockland = part => 'https://ldsgenealogy.com/NY/books/History-of-Rockland-County-New-York-with-biographical-sketches-of-its-prominent-men-part-'+part+'.htm';
  const rocklandGreen = 'https://img1.wsimg.com/blobby/go/12b95fcc-1efc-4714-8361-43bd53e0e187/downloads/1clq97trs_995056.pdf#page=26';
  const nyackKuypers = 'https://nyacknewsandviews.com/blog/2026/09/k-is-for-the-kuypers/';
  const southNyackGrant = [[582,6320],[584,6298],[550,6282],[548,6304]];
  const northJansenGrant = [[584,6298],[591,6255],[563,6244],[550,6282]];
  const tallmanFarm = [[565,6238],[578,6233],[594,6236],[594,6245],
    [588,6254],[578,6252],[565,6248]];
  h('1671-04-26',null,'Nyack • Jansen’s 240-acre tract','deed-extent',
    'Philip Carteret of New Jersey granted Claes Jansen van Purmerend land north of Tappan. The recital begins at a brook, follows the Hudson 40 chains and runs 60 chains toward the mountains. The southern outline estimates those lengths from the Bight toward De Pew’s Brook. The starting brook and corner trees are uncertain. Cole, Rockland County, pp. 205–206, April 16 Old Style.',coleRockland(46),southNyackGrant);
  h('1671',null,'Nyack • Jansen’s adjoining 400 acres','deed-extent',
    'The second tract in Cornelius Clausen’s petition follows the Hudson north for 80 chains and runs west-northwest 50 chains to the mountain. The ring approximates those distances south of De Pew’s Brook. The older recital gives 1671. A later Tallman instrument refers to a November 20 patent. Jansen’s own residence here is undocumented. Cole, Rockland County, pp. 205–206.',coleRockland(46),northJansenGrant);
  h('1675','1684','Nyack • early Tallman trading locality','claim',
    'The village history dates Harman Dowesen Tallman’s arrival as a trader to 1675. Other accounts date permanent occupation to 1684. The point marks the locality on the Hudson above Nyack Brook. The Tappan used this shore for seasonal fishing and shellfish gathering. Nyack Comprehensive Plan, historical overview.',
    'https://evocloud-prod3-public.s3.us-east-2.amazonaws.com/21/media/6793.pdf#page=21',[585,6247]);
  h('1678-10-30',null,'Nyack • meadow and bog grants','claim',
    'The Clausen recital names George Carteret and describes 160 acres of meadow between Jansen and Tunis Paulson plus 20 acres crossed by a creek between Harmanus Dows and Jansen. The point places the shore near Nyack Brook. The adjoining private grants overlap in later accounts and the old watercourses have changed. Cole, Rockland County, p. 206, October 20 Old Style.',coleRockland(46),[585,6251]);
  h('1678-10-30',null,'Nyack • separate 28-acre meadow','claim',
    'The same recital identifies another grant between Herman Dows and Paulson, twenty chains from river to hill and fourteen along the hill to a great rock. The later Clausen title included this grant. The point represents the district because the rock has not been identified securely. Cole, Rockland County, p. 206, October 20 Old Style.',coleRockland(46),[584,6229]);
  h('1684',null,'Nyack • Tallman farm on the mill brook','english',
    'Dowe Hermansen Tallman, a Dutch-speaking settler under English provincial government, established a farm here. The outline places the homestead near North Broadway and Tallman Place, the Hudson shore and the mill reach west of Franklin Street. The exact divisions between the adjoining grants are unknown. The 1694 confirmation mentions house, pond and mill brook. Nyack News & Views, The Settlement Takes Shape.',nyackKuypers,tallmanFarm);
  h('1687',null,'Nyack hills • Tallman’s western acquisition','claim',
    'Harmanus Dows acquired 250 acres west of the Nyack hills between his earlier holding, Daniel Clarke and associates, the Hackensack River and Essawetene Hill. The point places the inland valley. The adjoining title lines and hilltop remain uncertain. Green, History of Rockland County, pp. 14–15.',rocklandGreen,[501,6232]);
  h('1690',null,'Upper Nyack • Kuyper household','english',
    'Cornelius Kuyper joined the county militia in 1690 and the family appears in the Tappan church register the next year. The point marks Upper Nyack. The exact homestead is uncertain. The 1702 census also records an enslaved man in this household. Nyack News & Views, Cornelius Kuyper.',nyackKuypers,[584,6204],{timelineEvent:true});
  h('1694',null,'Nyack • Jansen family confirms Tallman share','deed-extent',
    'Annetje Jansen and her son Cornelius Kuyper confirmed the earlier transfer of a quarter interest in the November 20, 1671 patent to Dowe Tallman. The outline marks the farm described by the house, mill pond and brook. The precise parcel and its relation to the overlapping Carteret recitals are unresolved. Certified copy illustrated in Nyack News & Views.',nyackKuypers,tallmanFarm);
  h('1694-12-16',null,'Upper Nyack • Clausen purchase from Paulson','claim',
    'Cornelius Clausen or Kuyper recorded a 150-acre acquisition from Tunis Paulson. A red oak stump divided the holding from Jansen. The bounds ran 50 chains west by north to the mountain, then 40 chains north and back by the river, saving a highway. The point locates Upper Nyack. The stump and road have not been fixed. Cole, Rockland County, p. 206, December 6 Old Style.',coleRockland(46),[584,6204]);

  const haverstrawShore = [[452,5908],[471,5903],[482,5911],[480,5926],
    [475,5940],[467,5945],[454,5939],[446,5923]];
  const haverstrawMeadow = [423,5858];
  // Cole, Rockland County land-grant plate (1884), Crom inset.
  // Only the inter-creek portion. Grassy Point lay outside this tract.
  const cromLowlands = [[403,5885],[398,5846],[415,5840],[437,5841],
    [430,5852],[432,5861],[441,5875],[446,5886],[427,5889]];
  h('1671-04-20',null,'Averstraw • Carteret grant to De Hart','deed-extent',
    'Philip Carteret of New Jersey granted Balthazar De Hart about 400 acres in parcels called Newasink, Yan Dakah, Caquaney and Acquamak. The outline places the Hudson flats south of Minisceongo Creek toward the mountains. The four individual parcels, old tidal channel and southern clove limits are uncertain. Dongan recital, Cole, Rockland County, pp. 142–143, April 10 Old Style.',coleRockland(32),haverstrawShore);
  h('1685-10-13',null,'North Haverstraw • Van Bomell half to Ryker','claim',
    'Rachel, widow of Hendrick Van Bomell, conveyed the half interest derived from Peter Jacob Marius to Hendrick Ryker. The point represents the lowlands north of Minisceongo Creek. The interest was undivided. Cole, Rockland County, pp. 145–146, October 3 Old Style.',coleRockland(33),haverstrawMeadow);
  h('1685-10-27',null,'North Haverstraw • Du Poins half to Crom','claim',
    'Nicholas Du Poins sold his undivided half of De Hart’s northern purchase to Florus Williamse Crom. The point places the lowlands north of the creek. Henry Ryker held the other interest. Cole, Rockland County, pp. 145–146, October 17 Old Style.',coleRockland(33),haverstrawMeadow);
  for (const [patentee,other] of [['Florus Williamse Crom','Hendrick Ryker'],['Hendrick Ryker','Florus Williamse Crom']]) {
    h('1685-12-23',null,'North Haverstraw • Dongan patent to '+patentee,'claim',
      'Dongan patented an undivided half to '+patentee+'. A separate patent covered '+other+'’s share. The abstract describes 480 acres by Minisceongo, a freshwater brook and mountain, plus 210 at Ahequerenoy and provision for additional upland. The 1884 Crom inset places the shared lowlands between Minisceongo and Florus Falls, west of Grassy Point. The outline omits the north extension and unlocated additional upland. The inland line is approximate. Cole, Rockland County, p. 146, December 13 Old Style.',coleRockland(33),cromLowlands);
  }
  h('1685-12-29',null,'Haverstraw • Dongan confirmation to Jacobus De Hart','claim',
    'New York confirmed the earlier New Jersey grant to Balthazar’s brother Jacobus. The outline uses the earlier approximate river flats south of Minisceongo Creek. The patentee was a New York merchant. His own residence on the land is doubtful. Cole, Rockland County, pp. 142–143, December 19 Old Style.',coleRockland(32),haverstrawShore);
  h('1686',null,'Haverstraw • complaint and renewed conveyance','contested',
    'Floris Crom’s later petition says Indigenous proprietors complained and the holders renewed their purchase in 1686. The petition says the later deed was more specific than the earlier patents. The point locates the district of the petitioners. The renewed perimeter and signatories need the recorded instrument. Cole, Rockland County, p. 146.',coleRockland(33),haverstrawMeadow,{timelineEvent:true});
  h('1694',null,'Haverstraw • Johannes Minnie settlement','english',
    'Jacobus De Hart conveyed his holding to Johannes Minnie of Haverstraw, reserving ten woodland acres near Verdrietig Hook. The outline uses only the lower flats toward the Hudson, away from the southern woodland. The printed deed ends in 1694 and a July 1694 resale corroborates that year despite a conflicting 1695 heading. Separate upland and meadow limits are uncertain. Cole, Rockland County, p. 143.',coleRockland(32),haverstrawShore);
  h('1694-07-29',null,'Haverstraw • quarter share to Albert Minnie','claim',
    'Johannes Minnie conveyed a quarter of his acquisition to Albert Minnie. The ten-acre reservation in the De Hart instrument remained separate. The outline locates the shared river flats. It draws no interior division. Cole, Rockland County, p. 143, July 19 Old Style.',coleRockland(32),haverstrawShore);
  const quaspeck = [489,6095];
  const quaspeckShore = [[575,6038],[597,6065],[611,6091],[616,6118],
    [610,6144],[600,6161],[578,6155],[562,6174],[553,6202]];
  h('1690-09-17',null,'Quaspack / Quaspeck • Marshall and Welch patent','claim',
    'New York granted Jarvis Marshall and William Welch a tract extending to the Hudson, the Claasen and Dow holdings, the ridge and Demarest’s Kill. The line follows the approximate Hudson reach beside Rockland Lake, then turns inland above Upper Nyack along the ridge as shown on the 1884 land-grant plate. Both end points are approximate. The walnut tree, red oak and western watercourse remain open. Cole, Rockland County, Quaspack patent, September 7 Old Style.',coleRockland(32),null,{boundary:[quaspeckShore]});
  h('1695-12-27',null,'Quaspack • Marshall half to Burroughs','claim',
    'Jarvis and Eleanor Marshall conveyed their half to Thomas Burroughs of New York. The point locates the parent tract, with no division on the ground inferred. Cole, Rockland County, Quaspack patent, December 17 Old Style.',coleRockland(32),quaspeck);
  h('1698-09-16',null,'Quaspack • Huddlestone eighth','claim',
    'Thomas Burroughs sold William Huddlestone one quarter of his half interest. By 1700 the county history assigns one half to John Hutchins, one quarter to John Sands, and one eighth each to Huddlestone and Daniel Whitehead. The point locates the undivided holding. Cole, Rockland County, Quaspack patent, September 6 Old Style.',coleRockland(32),quaspeck);
  h('1700-10-26',null,'Quaspack • agreement for Graham’s division','claim',
    'The four proprietors agreed on a partition by surveyor general Augustine Graham. The southern share of John Hutchins was estimated at 2,500 acres. North of the line John Sands had 1,400 acres, William Huddlestone and Daniel Whitehead 550 each. The point marks the west side of Rockland Lake near the reported starting oak. The S72°W course to Demarest’s Kill and two northern division courses need the original survey. Cole, Rockland County, Quaspack patent, October 15 Old Style.',coleRockland(32),[546,6094]);
  const tappanPatent = [[383,6582],[433,6577],[472,6556],[498,6538],[518,6514],
    [530,6493],[530,6482],[560,6446],[569,6420],[591,6405],[578,6397],[563,6368],
    [554,6332],[553,6270],[550,6259],[541,6256],[459,6272],[442,6282],[441,6297],
    [431,6306],[425,6320],[401,6331],[411,6345],[414,6366],[402,6386],[387,6393],
    [381,6414],[372,6424],[368,6441],[361,6461],[334,6475],[325,6488],[308,6493],
    [299,6504],[309,6507],[298,6522],[322,6525],[330,6532],[356,6536],[345,6557],
    [323,6574],[322,6589],[339,6596],[342,6604]];
  const oldTappan = 'https://www.oldtappan.net/media/attachments/2025/08/05/the-early-years-of-old-tappan.pdf';
  h('1682',null,'Tappan • Memsche and fellow Lenape grantors','claim',
    'Memsche and other Tappan Lenape grantors negotiated with Jan Pietersen Haring, Huybert Gerritsen Blauvelt and Adrian Lambertsen Smidt for the association. New Jersey authorized the purchase and New York later demanded proof of title. The point locates Tappan. The separate patent outline cannot establish the deed’s precise limits. Old Tappan, The Early Years, p. 1, gives March 17, 1682 without a calendar convention.',
    oldTappan+'#page=1',[506,6453]);
  h('1687-04-03','1691','Tappan patent • Town of Orange','deed-extent',
    'Governor Dongan chartered the township for sixteen proprietors including three free Black men. The borough history reports about 16,000 acres. Budke’s outline runs from Sparkill Creek and the meadow along the ridge, north to the Greenbush vicinity and back by the Hackensack and Dwars Kill. The western reach and New York–New Jersey jurisdiction were disputed. March 24, 1686/7 Old Style. Old Tappan, The Early Years, pp. 1–2.',
    oldTappan+'#page=2',tappanPatent);
  h('1691',null,'Tappan • Orange township and county court','english',
    'The first Orange County courthouse at Tappan documents local government under English New York. Dutch-speaking settlers and free Black proprietors held the township lands, and some households enslaved workers. The outline shows the approximate township described in the patent, not the county or continuous occupation. The Hackensack margin and provincial line remained uncertain. Historic Courthouses of New York State, Rockland County.',
    'https://history.nycourts.gov/wp-content/uploads/2019/02/Books_Historic-Courthouses.pdf#page=188',tappanPatent);
  const kingstonRecords = 'https://upload.wikimedia.org/wikipedia/commons/a/a7/Historical_account_and_inventory_of_records_of_the_city_of_Kingston_%28IA_historicalaccoun00univ%29.pdf';
  h('1659-09-21','1660-07-15','First Esopus War','contested','Violence centered on the Dutch settlement above Esopus Creek. Effective control beyond the stockade varied.',kingstonRecords);
  h('1660-07-15','1663-06-07','First Esopus peace with New Netherland','indigenous','The peace articles identify Esopus parties who negotiated with the Dutch authorities. The stockade and the places used by the signatories do not supply a closed jurisdiction.','https://encyclopedia.nahc-mapping.org/document/articles-peace-concluded-esopus-indians');
  h('1663-06-07','1664-05-15','Second Esopus War','contested','An attack on the stockade settlements and a Dutch military campaign disrupted residence in Esopus country. The extent of occupation beyond the settlements varied.',kingstonRecords);
  h('1664-05-15','1665-10-17','Esopus sachems and the Stuyvesant peace','indigenous','Esopus leaders concluded peace with New Netherland on May 15 in the Dutch calendar. Named parties and settlements establish local diplomatic authority. The agreement supplies no perimeter for the sachems.','https://newnetherlandinstitute.org/history-and-heritage/digital-exhibitions/the-dutch-among-the-natives/the-english-takeover/');
  h('1665-10-17',null,'Esopus sachems and the Nicolls peace','indigenous','Esopus sachems kept a copy of the peace agreement with New York and returned to renew it. Nine renewals from 1669–81 survive with the treaty. These meetings document continued political representation amid colonial grants.',esopus);
  h('1614','1618','Fort Nassau on Castle Island','dutch','Trading post founded about 1614 and abandoned in 1618. Position extrapolated south of Albany because the printed sheet omits Castle Island. The point represents the locality only.','https://museum.dmna.ny.gov/forts/nassau',[996,2756]);
  h('1624','1652-04-10','Fort Orange','dutch','West India Company post on the upper Hudson. The map omits this reach of the river, so the position is an extrapolated locality.','https://nysm.nysed.gov/exhibitions/ongoing/fort-orange',[1007,2701]);
  h('1630','1652-04-10','Rensselaerswijck patroonship','dutch','The patroon administered tenant farms surrounding the company fort. Disagreement between the patroon and the West India Company culminated in the separate Beverwijck court. Individual purchases and occupied farms are not georeferenced here.',fortCourt);
  h('1630-08-06',null,'Rensselaerswijck • Mohican agreement','claim',
    'The New York State Library dates this surviving contract of sale to August 6. Mohican grantors conveyed land along the Hudson to Kiliaen van Rensselaer. It is recorded separately from the West India Company court. The upper Hudson islands and creek mouths needed to register the land are missing from the artwork.',
    'https://nyslibrary.libguides.com/vrpapers/sale');
  h('1631',null,'Rensselaerswijck • Beeren Island to Smacckx Island','claim',
    'The Dutch patent register describes Kiliaen van Rensselaer’s west-bank tract from Beeren Island upstream to Smacckx Island and two days’ travel inland. The register index assigns April 18, 1630 to the purchase. Van Laer’s comparison of the undated register copy with the patroonship correspondence places it in 1631. The inventory uses that year provisionally. The missing river landmarks and travel-distance description leave the tract unplotted.',
    archive+'patent-kiliaen-van-renselaer-tract-land-west-side-north-river');
  h('1640-02-10','1643-10','Vriessendael • David Pietersz de Vries’s plantation','dutch',
    'De Vries dates the start of his west-bank plantation to February 10, 1640. Edgewater under the Palisades is one proposed site. Other accounts associate the name with Tappan, where his journal records a separate purchase that April. Kieft’s War disrupted the plantation in 1643. October marks De Vries’s departure. The site and farm limits remain uncertain.',
    'https://www.bergencountyhistory.org/nativeamericans-in-bergen-county');
  h('1652-04-10','1664-09-24','Beverwijck and Fort Orange','dutch','Stuyvesant separated the company court from the surrounding patroonship. The proclamation specified 3,000 feet around Fort Orange. The fort’s registered position is too uncertain to plot that measure.',fortCourt,[1007,2701]);
  h('1664-10-05','1673-08-09','Albany court','english','Fort Orange surrendered separately later in September. The English court heard cases from Albany, Rensselaerswijck and Schenectady. The marker locates its approximate seat.',fortCourt,[1007,2701]);
  h('1673-09-01','1674-11-10','Willemstadt court','dutch','During the restoration the court at Willemstadt also served Rensselaerswijck and Schenectady. Surviving October 1673 conveyances name the court. Local handover days remain unresolved.',fortCourt,[1007,2701]);
  h('1674-11-10','1686-08-01','Albany court under New York','english','English government resumed. The court continued to keep records in Dutch.',fortCourt,[1007,2701]);
  h('1686-08-01',null,'City of Albany','english','Dongan’s charter of July 22 Old Style incorporated Albany. Miller’s 1695 plan locates the defended town beside the Hudson. The artwork omits this river reach, so the point locates the approximate city seat. Its charter extended inland beyond the defended blocks.','https://www.loc.gov/item/mm78003407/',[1007,2701]);
  for (const [place, point] of [['Beverwijck',[1007,2701]],['Schenectady',[683,2285]]]) {
    h('1664-09-24','1664-10-05',place+' • upper Hudson handover','unresolved','The court editors date Fort Orange’s surrender to 24 September but do not label its calendar in the introduction. This interval covers the reported day in both calendars (24 September or 4 October Gregorian). Local court minutes for the transition are missing.',upperTransfer,point);
    h('1673-08-09','1673-09-01',place+' • upper Hudson transfer','unresolved','News and Dutch troops traveled upriver after the capture of Manhattan. A Dutch council order of 1 September names Willemstadt. The uncertain interval distinguishes the upper river from the transfer at the coast.',fortCourt,point);
  }
  h('1676',null,'Schaghticoke community on the Hoosic','indigenous','Refugees from King Philip’s War joined a Mohican settlement near the Hoosic and Tomhannock. New York sought a protective alliance. Accounts differ between 1675 and 1676 over Andros’s symbolic tree. The tributaries are absent from this part of the sheet.','https://www.williamstownhistoricalmuseum.org/wp-content/uploads/2014/01/Hoosic_History.pdf');
  h('1685-11-14',null,'Manor of Rensselaerswijck','claim','Governor Dongan confirmed the Van Rensselaer estate as a manor around Albany on 4 November 1685 Old Style (Land Patents V, pp. 102–110). The former patroonship’s tenant farming and the incorporated city had distinct jurisdictions. This part of the sheet lacks identifiable upper Hudson survey corners.','https://history.nycourts.gov/case/van-rensselaer-clarke/');
  h('1689-06','1690-03','Albany’s resistance to Leisler','contested','Albany’s mayor and garrison refused militia leader Jacob Leisler’s authority from Manhattan. The destruction of Schenectady early in 1690 changed the balance. Both factions claimed to act for the English Crown.','https://nysm.nysed.gov/sites/default/files/onondaga_and_empire_a.pdf',[1007,2701]);
  h('1689-06','1691-03','Leisler’s provincial government • Fort James','contested','Leisler’s militia controlled the Manhattan fort and asserted authority in the new monarchs’ names. The commissioned governor Henry Sloughter took possession in March 1691.',leisler,[434,7195]);
  h('1688','1689-06','New York under the Dominion of New England','english','James II attached New York to Andros’s dominion. Lieutenant-governor Nicholson represented it in New York. His departure in 1689 left rival local authorities contesting provincial power.','https://history.nycourts.gov/judiciary-timeline/');
  const nuttenHistory = 'https://www.nps.gov/gois/learn/historyculture/a-brief-history-of-governors-island.htm';
  h('1624','1625','West India Company settlers on Nutten Island','dutch',
    'Walloon settlers wintered on the island called Pagganck by the Lenape before moving to Manhattan in 1625. The outline locates the small island on the historical artwork. The settlers’ individual structures and the earlier Lenape gathering places are unlocated.',
    nuttenHistory,pagganckShore);
  const nuttenTransfer = 'https://npshistory.com/publications/gois/hsr-fort-jay-2005.pdf#page=34';
  h('1664-09-08','1673-08-09','Nutten Island • English governors’ estate','english',
    'New York’s English governors continued the Dutch directors’ use of Pagganck for private benefit after the 1664 transfer. The outline follows the original island on the artwork, excluding later landfill. NYC Landmarks Preservation Commission, Governors Island Historic District, PDF p. 12.',
    'https://s-media.nyc.gov/agencies/lpc/lp/1946.pdf#page=12',pagganckShore);
  h('1673-08-09','1674-11-10','Nutten Island • New Orange interlude','dutch',
    'The island passed with New York Harbor under the restored Dutch government. The dates follow the harbor handovers. No separate settlement or change of tenants is inferred. National Park Service, Fort Jay Historic Structure Report, PDF p. 34.',
    nuttenTransfer,pagganckShore);
  h('1674-11-10','1699','Nutten Island • restored English provincial estate','english',
    'The island returned to English provincial administration with the harbor in 1674. Its later statutory reservation for the governors was separate. The outline uses the same historical island shore.',
    nuttenTransfer,pagganckShore);
  h('1699',null,'Governors Island • Nutten Island reserved for the governors','english',
    'The provincial legislature included Nutten Island among the lands reserved for the governors and commanders in chief. The outline omits the other properties named in the act. The 1699 act was repealed in 1702, beyond this timeline.',
    'https://upload.wikimedia.org/wikipedia/commons/d/da/Treatise_upon_the_estate_and_rights_of_the_corporation_of_the_city_of_New_York%2C_as_proprietors_%28IA_cu31924070686765%29.pdf#page=128',pagganckShore);
  h('1639','1664-09-08','Noten Eylandt • Dutch mill and farm island','dutch',
    'The 1639 Manatus map depicts the windmill and identifies the island with Wouter van Twiller. Company and private title accounts differ after the recorded 1637 Lenape conveyance. The outline follows the small historical island and excludes the modern landfill addition. The fields and mill occupied part of the island.',
    nuttenHistory,pagganckShore);
  h('1625','1653-02-02','Fort Amsterdam','dutch','Fort site at the southern end of Manhattan, between the Hudson and East River. The point locates the fort within the illustrated island.','https://home.nps.gov/afbg/planyourvisit/african-american-freedom-trail.htm',[434,7195]);
  h('1633','1639','New Amsterdam • early East River waterfront','dutch','The municipal excavations and documentary reconstruction place the 1633 wooden church, house and stable on the waterfront block now at Pearl and Whitehall streets, outside Fort Amsterdam. The small outline locates this occupied block beside the original East River strand. The buried deposits that survived excavation date chiefly to later periods.','https://s-media.nyc.gov/agencies/lpc/arch_reports/322_A.pdf#page=132',[[435,7195],[437,7194],[440,7196],[439,7198],[436,7198]]);
  const newAmsterdamStrand = [[435,7195],[438,7195],[444,7191],[446,7192],[442,7196],[437,7199],[435,7198]];
  h('1639','1653-02-02','New Amsterdam • houses and trading waterfront','dutch','The 1639 Manatus map shows the waterfront road. Houses and trading premises occupied the old shore from the market at the fort toward the later town tavern and Coenties Slip. The outline approximates the developed section of the strand. Reclaimed wharves, the later wall and outlying bouweries had different limits.','https://s-media.nyc.gov/agencies/lpc/arch_reports/322_A.pdf#page=134',newAmsterdamStrand);
  h('1653-02-02','1653-03-13','New Amsterdam • municipal government on the Strand','dutch','The first burgomasters and schepens assumed municipal office on February 2. The former city tavern at Coenties Slip became the town hall. The outline identifies the occupied waterfront where the government sat before the decision to enclose the town.','https://www.archives.nyc/blog/2023/1/31/a-charter-for-new-amsterdam-february-2-1653',newAmsterdamStrand);
  h('1653-03-13','1664-09-08','New Amsterdam • walled town','dutch','On March 13 the provincial and city officers resolved to enclose the occupied town. The works followed during 1653. The polygon approximates the urban core south of the wall. Farms and northern Manhattan settlements had different histories.','https://www.archives.nyc/blog/2023/3/9/anniversary-of-wall-street',wallCore);
  h('1664-09-08','1665-06-22','New York • lower town','english','English troops took possession on 8 September Gregorian. The polygon follows the earlier town core between the rivers. The articles protected inhabitants’ property and customs.',transfer,wallCore);
  const haarlemLots = [[570,6981],[575,6976],[577,6976],[577,6978],[572,6983],[570,6983]];
  h('1643-06-14','1646-06-14','Vredendael • La Montagne’s farm under lease','dutch',
    'Johannes de la Montagne leased the farm to Bout Francen for three years. The lease records a house, barn, orchard and thirteen morgens already sown. The outline approximates the documented farm corridor from the north end of present Central Park toward the historic East River shore. Individual field edges are unknown. NYSA A0270, vol. 2, fol. 59b; NYC archaeological report 406, p. 18 of PDF.',
    archive+'lease-johannes-la-montagne-bout-francen-farm-vredendael',[[551,6999],[569,7002],[566,7015],[556,7025],[543,7022]]);
  h('1647-05-09',null,'Vredendael and Rechgawanes • La Montagne patent','claim',
    'The Dutch patent catalog records 100 morgens granted to Johannes de la Montagne, reciting his auction purchase from the Hendrick Foreest estate. The description refers to a flat between hills and a creek and a point between two creeks running to the East River. Those original corners cannot be matched securely to the artwork. NYSA A1880, GG:216a.',
    archive+'patent-johannes-la-montagne-land-manhattan-island-harlem',[554,7011]);
  h('1658-03-04','1660-03-23','Nieuw Haarlem • village authorized','dutch','The council offered inducements to settlers willing to form a village. Its ordinance provided for a road to New Amsterdam. The point locates the proposed community. Council minutes 16-1:135–138.','https://encyclopedia.nahc-mapping.org/document/ordinance-establishing-new-village-end-manhattan-island-harlem',[560,6981]);
  h('1660-03-23','1660-08-16','Nieuw Haarlem • village night watch','dutch','Stuyvesant ordered a night watch for the newly settled village on March 23. The small outline approximates the two rows of home lots approaching the Harlem River landing. NYC archaeological report 1374, figure 5, locates the village grid from the early allotments.','https://s-media.nyc.gov/agencies/lpc/arch_reports/1374.pdf',haarlemLots);
  h('1660-08-16','1664-09-08','Nieuw Haarlem • village magistrates','dutch','On August 16 the provincial council established an inferior court for the inhabitants. Subsequent appointments name the magistrates. The outline follows the compact roadside village and landing approach. New Netherland Council minutes 9:371–372.','https://ldsgenealogy.com/NY/books/Revised-History-of-Harlem-City-of-New-York-Its-Origin-and-Early-Annals-Or-Notices-of-Its-Founders-Before-Emigration-Also-Sketches-of-Numerous-Families-and-the-History-of-the-Land-titles-part-20.htm',haarlemLots);
  h('1664-09-08','1665-06-22','New Harlem under New York','english','The former Dutch village remained a distinct settlement on the upper island. Governor Nicolls subsequently incorporated its inhabitants with those of the lower town.',nicollsCharter,haarlemLots);
  h('1665-06-22','1666-05','New Harlem • village within the city corporation','english','Nicolls’s June 12 Old Style charter expressly incorporated New Harlem’s inhabitants with the city under its mayor, aldermen and sheriff. This outline locates the upper village within the island-wide charter.',nicollsCharter,haarlemLots);
  h('1666-05','1667-10-21','New Harlem • Lancaster patent and ferry','english','The first Nicolls patent directed the freeholders to use the name Lancaster and to provide ferry boats. Its May 1666 provisions also allowed grazing farther west. The mapped house lots adjoin the landing; the separate grazing range extended inland. Nicolls–Lovelace Papers, 22:13.','https://newnetherlandinstitute.org/research/online-publications/from-the-collections-of-the-new-york-state-archives/volumes-xxii-administrative-papers-of-governors-richard-nicolls-and-francis-lovelace-1664-1673/',haarlemLots);
  h('1667-10-21','1673-08-09','New Harlem • freeholders’ village','english','The October 11 Old Style patent named the town New Harlem and confirmed its freeholders. The settlement around the landing was only part of the lands described in the instrument. The later Dongan patent recites this grant.','https://www.newyorkfamilyhistory.org/online-records/collection/new-york-county-harlem-cemetery-disinterments',haarlemLots);
  h('1674-11-10','1687-03-17','New Harlem • village under restored New York','english','The province returned to English administration. The surviving plots of New Harlem’s house lots show the continuing home district beside the landing, separate from its meadows and common lands. NYC archaeological report 1374, figure 5.','https://s-media.nyc.gov/agencies/lpc/arch_reports/1374.pdf',haarlemLots);
  h('1687-03-17',null,'New Harlem • Dongan confirmation of freeholders','english','Dongan confirmed the freeholders while expressly saving the city’s and other owners’ rights. His instrument is dated March 7, 1686 Old Style in James II’s third regnal year, March 17, 1687 Gregorian. The outline locates the inhabited village, a small part of the confirmed lands.','https://upload.wikimedia.org/wikipedia/commons/d/d9/New_Harlem_past_and_present%3B_the_story_of_an_amazing_civic_wrong%2C_now_at_last_to_be_righted_%28IA_newharlempast00pier%29.pdf#page=193',haarlemLots);
  h('1665-06-22','1673-08-09','City of New York • Manhattan Island','english','The 12 June Julian charter incorporated the residents of New York and New Harlem under one mayor, aldermen and sheriff. The shoreline encloses their municipal jurisdiction. Farming and settlement density varied across it.',nicollsCharter,manhattan);
  h('1673-08-09','1674-11-10','New Orange • lower town','dutch','Dutch troops captured the fort on 30 July Julian / 9 August Gregorian 1673. The previous urban core identifies where the new government sat.',restored,wallCore);
  const greatBouwery = [[470,7141],[478,7127],[485,7119],[500,7123],[499,7133],
    [503,7140],[497,7145],[488,7144],[481,7148]];
  h('1651-03-12','1664-09-08','Great Bouwery • Stuyvesant’s working farms','dutch',
    'The West India Company conveyed its working Bowery farms to Petrus Stuyvesant on March 12, 1651. The purchase included farm buildings, livestock and two enslaved people. The outline approximates the cultivated east-side corridor described in the Bowery Historic District nomination, from the old highway near Cooper Square toward the East River in the vicinity of present Fifth through Seventeenth streets. The estate grew through separate transactions. The outline gives the general farm locality, with individual property lines unresolved.',
    'https://npgallery.nps.gov/GetAsset/299316bc-9174-4860-beb0-b14d2a6bd37e#page=74',greatBouwery);
  const manhattanOutDistrict = [[435,7130],[437,7115],[450,7092],[463,7057],[473,7052],
    [532,6941],[537,6932],[550,7058],[538,7070],[516,7091],[503,7111],[498,7125],
    [498,7133],[505,7140],[500,7150],[500,7158],[443,7162],[428,7164]];
  h('1673-11-14','1674-11-10','New Orange • Out District on Manhattan','dutch',
    'The city instructed the deputy schout and schepens for the district between New Haarlem and the Fresh Water (Collect Pond) on November 14. The district already had sworn officers in August. The outline approximates the intervening part of Manhattan between the two shores, the Collect Pond vicinity and New Haarlem’s earlier surveyed southern line. The Dutch instructions identify districts without setting new survey stakes. NYC Municipal Archives, New Amsterdam court minutes VI, book 3, pp. 213 and 271.',
    'https://encyclopedia.nahc-mapping.org/document-list?page=89',manhattanOutDistrict);
  h('1673-12-27','1674-11-10','Haarlem under Governor Colve','dutch','Colve corresponded with the schout and magistrates at Haarlem and Fordham. The home lots beside the Haarlem landing locate the village government.',archive+'letter-gov-colve-schout-and-magistrates-harlem-and-fordham',haarlemLots);
  h('1674-11-10','1686-05-02','City of New York • English administration restored','english','English officials received the fort on 10 November Gregorian. The subsequent municipal petition describes the continued practice of the island-wide mayoral charter.',nicollsCharter,manhattan);
  h('1686-05-02',null,'City of New York • Dongan charter','english','The 22 April Julian charter explicitly extended municipal jurisdiction throughout Manhattan to low water. The polygon follows the artwork’s shoreline. Farms, villages and Indigenous land interests within the city had distinct histories.',nicollsCharter,manhattan);
  h('1652','1658','Dutch settlement at Esopus Creek','dutch','Farmers occupied the creek floodplain. The extent of their scattered farms and their exact placement on this sheet are unknown.','https://clerk.ulstercountyny.gov/sites/default/files/resources/Persen%20House%20Archaeological%20Excavations%20Vol.1%2C%202004_compressed.pdf',[446,4263]);
  const kingston = [446,4263];
  h('1664-09-24','1664-11','Wiltwijck • upriver handover','unresolved','Cartwright stopped at Esopus after taking Fort Orange. The order of events is clearer than the local calendar day. This interval covers the transition to English administration.','https://ldsgenealogy.com/NY/books/History-of-the-state-of-New-York-Vol-II-Pt-1-part-6.htm',kingston);
  h('1673-08-09','1673-10-31','Esopus • restoration in progress','unresolved','The Dutch reached Esopus after the capture of Manhattan. The surviving October order documents the installed system for selecting local magistrates. The date of the first local change remains unresolved.',archive+'oath-be-administered-magistrates-and-militia-officers-esopus',kingston);
  const haarlemTransfer = 'https://ldsgenealogy.com/NY/books/Revised-History-of-Harlem-City-of-New-York-Its-Origin-and-Early-Annals-Or-Notices-of-Its-Founders-Before-Emigration-Also-Sketches-of-Numerous-Families-and-the-History-of-the-Land-titles-part-34.htm';
  h('1673-08-09','1673-08-21','Haarlem • transfer of authority pending','unresolved','The city summoned village deputies on August 19. Haarlem’s written reply and surrender of the constable’s staff followed on August 21, both dates explicitly New Style.',haarlemTransfer,[560,6981]);
  h('1673-08-21','1673-08-28','Haarlem • village submits to New Orange','dutch','Two village deputies delivered the constable’s staff and a written submission. On August 22 New Orange ordered residents to nominate eight candidates from whom four magistrates would be selected. Riker prints the village and city letters, pp. 300–302.',haarlemTransfer,haarlemLots);
  h('1673-08-28','1673-12-27','Haarlem • recorded oaths of allegiance','dutch','The surviving August 28 roll names those who took the oath at Haarlem. It establishes local allegiance months before Colve’s December letter. New York State Archives A1881, volume 23, folio 276.','https://upload.wikimedia.org/wikipedia/commons/c/cb/Calendar_of_historical_manuscripts_in_the_office_of_the_secretary_of_state%2C_Albany%2C_N.Y._%28IA_cu31924092229446%29.pdf#page=40',haarlemLots);
  const fordhamStreet = [[625,6833],[628,6834],[626,6841],[624,6846],[622,6847],[624,6841],[625,6838]];
  const threeFarms = [[632,6793],[638,6792],[643,6793],[643,6796],[637,6797],[632,6796]];
  const lowerMillSite = [651,6713];
  h('1645',null,'Saeghkil • Van der Donck’s original mill grant','claim',
    'Van der Donck’s petition of May 26, 1653 recites his 1645 grant at the Saw Mill River and separately seeks protection of his lands at Paperinemin (Spuyten Duyvil). The point locates the later mill district near the mouth in Yonkers. The original parcel corners remain unknown. NYSA A1810, 11:80a.',
    archive+'petition-adriaen-van-der-donck-concerning-land-granted-him-saeghkil-1645',lowerMillSite);
  h('1646',null,'Nepperhaem / Colen Donck • patroonship claim','claim',
    'Adriaen van der Donck’s estate reached inland toward the Bronx River from the east bank of the Hudson. The 1666 English confirmation recites limits at Mackassin, Nepperhaem, Spuyten Duyvil and Paperinemen. The archaeological reconstruction and confirmed deed identify the region but differ in the precision of the north reach. The point identifies the lower estate locality near Kingsbridge. The missing tributary controls leave the full perimeter unresolved.',
    'https://s-media.nyc.gov/agencies/lpc/arch_reports/54.pdf#page=53',[632,6822]);
  const manorCharter = 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Origin_and_history_of_manors_in_the_province_of_New_York_and_in_the_county_of_Westchester_%28microform%29_%28IA_cihm_04219%29.pdf#page=';
  const hallHistory = 'https://archive.org/download/philipsemanorhal04hall/philipsemanorhal04hall.pdf#page=';
  const lowerMills = [[644,6717],[649,6709],[654,6708],[658,6714],
    [658,6721],[651,6724],[645,6722]];
  const upperMills = [[722,6251],[728,6248],[734,6248],[737,6254],
    [731,6259],[724,6259]];
  // Partial Pocantico mill grant. Offset the lower reach 400 twelve-foot
  // rods to north and south. Stop where the stream turns north above the mill.
  const pocanticoMillGrant = [[710,6206],[716,6204],[718,6211],[724,6211],
    [725,6215],[730,6216],[737,6208],[737,6288],[730,6296],[725,6295],
    [724,6291],[718,6291],[716,6284],[711,6286],[713,6278],[697,6267],
    [701,6255],[709,6248],[707,6235]];
  h('1666-10-18',null,'Nepperhaem • Nicolls confirmation to the O’Neales','claim',
    'Governor Nicolls patented the former Van der Donck lands to Hugh O’Neale and Mary, Van der Donck’s widow. The recital names Meccackassin, Nepperhan, Shorackkapock, Paparinnomo and the Bronx River. The point marks the mill locality. Later excepted purchases prevent using the whole tract as a single estate. October 8 Old Style. De Lancey, p. 160a.',
    manorCharter+156,lowerMillSite);
  h('1666-11-09',null,'Yonkers • O’Neale assignment to Elias Doughty','claim',
    'Hugh and Mary O’Neale assigned their interest in the confirmed tract to Elias Doughty of Flushing. The mill point identifies the estate vicinity. The transfer preceded Doughty’s separate sales of portions of the land. October 30 Old Style. De Lancey, p. 160a.',
    manorCharter+156,lowerMillSite);
  h('1672-12-09','1673-08-09','Yonkers • working mill under Delaval, Lewis and Philipse','english',
    'Elias Doughty assigned the remaining Yonkers plantation to Thomas Delaval, Thomas Lewis and Frederick Philipse on November 29 Old Style. A subsequent wage suit documents the working watermill. The small outline locates the riverside mill precinct at Nappeckamack, not the entire estate. Hall, pp. 62–64.',
    hallHistory+100,lowerMills);
  h('1674-08-21','1674-11-10','Yonkers • mill employment before the New Orange court','dutch',
    'Miller Martin Hardwyn sued Philipse and Lewis over his discharge. The New Orange court proceedings show jurisdiction over this mill during the Dutch restoration. The date is the hearing, with the earlier local transition uncertain. Hall, pp. 63–64.',
    hallHistory+101,lowerMills);
  h('1674-11-10','1685-03-01','Yonkers • Lower Mills under restored New York','english',
    'The English provincial handover returned the working mill district to New York. The outline uses the Yonkers river mouth and Manor Hall site. Later reconstruction of the mills and changes to the channel prevent a building-level plan. Hall, pp. 62–66.',
    hallHistory+102,lowerMills);
  h('1680-04-11',null,'Pocanteco / Wackandeco • Andros mill grant','deed-extent',
    'Andros granted Frederick Philipse mill rights and land on either side of the Pocantico, reciting an earlier Indigenous conveyance. The lower reach shows 400 rods of twelve feet north and south of the creek. It stops above the mill, where the channel turns north. The patent extends upstream, limiting the south side at Nippiorha if reached. April 1 Old Style. De Lancey, p. 160b.',
    manorCharter+157,pocanticoMillGrant);
  h('1680-11-04',null,'Wigquaskeek • lands toward Sepackena Creek','claim',
    'Dongan’s confirmation recites a separate October 25 Old Style purchase by Philipse from Goharius, brother of Weskora. It refers to Sepackena Creek and the possible northeast course of the Pocantico. The point marks the latter river’s mill area. The alternative course and creek identification remain open. De Lancey, p. 160b.',
    manorCharter+157,[730,6255]);
  h('1681',null,'Bissightick • agreement northward to Philipse’s earlier lands','claim',
    'Goharius, Cobus and Togquanduck conveyed land to Frederick Philipse. The inland call depends on whether the line meets the Saw Mill River or runs to the head of the Pocantico. The point locates the Irvington vicinity. The manor recital and Hall give different days in 1681. De Lancey, p. 160c.',
    manorCharter+158,[722,6374]);
  h('1682',null,'Lawrence’s plantation • Wickers Creek and Bissightick','claim',
    'Philipse’s deed refers to a line east from the mouth of Weghquegsik to Nippiorha and then along its west side. The point locates the Wickers Creek mouth at Dobbs Ferry. The Bissightick limit remains unregistered. The charter recital gives April 8 and the state museum cites April 13. New York State Museum Record 5, Wickers Creek.',
    'https://nysm.nysed.gov/sites/default/files/nysmrecord-vol5-1.pdf#page=44',[697,6467]);
  h('1682-05-21','1693-06-22','Pocantico • Upper Mills recorded in Connecticut’s protest','english',
    'Connecticut’s General Assembly complained that Philipse was building mills and other improvements under New York authority within land Connecticut claimed for Rye. New York rejected that interpretation. The small outline locates the works near the millpond. Both governments were English. May 11 Old Style, Hall, pp. 67–69.',
    hallHistory+105,upperMills);
  h('1682-09-16',null,'Wegquaskeek • tract south toward the Yonkers rock','claim',
    'Warramanhack, Esparamogh, Anhock and others conveyed land to Philipse between the great stone at the old Yonkers limit, Nipperha and Wegquaskeek. The point locates Wickers Creek. The deed recital alternates between the east and west banks, and the rock is unregistered. September 6 Old Style. De Lancey, p. 160c.',
    manorCharter+158,[697,6467]);
  h('1684-05-17',null,'Nippiorha to the Bronx River • eastern addition','claim',
    'Sapham, Goharius and Kakingsigo conveyed land east of the Saw Mill River to Frederick Philipse. The northeast course to the Bronx and the return toward the Yonkers line lack a verified turning point. The point marks the Saw Mill valley near the older purchases. May 7 Old Style. De Lancey, p. 160c.',
    manorCharter+158,[782,6467]);
  h('1684',null,'Dongan confirmation • lands around Wigquaskeek','claim',
    'Dongan confirmed several earlier conveyances to Frederick Philipse, including the lands around the operating Pocantico mills. The manor recital gives both September and December 23 for this confirmation. The point marks the mill locality, leaving the inland parcel divisions open. De Lancey, pp. 160b–c.',
    manorCharter+157,[730,6255]);
  h('1685-03-01','1693-06-22','Yonkers • Dongan confirmation of Upper Yonkers','english',
    'Dongan confirmed the 7,708-acre estate for the Delaval, Philipse and Lewis interests. The description excludes Francis French and associates’ Mile Square and runs along the Betts, Tippett and Heddy purchases. Only the Lower Mills precinct in Upper Yonkers is drawn. Other farms had separate titles. February 19, 1684/5 Old Style. De Lancey, p. 160a.',
    manorCharter+156,lowerMills);
  const fordhamMap = 'https://s-media.nyc.gov/agencies/lpc/arch_reports/43.pdf#page=18';
  h('1669-08-10','1671-11-23','Fordham • tenant village at the wading place','english','The contemporary Draught of Fordham and the Meadow shows tenant houses in a row on the east bank of the Harlem River near the wading place. On May 3 Old Style Lovelace gave Archer leave to settle sixteen families. The outline approximates the shoreward part of the village street, on the mainland opposite the eastern entrance of Spuyten Duyvil Creek. Law Papers I, p. 12; NYC archaeological report 43, figure 6.',fordhamMap,fordhamStreet);
  h('1671-11-23','1673-08-09','Fordham • village under Archer’s manor','english','Lovelace’s November 13 Old Style patent identifies an existing village and establishes Archer’s manor. The outline follows the inhabited street documented in the earlier survey. The patent claimed a much wider tract toward the Bronx River. New York Patents IV, pp. 83–85.','https://hpsbg.weebly.com/uploads/2/3/6/6/2366012/1848_history_of_county_-_bolton.pdf#page=359',fordhamStreet);
  h('1673-10-04','1674-11-10','Fordham • village nominates its magistrates','dutch','Inhabitants complained to the restored Dutch council about John Archer’s government. He gave up governmental authority while retaining his private property. The council confirmed the inhabitants’ right to nominate magistrates. The village street approximates the community that petitioned.',archive+'complaint-inhabitants-fordham-against-john-archer',fordhamStreet);
  h('1674-11-10',null,'Fordham • tenant village under restored New York','english','English provincial administration returned. Philip Welles’s July 1684 survey again depicts homes on the Fordham side of the disputed meadow. The outline follows the tenant village by the Harlem River. Title to the manor lands subsequently changed hands.','https://kingsbridgehistoricalsociety.org/colendonck-and-the-younckers-plantation/',fordhamStreet);
  h('1669-08-10','1673-08-09','Younckers • Betts, Tippett and Hadden’s three farms','english','The 1669 draught depicts three houses on a ridge north of the marsh, across the meadow from Archer’s Fordham houses. The July 31 Old Style council minute names both parties in their meadow dispute. A 1670 minute identifies the three farms. The outline approximates their upland row near today’s Van Cortlandt House. The salt meadow and the larger planting fields had different bounds. New York Executive Council minutes, pp. 52, 195 and facing plate.','https://kingsbridgehistoricalsociety.org/colendonck-and-the-younckers-plantation/',threeFarms);
  h('1674-11-10',null,'Younckers • farming community north of the meadow','english','A petition from the Yonkers inhabitants describes their own blockhouse and asks for relief from joining the people of Fordham in an emergency. Philip Welles’s 1684 survey marks the expanded settlement. The outline retains the three earlier home sites on the ridge. The exact blockhouse site is unresolved. Documents Relative to the Colonial History of New York, XIII, p. 492.','https://kingsbridgehistoricalsociety.org/colendonck-and-the-younckers-plantation/',threeFarms);
  h('1658-05-31','1661','Wiltwijck stockade','dutch',
    'Stuyvesant ordered a stockade on May 31. The original enclosure ran from North Front Street to Clinton Avenue, then to John Street and nearly to Green Street. Ulster County’s archaeological report, map 3, reconstructs the phases. The artwork omits the local Hudson and tributaries, so only the approximate town locality is shown.',
    'https://clerk.ulstercountyny.gov/archives/exhibits/prelude-peace/slideshow',kingston,{timelineEvent:true});
  h('1661','1664-09-24','Wiltwijck • first stockade enlargement','dutch',
    'The first addition extended south of John Street in 1661, nearly doubling the enclosure. The Persen House stood within the enlargement. The later extensions on the same archaeological plan belong to the English period. The point locates the town approximately on the artwork.',
    'https://clerk.ulstercountyny.gov/sites/default/files/resources/Persen%20House%20Archaeological%20Excavations%20Vol.1%2C%202004_compressed.pdf#page=153',kingston,{timelineEvent:true});
  h('1664-11','1673-08-09','Esopus town under New York','english','New York inherited the stockaded settlement and its court. Esopus sachems separately negotiated the 1665 peace.',esopus,kingston);
  h('1673-10-31','1674-11-10','Swaenenburgh (Kingston)','dutch','The restoration government appointed magistrates at Swaenenburgh, Hurley and Marbletown. The Dutch October order records how their oaths were to be administered.',archive+'oath-be-administered-magistrates-and-militia-officers-esopus',kingston);
  h('1674-11-10','1677','Kingston under New York','english','The town returned to English government in the existing enclosure. The county archaeological reconstruction identifies a southward extension by 1670. Only the approximate town seat is located.','https://clerk.ulstercountyny.gov/node/56148',kingston);
  h('1677','1695','Kingston • final southern stockade extension','english','The county dates the last enlargement of the palisade to 1677. The Esopus and Rondout creek locations on this artwork do not register its street corners reliably.','https://clerk.ulstercountyny.gov/node/56148',kingston);
  h('1695',null,'Kingston • Miller’s stockade plan','english','John Miller located the gates, the blockhouse and a separately fortified portion inside the town. Ulster County’s excavation report overlays the earlier construction phases on the plan. The printed town seat locates this defended district at regional scale.','https://clerk.ulstercountyny.gov/sites/default/files/resources/Persen%20House%20Archaeological%20Excavations%20Vol.1%2C%202004_compressed.pdf',kingston);
  h('1677-06-05',null,'New Paltz • preliminary Esopus land agreement','claim','Twelve Huguenot purchasers led by Louis DuBois presented a written agreement offering goods for the right to settle on approximately 40,000 acres. Governor Andros conditioned the patent on payment before him or the Esopus magistrates. The Wallkill locality point does not delineate the original tract. New Paltz Town Records, land agreement of May 26 Old Style.','https://www.huguenotstreet.org/historical-markers-new-paltz',[228,4537]);
  h('1677-09-25',null,'New Paltz • Hurley conveyance and acknowledgment of payment','claim','Matsayay, Asserwvaka and the other Esopus owners signed or marked the acknowledgment at Hurley, recording compensation and conveying land and free passage to Louis DuBois and his associates. The document includes marks by women and men. The point locates the related Wallkill settlement. The bounds remain unregistered. New Paltz Town Records, land agreement, folio 3, September 15 Old Style.','https://nyheritage.contentdm.oclc.org/digital/collection/nptr/id/55/',[228,4537]);
  h('1677-10-09',null,'New Paltz • English patent','claim','Governor Edmund Andros patented the township to Louis DuBois and eleven associates after the Esopus agreement. It extended inland from the Hudson and authorized a highway to Rondout Creek. The point locates the later settlement on the Wallkill. Survey corners remain unregistered. September 29 Old Style. New Paltz Town Records, original 1677 patent.','https://www.huguenotstreet.org/new-paltz-town-records',[228,4537]);
  h('1661','1662','Mohawk grant at Schenectady','claim','Mohawk representatives granted land at the Great Flats. Van Curler sought Dutch permission to settle it. The deed is distinct from the later town and grant of individual lots.','https://schenectadyhistory.org/resources/mvgw/history/021.html',[683,2285]);
  h('1662','1664-09-24','Schenectady • Dutch settlement','dutch','Settlers laid out a community on the Mohawk flats. The point is extrapolated in the part of the artwork lacking the Mohawk River.','https://schenectadyhistory.org/resources/mvgw/history/021.html',[683,2285]);
  h('1664-10-05','1673-08-09','Schenectady under Albany court','english','English officials extended Albany’s court to Schenectady and Rensselaerswijck.',fortCourt,[683,2285]);
  h('1673-09-01','1674-11-10','Schenectady under Willemstadt court','dutch','The restored Dutch court’s title includes Schenectady in surviving 1673 conveyances.',fortCourt,[683,2285]);
  h('1674-11-10','1684-11-11','Schenectady under New York','english','English provincial administration resumed on the Mohawk flats. Residents continued to choose local commissaries.','https://www.schenectadyhistory.org/resources/patent/05.html',[683,2285]);
  h('1672','1684-11-11','Schenectady • Mohawk representatives’ valley conveyance','claim','Dongan’s patent recites a 1672 deed from Tohorywachqua and Crage on behalf of Mohawk representatives. It describes land on both sides of the river between Canaquarioeny and Ael Place. Those corners are absent from the artwork. The deed concerns one tract within continuing Mohawk country.','https://schenectadyhistory.org/resources/mvgw/history/023.html',[683,2285]);
  h('1684-11-11','1690-02','Schenectady • Dongan township patent','english','Dongan’s November 1 Old Style patent vested the lands in five named holders acting for the inhabitants. Earlier commissaries had overseen local affairs. The river and the outlying limits are unregistered here.','https://www.schenectadyhistory.org/resources/patent/05.html',[683,2285]);
  h('1690-02','1695','Schenectady • destroyed stockade and rebuilding','english','A French and Indigenous force burned nearly the whole village in February 1690. The inhabitants rebuilt the stockade. The state military museum describes the immediate reconstruction, although its exact day and the rebuilding sequence are uncertain.','https://museum.dmna.ny.gov/forts/schenectady-stockade',[683,2285]);
  h('1695',null,'Schenectady • rebuilt fort in Miller’s survey','english','John Miller’s 1695 plan depicts a defended settlement on the Mohawk after the 1690 destruction. Its gates and defenses locate an English garrison within Schenectady. The underlying artwork does not show the river or supply control points for its walls.','https://digitalcommons.unl.edu/etas/17/',[683,2285]);
  const bergenSquare = [[325,7148],[328,7143],[333,7146],[330,7151]];
  const communipawLots = [[340,7194],[341,7194],[340,7196],[338,7197],[335,7200],[333,7203],[332,7203],[333,7199],[337,7196]];
  const communipawSurvey = 'https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0900/nj0915/data/nj0915data.pdf#page=13';
  h('1661-02-10','1664-09-08','Gemoenepa • Communipaw shore village','dutch',
    'Cortelyou was ordered to lay out village lots along the bay in September 1660. On February 10, 1661 an order on the inhabitants’ petition required palisading the settlement. The survey description gives the lots a depth of about 200 feet, extending south along the old bay shore from the ferry road. The narrow strip approximates that frontage. New Netherland Council minutes 9:521.',
    communipawSurvey,communipawLots);
  h('1664-09-08','1673-08-09','Communipaw • occupied ferry village','english',
    'English administration succeeded New Netherland along the western Hudson shore. Carteret’s 1668 Bergen charter included this shore village. The ferry road connected the occupied frontage with inland Bergen. Its home lots were much smaller than the adjoining farms.',
    communipawSurvey,communipawLots);
  h('1673-08-21','1674-11-10','Gemoenepa • dependent hamlet of Bergen','dutch',
    'Bergen’s local officers swore to the restored Dutch government. On May 24, 1674 the provincial council explicitly named Gemoenepa, Mingaghqué and Pemrepogh as dependent hamlets and considered their dispute over common fencing. The mapped frontage is Gemoenepa’s occupied shore village.',
    archive+'orders-various-petitions-aghter-col-new-jersey',communipawLots);
  h('1674-11-16',null,'Communipaw • shore village under East Jersey','english',
    'Carteret’s commission was published at Bergen on November 6 Old Style. Communipaw remained a shore hamlet within Bergen. Danckaerts’s journal independently describes the inhabited place during his 1679 travels. The outline approximates its pre-fill shoreline frontage.',
    'https://upload.wikimedia.org/wikipedia/commons/f/f3/Journal_of_Jasper_Danckaerts%2C_1679-1680%3B_%28IA_journalofjasperd03danc%29.pdf',communipawLots);
  h('1660','1664-09-08','Bergen village','dutch','The original village square occupied four blocks around the crossing of Bergen Avenue and Academy Street. Its enclosing streets survive as Newkirk, Tuers, Vroom and Van Reypen. The outline approximates this small enclosure on the ridge between Newark Bay and the Hudson.','https://jclibrary.libguides.com/jerseycitypastandpresent/bergensquare',bergenSquare);
  h('1664-09-08','1668-10-02','Bergen under English administration','english','The Dutch settlement passed to English provincial government. The shape locates the original village square. Carteret’s later charter included the other plantations and farms.','https://www.nj.gov/transportation/commuter/roads/rt1_9t/covert.shtm',bergenSquare);
  const bergenPeninsula = [[473,6974],[437,6954],[389,6933],
    [391,6949],[386,6958],[346,6960],
    [322,6975],[302,6990],[295,7005],[288,7020],[285,7035],[284,7050],
    [280,7065],[274,7080],[276,7091],[310,7092],[299,7110],[282,7125],
    [270,7140],[265,7155],[251,7170],[241,7186],[224,7215],[208,7240],
    [191,7275],[168,7305],[177,7330],[240,7325],[281,7309],[296,7299],
    [278,7287],[269,7276],[277,7259],[288,7241],[322,7218],[350,7199],
    [381,7187],[407,7170],[421,7138],[429,7105],[435,7075],[449,7040],
    [460,7015]];
  const bergenCharter = 'https://www.hobokenmuseum.org/wp-content/uploads/2023/09/1854-1855-Gavit.pdf';
  h('1658-01-30','1661','Pavonia • west-bank conveyance to New Netherland','claim',
    'Wawappehack, Memewokan and other parties conveyed interests to the Dutch from the great rock above Weehawken across to the vicinity of Secaucus Island and along the Kill van Kull to Constable Hook. The later Bergen surveys supply clearer mapped reference points. The Dutch deed and subsequent grant to Bergen inhabitants are separate instruments.',
    archive+'indian-deed-tract-land-west-side-north-river',[329,7147]);
  h('1661-09-05','1664-09-08','Bergen • Dutch court district on the west bank','dutch',
    'The Dutch council established an inferior court on September 5 (NYSA A1809, 9:763). Stuyvesant and his former council later certified that in 1661 they granted Bergen inhabitants the lands described in the 1658 Pavonia purchase, saving cultivated farms at Communipaw and protecting common pasture. The outline follows the overlapping river-bounded district using the later surveyed charter, with an approximate northern line near Weehawken and Secaucus. Indigenous interests and separately held farms extended through the district.',
    'https://upload.wikimedia.org/wikipedia/commons/7/74/History_of_the_county_of_Hudson%2C_New_Jersey_-_from_its_earliest_settlement_to_the_present_time_%28IA_historyofcountyo01winf%29.pdf#page=132',bergenPeninsula);
  h('1668-10-02','1673-08-09','Bergen • Carteret’s town jurisdiction','english','The September 22 Old Style charter put the villages and plantations of the Bergen peninsula under one town government. Its survey reported 11,520 English acres between the Hackensack, Newark Bay, Kill van Kull and Hudson. The northern fence from Mordavis Meadow above Weehawken to the Hackensack is approximate. Individual farms and earlier Hackensack land interests had separate histories.',bergenCharter,bergenPeninsula);
  h('1673-08-21','1673-10-01','Bergen • Dutch magistrates','dutch','Bergen’s schout and magistrates swore to the Dutch council during August. The outline marks the village where they administered local affairs.',oaths,bergenSquare);
  h('1673-10-01','1674-11-10','Bergen • district under the Dutch magistrates','dutch','The October 1 Dutch council minute records instructions sent to Bergen’s sworn officials. They could regulate highways, land allotments and public works in their district, with a special limit on the value of cases they could decide. The outline approximates the existing town bounds between the Hudson and Hackensack. The council gave no replacement survey.',districtInstructions,bergenPeninsula);
  h('1674-11-10','1674-11-16','Bergen • restoration of English provincial government','unresolved','The New York handover preceded publication of Philip Carteret’s commission at Bergen. The sources establish local installation on November 6 Old Style.','https://upload.wikimedia.org/wikipedia/commons/d/d8/East_Jersey_under_the_proprietary_governments-_%28IA_eastjerseyunderp01whit%29.pdf',[329,7147]);
  h('1674-11-16',null,'Bergen • restored English township','english','Philip Carteret published his commission at Bergen on November 6 Old Style before commissioners from the surrounding towns. Municipal administration resumed within the earlier surveyed peninsula. Danckaerts’s 1679 journey independently places Communipaw between the Kill van Kull, the Hudson and the water toward Elizabethtown.','https://upload.wikimedia.org/wikipedia/commons/d/d8/East_Jersey_under_the_proprietary_governments-_%28IA_eastjerseyunderp01whit%29.pdf',bergenPeninsula);
  h('1673-08-09','1673-08-21','Bergen • handover pending','unresolved','The capture of Manhattan preceded the recorded oath of the Bergen magistrates.',oaths,[329,7147]);
  // Local registration uses Throgs Neck, Hart Island and City Island along the Sound.
  const westchester = [738,6901];
  // West bank of the tidal creek at the landing and village green.
  const westchesterVillage = [[735,6898],[738,6896],[741,6898],[741,6904],[738,6906],[735,6903]];
  // Jenkins's historical holdings plate (PDF p. 127) registered to the
  // Harlem and Bronx mouths, Westchester landing and the islands in the Sound.
  // Match shared edges. Leave the disputed Sackwrahung strip open.
  const jenkins = 'https://tile.loc.gov/storage-services/public/gdcmassbookdig/storyofbronxfrom00jenk/storyofbronxfrom00jenk_bw.pdf#page=';
  const bolton = 'https://hpsbg.weebly.com/uploads/2/3/6/6/2366012/1848_history_of_county_-_bolton.pdf#page=';
  const westFarms = [[651,6902],[666,6900],[665,6924],[666,6946],[670,6951],[687,6957],
    [675,6975],[660,6974],[650,6951],[640,6942],[643,6928]];
  const morrisania = [[579,6927],[595,6923],[604,6898],[651,6902],[643,6928],[640,6942],
    [628,6970],[621,6980],[600,6981],[588,6969],[582,6958]];
  const fordhamManor = [[625,6830],[686,6830],[677,6866],[680,6875],[666,6900],
    [651,6902],[604,6898],[586,6898],[595,6877],[613,6854]];
  const westchesterDistrict = [[686,6830],[725,6820],[750,6826],[775,6840],[782,6881],
    [766,6895],[744,6909],[732,6921],[705,6914],[688,6924],[665,6924],[666,6900],[680,6875],[677,6866]];
  const blackRock = [[688,6924],[705,6914],[715,6957],[723,6966],[723,6978],
    [703,6965],[687,6957],[670,6951],[676,6945]];
  const groveFarm = [[739,6926],[759,6931],[769,6942],[766,6954],[758,6955],
    [749,6960],[756,6978],[748,6978],[741,6960]];
  h('1663',null,'West Farms • Jessup and Richardson purchase','deed-extent',
    'Nine Indigenous owners conveyed land to Edward Jessup and John Richardson. Jenkins dates the transaction March 12, 1663 and places the north line near the middle of the lower lake in Bronx Park. The outline follows the Bronx River and the south shore. Rival identifications of Sackwrahung leave a gap at the southwest. Jenkins, pp. 42–43 and historical holdings plate.',
    jenkins+82,westFarms);
  h('1666-05-05','1673-08-13','West Farms • Twelve Farms patent','english',
    'Richard Nicolls confirmed the tract in two equal shares to Jessup and Richardson of Westchester. It became twelve farms, including the planting lands later called Hunt’s Point. The approximate district runs down the west bank of the Bronx to the East River. The proprietors and the Morrises disagreed over the southwestern corner. April 25 Old Style. Jenkins, pp. 42–43.',
    jenkins+82,westFarms);
  h('1666',null,'Sackwrahung • disputed corner of West Farms','contested',
    'West Farms identified the boundary with Bungay Creek. The Morris family claimed it lay farther east at Wigwam Brook, also called Leggett’s Creek. The point locates the disputed strip between the readings. Jenkins traces the dispute through 1740. The surrounding polygons omit that strip. Jenkins, p. 43.',
    jenkins+83,[641,6959]);
  h('1668-06-30',null,'Planting Neck • Hunt’s Point conveyance','claim',
    'Robert Beachem and Elizabeth, formerly Edward Jessup’s wife, transferred Jessup’s planting lands and associated rights to Thomas and Elizabeth Hunt. The point places the neck within West Farms. The deed did not transfer the entire patent. June 20 Old Style. Jenkins, pp. 42–43.',
    jenkins+82,[666,6959]);
  h('1673-08-22','1674-11-10','West Farms • farms under the Westchester magistrates','dutch',
    'The Dutch council received Westchester’s submission and authorized local magistrates. The Twelve Farms formed part of that community. The outline keeps the same approximate holdings and leaves out the disputed southwest corner. NYC archaeological report 992, PDF p. 34.',
    'https://s-media.nyc.gov/agencies/lpc/arch_reports/992.pdf#page=34',westFarms);
  h('1674-11-10',null,'West Farms • restored provincial jurisdiction','english',
    'The handover returned the Westchester farms to English administration. The outline follows the earlier farm district west of the Bronx River. The dispute with the Morrises over the south shore continued. Jenkins, pp. 42–43 and historical holdings plate.',
    jenkins+127,westFarms);
  h('1670-08-20','1676-04-04','Broncksland • Edsall conveyance to the Morrises','claim',
    'Samuel Edsall conveyed the estate opposite Harlem to Richard and Lewis Morris. Richard and Sarah Morris lived here. During the Dutch restoration Governor Colve questioned Lewis’s interest as a Barbados resident before allowing his claim. The point places the old estate before its enlargement. August 10 Old Style. Jenkins, pp. 63–64.',
    jenkins+105,[598,6965]);
  h('1676-04-04','1697-05-18','Broncksland • Andros confirmation and enlargement','english',
    'Edmund Andros confirmed Colonel Lewis Morris’s improved estate and added a surveyed 1,420 acres according to the later charter. The approximate district runs from Harlem River by Daniel Turner’s land to Archer’s line and the Richardson and Hunt holdings, then to the Sound. The disputed lower creek strip is omitted. March 25 Old Style. De Lancey, p. 158.',
    manorCharter+149,morrisania);
  h('1697-05-18',null,'Morrisania • manor and mill','english',
    'Benjamin Fletcher established the manor for Lewis Morris, the colonel’s nephew. The charter gives 1,920 acres in all, inconsistent with adding its individual figures. The mapped district retains the earlier occupied estate between Harlem River and West Farms, excluding the disputed stream frontage. May 8 Old Style. New York Patents VII, transcribed in De Lancey, pp. 158–159.',
    manorCharter+149,morrisania);
  h('1671-11-23','1673-08-09','Fordham • manorial farm district','english',
    'Francis Lovelace granted John Archer a manor around the existing tenant village. The approximate farm district runs east from the Harlem River near the wading place to the Bronx River and returns by the Hunt and Turner lands. The disputed meadow west of the village is excluded. November 13 Old Style. De Lancey, pp. 159–160. Jenkins, pp. 61–62.',
    manorCharter+151,fordhamManor);
  h('1673-10-04','1674-11-10','Fordham • farms under elected local officers','dutch',
    'The Dutch council accepted Fordham’s right to nominate magistrates after complaints about Archer. He relinquished governmental authority and kept his property. The occupied district follows the earlier farm bounds approximately. No new survey accompanied the decision.',
    archive+'complaint-inhabitants-fordham-against-john-archer',fordhamManor);
  h('1674-11-10',null,'Fordham • restored provincial farm district','english',
    'English provincial government resumed over the tenant farms between the Harlem and Bronx rivers. The perimeter follows the approximate earlier district. Foreclosure and the subsequent bequest to the Dutch Reformed congregation changed its ownership. Jenkins, pp. 61–62 and historical holdings plate.',
    jenkins+127,fordhamManor);
  h('1684-11-30',null,'Fordham • Steenwyck bequest','claim',
    'After foreclosure on John Archer, Cornelius and Margaretta Steenwyck left Fordham to the Nether Reformed Dutch congregation in New York. The point locates the tenant village. Jenkins reports uncertainty about 300 acres said to have remained with Archer’s family. Will of November 20 Old Style. Jenkins, p. 62.',
    jenkins+104,[625,6840]);
  h('1667-02-25','1673-08-13','Westchester • Nicolls township patent','english',
    'Nicolls confirmed town rights to John Quimby, John Ferris, Nicholas Baily, William Betts and Edward Waters for the freeholders. The cultivated district around the landing is shown approximately from the Bronx River toward Hutchinson River. The patent reached from Broncksland to Pell’s purchase. Its indefinite northern range, separately granted necks and Eastchester are omitted. February 15 Old Style. Bolton II, pp. 171–174.',
    bolton+191,westchesterDistrict);
  h('1673-08-22','1674-11-10','Oostdorp • district of the Westchester magistrates','dutch',
    'The Dutch council authorized Westchester to nominate two magistrates. They sat with the Eastchester representative to hear larger cases. The outline approximates the existing district around the village, excluding separately granted shore necks and the northern range.',
    oaths,westchesterDistrict);
  h('1674-11-10','1687-01-16','Westchester • restored English township district','english',
    'The provincial handover restored English administration to Westchester’s farms. The township retained its earlier limits subject to separate grants. The outline places the settled district near the village west of Pell’s land. Bolton II, pp. 173–174.',
    bolton+193,westchesterDistrict);
  h('1687-01-16','1696-04-26','Westchester • Dongan confirmation to twelve trustees','english',
    'Dongan vested the common estate in twelve freeholders, preserving earlier quit-rents. His northern bounds referred to the O’Neal and Pell patents. In October 1687 trustees ordered the line checked with Indigenous residents. The map retains the settled portion because the full lines are uncertain. January 6, 1686 read as Old Style. Bolton II, pp. 173–174, 185–187.',
    bolton+194,westchesterDistrict);
  h('1692-06-06',null,'Maminepoe and Wampage • whitewood reservation','claim',
    'Maminepoe and Wampage, also called Ann-hook, conveyed their interests east of the Bronx River to Westchester’s trustees, expressly retaining use of whitewood trees for themselves. The deed names pines, the head of Rattlesnake Brook and Pell’s marked trees. The point locates the receiving town because those corners remain uncertain. May 27 Old Style. Bolton II, pp. 175–176.',
    bolton+195,westchester);
  h('1696-04-26',null,'Westchester • borough charter and mayor’s court','english',
    'Benjamin Fletcher incorporated the mayor, aldermen and commonalty. Caleb Heathcote organized the borough government on June 6 Old Style. The outline follows the earlier settled township near the landing. The wider patent claims and separately patented properties remain distinct. Charter of April 16 Old Style. Jenkins, p. 71. Bolton II, pp. 184–187.',
    jenkins+115,westchesterDistrict);
  h('1646','1665-10-09','Coornel • original Dutch ground brief','claim',
    'Willem Kieft granted Thomas Coornel land extending east-southeast from the Bronx River along the East River to a creek behind the marsh. The point places the later Black Rock farm. June 26 in the transcription conflicts with July 26 in the catalogue. New York State Archives A1880, GG 150.',
    archive+'patent-thomas-coornel-land-east-river',[700,6952]);
  h('1665-10-09','1667-04-25','Cornell’s Neck • possession awarded against Pell','english',
    'Thomas Cornell’s daughter Sarah Bridges and her husband successfully defended the Dutch grant against Thomas Pell. The court ordered the sheriff to put them in possession. The outline approximates the later confirmed neck between Barrett’s and Pugsley’s creeks, now Clason Point. Verdict of September 29 Old Style. Jenkins, pp. 49–50, 402.',
    jenkins+91,blackRock);
  h('1667-04-25','1673-08-13','Black Rock • Willett confirmation','english',
    'Nicolls confirmed the tract to William Willett, Thomas Cornell’s grandson. Barrett’s Creek ran to Black Rock at the Bronx River. Wilkins’s or Pugsley’s Creek closed the other side. Their heads formed the north line. Those streams are generalized in the artwork, so the approximate outline follows the intervening peninsula. April 15 Old Style. Jenkins, p. 402.',
    jenkins+520,blackRock);
  h('1674-11-10',null,'Black Rock • restored English jurisdiction','english',
    'English jurisdiction returned over the Willett farm. The outline follows the creek-bounded neck in the earlier patent. The Dutch takeover interrupted English government, but local administration of this separately granted farm in 1673–74 remains uncertain. Jenkins, pp. 402–403.',
    jenkins+520,blackRock);
  h('1643-07-06',null,'Throg’s Neck • Trockmorton grant in Vrelant','claim',
    'Willem Kieft granted Jan Trockmorton land along half a mile of East River between two waterways meeting at high tide. The referenced survey has not been matched. The point places the neck. Later litigation limited successor interests. New York State Archives A1880, GG 78.',
    archive+'patent-john-trockmorton-land-along-east-river',[778,6936]);
  h('1657-07-09',null,'Oostdorp • proposed town bounds and reserved farms','claim',
    'Westchester produced a Dutch order for a town four English miles square and farm reservations at Throckmorton’s and Cornell’s necks. The town later lost its claim to Throckmorton’s Neck. The order supplies no registered corners for the proposed square. Albany Court of Assizes, quoted by Bolton II, pp. 148–149.',
    bolton+168,westchester);
  h('1666-09','1667-12-14','Throckmorton’s Neck • Hunt possession recognized','english',
    'In September the Court of Assizes rejected the town’s title and limited Augustine Hermans’s claim to fifty morgens with meadow. It recognized Thomas Hunt Senior in possession of thirty-four morgens within that total, saving Spicer’s rights. The point places the farm because the earlier subdivision is uncertain. Bolton II, pp. 148–149.',
    bolton+168,[752,6941]);
  h('1667',null,'New Found Passage and Horseneck • Townsend grant','claim',
    'Richard Nicolls granted Roger Townsend fifteen acres at the southeast end of Throckmorton’s Neck and about as much on adjoining Horseneck, which the record calls unoccupied. January 7 as printed, calendar year uncertain. The point places the southeast end only. Bolton II, p. 149.',
    bolton+169,[818,6965]);
  h('1667-12-14','1673-08-13','Grove Farm • Nicolls patent to Thomas Hunt','english',
    'Thomas Hunt Senior’s 1694 will dates his patent to December 4 Old Style. The earlier assize record confirms his possession. The later Dongan patent locates this holding on Spicer’s and Brockett’s necks between Westchester Creek and a cove on the Sound. The approximate footprint leaves the wider Throgs Neck claims separate. Bolton II, pp. 148–151.',
    bolton+171,groveFarm);
  h('1669',null,'Throckmorton’s Neck • Spicer’s thirty acres','claim',
    'Bolton reports thirty acres granted to Mrs. Micah Spicer and cites her November 5 suit for the land. The point places the general vicinity of Spicer’s Neck. Its relation to the Hunt holding remains unresolved. Albany Assize Records, p. 225, cited in Bolton II, p. 149.',
    bolton+169,[751,6948]);
  h('1674-11-10','1687-01-22','Grove Farm • restored provincial jurisdiction','english',
    'Provincial jurisdiction returned to the English over the Hunt farm by Westchester harbor. The outline follows the two necks identified in the later confirmation. The local government of the farm under Dutch rule in 1673–74 remains uncertain. Bolton II, pp. 149–151.',
    bolton+169,groveFarm);
  h('1687-01-22',null,'Grove Farm • Spicer’s and Brockett’s necks confirmed','english',
    'Dongan confirmed the house, land and meadow to Thomas Hunt, including rights to graze and cut wood in Westchester’s commons. The outline approximates the two necks from Westchester Creek to the eastern cove. The northern swamp is generalized. Jenkins records a Siwanoy burial place here. January 12, 1686/7 Old Style, James II’s second year. Bolton II, pp. 149–151. Jenkins, p. 410.',
    bolton+170,groveFarm);
  const mamaroneckDocuments = 'https://upload.wikimedia.org/wikipedia/commons/c/cb/History_of_the_town_of_Mamaroneck_in_the_county_of_Westchester_and_state_of_New_York_%28microform%29_%28IA_cihm_04218%29.pdf';
  const mamaroneckHarbor = [941,6675];
  const mamaroneckLots = [[904,6687],[916,6679],[929,6670],[941,6659],
    [946,6663],[943,6673],[932,6683],[920,6690],[908,6695]];
  h('1661','1668-10-26','Wappaquewam and Mahatahan • Mamaroneck necks','claim','The brothers’ conveyance to John Richbell named three necks on the Sound. A rival purchase, Dutch proceedings and a 1666 renewal followed. The inland reach was disputed. The point locates the harbor where the transaction is commemorated.','https://tile.loc.gov/storage-services/master/pnp/habshaer/ny/ny0800/ny0860/data/ny0860data.pdf',mamaroneckHarbor);
  h('1668-10-26','1669','Mamaroneck • local constable authorized','english','On October 16 Old Style the English patent confirmed Richbell’s lands and allowed local inhabitants to choose a constable to preserve the peace and decide small cases. The point marks the harbor settlement. The patent’s twenty-mile inland reach did not map the populated area.',mamaroneckDocuments,mamaroneckHarbor, {timelineEvent: true});
  h('1669','1673-08-09','Mamaroneck • Westchester Path house lots','english','Eight house lots were laid out north of the old Westchester Path between the river crossing and the harbor shore. A dated 1669 conveyance places John Bassett on one of them. The outline follows the settled roadside section. The northern woodland attached to the lots and the two other necks are excluded.',mamaroneckDocuments,mamaroneckLots);
  h('1673-08-09','1673-11-20','Mamaroneck • provincial transfer awaiting local evidence','unresolved','The fall of New York preceded the first local evidence identified for Mamaroneck. The Dutch provincial secretary’s mortgage in November provides a dated acknowledgment by Richbell.',mamaroneckDocuments,mamaroneckHarbor, {timelineEvent: true});
  h('1673-11-20','1674-11-10','Mamaroneck • plantations under New Netherland','dutch','On November 20 in the Dutch register, Richbell appeared as a Mamaroneck resident within the province and recorded his West Neck mortgage to Cornelis Steenwyck. The outline retains the inhabited roadside section. The mortgage itself concerned a separate piece of property.',mamaroneckDocuments,mamaroneckLots);
  h('1674-11-10','1697-04-12','Mamaroneck • English government restored','english','The handover restored English provincial jurisdiction. Later house-lot deeds document continuing settlement on the old road. Henry Disbrough’s deed gives the proportions of the larger lot division, two miles inland. Individual woodland cuts remain approximate.',mamaroneckDocuments,mamaroneckLots);
  h('1697-04-12',null,'Mamaroneck • first recorded town meeting','english','Residents held their first town meeting at Ann Richbell’s house on April 2 Old Style. The early house lots around the harbor form the documented seat of local administration. The meeting supplies no surveyed expansion beyond them.','https://www.townofmamaroneckny.gov/31/Resident-Hub',mamaroneckLots);
  const ryeRecords = 'https://upload.wikimedia.org/wikipedia/commons/0/08/Chronicle_of_a_border_town_%28IA_chronicleofborde01bair%29.pdf';
  const manursingSite = [1068,6618];
  const peningoSettlement = [[1029,6616],[1043,6613],[1061,6624],[1052,6642],
    [1041,6653],[1028,6656],[1021,6640]];
  h('1660','1663-10-18','Hastings • Manursing Island settlement','contested','Settlers from Greenwich established a village on Manursing Island after a purchase from local Native owners. The international border and the settlers’ provincial allegiance were unsettled. The point locates the island settlement; its house-lot perimeter remains unknown.',ryeRecords,manursingSite, {timelineEvent: true});
  h('1663-10-18','1665-05-21','Hastings • Connecticut magistrate on Manursing Island','english','On October 8 Old Style Hartford appointed John Budd to exercise magistratical power at Hastings. The original settlement occupied the island. A second community was forming across the water on Peningo Neck.',ryeRecords,manursingSite, {timelineEvent: true});
  h('1665-05-21','1683-12-08','Rye • Connecticut plantation on Peningo Neck','english','On May 11 Old Style the Connecticut court united Hastings and Rye. The mainland village stretched from the shore of Peningo Neck toward Blind Brook. The outline approximates this settlement, where Connecticut appointed officers. During the Dutch restoration Connecticut continued its involvement despite Dutch naval activity on the Sound.',ryeRecords,peningoSettlement);
  h('1683-12-08','1697-01-29','Rye • New York provincial administration','english','The intercolonial agreement of November 28 Old Style assigned Rye to New York. The ring follows the earlier settled neck. The larger border settlement also concerned extensive inland lands.',ryeRecords,peningoSettlement);
  h('1697-01-29','1700-10-21','Rye • Connecticut resumes local protection','english','On January 19 Old Style residents sought and received protection from Connecticut. Connecticut appointed a local justice while New York continued to assert its jurisdiction. Both provinces claimed the same settled neck.',ryeRecords,peningoSettlement);
  h('1700-10-21',null,'Rye • local jurisdiction returned to New York','english','After the Crown confirmed the boundary, Connecticut formally released Rye on October 10 Old Style. The Gregorian equivalent is October 21 in 1700. New York resumed administration of the established mainland town.',ryeRecords,peningoSettlement);
  const tenFarms = [770,6786];
  const pellNeck = [[773,6831],[786,6825],[798,6832],[810,6836],[819,6845],
    [815,6855],[812,6869],[805,6869],[802,6851],[795,6854],[783,6845]];
  const pelhamShore = [[779,6777],[802,6767],[820,6784],[840,6784],[844,6805],
    [809,6812],[800,6828],[798,6832],...pellNeck.slice(3),[771,6832],[779,6824],
    [778,6812],[777,6793]];
  const greatMinneford = [[825,6847],[826,6856],[832,6861],[839,6873],[837,6880],
    [844,6883],[837,6891],[834,6890],[829,6880],[822,6875],[823,6864],[820,6854]];
  const pellHistory = 'https://historicpelham.blogspot.com/';
  h('1654-07-07',null,'Pell • agreement with Shawanarockqúot and four other proprietors','claim',
    'Shawanarockqúot, Poquorum, Anhooke, Wawhamkus and Mehumow agreed with Thomas Pell to have both parties mark the bounds each spring. The agreement allowed grazing and timber cutting beyond them. The point places the later farm on Pelham Neck. The coastal names and inland bounds differ from the later patent and Pell’s claims overlapped Westchester. Pell’s copy, June 27 Old Style.',
    pellHistory+'2018/06/what-do-we-know-about-cockho-native.html',[798,6840]);
  h('1664-07-04','1667-03-19','Hutchinson’s • Pell grant to the Ten Farms settlers','claim',
    'Thomas Pell authorized James Eustis, Philip Pinckney, Samuel Drake and their associates to plant ten families near the old house site, uplands and meadows at Hutchinson’s. The point locates the settlement. June 24 Old Style. Jenkins, p. 50.',
    jenkins+92,tenFarms);
  h('1666',null,'Eastchester • Gramatan and fellow proprietors','claim',
    'Jenkins reports a further purchase by the Ten Farms settlers and confirmation of Pell’s earlier transaction by Gramatan, Woariatapus, Annhooke and Porrige. The point locates the settlement because the additional acreage and perimeter remain uncertain. Jenkins, p. 51.',
    jenkins+93,tenFarms);
  h('1666-10-16','1687-11-04','Pell • independent township patent','claim',
    'Richard Nicolls granted Thomas Pell local government independent of Westchester between the Hutchinson River and Cedar Tree or Gravelly Brook. The patent included ungranted islands and ran about eight miles inland. The point marks the later farm. Those wider bounds overlap other grants and do not establish occupation. October 6 Old Style. De Lancey, pp. 156–157.',
    manorCharter+147,[798,6840]);
  h('1669-10-23','1673-08-09','Ann Hook’s Neck • Pell’s working farm','english',
    'The New York Court of Assizes ordered Thomas Pell’s estate inventoried on October 13 Old Style. The inventory records housing, barns, farm implements and livestock. The outline places the farm approximately on Pelham or Rodman’s Neck, its traditional location. The exact site and field boundaries are uncertain. Pell lived in Fairfield.',
    pellHistory+'2014/03/inventory-of-estate-of-pelham-founder.html',pellNeck);
  h('1674-11-10','1687-11-04','Ann Hook’s Neck • John Pell’s estate','english',
    'Restored New York authority extended to the farm inherited by John Pell. His 1685 island deed identifies him with Ann Hook’s Neck. The approximate footprint retains the farm peninsula, leaving his larger inland claims separate. Local administration under Dutch rule in 1673–74 remains uncertain. Westchester Deedbook A, p. 67.',
    pellHistory+'2018/09/record-of-john-pells-sale-of-city.html',pellNeck);
  h('1685-04-27',null,'Pell and Philipse • Bronx River agreement','claim',
    'John Pell and Frederick Philipse agreed to use the Bronx River as their division in case Pell’s eight-mile claim crossed it. Either could anchor a mill dam on the opposite bank. No endpoints are specified. The point places Pell’s estate, outside the uncertain upriver line. Agreement of April 17 Old Style.',
    pellHistory+'2018/09/17th-century-agreement-to-settle-land.html',[798,6840]);
  h('1685-12-21','1699-09-19','Great Minneford • City Island farm and Smith sale','english',
    'John Pell sold Mulberry Island to John Smith of Brooklyn for £100. The deed identifies William Pate and Robert Godfrey as recent occupants. The outline follows the illustrated island facing Ann Hook’s Neck. Its exact farm divisions remain unknown. Westchester Deedbook A, p. 67, December 11 Old Style.',
    pellHistory+'2018/09/record-of-john-pells-sale-of-city.html',greatMinneford);
  h('1699-09-19',null,'City Island • Smith sale annulled','english',
    'After Smith’s death, John Pell arranged to recover the island from Smith’s widow Ann and her husband Robert Everden. The abstract dates annulment to September 9 Old Style and payment of £50 to September 11. The same shoreline remains within English jurisdiction. Westchester Land Records C, p. 83.',
    pellHistory+'2006/10/john-pell-second-lord-of-manor-of.html',greatMinneford);
  h('1687-11-04',null,'Pelham • manor on the Hutchinson shore','english',
    'Thomas Dongan’s charter confirms John Pell’s possession and manorial government. The outline follows the western estate from Hutchinson River to Ann Hook’s Neck and the nearby mainland opposite Hunter Island. The inland cutoff is approximate. It excludes the disputed eight-mile reach, offshore holdings and the later New Rochelle conveyance. October 25 Old Style. De Lancey, pp. 156–157.',
    manorCharter+147,pelhamShore);
  h('1687-07-12','1689-09-30','New Rochelle • preliminary articles of sale','claim',
    'The later Pell deed dates the articles of sale for the French settlement to July 2 Old Style. The point places the settlement because the marked trees in the final deed have not been registered. Recital in the September 1689 deed to Jacob Leisler.',
    pellHistory+'2007/04/deed-reflecting-john-pells-sale-of.html',[851,6752]);
  h('1689-09-30',null,'New Rochelle • Pell conveyance and church grant','claim',
    'John and Rachel Pell conveyed 6,000 acres to Jacob Leisler and 100 more for the French church. The west line ran from a marked white oak at Hog Neck through meadow to the Bronx River. The eastern call used a marked black oak. John and Olive Jefferd held a lot within the tract. The point places the settlement. Deed of September 20 Old Style, Thomas Paine Cottage collection.',
    pellHistory+'2007/04/deed-reflecting-john-pells-sale-of.html',[851,6752]);
  const eastchesterCore = [[764,6788],[765,6780],[772,6779],[775,6785],[773,6790]];
  const hutchinsonMeadows = [[760,6775],[770,6772],[779,6777],[777,6793],
    [774,6805],[778,6812],[779,6824],[774,6830],[767,6821],[762,6802],[761,6793]];
  const shute = 'https://www.nps.gov/articles/000/richard-shute-the-man-under-the-oldest-legible-gravestone-at-st-paul-s.htm';
  const tenFarmsOrder = 'https://upload.wikimedia.org/wikipedia/commons/5/5d/Documents_relative_to_the_colonial_history_of_the_state_of_New-York_%28IA_documentsrelati01legigoog%29.pdf';
  h('1664-09-08','1665','Ten Farms • Eastchester settlement','english','Families had acquired land from Thomas Pell in 1664. New York assumed provincial government in September. The village green at the present St. Paul’s site locates their settlement. Pell’s sale alone leaves the occupied perimeter unknown.',shute,tenFarms, {timelineEvent: true});
  h('1665','1666-07-24','Eastchester • covenant and village common','english','The settlers’ covenant regulated their town. The common, the road past it and Richard Shute’s ten-acre home lot west of that road locate the original inhabited core. The outline approximates those sites.',shute,eastchesterCore);
  h('1666-07-24','1667-03-19','Eastchester • Ten Farms and Hutchinson’s meadows','english','On July 14 Old Style the provincial government ordered Westchester to leave the Ten Farms settlers in possession of their lands and meadows at Hutchinson’s. The ring follows the home lots and nearby meadow reach of the Hutchinson River. Their disputed outer line and the later northern township extension are excluded.',tenFarmsOrder,hutchinsonMeadows);
  h('1667-03-19','1673-08-13','Ten Farms • Eastchester plantation patent','english',
    'Nicolls confirmed the occupied plantation to Philip Pinckney, James Eustis and William Hayden for the inhabitants. They could elect a deputy constable and remained subject to Westchester’s court. The outline shows Hutchinson’s meadows and the nearby upland. Shared grazing rights toward the Bronx River extended about eight miles beyond the farms. March 9 Old Style. Jenkins, pp. 51–52.',
    jenkins+93,hutchinsonMeadows);
  h('1673-08-13','1673-08-22','Eastchester • change of magistracy pending','contested','The new Dutch government summoned the English mainland towns. Its subsequent minute establishes Eastchester’s own magistrate and the Westchester board’s appellate jurisdiction.',summons,hutchinsonMeadows, {territoryLabel: 'Eastchester • change of magistracy pending'});
  h('1673-08-22','1674-11-10','Eastchester • Dutch local magistracy','dutch','The Dutch council qualified a magistrate for Eastchester. He could hear small suits, with larger matters heard at Westchester. The existing farm and meadow district locates that local jurisdiction.',oaths,hutchinsonMeadows);
  h('1674-11-10',null,'Eastchester • restored English farm district','english','English provincial administration resumed. The 1683 county act identifies Eastchester separately from Westchester. The ring retains the documented early farm and meadow district.',countyAct,hutchinsonMeadows);
  const rochelleFields = [[815,6725],[835,6718],[854,6738],[861,6755],[849,6773],
    [834,6777],[820,6764],[814,6749]];
  const rochelleDeed = 'https://www.newrochelleny.gov/DocumentCenter/View/123/An-Early-and-Unique-Settlement---17th-and-18th-ce';
  h('1688','1690','New Rochelle • Huguenot settlement','english','French Protestant refugees established a settlement in New York. In 1689 John and Rachel Pell conveyed 6,000 acres and an additional 100 acres for the church to Jacob Leisler. The deed measured a larger property than the settlers’ initial house lots.',rochelleDeed,[851,6752], {timelineEvent: true});
  h('1690','1699-12-12','New Rochelle • settled roadside lots','english','The local library’s reconstruction of the early land records places the French settlement along the Boston road by 1690. The approximate outline follows the inhabited plots west of North Avenue toward the shore. Large speculative holdings farther east had different histories.','https://www.newrochellelibrary.org/media/288',rochelleFields);
  h('1699-12-12',null,'New Rochelle • town officers and settled lands','english','The surviving town record of December 2 Old Style names local officers and fence viewers. It documents municipal administration of the plantations. The mapped lands retain the earlier settlement footprint; this meeting supplied no new perimeter.','https://upload.wikimedia.org/wikipedia/commons/7/73/Records_of_the_town_of_New_Rochell%2C_1699-1828_%28IA_recordsoftownofn00newr%29.pdf',rochelleFields);
  h('1654','1655-04-19','Westchester • disputed settlement','contested','Pell’s associates claimed land under an Indigenous conveyance. On November 5 the Dutch council instructed its fiscal to forbid English settlement at Vreedland. The point locates the community near Westchester Creek. Documents Relative to the Colonial History of New York, XIII, p. 36.','https://www.ngsgenealogy.org/wp-content/uploads/Archive/ngsq_106n1_issue_low_secured.pdf',westchester);
  h('1655-04-19','1656-03-16','Westchester • English settlement under protest','contested','The Dutch fiscal protested to Thomas Pell against English settlement at Vreedland. The April 19 protest and subsequent proceedings locate the occupied village. The outline approximates the west-bank landing and green at the tidal creek head, identified in NYC archaeological report 1845. The surrounding common pasture and marsh extend beyond it. Documents Relative to the Colonial History of New York, XIII, pp. 36–37.','https://s-media.nyc.gov/agencies/lpc/arch_reports/1845.pdf#page=15',westchesterVillage);
  h('1656-03-16','1664-09-08','Oostdorp (Westchester)','dutch','Thomas Wheeler and fifteen settlers petitioned to remain under New Netherland with their own local officers. The outline locates the village around the creek landing. New Netherland Council minutes 6:335b, copy 7:341; Documents Relative to the Colonial History of New York, XIII, pp. 65–66.','https://upload.wikimedia.org/wikipedia/commons/a/a2/Documents_relative_to_the_colonial_history_of_the_state_of_New_York_%28IA_documentsrelativ13brod%29.pdf#page=112',westchesterVillage);
  h('1664-09-08','1673-08-13','Westchester under New York','english','The mainland community sent delegates to the Hempstead convention. The village court continued within the provincial system.',laws,westchesterVillage);
  h('1673-08-13','1673-08-22','Westchester • summoned to New Orange','contested','The Dutch council demanded submission and replacement of the provincial symbols of office.',summons,westchester);
  h('1673-08-22','1674-11-10','Westchester and Eastchester • Dutch magistracy','dutch','The council received the flag and constable’s staff and authorized elections. Eastchester’s magistrate could hear small suits, with larger ones reserved to the Westchester board. The village at the creek landing locates the board.',oaths,westchesterVillage);
  h('1674-11-10',null,'Westchester under the restored province','english','English provincial administration resumed. The county act identifies Eastchester and Westchester separately. The older landing and green remained Westchester’s village center.',countyAct,westchesterVillage);
  h('1683-11-11',null,'New York county jurisdictions in the Hudson Valley','english','The assembly named Kingston, Hurley, Marbletown and New Paltz in Ulster, the Highlands in Westchester, and creeks and settlements along both banks. These were jurisdictions over colonial inhabitants. The artwork omits most surveyed river landmarks.',countyAct);

  li('1500','1628','Long Island coastal communities','unresolved','Archaeology and oral traditions document Indigenous occupation. The thirteen fixed tribal territories common in later maps derive from a nineteenth-century reconstruction. Local political boundaries for this opening period remain unresolved.','https://collections.dartmouth.edu/archive/text/occom/ctx/placeography/place0129.ocp.html');
  li('1500','1628','Shinnecock stewardship on the South Fork','indigenous','The Nation describes long residence, local sachems responsible for villages and a wider network of relatives. The point marks the Shinnecock Bay vicinity. Specific names and lines dividing village authority in 1500 are unknown.',shNation,[3215,6790]);
  li('1600','1648','Montaukett leadership at the eastern end','indigenous','Shinnecock oral history remembers a coordinating sachem at Montauk during the contact period. The point identifies the locality of that leadership. The island-wide scope described by the Nation cannot be plotted as a surveyed domain.',shNation,[4228,6406]);
  li('1645','1656','Western Long Island sachems in the peace','indigenous','The 1645 treaty names a representative for western Long Island communities. The peace established a diplomatic relationship after Kieft’s War. The individual villages’ territories remain unbounded.','https://nysarchaeology.org/download/nysaa/bulletin/number_083.pdf');
  li('1656','1664-09-08','Tackapousha and the western Long Island alliance','indigenous','Representatives of Massapequa, Matinecock, Secatogue, Merrick, Rockaway and Canarsie recognized Tackapousha in a diplomatic agreement with New Netherland. The point marks Massapequa. The Dutch promise of a fort does not prove that it was built.','https://nysarchaeology.org/download/nysaa/bulletin/number_108.pdf',[1120,7215]);
  li('1628',null,'Western and central Long Island communities','unresolved','Local place-names, planting grounds, alliances and deeds identify communities at different times. The record does not give a continuous boundary between Matinecock, western Lenape and neighboring peoples across these two centuries.','https://collections.dartmouth.edu/archive/text/occom/ctx/placeography/place0129.ocp.html');
  li('1628','1638','Shinnecock leadership and Pequot tribute','indigenous','De Rasières described elected leaders and tribute to the Pequot. Tribute linked governments and did not remove local Shinnecock leadership. The years after the Pequot War require different evidence.',shinnecock,[3215,6790]);
  li('1638','1640','Shinnecock country after the Pequot War','unresolved','The earlier record of tribute no longer securely describes relations following the war. The 1640 Southampton agreement supplies the next local evidence for named leaders and land use.',shinnecock,[3215,6790]);
  li('1640','1657','Shinnecock leadership around Southampton','indigenous','Shinnecock leaders negotiated with Southampton. Community histories describe sharing use and protection. Town records construed the grants as conveyances. Residence and collective negotiation persisted.','https://www.americanindianmagazine.org/story/Shinnecock-Nation',[3215,6790]);
  li('1657','1662','Wyandanch and Shinnecock leaders','indigenous','A Connecticut court recorded Shinnecock recognition of Montaukett sachem Wyandanch. He and his son negotiated the Quogue transaction in 1659. Later testimony disputed how far he could convey other communities’ land.',shRecords,[3215,6790]);
  li('1662','1686','Weany Sunk Squaw and Shinnecock leadership','indigenous','Weany Sunk Squaw and other Shinnecock leaders negotiated with Topping in 1662. Subsequent deeds record continuing collective negotiations. The point marks Shinnecock country and makes no claim about the duration of her individual tenure.',shRecords,[3215,6790]);
  li('1686',null,'Shinnecock communities under pressure','indigenous','The Nation dates the resolution of Quashawam?s complaint to 1686. Shinnecock families continued at Southampton despite growing restrictions on land. The 1703 lease lies beyond the map?s endpoint.',shNation,[3215,6790]);
  li('1662','1686','Quashawam’s Shinnecock–Montaukett land complaint','contested','The Shinnecock Nation recalls Quashawam’s complaint concerning unpaid occupation by English and Dutch settlers. Tribal history dates its resolution to 1686. The parcels named in the complaint have not been located on the artwork.',shNation);
  li('1655',null,'Montaukett community at Montauk','indigenous','Families kept fields, negotiated grazing rights and sought redress for damage. Late-century agreements recognize their continuing residence. The point indicates Montauk generally. Their fields and seasonal sites changed through time.',montauk,[4228,6406]);
  li('1639','1665-10-15','Gardiner’s acquisition • Manchonack','deed-extent','Lion Gardiner acquired an island from Montaukett owners and established an estate. The shoreline identifies the property. The initial conveyance and subsequent English confirmation do not specify the bounds of retained Indigenous use.','https://dos.ny.gov/system/files/documents/2019/04/completelwrp.pdf',gardinersIsland);
  li('1640-03-20','1665-10-15','Gardiners Island • Farrett’s grant of local government','english',
    'James Farrett, deputy of the Earl of Stirling, authorized Lion Gardiner and his successors to plant and govern Manchonack (Isle of Wight) under their own civil and church laws. Gardiner’s household farmed and raised livestock here. The island shoreline approximates the jurisdiction. The separate Montaukett conveyance does not establish an end to Indigenous use. March 10, 1639/40 Old Style. The Papers and Biography of Lion Gardiner, PDF p. 88, note 1.',
    'https://archive.org/download/papersbiographyo00gardrich/papersbiographyo00gardrich.pdf#page=88',gardinersIsland);
  li('1665-10-15','1673-08-09','Gardiners Island • separate local jurisdiction','english','Nicolls made Gardiner answerable directly to the governor. The island estate lay outside the neighboring towns’ administrations.',gardiner,gardinersIsland);
  li('1673-08-09','1674-11-10','Gardiners Island • superior authority unresolved','unresolved','The Gardiners held the estate during the changes of provincial government. The local evidence reviewed does not establish a Dutch magistracy on this island.',gardiner,gardinersIsland);
  li('1674-11-10','1686-09-21','Gardiners Island under New York','english','English administration resumed. The estate’s separate local jurisdiction preceded its later manorial charter.',gardiner,gardinersIsland);
  li('1686-09-21',null,'Manor of Gardiners Island','english','Dongan granted court leet and court baron to the island manor. Its shoreline identifies the extent of this distinctive local jurisdiction.',gardiner,gardinersIsland);
  li('1663','1677-04-04','Nissequogue • disputed Smith holdings','contested','Smith’s 1663 acquisition from Gardiner prompted a challenge by the Nissequogue sagamore. Later instruments include Nicolls’s conditional patent. Local copies and commemorative histories differ in dating it. Survey stakes remain unregistered.',smith,[1585,6889]);
  // Approximate historic cross-island lines in artwork pixels. The shared
  // Huntington–Smithtown edge is generalized between the surviving calls.
  const huntingtonEast = [[1701,6615],[1711,6760],[1713,6868]];
  const smithtownBounds = [...huntingtonEast,[1772,6898],[1847,6952],[1948,6905],
    [1941,6828],[1891,6582]];
  li('1677-04-04',null,'Smithtown • Andros confirmation','english','The March 25 Old Style patent confirmed the Nissequogue tract and described two parts, using Stony Brook, Ronkonkoma Pond, the head of the Nissequogue and the Huntington line. The outline generalizes those calls. The line with Brookhaven remained contested, and the patent did not resolve ownership of the river or harbor.',smith,smithtownBounds);
  // The shared edge starts in Cold Spring Harbor, reaches its illustrated
  // head, and continues toward Narraskatuck Creek on the southern mainland.
  const coldSpringLine = [[1373,6748],[1387,6808],[1411,6857],[1420,6922],[1466,7309]];
  // The narrow connections at Lloyd Neck and Eaton's Neck can be identified
  // separately. Both estates lay outside the northern town lands drawn here.
  const huntingtonCoast = [[1610,6678],[1579,6704],[1574,6714],[1508,6742],[1383,6748]];
  const huntingtonNorth = [...coldSpringLine.slice(0,4),[1577,6926],
    ...huntingtonEast.slice().reverse(),...huntingtonCoast];
  const huntingtonBounds = [...coldSpringLine,[1690,7235],[1702,7065],
    ...huntingtonEast.slice().reverse(),...huntingtonCoast];
  const huntingtonHistory = 'https://huntingtonny.gov/content/13747/99540/16487/16489/default.aspx';
  // The two narrow beach connections meet the Huntington outline above.
  // The water mask supplies the harbor edges, including the creek on Horse Neck.
  const horseNeck = [[1383,6748],[1373,6748],[1352,6720],[1362,6682],
    [1378,6669],[1417,6686],[1466,6692],[1488,6714],[1459,6736],[1395,6746]];
  const eatonsNeck = [[1579,6704],[1559,6684],[1568,6712],[1531,6728],
    [1528,6741],[1513,6741],[1518,6659],[1543,6648],[1556,6656],[1586,6700]];
  const neckHistory = 'https://www.huntingtonny.gov/filestorage/13753/13757/17478/17526/TOH_Legal_History.pdf#page=22';
  const baldwinPatent = 'https://longislandgenealogy.com/EatonsNeck.pdf#page=5';
  li('1646','1667-07-02','Eaton’s Neck • Resorokon and Theophilus Eaton','deed-extent',
    'Resorokon (Asharoken) conveyed the neck to Theophilus Eaton of New Haven. A 1663 certificate later supported Robert Seeley’s case against Huntington, whose Eastern Purchase overlapped the neck. The shoreline places the disputed peninsula without settling beach rights.',
    'https://www.northporthistorical.org/resurrecting_asharoken',eatonsNeck);
  li('1654','1667-11-30','Caumsett • Matinecock conveyance of Horse Neck','deed-extent',
    'Samuel Mayo, Daniel Whitehead and Peter Wright acquired interests in Caumsett from Matinecock people. Huntington farmers grazed horses here. Competing purchases and litigation followed. The outline uses the later patent’s neck and beach, without assuming exclusive English possession in 1654.',
    'https://www.lloydharbor.org/history/',horseNeck);
  li('1667-07-02','1673-08-13','Eaton’s Neck • Baldwin patent','english',
    'Governor Nicolls confirmed George Baldwin’s holding on June 22 Old Style after the Court of Assizes upheld Seeley’s title against Huntington in 1666. Baldwin had already established a homestead. The outline shows the peninsula east of Huntington Bay, stopping at the beach connection. The disputed length of East Beach is omitted. Faded Laurels, pp. 2–4.',
    baldwinPatent,eatonsNeck);
  li('1667-11-30','1673-08-13','Horse Neck • Sylvester and associates','english',
    'Nicolls granted Nathaniel Sylvester and others the grazing neck between Oyster Bay, Cow Harbor and the Sound on November 20 Old Style. A beach and creek divided it from Huntington. Their junction is approximate. The Court of Assizes had reversed an earlier verdict favoring Huntington. Tiffany v. Town of Oyster Bay, 209 NY 1, p. 10, quotes the patent.',
    'https://law.justia.com/cases/new-york/court-of-appeals/1913/209-ny-1.html',horseNeck);
  li('1674-11-10','1686-09-02','Eaton’s Neck • Bryan estate under restored New York','english',
    'The Bryan family held the neck from 1668 through 1711. Restored English government covered this estate despite its separate title and the continuing dispute with Huntington over East Beach. The outline retains the earlier patent’s peninsula and excludes the disputed beach extension. Faded Laurels, p. 4.',
    'https://longislandgenealogy.com/EatonsNeck.pdf#page=6',eatonsNeck);
  li('1686-09-02',null,'Eaton’s Neck • Bryan manor patent','english',
    'Dongan granted the 1,500-acre Manor of Eaton to Richard Bryan and his son Alexander of Milford on August 23 Old Style. The map retains the earlier peninsula and its uncertain beach limit. This charter alone cannot establish that the Bryans ran a separate court or removed the neck from Huntington. NY Land Patents V, pp. 508–513, Huntington Town Records I, pp. 451–456.',
    'https://www.newyorkfamilyhistory.org/knowledgebase/manors-new-york-part-one',eatonsNeck);
  li('1674-11-10','1686','Horse Neck • estate under restored New York','english',
    'The change of provincial government returned the patented neck to English jurisdiction. The outline retains the 1667 beach and creek division, with the connection to Huntington approximate. Ownership subsequently passed to James Lloyd of Boston.',
    neckHistory,horseNeck);
  li('1686',null,'Queens Village • Lloyd Neck boundary agreement','english',
    'Huntington and James Lloyd agreed on the boundary at Horse Neck in 1686. Governor Dongan’s manor patent and Lloyd’s tenant farms distinguished this estate from Huntington. The map uses the agreement year because published patent dates differ. The outline retains the approximate creek and beach division. It excludes any separate south-shore lands. Huntington, The Lloyd Neck controversy, p. 22.',
    neckHistory,horseNeck);
  const huntingtonFirstDeed = 'https://www.huntingtonny.gov/filestorage/13747/99540/16499/First_Purchase.pdf';
  const huntingtonRecords = 'https://ldsgenealogy.com/NY/Huntington-Town-records-including-Babylon-Long-Island-NY-Volume-I-1653-1688.htm';
  const huntingtonGreen = [[1488,6821],[1492,6819],[1496,6822],[1495,6829],[1491,6830],[1490,6825]];
  const huntingtonGreenSurvey = 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/64000562_text#page=15';
  const sylvesterYard = [[3413,6373],[3415,6370],[3417,6371],[3417,6374],[3415,6375]];
  const sylvesterExcavations = 'https://www.fiskecenter.umb.edu/Projects/SylvesterManor.html';
  li('1652','1673-08-29','Manhanset • Sylvester plantation work and dwelling area','english',
    'Manhanset workers, enslaved Africans and the Sylvester family lived and worked at this provisioning plantation on Gardiners Creek. Excavations identified a work building, wampum production, food processing and domestic deposits. The outline approximates the occupied creek-bank yard. The proprietors’ contested island purchase and the later manorial charter have separate entries.',
    sylvesterExcavations,sylvesterYard);
  li('1673-08-29','1674-11-10','Manhanset • plantation during the Dutch restoration','dutch',
    'The restored Dutch council issued Nathaniel Sylvester a new patent. Provisioning continued at the established creek-bank work and dwelling site. The outline follows that site within the larger island claimed by the patent.',
    archive+'patent-nathaniel-silvester-shelter-island',sylvesterYard);
  li('1674-11-10','1680-10-12','Manhanset • Sylvester plantation under restored New York','english',
    'English provincial government resumed. Nathaniel Sylvester’s will of March 19, 1679/80 Old Style identifies enslaved people and family relationships at the plantation. His heirs later received the estate. The outline locates the occupied creek-side yard.',
    'https://alansinger.net/wp-content/uploads/2020/01/1679-1680.-n.-sylvester-will.pdf',sylvesterYard);
  li('1680-10-12',null,'Manhanset • Sylvester heirs’ tenant farm','english',
    'Sylvester’s will was proved October 2 Old Style (Shelter Island Historical Society, General Sylvester Dering II Documents 1:6). It divided enslaved people among his heirs. Excavations identify the subsequent transition to a tenant-run farm at the same creek-bank site. Properties elsewhere on Shelter Island had different histories.',
    sylvesterExcavations,sylvesterYard);
  li('1653','1657','Huntington • home lots around the Town Spot','english',
    'Households occupied the eastern valley south of Huntington Harbor where two Indigenous paths crossed, now Park Avenue and Main Street. The National Register field survey locates the village green, Richard Latting’s 1653 dwelling and the early tavern used for meetings. The outline approximates this small roadside cluster. Other early homesteads lay in two neighboring valleys.',
    huntingtonGreenSurvey,huntingtonGreen);
  // The first purchase excludes the independent Lloyd and Eaton necks.
  // Its inland limit is reconstructed near the old Country Path.
  const huntingtonFirst = [[1390,6758],[1470,6742],[1519,6731],[1560,6751],
    [1560,6775],[1582,6804],[1596,6816],[1570,6915],[1500,6923],
    [1410,6918],[1418,6860],[1404,6825]];
  li('1653-04-12','1657','Huntington • Raseokan’s first purchase','deed-extent',
    'Matinecock sachem Raseokan’s April 2 Old Style deed names Cold Spring Harbor, the Sound, the stream at the head of Northport Harbor, and the southern reach of his lands. The Huntington Town Clerk places the southern line near the later Old Country Road and the town estimates about six square miles. The shape follows those approximate calls and omits Lloyd and Eaton necks.',
    huntingtonFirstDeed,huntingtonFirst);
  li('1657','1660','Huntington • locally governed settlement core','english',
    'The surviving 1657 court and town records document local administration. The outline follows the houses around the Town Spot in the eastern valley south of the harbor. The first-purchase deed covers a much larger area.',
    huntingtonRecords,huntingtonGreen);
  li('1660','1664-12-10','Huntington • settlement core under Connecticut','english',
    'The town voted in 1660 to join Connecticut. The houses near the green in the eastern valley locate its village center. The colony’s broader claims and nearby meadow rights have different evidence.',
    'https://nyheritage.org/node/16662',huntingtonGreen);
  li('1664-12-10','1666-12-10','Huntington • settlement core under New York','english',
    'Royal commissioners assigned Long Island to the Duke of York. The local settlement remained under English town officers before the Nicolls confirmation expanded the mapped jurisdiction. The shape follows the earlier settlement core.',
    commissioners,huntingtonGreen);
  li('1666-12-10','1673-08-13','Huntington • settled northern lands under Nicolls','english',
    'The Nicolls patent confirmed the earlier Matinecock purchases and southern meadow interests. The outline shows the northern settlement lands around Huntington and Northport. The bounds of the south-shore necks and the eastern dispute require separate evidence.',
    huntingtonHistory,huntingtonNorth);
  li('1674-11-10','1694-10-15','Huntington • northern town lands under restored English rule','english',
    'Town officers returned to English provincial administration. Dongan confirmed town trustees in 1688. This outline shows the northern town lands while the separate southern meadow interests and disputed edges remain unresolved until the later description.',
    huntingtonHistory,huntingtonNorth);
  li('1694-10-15',null,'Huntington • Fletcher township confirmation','english',
    'Fletcher’s October 5 Old Style patent describes a township between Cold Spring and a line from Fresh Pond through Whitman’s Dale to the river east of Sampauwams, from Long Island Sound to the ocean. The mapped cross-island lines generalize those calls. The disputed Lloyd Neck is omitted from the northwest edge and separate manorial interests remained.',
    'https://upload.wikimedia.org/wikipedia/commons/a/af/Reports_of_cases_adjudged_in_the_Court_of_Chancery_of_New_York_%28IA_cu31924088299213%29.pdf',
    huntingtonBounds);
  // Southern Islip. Use the illustrated estuaries with the 1858 shore map
  // and Curran's map 4. The source art stops well below the creek heads.
  const islipPatents = 'https://ldsgenealogy.com/NY/books/History-of-Suffolk-county-New-York-1683-part-71.htm';
  const islipStudy = 'https://digital.library.unt.edu/ark%3A/67531/metadc164510/m2/1/high_res_d/nd_00548.pdf#page=';
  const islipLetter = 'https://www.islipny.gov/community-and-services/documents/community-and-other/history/339-1798-supervisors-letter-publication/file#page=14';
  const islipTrust = 'https://www.seekingmyroots.com/members/files/G004827.pdf#page=10';
  const sagtikosGrants = 'https://www.seekingmyroots.com/members/files/H008636.pdf#page=';
  const connetquotMouth = [[1955,7105],[1949,7118],[1951,7125],[1964,7140],
    [1977,7146],[1989,7147],[1969,7173],[1967,7200],[1938,7206],[1901,7191]];
  const quintuckNeck = [...connetquotMouth,[1900,7177],[1903,7170]];
  const champlinMouth = [[1869,7186],[1873,7165],[1874,7149],[1873,7138],[1877,7122]];
  const islipGrange = [...connetquotMouth,...champlinMouth];
  const gibbNeck = [[1835,7145],[1834,7156],[1828,7177],[1854,7191],...champlinMouth];
  const appleTreeNeck = [[1740,7206],[1752,7200],[1758,7219],[1745,7230]];
  const willetsNecks = [[1710,7219],[1720,7220],[1725,7230],[1729,7213],
    [1740,7206],[1745,7230],[1722,7239],[1709,7237]];
  li('1683-12-09','1684-12-15','Connetquot • Winnequaheagh and William Nicoll','deed-extent',
    'Winnequaheagh, sachem of Connetquot, conveyed a neck to William Nicoll. The outline shows its bayward part from Cantasquutab (Quintuck Creek) to Conattquut (Great River). The line between their heads lies beyond the drawn waterways. The later Islip precinct dates to 1710. November 29 Old Style. Town of Islip, 1798 supervisor’s letter, endnote i.',
    islipLetter,quintuckNeck);
  li('1684-12-15','1686-11-11','Islip Grange • Dongan’s first Nicoll patent','deed-extent',
    'Governor Thomas Dongan confirmed William Nicoll’s purchase for an annual rent of five bushels of wheat or twenty-five shillings. The shore section follows the Connetquot and Quintuck estuaries. Their upper courses and the inland line are omitted. December 5 Old Style. Curran, pp. 31–32, from the Long Island Historical Society patent.',
    islipStudy+46,quintuckNeck);
  li('1686-11-11','1695-11-02','Islip Grange • westward extension to Wingatthappagh','deed-extent',
    'Dongan confirmed the earlier holding and added the land west to Wingatthappagh (Champlin Creek) for William Nicoll. Only the bayward reach is outlined. The straight line to the head of the Connetquot cannot be located on the sheet. Occupation is documented separately. November 1 Old Style. Curran, pp. 32–33 and map 4.',
    islipStudy+46,islipGrange);
  li('1688-06-14',null,'Fire Islands • Nicoll’s bay islands patent','claim',
    'New York granted William Nicoll small islands of sand and marsh in Great South Bay between the inlet and the Connetquot estate. The wording distinguishes the islands from the barrier beach. Shifting inlets and changed marshes prevent a reliable identification. June 4 Old Style. History of Suffolk County, Town of Islip, patent abstracts.',
    islipPatents);
  li('1692-04-05',null,'Winganhappagne Neck • Andrew Gibb patent','deed-extent',
    'New York granted Andrew Gibb vacant land from Orewake (Orowoc) east to Winganhoppagne (Champlin Creek). The outline approximates the bayward reach. The line joining their heads remains uncertain. The 1695 indenture places Gibb on Nicoll’s property across the creek. March 26 Old Style. New York Land Patents VI, p. 372, quoted in Curran, p. 38.',
    islipStudy+52,gibbNeck);
  li('1692-09-29','1695-10-20','Secatogue • Wamsea and the Willetts brothers','claim',
    'Wilcox and Wilcox identify Wamsea as the sachem who conveyed land to Thomas and Richard Willetts. The point places the shore west of Apple Tree Neck. The purchase cannot be equated with the full later patent. September 19 Old Style. First History of West Islip, pp. 15 and 18.',
    'https://www.westisliphistoricalsociety.org/resources/wilcox-pt1.pdf#page=28',[1724,7223]);
  li('1692-10-11','1697-06-12','Saghtekoos • Secatogue conveyance to Van Cortlandt','deed-extent',
    'Stephanus Van Cortlandt paid £45 for the neck after a September purchase license. The later charter identifies the tract between Oak Neck and Saghtekoos creeks. The shoreline is generalized and the northern footpath is approximate. October 1 Old Style. Gardiner, The Sagtikos Manor, p. 27. Wilcox and Wilcox, p. 36.',
    sagtikosGrants+31,appleTreeNeck);
  li('1695-10-20',null,'Fort Neck and George’s Neck • Willets patent','deed-extent',
    'Fletcher confirmed Thomas and Richard Willets’s land between Oak Neck Creek and the western stream. The two southern necks are approximate. The county history prints Thompson’s Creek where Curran reads Somowams. The northern swamp and marked tree are unregistered. Curran reports settlement shortly afterward without a precise date. October 10 Old Style. New York Land Patents VII, p. 7.',
    islipPatents,willetsNecks);
  li('1695-11-02',null,'Islip Grange • Andrew Gibb’s occupied estate','english',
    'William Nicoll’s trust indenture to Killian Van Rensselaer and Andrew Gibb records Gibb occupying the house, tract and meadow between the Connetquot and Winganhappague rivers. The partial outline follows their lower courses and the shore. It excludes Gibb’s own patent to the west and Nicoll’s later inland additions. October 23 Old Style. Bailey, The Nicoll Family and Islip Grange, p. 10 and indenture transcription.',
    islipTrust,islipGrange);
  li('1697-06-12',null,'Sagtikos • Apple Tree Neck estate','english',
    'Benjamin Fletcher confirmed 150 acres to Stephanus Van Cortlandt between Oak Neck and Saghtekoos creeks, the footpath and the bay. The house dates to about 1697 and use was seasonal. The shoreline bend and the later West Islip diagram locate the neck only approximately. The land purchased farther north in 1699 is omitted. June 2 Old Style. Patent book begun 1695, pp. 127–129. Gardiner, pp. 25–26.',
    sagtikosGrants+29,appleTreeNeck);
  li('1697-09-24',null,'Connetquot to Blue Point • Masaroken’s agreement','claim',
    'Masaroken and fellow proprietors agreed to sell much of the land east of the Connetquot to William Nicoll upon his return from England. The point places the east bank. The agreement does not independently establish the wider bounds in Fletcher’s patent. September 14 Old Style. Bailey, p. 10.',
    islipTrust,[1977,7130]);
  li('1697-09-30',null,'Islip Grange • Fletcher’s eastern and inland addition','claim',
    'Fletcher granted William Nicoll lands toward Manowtassquott near Blue Point, the Country Road and Raconckony Pond. The point marks the pond on the sheet. The road, river heads and overlap with Brookhaven’s jurisdiction prevent a complete outline. June 17 was a license to purchase. The patent followed on September 20 Old Style. Curran, pp. 36–37 and map 4.',
    islipStudy+51,[2010,6936]);
  li('1699-12-01',null,'Apple Tree Neck • northern swamps and woodland','claim',
    'Wawana Wihan of Sequetach, Nippanich, Sippanwu, Machtuck and fellow proprietors conveyed land to Stephanus Van Cortlandt for £15. Two lines ran north from the footpath along swamps and through woods for three English miles. The point places the approximate starting area. The swamps cannot be followed inland. Signed November 21 Old Style. Gardiner, pp. 27–30.',
    sagtikosGrants+33,[1746,7203]);
  li('1640','1661','Corchaug fortified site • Cutchogue vicinity','indigenous','The North Fork archaeological site dates approximately 1640–60. Its palisade documents a local place of refuge and wampum production. This marker identifies Cutchogue generally.','https://www.nps.gov/subjects/nationalregister/upload/MCLS-Proceedings-vol1-final_2015.pdf',[3119,6539]);
  li('1639','1645','Hashamomuck • private farm','claim','Sinderland established a farm under a grant distinct from New Haven’s settlement. The early description does not match the apparent location precisely. The point follows the map’s Hashamomuk place-name.',southold,[3300,6380]);
  li('1645','1658','Hashamomuck • Corchaug conveyance','claim','Paukhamp and his son Ambuscow gave Salmon a deed for two localities. The deed and Salem settlers’ private farm predated settlement of who could tax this land.',southold,[3300,6380]);
  li('1658','1664-12-10','Hashamomuck • taxation disputed','contested','New Haven sought a list of the private settlement’s taxable estates. Residents held a separate conveyance from Corchaug owners. Property and government had divergent histories.',southold,[3300,6380]);
  li('1661','1676-11-10','Southold • North Fork allotments','claim','A lottery allocated lots at Aquebogue, Mattituck, Cutchogue and Oysterponds. Town records distinguish the allocation from the date each lot was settled.',southold);
  li('1676-11-10',null,'Town of Southold • Andros patent','english','The North Fork tract ran from Wading Creek to Plum Island between Long Island Sound and the Peconic waters. The western inland line is approximate. Governor Andros issued the confirmation on 31 October 1676 Old Style. Van Wyck, Long Island Colonial Patents, pp. 168–171. Settlement and Indigenous use varied within it.','https://longislandgenealogy.com/LIpatents.pdf#page=190',northFork);
  li('1648','1653','Montaukett sachemship • Montauk','indigenous','Wyandanch joined three neighboring sachems in the East Hampton agreement. The text retained hunting, fishing and shellfish rights. The marker locates Montauk, not an exclusive four-sachem district.',montauk,[4228,6406]);
  li('1648-05-09','1667-03-23','East Hampton deed • retained Indigenous use','deed-extent','Four sachems granted land from Southampton to the eastern side of Napeague, sea to sea. They reserved hunting, shellfish, fishing and rights to stranded whales. The western line approximates the later Southampton agreement. Lyman Beecher estimated the deed tract at 30,720 acres in 1806. Both parties continued using this tract.',ehRecords,initialEastHampton);
  li('1667-03-23','1673-08-13','East Hampton • Nicolls patent','english','The English governor confirmed town lands from the Southampton division to Montauk Point, where Montaukett residence and pasture rights continued. The surviving patent catalog and Dongan’s later recital give March 13, 1666/67 Old Style, or March 23, 1667 Gregorian. The trustees’ chronology instead lists March 17 Old Style.',ehNicolls,eastHampton);
  li('1673-08-13','1674-11-10','East Hampton township • provincial allegiance contested','contested','The town retained local officers within the earlier patent. Its delegates negotiated with the Dutch council, while the eastern towns disputed the sovereignty claimed at New Orange.',delegates,eastHampton);
  li('1674-11-10','1686-12-19','East Hampton • English township','english','Andros reasserted the restored province’s laws and grants. The town continued to manage meadows and commons while seeking to remain with Connecticut. The municipal line follows the old Southampton division and the two shores. Montaukett rights remained distinct.',ehRecords,eastHampton);
  li('1686-12-19',null,'East Hampton • Dongan trustees','english','The Dongan patent established elected trustees and restated the limits from Southampton to Montauk Point. The municipality overlapped Montaukett communities, including residence east of Fort Pond.',ehDongan,eastHampton);
  li('1653','1655','Montaukett and East Hampton pasture agreement','indigenous','Proprietors obtained grazing access at Montauk from the Montauketts. Settlement remained concentrated farther west.',montauk,[4228,6406]);
  li('1655','1687','Montaukett fields and English pasture east of Fort Pond','contested','The 1655 agreement required fencing and compensation for damage in return for grazing rights. The boundary follows the Fort Pond vicinity across the South Fork and the illustrated shores eastward.',montauk,eastOfFortPond);
  li('1662-02-21','1670','Hither Woods transaction','claim','The Montaukett proprietors conveyed the Hither Woods to East Hampton associates on February 11, 1661/62 Old Style. The deed names Fort Pond and the old and new forts. The outline follows the peninsula between the previously mapped eastern Napeague limit and Fort Pond. The map shoreline clips the two seaward sides. Both cross-peninsula limits approximate the deed locality. The 1670 display transition does not establish expiration of the grant.', 'https://www.gutenberg.org/cache/epub/24046/pg24046-images.html',[[3984,6487],[4097,6375],[4116,6446],[4121,6490],[4015,6540]]);
  li('1670-12-11',null,'Nine-score-acre purchase','claim',
    'On December 1, 1670 Old Style, Mousup, Chekanoo, the Sunk Squa and other Montaukett signers conveyed the Land Between the Ponds to John Mulford, Thomas James and Jeremiah Conkling following a forfeited corn bond. The deed calls for a valley by Fort Pond, inland landmarks, Great Pond (Lake Montauk), and the ocean at Ditch Plain. The outline uses the illustrated pond and ocean shores. Its northern line approximates the later stone-wall alignment described by Hedges, and the valley, swamp corners and line to the ocean remain approximate. Nine score acres refers to the purchasers’ later reimbursement in Amagansett. Montaukett planting rights continued and were later disputed. Hedges, An Address, appendix, p. 85.',
    'https://upload.wikimedia.org/wikipedia/commons/6/6a/An_address%2C_delivered_on_the_26th_of_December%2C_1849_%28IA_addressdelivered00hedg%29.pdf#page=102',
    [[4122,6453],[4135,6438],[4152,6423],[4160,6426],[4165,6423],[4172,6424],
     [4176,6431],[4187,6432],[4197,6428],[4194,6444],[4186,6449],[4177,6450],
     [4166,6448],[4157,6450],[4142,6456],[4121,6463]]);
  li('1687',null,'Montaukett residence and East Hampton title east of Fort Pond','contested','The 1687 agreement reserved residence in perpetuity. Disputes over livestock and payment led to a rival sale. The shore-bounded tract extends east of Fort Pond. The 1703 allocation of specific fields falls outside the timeline.',montauk,eastOfFortPond);
  li('1640-12-23','1659-05-22','Southampton • first Shinnecock conveyance','claim','The December 13 Old Style deed starts at Canoe Place and uses bays, an old planting ground and a creek on Shinnecock Plain. It reserves Indigenous cultivation west of the creek and calls for defense by the settlers. The eastern creek has not been located securely on this artwork.','https://southamptontownny.gov/DocumentCenter/View/228',[3215,6790]);
  li('1659-05-22','1662-04-20','Quogue purchase • John Ogden','claim','On May 12 Old Style, Wyandanch and his son conveyed an interest west of Canoe Place to Ogden, subject to prior meadow use and annual payment. The deed names Accobaucke, Peheconnacke and Potunck, whose corners remain uncertain here. The tract was then outside Southampton jurisdiction.','https://ldsgenealogy.com/NY/books/Records-of-the-town-of-Southhampton-with-other-ancient-documents-of-historic-value-Vol-II-part-28.htm');
  // The west edge reuses the Seatuck–head-of-bay corridor of the later patent.
  // The southeast edge ends at Canoe Place and the mainland shore.
  const toppingPurchase = [[2591,7008],[2840,6717],[2900,6720],[3006,6715],
    [3131,6772],[3134,6796],[3050,6890],[2920,6950],[2750,6978],[2600,7009]];
  li('1662-04-20','1666-10-13','Topping and Ogden • overlapping grants west of Canoe Place','deed-extent',
    'Weany Sunk Squaw, Anabackus and Jackanapes conveyed their interest to Topping on April 10 Old Style, from Canoe Place west to Seatuck and north to the head of the bay. The mainland outline generalizes those landmarks. The deed separately conveys half the beach proceeds and overlaps the older Quogue deed, which reached the Southampton proprietors via John Scott in 1663.',
    'https://www.southamptontownny.gov/DocumentCenter/View/219/1-st-Indian-Deed-of-Toppings-1662---transcription?bidId=',toppingPurchase);
  li('1666-10-13','1676-11-11','Southampton • Nicolls determination west of Canoe Place','deed-extent',
    'On October 3 Old Style, Nicolls awarded Topping’s interest to Southampton and ordered payment to the Shinnecock claimants. An acknowledgment and assignment followed in 1667. The 1676 patent established the larger mapped township. The shape approximates the property dispute’s mainland extent.',
    shRecords,toppingPurchase);
  li('1700-07-13',null,'Unkechaug • Poospatuck Creek','indigenous','William Smith’s deed recognized hereditary planting and underwood-burning rights for named Unkechaug families and their descendants. It specified 100 acres on Mastic Neck, 50 at Poospatuck, 15 on Constables Neck and 10 at Qualican. It restricted transfer, reserved herbage to Smith after harvest and required an acknowledgment of two ears of corn. The point marks Poospatuck, one of the four localities. Brookhaven Town Records, pp. 91–92, July 2, 1700 Old Style.',brookhavenBookOne+'#page=111',[2435,7043]);
  li('1650','1664','Hartford agreement • Oyster Bay division','claim','Dutch and English negotiators used Oyster Bay as the division on Long Island. Local governments and Indigenous communities held overlapping interests on both sides. Colonial claims to Oyster Bay itself differed.','https://encyclopedia.nahc-mapping.org/place/oyster-bay-ny',[1295,6830]);
  const southamptonDongan = 'https://www.southamptontownny.gov/DocumentCenter/View/224#page=1';
  li('1676-11-11','1686-12-16','Southampton • Andros patent','english','Andros confirmed the town between Seatuck and Wainscott and provided for buying remaining Indigenous lands. The northern call to the Peconic River preserved the Southold agreement. The outline stops at the diagonal from Seatuck to the head of Peconic Bay where the upstream river course is uncertain. Dongan patent, recital, p. 1.',southamptonDongan,southamptonTown);
  li('1686-09-18',null,'Accabauge / Flanders • shared meadows divided','claim',
    'Southold and Southampton representatives divided mowing rights under Southampton jurisdiction. Southold retained western meadows to the spring by Fifteen Mile Island at Priest’s Creek. Southampton took the meadows east to Red Creek. Roughly two acres west of two pines remained common. The point marks the Riverhead crossing vicinity because the spring and pines cannot be fixed. Flanders Hamlet Heritage Area Report, pp. 4–5, September 8 Old Style.',
    'https://www.southamptontownny.gov/DocumentCenter/View/2390/Flanders-Hamlet-Heritage-Area-Report-April--2014#page=4',[2831,6726]);
  li('1686-12-16',null,'Southampton • incorporated trustees','english','Dongan confirmed the Seatuck–Wainscott limits and incorporated the town’s trustees. Existing titles and the Southold agreement were protected. The Shinnecock remained a community within the patent. The generalized Seatuck to Riverhead cutoff omits the uncertain Peconic headwaters. The 1697 St. George grant overlapped Southampton’s claim in this district. Dongan patent, pp. 1–5.',southamptonDongan,southamptonTown);
  li('1665-03-11','1673-08-09','Duke’s Laws • Yorkshire ridings','english','The original promulgation at Hempstead reads 1 March 1664 in English Old Style, equivalent to 11 March 1665 Gregorian. Courts of Sessions heard appeals from town courts.','https://history.nycourts.gov/wp-content/uploads/2019/01/Publications_Dukes-Transcript-compressed.pdf');
  li('1674-11-10','1683-11-11','Duke’s Laws • English courts restored','english','The code of the English province governed through local courts and ridings following the restoration. The 1683 assembly reorganized the courts and counties.',laws);
  li('1683-11-11',null,'Kings, Queens and Suffolk • New York county jurisdictions','english','The assembly assigned the western Brooklyn towns to Kings and listed Hempstead, Jamaica, Flushing, Newtown and Oyster Bay in Queens. Suffolk extended east from Huntington to Montauk. Town assignments are documented more precisely than the inland dividing lines.',countyAct);

  // Local land use before the cross-island patents. Each outline ends when
  // the enclosing township takes over, or when provincial control is disputed.
  const southoldLots = [[3224,6444],[3231,6437],[3240,6430],[3244,6434],
    [3237,6442],[3233,6447],[3227,6449]];
  const southoldLotsHistory = 'https://southoldtownny.gov/159/History-of-Southold';
  li('1640','1673-08-13','Southold • Town Creek home lots','english',
    'New Haven’s settlers laid out four-acre home lots from Town Creek on land the Corchaug had cleared. The first meetinghouse also served as the seat of government. The footprint follows the approximate creek-head to meetinghouse district. Household corners and the outlying common land are unresolved. Local government continued while New Haven and Connecticut disputed superior jurisdiction.',
    southoldLotsHistory,southoldLots);
  li('1674-11-10','1676-11-10','Southold • restored Town Creek district','english',
    'The return of New York to English administration ended the dispute with New Orange. Southold still sought Connecticut government until Andros’s representative asserted New York jurisdiction there on December 10 Old Style. The Town Creek home-lot district is shown until the Andros township confirmation.',
    southoldLotsHistory,southoldLots);
  const southamptonLots = [[3293,6786],[3299,6782],[3304,6784],[3305,6794],
    [3302,6806],[3297,6809],[3294,6806],[3297,6794]];
  const southamptonLotsHistory = 'https://www.southamptonhistory.org/post/if-these-walls-could-talk';
  const saggVillage = [[3516,6710],[3520,6709],[3523,6714],[3522,6718],[3518,6717]];
  const mecoxMeeting = [[3491,6716],[3495,6713],[3498,6715],[3497,6718],[3493,6720]];
  const saggTestimony = 'https://upload.wikimedia.org/wikipedia/commons/7/7a/Memorial_of_old_Bridgehampton_%28IA_memorialofoldbri00adams%29.pdf#page=84';
  const mecoxRecords = 'https://www.southamptontownny.gov/DocumentCenter/View/322/BK-06?bidId=#page=22';
  const wainscottHome = [[3578,6693],[3581,6691],[3584,6692],[3583,6695],[3579,6696]];
  const wainscottRoad = [[3568,6695],[3572,6693],[3581,6690],[3584,6692],[3583,6695],[3576,6697],[3569,6698]];
  const osbornMinutes = 'https://ldsgenealogy.com/NY/Records-of-the-town-of-East-Hampton-Long-Island-Suffolk-Co-NY-with-other-ancient-documents-of-historic-value-volume-I.htm';
  li('1670-06','1673-08-13','Wainscott • Osborn farm by the pond','english',
    'John Osborn acquired pond-side lands in 1668. In June 1670 the town gave him priority at the mill because his household lived far from East Hampton village. His home stood west of Wainscott Pond near the later Main Street. The outline approximates the residential site, excluding distant fields and the pond meadows previously used for the town herd.',
    osbornMinutes,wainscottHome);
  li('1673-08-13','1675-04-16','Wainscott • East Hampton’s allegiance disputed','contested',
    'The Osborn farm remained in East Hampton while the eastern towns disputed the authority of New Orange and sought Connecticut government. East Hampton petitioned to join Connecticut in June 1674. The later English acknowledgment records the east-end towns’ submission to New York. East Hampton Town Records I, p. 370.',
    osbornMinutes,wainscottHome);
  li('1675-04-16','1695','Wainscott • East Hampton outlying farm','english',
    'East Hampton’s households, including the outlying farm at Wainscott, had submitted to New York by April 1675. The settlement survey locates the Osborn homestead on the west side of Wainscott Pond.',
    'https://www.ehamptonny.gov/DocumentCenter/View/28996/John-Osborn-Homestead-Management-Plan',wainscottHome);
  li('1695',null,'Wainscott • Main Street and Hollow Road households','english',
    'By about 1695 the Osborns had been joined by other farming households. The surviving frame of Thomas Strong’s house dates to this period near Wainscott Hollow Road. The outline follows the approximate roadside cluster toward the Osborn farm. The individual planting tracts extended beyond the houses.',
    'https://s3.amazonaws.com/NARAprodstorage/lz/electronic-records/rg-079/NPS_NY/04001451.pdf#page=6',wainscottRoad);
  li('1657','1673-08-13','Sagaponack • first houses east of Sagg Pond','english',
    'Charles Barnes testified in February 1657/58 that he had visited Josiah Stanborough at Sagaponack the preceding spring. Later documents explicitly name the dwelling. East Hampton Town Records I, p. 127; Southampton Town Records I, p. 116. The small outline follows the lower Sagg Main Street cluster, east of the pond. The 1654 division of farm lots preceded this evidence of residence.',
    saggTestimony,saggVillage);
  li('1670','1673-08-13','Mecox • meetinghouse west of Sagg Pond','english',
    'Southampton’s settlement survey places the first meetinghouse on the west bank by 1670. Isaac Willman’s 1688 deed and later home-lot transactions place the site beside the road that became Bridge Lane. The outline approximates the meetinghouse neighborhood west of the pond. Indigenous residents continued to use the neighboring waters and fields.',
    'https://www.southamptontownny.gov/DocumentCenter/View/742/Bridgehampton-Hamlet-Heritage-Area-Report?bidId=#page=9',mecoxMeeting);
  for (const [place,core] of [['Sagaponack',saggVillage],['Mecox',mecoxMeeting]]) {
    li('1673-08-13','1675-04-16',place+' • disputed provincial allegiance','contested',
      'Residents remained part of Southampton, whose town meeting refused the Dutch oath. The town subsequently sought Connecticut government. By April 1675 the Duke acknowledged that Southampton had submitted to New York. The outline locates this settled part of the town beside Sagg Pond.',
      refusal,core);
    li('1675-04-16','1686',place+' • Sagg Pond settlement under New York','english',
      'Southampton had yielded to New York. Home lots and the meetinghouse serving inhabitants on opposite sides of Sagg Pond preceded the town bridge. The outline locates this roadside settlement within the township.',
      mecoxRecords,core);
    li('1686',null,place+' • bridged Sagg Pond settlement','english',
      'Ezekiel Sandford built the town bridge across Sagg Pond in 1686, linking the Mecox and Sagaponack settlements. Home-lot deeds identify residents on both banks along Bridge Lane. The name Bridge Hampton appears in the 1699 records. Southampton Town Records VI, printed pp. 12–15. Each outline shows the occupied neighborhood on its own side of the pond.',
      mecoxRecords,core);
  }
  li('1640-06','1648','Southampton • Old Town Pond settlement','english',
    'The settlers established their first village at the head of Old Town Pond in June 1640. The early meetinghouse and home lots preceded the move west to Main Street in 1648. The outline locates the dry ground at the pond head approximately. Shinnecock lands and the settlers’ much wider claimed purchase extend beyond it.',
    'https://www.southamptonhistory.org/post/if-these-walls-could-talk',
    [[3353,6807],[3354,6802],[3359,6800],[3362,6802],[3361,6806],[3357,6808]]);
  li('1648','1673-08-13','Southampton • Main Street home lots','english',
    'The settlers had first lived near the head of Old Town Pond. In 1648 they laid out forty home lots along Main Street, west of their first settlement. The outline approximates the village street and its house lots. Shinnecock residence and cultivation continued in the surrounding country.',
    southamptonLotsHistory,southamptonLots);
  li('1674-11-10','1676-11-11','Southampton • restored Main Street district','english',
    'The wider province returned to English administration. The settlement continued to seek Connecticut government before yielding to Andros. The occupied Main Street district is shown until Andros confirmed the larger township.',
    southamptonLotsHistory,southamptonLots);
  const eastHamptonLots = [[3674,6623],[3680,6611],[3694,6599],[3701,6604],[3695,6619],[3705,6638],[3694,6642],[3683,6633]];
  li('1648','1667-03-23','East Hampton • Hook Pond home lots','english',
    'East Hampton’s 1648 layout placed eight- to twelve-acre home lots on both sides of the village common. They extended east toward Hook Pond and west to the road behind the lots, now Toilsome Lane. The outline approximates that residential district. The eastern planting plains and the wider deed with its retained Indigenous harvest rights are separate.',
    'https://www.ehamptonny.gov/DocumentCenter/View/1201/Community-Preservation-Project-Plan---Community-Preservation-Project-Plan-Adopted-PDF',
    eastHamptonLots);
  const connecticutCourt = 'https://upload.wikimedia.org/wikipedia/commons/d/d1/History_of_the_town_of_Southampton_%28east_of_Canoe_place%29_%28IA_historyoftownofs00jame%29.pdf';
  const eastEndReturn = 'https://static1.squarespace.com/static/590be125ff7c502a07752a5b/t/5ccdd7bd51e58c0001e9746a/1556994004043/Whitaker%2C%2BEpher%2C%2BHistory%2Bof%2BSouthold%2C%2BL.I..pdf';
  for (const [name,lots] of [['Southold',southoldLots],['Southampton',southamptonLots],['East Hampton',eastHamptonLots]]) {
    li('1674-05-24','1674-11-10',name+' • Connecticut county court','english',
      'On May 14 Old Style the Connecticut General Court empowered county magistrates for these three eastern towns. A session met at East Hampton on June 13 Old Style. The outline shows the local residential district under that court while New Orange claimed the island. The extent of enforcement beyond the settled districts is uncertain.',
      connecticutCourt,lots);
  }
  const setauketRecords = 'https://longislandgenealogy.com/EarliestBrookhaven.pdf';
  const setauketLots = [[2031,6675],[2038,6669],[2046,6674],[2041,6681],[2030,6689],[2026,6685]];
  li('1657','1667-03-17','Setauket • town brook home lots','english',
    'The surviving town records begin in 1657. John H. Innes locates the first inhabited plat on both sides of the brook above Setauket Harbor, where the later millpond filled the ravine. Home lots ranged from six to ten acres. Their order is incompletely known. The outline approximates the occupied strip above the head of tide.',
    setauketRecords,setauketLots);
  li('1659-06','1667-03-17','Setauket • common fields on Crane Neck','english',
    'In June 1659 the settlers organized work parties for their common fields. Innes identifies a tract of former Indigenous planting ground at the north of Crane Neck, between Flax Pond and the later lighthouse. The outline follows the coastal part of that tract. The inland edge is approximate. Dividing the fields into individual lots in 1661 preserved their place within the settlement.',
    setauketRecords,[[1969,6625],[2018,6598],[2045,6598],[2044,6619],[2031,6634],[2010,6638],[1992,6641],[1977,6637]]);

  // The same village could have English-speaking residents, a locally elected
  // bench and Dutch provincial authority. Color follows the last of these.
  const westernTowns = [
    ['Breuckelen','1646-06-12',[478,7215],archive+'dutch-colonial-council-minutes-12-june-1646',false],
    ['Hempstead','1644',[1100,7121], 'https://www.hempsteadny.gov/475/History-of-the-Town',true],
    ['Flushing','1645',[739,7056],localCourts,true],
    ['Gravesend','1645',[506,7388],localCourts,true],
    ['Midwout (Flatbush)','1651',[552,7274],towns,false],
    ['Amersfoort (Flatlands)','1654',[547,7301],towns,false],
    ['Middelburgh (Newtown)','1652',[624,7104],localCourts,true],
    ['Rustdorp (Jamaica)','1656',[866,7195],localCourts,true],
    ['New Utrecht','1657',[463,7346],towns,false],
    ['Boswijck (Bushwick)','1660',[549,7154],towns,false],
  ];
  const westernVillagePlans = {
    'Breuckelen': {
      from: '1660-02-23',
      earlyDetail: 'The proprietors elected Jan Eversen Bout and Huych Aertsen on May 21, 1646. On June 12 Kieft and his council confirmed them as village magistrates. The point locates the village before the later records describing its inhabited frontage. New Netherland Council minutes 4:259.',
      ring: [[474,7214],[477,7213],[482,7214],[482,7216],[477,7217],[474,7216]],
      detail: 'On February 23 the council commissioned De Sille to survey and enclose the existing villages of Breuckelen and New Utrecht (New Netherland Council minutes 9:78a). At Breuckelen on September 2 the fiscal installed Henricus Selyns before the consistory and magistrates. His October 4 letter records worship in a barn. The outline approximates the inland road frontage near the later church at Fulton and Lawrence streets. Ecclesiastical Records of New York I, September–October 1660; NYC archaeological report 264.',
      url: 'https://ldsgenealogy.com/NY/books/Ecclesiastical-records-state-of-New-York-Volume-I-part-46.htm',
    },
    'Midwout (Flatbush)': {
      from: '1654',
      ring: [[545,7272],[546,7264],[551,7264],[554,7271],[562,7273],
        [563,7277],[555,7277],[552,7283],[547,7282]],
      detail: 'The joint court of Midwout and Amersfoort sat principally at Midwout. The village was laid out around the crossing of Flatbush and Church avenues, with central strip lots reserved for the church. New York’s court minutes and archaeology locate that district. The upland plantations lay outside the home lots.',
      url: 'https://s-media.nyc.gov/agencies/lpc/lp/0170E.pdf',
    },
    'Amersfoort (Flatlands)': {
      ring: [[540,7299],[545,7295],[550,7297],[555,7303],[552,7307],[546,7305]],
      detail: 'The Dutch charter established a village court in 1654 shared with Midwout. Hubbard’s later map identifies the clustered settlement beside the road to Gravesend near the later Flatbush Avenue and Kings Highway junction. The original three planting plains and the separate Canarsie fields extend beyond this village district.',
      url: 'https://s-media.nyc.gov/agencies/lpc/arch_reports/260.pdf',
    },
    'New Utrecht': {
      from: '1660',
      ring: [[454,7343],[459,7341],[474,7347],[472,7351],[457,7346]],
      detail: 'By 1660 eleven houses stood in the village. The residential street ran along the line of today’s 84th Street between 16th and 18th avenues. Hubbard’s 1666 map depicts the facing strips of home lots there. The outer fields had different bounds.',
      url: 'https://s-media.nyc.gov/agencies/lpc/lp/1978.pdf',
    },
    'Gravesend': {
      ring: [[503,7385],[509,7385],[509,7391],[503,7391]],
      detail: 'The Gravesend plan enclosed a sixteen-acre square. Forty home lots occupied four quarters divided by two streets. The outline follows the palisaded square and excludes the radiating farm lots.',
      url: 'https://s-media.nyc.gov/agencies/lpc/arch_reports/1069.pdf',
    },
    'Boswijck (Bushwick)': {
      ring: [[542,7153],[550,7148],[557,7151],[556,7157],[546,7159]],
      detail: 'Cortelyou laid out twenty-two home lots at Het Dorp in 1660. The village lay between Bushwick Creek and Newtown Creek around Woodpoint Road, near the later junction of Bushwick and Metropolitan avenues. Its house-lot district is approximate.',
      url: 'https://s-media.nyc.gov/agencies/lpc/arch_reports/132.pdf',
    },
  };
  const achterveltFarm = [[534,7300],[538,7298],[542,7299],[542,7302],[538,7304],[534,7303]];
  li('1636-06-16',null,'Keskateuw • western flat conveyance to Hudde and Gerritsen','claim',
    'Tenkirau and six fellow owners conveyed the western flat to Andries Hudde and Wolphert Gerritsen. Pennawys and Kakappetteno witnessed as district chiefs. The instrument names a tidal stream, a marsh and woods without surviving corners that close the tract. The point locates the western Flatlands vicinity. The register notes ratification on August 22, 1658. NYSA A1880, GG:14.',
    archive+'patent-andries-hudde-and-wolphert-gerritsen-van-couwenhoven-tract-land-long-island',[538,7301]);
  li('1638','1654','Achtervelt • Dutch farm at the western flat','dutch',
    'The early inventory records a palisaded house, barn and hayrick. In 1639 Hudde released his interest in the buildings and garden to Gerritsen while retaining an interest in land and livestock. The small outline places the occupied farm precinct near the later Flatlands road junction. The city archaeological study discusses a possible homestead site near East 35th Street and Kings Highway. The larger tract and exact building footprint remain unresolved.',
    'https://s-media.nyc.gov/agencies/lpc/arch_reports/260.pdf#page=12',achterveltFarm);
  li('1652-11-22',null,'Gowanus to Mechwanienck • Van Werckhoven conveyance','claim',
    'The notarized record documents Cornelis van Werckhoven’s payment to Seijseu and Mattano to settle an earlier Company purchase. It describes land from behind Paulus’s property at Gowanus over the hills to Mechwanienck, past Gravesend to the sea, and along the bay. The point locates the New Utrecht vicinity. The upland turning point and marked-tree line remain unresolved. Dutch correspondence, pp. 186–187.',
    'https://www.newnetherlandinstitute.org/application/files/2116/8372/4466/42652574_Correspondence_1647-1653.pdf#page=219',[463,7346]);
  const ferryHouse = [[471,7199],[475,7198],[477,7200],[474,7202],[471,7201]];
  const bedfordCorners = [[534,7238],[539,7236],[543,7237],[542,7241],[538,7243],[535,7241]];
  const bedfordSurvey = 'https://s-media.nyc.gov/agencies/lpc/arch_reports/137.pdf#page=25';
  li('1654-06-01','1664-09-08','Breuckelen Ferry • company ferry house','dutch',
    'The June 1 lease gave ferryman Egbert van Borsum the use of a house already standing on the Long Island bank, with responsibility for repairs. A July 1 ordinance regulated the crossing. The outline approximates the landing and the immediate landward approach at the foot of the later Fulton Street. The inland Breuckelen village occupied a different site.',
    archive+'last-part-lease-ferry-egbert-van-borsum',ferryHouse);
  li('1664-09-08','1673-08-09','Breuckelen Ferry • New York landing settlement','english',
    'The established ferry settlement remained on the Long Island bank under English provincial government. Nicolls’s Brooklyn patent of October 18, 1667 Old Style specifically included the plantations at the Ferry. The outline follows the landing and ferry-house approach.',
    'https://s-media.nyc.gov/agencies/lpc/lp/0956.pdf#page=5',ferryHouse);
  li('1667-10-28','1673-08-09','New Bedford • houses at the road junction','english',
    'Nicolls’s Brooklyn patent of October 18 Old Style names Bedford. Thomas Lamberts’s confirmation also describes a house and barn beside the cartway within New Bedford (Kings County Conveyances II, p. 213). The outline locates the early hamlet near the junction of the Jamaica, Cripplebush and Clove roads, now Bedford Avenue and Fulton Street. Separate fields extended outward.',
    bedfordSurvey,bedfordCorners);
  for (const [site,core] of [['Breuckelen Ferry',ferryHouse],['New Bedford',bedfordCorners]]) {
    li('1673-08-21','1674-11-10',site+' • Brooklyn’s Dutch magistrates','dutch',
      'The Dutch council received Brooklyn’s officers during August 1673. The outline locates this occupied hamlet of Brooklyn. The provincial transfer on Manhattan preceded the recorded local oath.',
      oaths,core);
    li('1674-11-10',null,site+' • English provincial government restored','english',
      'The established Brooklyn hamlet returned to English provincial government. A 1679 traveler recorded the route from the ferry into the inland village. The Bedford land records preserve the separate house-and-barn site along the cartway.',
      site === 'New Bedford' ? bedfordSurvey : 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Journal_of_Jasper_Danckaerts%2C_1679-1680%3B_%28IA_journalofjasperd03danc%29.pdf#page=90',core);
  }
  for (const [name, from, point, url, rebel] of westernTowns) {
    const plan = westernVillagePlans[name];
    const seat = plan ? plan.ring : point;
    if (plan?.from) li(from,plan.from,name+' • early settlement','dutch',plan.earlyDetail || 'New Netherland authorized the settlement. The point locates its village before the first evidence for the occupied residential district.',url,point);
    li(plan?.from || from,rebel ? '1663-11' : '1664-09-08',name+' • New Netherland','dutch',plan ? plan.detail : 'Local settlement under New Netherland. Charters, court appointments and surviving town records locate a community here. The point marks the approximate village, without reconstructing all patented lands.',plan ? plan.url : url,seat);
    if (rebel) li('1663-11','1664-09-08',name+' • disputed provincial authority','contested','English towns challenged Dutch officials late in 1663. John Scott claimed leadership of a combination in early 1664. Allegiance changed before the fall of Manhattan.',revolt,point);
    li('1664-09-08','1673-08-09',name+' • New York','english','English provincial administration replaced New Netherland. Records of the Hempstead convention document continued local representation.',laws,seat);
    const submitted = ['Hempstead','Flushing','Middelburgh (Newtown)','Rustdorp (Jamaica)'].includes(name) ? '1673-08-22' : '1673-08-21';
    li('1673-08-09',submitted,name+' • transfer pending','contested','The Dutch held Manhattan and summoned towns to submit. This locality’s magistrates and deputies appear in later council minutes.',summons,point);
    li(submitted,'1674-11-10',name+' • restored New Netherland','dutch','Deputies or magistrates submitted to the Dutch council. Its August minutes identify the individual town and the selection of local officers.',oaths,seat);
    li('1674-11-10',null,name+' • restored New York government','english','The province returned to English administration. The town seat continued under the restored province. Later county organization introduced another level of government.',restored,seat);
  }
  const hubbard = 'https://bklynlibrary.org/digitalcollections/item/2e1a42d9-89d0-44cb-9111-9ee75badf7ee';
  const flushingVillage = [[731,7058],[736,7051],[746,7051],[747,7057],
    [742,7062],[743,7069],[737,7069],[736,7061]];
  const jamaicaVillage = [[852,7196],[854,7190],[867,7189],[879,7191],
    [880,7196],[868,7196],[864,7200],[856,7200]];
  const newtownVillage = [[610,7104],[625,7098],[635,7097],[635,7102],
    [628,7105],[614,7109]];
  const jamaicaRecords = 'https://ldsgenealogy.com/NY/Records-of-the-town-of-Jamaica-Long-Island-New-York-1656-1751-Volume-I.htm';
  li('1656-11-25','1663-11','Rustdorp • Beaver Pond home lots','dutch',
    'On November 25, explicitly New Style, seventeen signatories described themselves as living at the plantation near Beaver Pond. The town book distinguishes six-acre home lots in the west, north and south quarters from planting and meadow allotments. Hubbard’s 1666 survey locates the approximate village road. The individual 1656 lot corners are unresolved. Town records I, pp. 1–3.',
    jamaicaRecords,jamaicaVillage);
  li('1664-09-08','1666-07-13','Jamaica • Beaver Pond village under New York','english',
    'The existing village passed to New York. The town book records five more house lots on a highway opposite John Rodes’s lot in 1660. Hubbard’s July 1666 survey shows the road settlement that continued under English administration. The outline approximates the inhabited center. Town records I, pp. 9–10.',
    jamaicaRecords,jamaicaVillage);
  for (const [name,ring,description] of [
    ['Flushing',flushingVillage,'Hubbard depicts house lots at the crossing on the east bank of Flushing Creek and separate dwellings along the Sound. The outline approximates the creekside cluster only.'],
    ['Jamaica',jamaicaVillage,'Hubbard depicts houses along the road east from the Flushing crossroads and an enclosed block south of the hills. The approximate outline covers the village at the junction, west of the separate quartering house.'],
    ['Newtown',newtownVillage,'Hubbard depicts a line of houses beside the brook and road toward the mill, distinct from the Flushing settlement. New York City’s archaeological surveys identify the original village along Horse Brook in Elmhurst.'],
  ]) {
    li('1666-07-13','1667-03-16',name+' • house lots on Hubbard’s survey','english',description+' The map is dated July 3 Old Style.',hubbard,ring);
    li('1673-08-22','1673-10-01',name+' • occupied village under New Netherland','dutch','The August 22 council minutes record the deputies’ submission and the order to nominate officers. The outline follows the occupied site on Hubbard’s earlier survey. On October 1 the council sent instructions extending specifically to the district’s highways, fields and public works.',oaths,ring);
  }
  const newtownRecords = 'https://tile.loc.gov/storage-services/public/gdcmassbookdig/annalsofnewtowni00rike/annalsofnewtowni00rike_bw.pdf';
  li('1642','1643','Mespat • Doughty’s settlement','dutch','New Netherland granted Doughty and his associates a tract at the headwaters of Newtown Creek. The first village was destroyed in 1643 and its residents withdrew to Manhattan. The later Middleburgh village occupied a different site on Horse Brook.','https://s-media.nyc.gov/agencies/lpc/arch_reports/1722.pdf',[581,7145]);
  li('1656',null,'Maspeth • shared hunting and gathering lands','indigenous','New York’s Landmarks Preservation Commission describes the 1656 agreement between the Lenape at Mas-pet or Wandowenock and Middleburgh’s settlers as one to share hunting, fishing and gathering lands. Later English township grants and competing accounts of the transaction do not locate or date the end of those uses. The point identifies the vicinity at Newtown Creek.','https://s-media.nyc.gov/agencies/lpc/lp/2593.pdf',[581,7145]);
  li('1648-04-27','1658-03-26','Flushing • village magistrates','dutch','New Netherland approved village officers to judge local civil cases on April 27, 1648. The approximate creekside district is reconstructed from the later Hubbard plan. Neither the court order nor the map locates every house standing in 1648.','https://upload.wikimedia.org/wikipedia/commons/6/6c/Laws_and_Ordinances_of_New_Netherland%2C_1638-1674_%28IA_lawsandordinanc01calgoog%29.pdf',flushingVillage);
  li('1658-03-26','1663-11','Flushing • council regulates the local government','dutch','After Flushing’s officers opposed the restrictions on Quakers, the provincial council issued new rules for the village and its officers. Its March 26 ordinance is in the Dutch official calendar. The limits of the occupied creekside center are approximate.',archive+'ordinance-better-government-town-flushing-l-i',flushingVillage);
  li('1664-09-08','1666-07-13','Flushing • creekside settlement under New York','english','The English government inherited the local settlement on the east side of Flushing Creek. Two delegates took part in the Hempstead convention. Hubbard’s later plan supplies the approximate village extent.',laws,flushingVillage);
  li('1652','1663-11','Middleburgh • Horse Brook settlement','dutch','Settlers established a village on Horse Brook in 1652 under New Netherland. NYC’s site survey locates the original settlement near the crossing of Broadway and Queens Boulevard. The later Hubbard drawing supplies the approximate row of house lots toward the mill.','https://s-media.nyc.gov/agencies/lpc/arch_reports/524.pdf',newtownVillage);
  li('1664-09-08','1666-07-13','Newtown • Horse Brook district under New York','english','English administration succeeded New Netherland at the existing Horse Brook settlement. Town records describe the election of town officers and later the levy for a sessions house. Hubbard’s plan shows the residential strip.',newtownRecords,newtownVillage);
  li('1666-07-13','1669-02-15','Canarsie • planting field and disputed meadow','indigenous','Hubbard’s plan distinguishes a Canarsie planting field from a neighboring meadow in dispute beside Fresh Kill. The point marks that Jamaica Bay shore vicinity. An exact field perimeter cannot be registered. Lovelace’s later confirmation of additional lands to Flatlands changed the colonists’ claim.',hubbard,[649,7286]);
  const queensBounds = 'https://www.casemine.com/judgement/us/5914cef9add7b0493481e40c';
  const littleNeckBay = [[895,7061],[887,7045],[880,7024],[878,7003],[875,6985]];
  const jamaicaHills = [[946,7116],[891,7118],[842,7126],[785,7139],[737,7150]];
  const flushingTown = [...littleNeckBay,[803,6985],[745,6985],[727,6997],
    [700,7020],[708,7053],[719,7076],[725,7112],
    ...jamaicaHills.slice().reverse()];
  const newtownTown = [[700,7020],[708,7053],[719,7076],[725,7112],[737,7150],
    [707,7158],[679,7174],[625,7181],[610,7150],[582,7144],[566,7128],
    [540,7116],[525,7111],[531,7098],[539,7080],[556,7062],[564,7040],
    [576,7024],[611,7010],[649,7015],[675,7020]];
  const flushingCharter = 'https://www.bownehouse.org/records-of-bownes-trial/flushing-charter';
  li('1645-10-10',null,'Vlissingen • Kieft’s Flushing charter','claim',
    'Director Willem Kieft and council granted Thomas Farrington and seventeen other named patentees land between Flushing Creek and Matthew Garretson’s Bay, now Little Neck Bay. The memorandum entered before sealing limits the grant to the hills, qualifying the cross-island language in the body. The West India Company reserved a parcel for its own use and the charter required settlement within two years. New York Deed Book II, p. 178, as printed in Laws and Ordinances of New Netherland, pp. 48–50.',
    flushingCharter,flushingTown);
  li('1648-04-27','1663-11','Vlissingen • Dutch town jurisdiction from the Sound to the hills','dutch',
    'The council confirmed village magistrates on April 27, 1648, exercising the powers of the 1645 Flushing charter. Its final memorandum limits the district to the hills. The outline follows Flushing Creek, Little Neck Bay and the approximate moraine using the charter and the later confirmed town limits. The lost inland corners and the company’s reserved parcel cannot be placed individually. The district shows municipal jurisdiction over colonial inhabitants.',
    flushingCharter,flushingTown);
  for (const [from,until] of [['1667-03-16','1673-08-09'],['1674-11-10','1686-12-05']]) {
    li(from,until,from === '1674-11-10' ? 'Newtown • restored township between the two creeks' : 'Newtown • Flushing Creek to Maspeth Kills','english',
      'Nicolls’s patent of March 6, 1666/67 Old Style placed the plantations between Flushing Creek, the Sound, the south side of the hills and Maspeth Kills under Newtown. The regnal year confirms 1667. One-third of Seller Neck in Jamaica was a meadow right across the town line. The missing western branch of Maspeth Creek and inland hill marks are approximate.',
      newtownRecords,newtownTown);
  }
  li('1672',null,'Newtown and Bushwick • disputed creek and hill division','contested','A 1672 arbitration addressed the disputed Mespat branch and inland hill line. The two towns continued to contest the division beyond 1700. Its later survey cannot supply an undisputed seventeenth-century boundary.',newtownRecords,[610,7150]);
  li('1686-12-05',null,'Newtown • Dongan town jurisdiction','english','The November 25 Old Style confirmation kept the outlying plantations and old village in one township, while reserving the original purchasers’ control of unallotted lands inside their purchase. The Bushwick boundary was still disputed. Seller Neck meadow rights lay in neighboring Jamaica.',newtownRecords,newtownTown);
  const jamaicaTown = [...jamaicaHills,[707,7158],[679,7174],[693,7236],
    [697,7307],[715,7327],[774,7310],[805,7332],[849,7351],[888,7350],
    [911,7300],[929,7256],[945,7225]];
  // Follow the mainland fingers into the south bays. Keeping the line in the
  // tidal channels avoids cutting off the fingers or collecting the outer beach.
  const hempsteadSouth = [[1341,7343],[1318,7348],[1295,7336],[1270,7336],
    [1253,7345],[1238,7352],[1222,7364],[1208,7371],[1192,7363],
    [1179,7364],[1169,7379],[1152,7378],[1139,7372],[1126,7389],
    [1111,7398],[1094,7396],[1082,7392],[1069,7373],[1052,7365],
    [1034,7366],[1019,7366],[1004,7372],[993,7377],[986,7406],
    [982,7431],[948,7432],[945,7225],[946,7116]];
  const nicollsHempstead = [[895,7061],[1221,7068],[1221,7123],[1330,7123],
    ...hempsteadSouth];
  const hempsteadVillage = [[1093,7114],[1099,7110],[1106,7114],[1108,7122],
    [1101,7128],[1095,7125]];
  li('1644-11-16',null,'Heemstede • Kieft’s Great Plains charter','claim',
    'Kieft and his council granted Robert Fordham, John Stickland, John Ogden, John Carman, John Laurence and Jonas Wood self-government under New Netherland and lands between Hempstead Bay and Matthew Garretson’s Bay from the north water to the sea. An eastward extension required settlement by one hundred families within five years. The later Nicolls survey expressly departed from the earlier straight-line courses. The point locates the town; the full 1644 polygon remains unresolved.',
    'https://en.wikisource.org/wiki/Laws_and_ordinances_of_New_Netherland,_1638-1674/1644',[1100,7121]);
  li('1645-12-19',null,'Gravesande • Kieft’s patent to the Moody settlers','claim',
    'Kieft and council granted Deborah Moody, Henry Moody, George Baxter, James Hubbard and associates a mainland tract near Coney Island Creek. The patent refers to the adjoining Van Salee and Pennoyer farms and the pond in the old Indigenous field. It granted grazing on Coney Island. The uncertain western division and the historical shoreline prevent closing the patent. Kings County Old Town Records, reel 164, envelope 5.',
    'https://www.archives.nyc/new-visions-of-old-new-york/gravesend',[506,7388]);
  li('1656-07-19',null,'Gravesande • Van Salee and Pennoyer boundary review','contested',
    'The commissioners visited the mouth of the creek opposite Coney Island and reported on the competing patent lines. They recommended a survey of Van Salee’s 100 morgens before deciding where the neighboring Gravesend land began. The adjoining parcels and disputed meadow are not individually plotted. NYSA A1809, 8:73b.',
    archive+'report-commissioners-bounds-between-town-gravesend-and-lands-anthony-jansen-van-salee',[506,7388],{timelineEvent:true});
  const gravesendEast = [[499,7387],[507,7352],[562,7320],[570,7316],[592,7360],
    [605,7370],[599,7387],[569,7405],[553,7428],[504,7431],[497,7405]];
  // Working districts on the western end of Long Island. Keep the older
  // residential plans above. The surveyed corners are not all recoverable.
  // Maspeth Kill uses the same schematic course as the Newtown district.
  const bushwickFarms = [[525,7111],[540,7116],[566,7128],[582,7144],
    [610,7150],[625,7181],[612,7191],[579,7180],[562,7168],
    [540,7163],[522,7154],[507,7151],[515,7134]];
  const easternDistrict = 'https://tile.loc.gov/storage-services/public/gdcmassbookdig/easterndistricto00armb/easterndistricto00armb_bw.pdf';
  const brooklynFarms = [[509,7183],[531,7196],[563,7198],[586,7205],
    [566,7226],[549,7247],[519,7255],[493,7258],[473,7274],[432,7299],
    [414,7285],[417,7273],[421,7258],[442,7236],[457,7220],[462,7201],
    [474,7191],[492,7186],[502,7195]];
  const brooklynPatents = 'https://www.gutenberg.org/cache/epub/56078/pg56078-images.html';
  li('1667-10-28','1673-08-09','Breuckelen • Nicolls township and plantations','english',
    'Richard Nicolls granted Jan Everts, Jan Damen and six associates the township for Brooklyn’s freeholders and inhabitants. The outline joins the occupied plantations at Gowanus, the ferry, Wallabout and Bedford. It approximates the hill and swamp limits, leaving out the uncertain outer farms, common grazing beyond the bounds and a separate one-third share of Seller’s Neck at Jamaica. October 18 Old Style. Furman, Notes on Brooklyn, pp. 12–14.',
    brooklynPatents,brooklynFarms);
  li('1667-11-04','1673-08-09','Bushwick • Nicolls grant along Maspeth Kill','english',
    'Nicolls’s October 25 Old Style patent followed Maspeth Kill (Newtown Creek) from the East River. Woodpoint landing, village farms and the meadows toward Norman’s Kill locate the settled part. The masked shore and creek are approximate. The outline leaves out the later Williamsburg village tract and the unresolved 600-rod extension into the woods. Armbruster, Eastern District of Brooklyn, pp. 123–124 and appendix II.',
    easternDistrict+'#page=142',bushwickFarms);
  li('1674-11-10','1686-05-23','Brooklyn • restored farm and ferry district','english',
    'The provincial handover restored English authority over the ferry, Wallabout, Bedford and Gowanus plantations. The district retains the approximate Nicolls footprint. Brooklyn and Flatbush disputed the hills until Cortelyou and Stillwell reported their marked lines to the court in 1683.',
    brooklynPatents,brooklynFarms);
  li('1686-05-23',null,'Brooklyn • Dongan confirmation of the settled district','english',
    'Dongan’s May 13 Old Style confirmation to Teunis Gysberts and fellow patentees repeated the earlier bounds and covered existing improvements. The outline retains the four plantation districts. It does not decide disputed waterfront rights against New York City. Furman, Notes on Brooklyn, pp. 18–21.',
    brooklynPatents,brooklynFarms);
  li('1674-11-10','1687','Bushwick • town farms under restored New York','english',
    'The province resumed authority over the town’s farms and creek landings. The local constable and overseers governed a farming community extending beyond the village lots. The outline uses the earlier patent sector around Woodpoint. Armbruster, pp. 123–124.',
    easternDistrict+'#page=135',bushwickFarms);
  li('1687',null,'Bushwick • Dongan confirmation along Newtown Creek','english',
    'Dongan retained the Maspeth Kill and Norman’s Kill calls and referred to the former Loedecker lands. The outline shows the same farms. The inland woodland courses and the unpatented Williamsburg gap remain open. Armbruster, appendix III, dates the bounds February 1687 without a day.',
    easternDistrict+'#page=143',bushwickFarms);
  // Hubbard's plan distinguishes the cultivated flats from the separate
  // Canarsie planting field. Connect the former to the Gravesend road.
  const flatlandsFarms = [[525,7298],[534,7288],[557,7284],[588,7296],
    [601,7328],[592,7360],[570,7316],[562,7320],[535,7305]];
  const vanWyckFlatlands = 'https://longislandgenealogy.com/LIpatents.pdf';
  li('1667-10-14','1673-08-09','Flatlands • Nicolls grant of Amesford','english',
    'Governor Nicolls chartered the town for Elbert Elberts, Govert Lockermans and six associates representing the freeholders. The outline follows the farms around the village and Gravesend road toward the Strom Kill and Little Flats fence. It excludes the outer meadows, the separate Canarsie planting field and future purchases. October 4 Old Style. NY Land Patents IV, p. 44, Van Wyck, pp. 131–135.',
    vanWyckFlatlands+'#page=151',flatlandsFarms);
  li('1667-11-11',null,'Kaskuteusuhane • Elbert Elbertsen’s western flat','claim',
    'Nicolls confirmed Elbert Elbertsen’s interest in the western plain through Hudde and Gerritsen’s earlier title. The outline locates only the old Achtervelt farm within the larger disputed parcel. The woodland limit and the division of the meadow remain unregistered. November 1 Old Style. NY Land Patents I, p. 91, Van Wyck, pp. 135–138.',
    vanWyckFlatlands+'#page=155',achterveltFarm);
  li('1669-02-15',null,'Canarite • Lovelace confirmation to Flatlands','claim',
    'Francis Lovelace confirmed additional lands to Elbert Elberts, Govert Lockermans and their fellow Flatlands patentees. The description runs from Muskytehole past marked trees to the Great Plains path and Fresh Creek. The point locates the Canarsie vicinity. Neither tree positions nor an end to Indigenous use is established. February 5, 1668/9 Old Style. NY Land Patents IV, p. 168, Van Wyck, pp. 138–139.',
    vanWyckFlatlands+'#page=158',[649,7286]);
  li('1674-11-10','1686-03-21','Flatlands • farms under restored New York','english',
    'The English province resumed authority over these farm lots. The 1676 assessment lists 34 household heads, including Albert Albertse with 29 morgens. The outline retains the occupied sector of the earlier grant. NYC archaeological report 260, p. 11.',
    'https://s-media.nyc.gov/agencies/lpc/arch_reports/260.pdf#page=14',flatlandsFarms);
  li('1686-03-21',null,'Flatlands • Dongan confirmation of New Amersfort','english',
    'Dongan confirmed Elbert Elberts and the other town patentees. His description traces the Storm Kill valley, Gravesend Path, fences and the division with Flatbush, then passes toward Fresh Creek. The outline retains the farm district. The marked trees and the outer Canarsie meadow division remain unresolved. March 11, 1685/6 Old Style. NY Land Patents V, p. 300, Van Wyck, pp. 140–144.',
    vanWyckFlatlands+'#page=160',flatlandsFarms);
  const flatbushHistory = 'https://archive.org/download/historyoftownoff00strong/historyoftownoff00strong.pdf';
  const flatbushFarms = [[493,7258],[519,7255],[549,7247],[566,7226],[586,7205],
    [604,7211],[620,7225],[622,7265],[588,7296],[557,7284],[534,7288],
    [525,7298],[510,7283]];
  const eastWoods = [[620,7225],[625,7181],[679,7174],[693,7236],[697,7307],
    [676,7315],[657,7293],[622,7265]];
  li('1667-10-21','1673-08-09','Midwout • Nicolls patent for Flatbush','english',
    'Nicolls confirmed Johannes Megapolensis and seven fellow patentees for Midwout’s inhabitants. The farms lay between the hills and the fence on the Little Flats and included Corler’s and Twiller’s flats. The outline uses those approximate limits and the older village plan. Separate Canarsee meadows and the eastern New Lots are omitted. October 11 Old Style. Strong, History of Flatbush, pp. 23–24.',
    flatbushHistory+'#page=25',flatbushFarms);
  li('1670-04-30',null,'Midwout • Rockaway claim and conveyance','claim',
    'Eskemoppas, Kinnarimas and Ahawaham asserted ownership despite earlier Canarsee transactions. They conveyed remaining interests to Adrian Hegeman, Jacob Stryker, Hendrick Jorise and Jan Hansen for Flatbush. Earlier purchases, patent lands and designated meadow were excepted. A point locates the town because those exceptions cannot be separated. April 20 Old Style. Strong, pp. 30–32.',
    flatbushHistory+'#page=32',[552,7274]);
  li('1674-11-10','1685-11-22','Flatbush • farms under restored New York','english',
    'English authority returned to the Midwout district. The court referred the contested hill boundary with Brooklyn to Jacques Cortelyou and Richard Stillwell in 1678. They reported marking the line in 1683. The shared hill edge is approximate throughout.',
    flatbushHistory+'#page=40',flatbushFarms);
  li('1677-04-04','1685-11-22','Ostwout • New Lots patent','english',
    'Strong reports that Andros patented New Lots to Arian Lamberse and fellow proprietors on March 25 Old Style. Farmers from Flatbush divided the eastern lots and their meadows. Court orders addressed the constable’s collection of quit rent. The outline uses the hills, Jamaica border and bay approach described in the town history. Strong lacked the original patent. The western division remains approximate. Strong, pp. 27 and 34.',
    flatbushHistory+'#page=36',eastWoods);
  li('1685-11-22',null,'Flatbush • Dongan confirmation including New Lots','english',
    'Dongan confirmed the township, including New Lots, Keuters Hook and the Canarsee meadows. It ran from Fresh Kill and the Flatlands fence to the hill line and the Jamaica boundary. This outline connects the two farm districts. The precise Fresh Kill meadow and ditch divisions remain open. November 12 Old Style. Strong, pp. 41–45.',
    flatbushHistory+'#page=43',[...flatbushFarms.slice(0,6),...eastWoods,...flatbushFarms.slice(8)]);
  // The Narrows shore, Bennet's Lane and the 16th Avenue approach bracket
  // the Najack estate. Its inner fences and the maize field remain untraced.
  const najackDistrict = [[376,7365],[416,7347],[450,7336],[457,7346],
    [483,7429],[442,7416],[412,7414],[386,7394]];
  const utrechtRecords = 'https://www.nyc.gov/assets/records/pdf/KingsCountyOldTownMicrofilmInventory.pdf#page=76';
  const utrechtHistory = 'https://archive.org/download/reminiscencesofo00bangiala/reminiscencesofo00bangiala.pdf';
  li('1668-08-25',null,'New Utrecht • Nicolls’s Najack patent','claim',
    'Nicolls granted Jacques Cortelyou, Nicasius de Sille, Francis Browne, Jacob Swartout and Robert Jacobson a patent for New Utrecht. The village lots locate the administration. The 130 morgens also cited for the earlier marsh cannot safely define this town patent. August 15 Old Style. NYC Municipal Archives, Old Town microfilm 164, envelope 3.',
    utrechtRecords,westernVillagePlans['New Utrecht'].ring);
  li('1672-02-13','1673-08-09','New Utrecht • Najack farm and commons settlement','english',
    'Lovelace approved the February 2 agreement on February 3, 1671/2 Old Style. Cortelyou relinquished common woodland claims for 1,750 guilders, retaining a double lot and conditional fence rights at Najack with a cattle passage. The outline approximates the farm district between Bennet’s Lane, the village approach and the Narrows. It cannot locate the passage, double lot or Najack planting grounds. Reminiscences of Old New Utrecht, pp. 26–27.',
    utrechtHistory+'#page=30',najackDistrict);
  li('1674-11-10','1686-05-23','New Utrecht • Najack under restored New York','english',
    'The governor assisted Cortelyou after his house burned in 1675. The district includes the coastal farmland south of Bennet’s Lane near the Narrows. Najack people continued living and planting within the estate. The outline approximates local administration and does not assert exclusive possession. Reminiscences of Old New Utrecht, p. 32.',
    utrechtHistory+'#page=36',najackDistrict);
  li('1679-09-30',null,'Najack • maize fields and households on the Narrows','indigenous',
    'Jasper Danckaerts visited inhabited Najack planting grounds and reported that residents paid Cortelyou twenty bushels of maize each year. The point marks the vicinity of the Fort Hamilton bluff. The boundaries of the retained land and the duration of the arrangement are unknown. Journal of Jasper Danckaerts, September 30, 1679, pp. 53–57.',
    'https://www.gutenberg.org/files/23258/23258-h/23258-h.htm',[400,7365],{timelineEvent:true});
  li('1686-05-23',null,'New Utrecht • Dongan confirmation and Najack farms','english',
    'Dongan confirmed the town to Cortelyou and fellow freeholders on May 13 Old Style. The mapped estate sector extends from the Narrows to the approach to the village near Sixteenth Avenue. It omits the unresolved northern commons and Gravesend marsh boundaries. The confirmation did not establish that Najack people left. NYC Municipal Archives, Old Town microfilm 164, envelope 4.',
    utrechtRecords,najackDistrict);
  for (const [place,ring] of [['Breuckelen',brooklynFarms],['Boswyck',bushwickFarms],
    ['Midwout',flatbushFarms],['Amesfort',flatlandsFarms],['Utreght',najackDistrict]]) {
    li('1673-08-21','1674-11-10',place+' • farm district under the restored Dutch magistrates','dutch',
      'The local officers appeared before the council at Fort Willem Hendrik to take the oath in August 1673. The outline retains the previously documented farms associated with this town. The change in government supplied no new land survey and did not resolve competing ownership claims.',
      oaths,ring);
  }
  const gravesendDivision = 'https://www.newyorkfamilyhistory.org/sites/default/files/741_1.pdf#page=29';
  const gravesendPatents = 'https://www.nyc.gov/assets/records/pdf/KingsCountyOldTownMicrofilmInventory.pdf#page=21';
  li('1664-06','1664-09-08','Gravesande • district along the Strom Kill','dutch',
    'The June 20 town agreement traced the Flatlands boundary along the Strom Kill valley to the Gravesend wagon road, now Kings Highway, and the west end of Albert the weaver’s field. The outline approximates the mainland district centered on the town and the north side of Coney Island Creek. It stops east of the unresolved Van Salee and Pennoyer boundary and omits the tidal islands. Gravesend Town Records III, p. 55, microfilm 61.',
    gravesendDivision,gravesendEast);
  li('1664-09-08','1670-07-11','Gravesend • mainland district under New York','english',
    'English administration succeeded the Dutch at Gravesend. The outline retains the part of the mainland district supported by the 1664 division with Flatlands. Lovelace’s subsequent patent dealt separately with the western dispute and Coney Island rights.',
    gravesendDivision,gravesendEast);
  li('1670-07-11','1673-08-21','Gravesend • Lovelace confirmation at the Strom Kill','english',
    'The July 1 Old Style patent confirmed the earlier town and addressed the Francis Brown dispute and Coney Island fishing rights. The outline retains the part of the mainland district that can be matched to the 1664 division, the village and the creeks. It does not trace the whole patent. NYC Municipal Archives, Old Town microfilm 164, envelope 6 and transcript volume 3009.',
    gravesendPatents,gravesendEast);
  li('1673-08-21','1674-11-10','Gravesande • restored Dutch town district','dutch',
    'The schout, secretary and schepens of Gravesend took the oath before the restored Dutch council. The outline retains the documented mainland district between the village and the Strom Kill. The oath minute changes the town’s provincial authority. It supplies no new survey and does not settle Indigenous or private rights.',
    oaths,gravesendEast);
  li('1674-11-10',null,'Gravesend • mainland district returned to New York','english',
    'The transfer to New York restored English administration. This outline retains the mainland district documented in the 1664 agreement and 1670 confirmation. The 1686 Dongan patent is separately recorded.',
    gravesendPatents,gravesendEast);
  li('1686-09-20',null,'Gravesend • Dongan confirmation','claim',
    'Dongan’s patent to the freeholders, dated September 10 Old Style, recited earlier deeds and agreements and the 1670 Lovelace patent. The point identifies Gravesend. Resolving the enlargements and rights on Coney Island requires the original survey and shoreline evidence. Old Town microfilm 164, envelope 7 and transcript volume 3009.',
    gravesendPatents,[506,7388]);
  li('1660-08-19','1661-09-16','New Utrecht • Nyack plantation tenancy','dutch',
    'The town book and Dutch council record Albert Albertsen occupying a leased portion of Van Werckhoven’s Najack plantation near the Fort Hamilton bluff. A second removal order on September 15, 1661 documents continued residence, the last day shown for this tenancy. The point locates the vicinity of the bluff and wharf. The leased portion and actual departure date are uncertain. Council minutes IX:380; Documentary History of New York I, pp. 648–649.',
    'https://www.newyorkfamilyhistory.org/sites/default/files/741_1.pdf#page=23',[400,7365],{timelineEvent:true});
  li('1657-08-27',null,'New Utrecht • replacement patent for the village marsh','claim',
    'Stuyvesant granted the inhabitants 130 morgens of marsh and associated waters opposite Coney Island. The earlier entry to Jacques Cortelyou was canceled in favor of this patent. Van Salee’s lands adjoined it on the west and northwest. The creek of the Gravesend mill bounded it on three sides. The point identifies the vicinity of the marsh. NYSA A1880, HH part 2, no. 90.',
    archive+'patent-inhabitants-new-utrecht-130-morgens-land-long-island',[472,7425]);
  li('1662-01-18',null,'New Utrecht • Rutger Joosten’s upland, village and marsh lots','claim',
    'Stuyvesant and his council granted Rutger Joosten (Van Brunt) forty-eight acres of upland between Tomas Jansen and Jan Gerrits, a twenty-by-thirty-rod village lot between Cornelis Beeckman and Nicasius de Sille, and marsh lots 17 and 20 described as four acres and 320 rods. Tithes were due after ten years. The point identifies the village. The three groups of parcels are separate and their corners remain unresolved. Original Book of New York Deeds, pp. 72–73.',
    'https://upload.wikimedia.org/wikipedia/commons/2/25/Original_book_of_N.Y._deeds.._%28IA_originalbookofny00newy%29.pdf#page=92',[463,7346]);
  for (const [from,until,status,title] of [['1648','1663-11','dutch','meetinghouse and home lots'],['1664-09-08','1667-03-16','english','English administration of the town spot'],['1673-08-22','1673-10-01','dutch','town spot under restored Dutch government']]) {
    li(from,until,'Hempstead • '+title,status,'The town spot stood between two streams at the south edge of the Hempstead Plains. The meetinghouse was completed by 1648, and town orders regulated fencing and taxed harvested fields and home lots. The small outline approximates the residential center. The council’s August 1673 record separately dates the Dutch restoration.',
      'https://www.hempsteadny.gov/475/History-of-the-Town',hempsteadVillage);
  }
  for (const [name,ring] of [['Flushing',flushingTown],['Middelburgh',newtownTown],['Rustdorp',jamaicaTown],['Hempstead',nicollsHempstead]]) {
    li('1673-10-01','1674-11-10',name+' • district under the Dutch magistrates','dutch',
      'The Dutch council sent the district instructions in English to Schout William Lawrence and the magistrates of the named towns. They could regulate roads, land allotments and public works within each district. The outline uses the last documented town bounds. The council issued no new survey and these instructions settled no disputed proprietary or Indigenous title.',
      districtInstructions,ring);
  }
  li('1685-10-16','1685-11-13','Rockaway Neck • Pamon and Tackapousha deed','claim','Pamon and Tackapousha marked a deed to John Palmer dated October 6 Old Style. The instrument was acknowledged on October 9 and recorded on October 27 Old Style. The ocean inlet marking the neck’s west end has moved substantially. The point indicates the eastern neck.','https://www.nycourts.gov/reporter/pdfs/2017/2017_32796.pdf#page=20',[922,7385]);
  li('1685-11-13','1687','Rockaway Neck • Palmer’s patent disputed by Hempstead','claim','Dongan patented the neck between Hempstead’s western claim, the ocean, the inlet and Jamaica Bay on November 3 Old Style. Hempstead asserted that the land belonged to its town, and Dongan disputed that interpretation. The moving historic inlet prevents tracing Palmer’s full parcel on the artwork.','https://www.nyc.gov/html/records/pdf/govpub/4321annual_report_queens_dept_parks_1912_part2.pdf',[922,7385]);
  li('1687','1690','Rockaway Neck • Cornell’s purchase','claim','Richard Cornell acquired Palmer’s property in 1687. The transfer records private ownership. New York’s archaeological assessment places the family’s residence here by 1690.','https://s-media.nyc.gov/agencies/lpc/arch_reports/623.pdf',[922,7385]);
  li('1690',null,'Rockaway • Cornell household','english','By 1690 Richard Cornell and his family occupied an ocean-facing house near the later Bay 19th Street. The point represents the occupied homestead. Hempstead’s disputed pasture claim, the Palmer deed and the moving barrier have different geographic extents.','https://s-media.nyc.gov/agencies/lpc/arch_reports/1040.pdf',[922,7385]);
  for (const [from,until] of [['1667-03-16','1673-08-09'],['1674-11-10',null]]) {
    const resumed = from === '1674-11-10';
    li(from,until,resumed ? 'Flushing • restored town jurisdiction' : 'Flushing • creek, Sound and moraine jurisdiction','english',
      'New York’s town lines ran from Flushing Creek along the Sound to Little Neck Bay, southeast toward Rocky Hill, then along the moraine dividing Jamaica. The March 6, 1666/67 Old Style Hempstead confirmation explicitly recognizes Flushing’s eastern boundary. Flushing’s own earlier Nicolls patent is reported as February 15 or 16. The ridge and lost marked trees are approximate. Regional government changed again in 1673–74.',
      queensBounds,flushingTown);
    li(from,until,resumed ? 'Jamaica • restored hills and bay jurisdiction' : 'Jamaica • hills and bay jurisdiction','english',
      'Nicolls assigned the land south of the Flushing hills to the eastern creek at Plunder’s Neck and the Rockaway swamp. The March 1666/67 Hempstead confirmation independently recognizes Jamaica as its neighbor. The county sessions house operated at Jamaica by 1667. The mainland outline omits the shifting barrier and tidal islands. The creek mouths and marked trees are approximate.',
      'https://hallapproved.com/ny/cases/appeals/1910/5381124/',jamaicaTown);
    li(from,until || '1685-04-27',resumed ? 'Hempstead • restored Great Plains township' : 'Hempstead • Great Plains township','english',
      'The operative Nicolls patent (Patents I:76) placed farms in relation to the town while saving individual rights. From the head of Little Neck Bay its northern line approached Robert Williams’s purchase. The eastern boundary turned at the Great Plains and reached the southern meadows. A second, recalled copy described a wider tract. This reconstruction uses the operative version and omits the offshore barriers and unsurveyed stakes.',
      'https://longislandgenealogy.com/LIpatents.pdf#page=175',nicollsHempstead);
  }
  const easternTowns = [
    ['Southampton','1640','1644','Connecticut',[3299,6787]],
    ['Southold','1640','1649-05','New Haven',[3232,6427]],
    ['East Hampton','1648','1657','Connecticut',[3694,6604]],
    ['Setauket (Brookhaven)','1655','1659','Connecticut',[2010,6683]],
  ];
  for (const [name, from, joined, colony, point] of easternTowns) {
    if (name === 'Southold') {
      li(from,joined,'Southold • New Haven branch settlement','english','New Haven financed the branch and directed its government. Youngs and then Tuthill handled local affairs. In 1649 the town sought to hold its own deed as a partner.',southold,point);
    } else {
      li(from,joined,name+' • local English settlement','english','The settlers organized a local community before attachment to a mainland colony. The point identifies the village vicinity.',name === 'Southampton' ? southampton : eastTowns,point);
    }
    li(joined,name === 'Southold' ? '1662' : '1664-12-10',name+' • '+colony,'english','The town sought the protection and courts of '+colony+'. Connecticut later claimed the eastern towns. The transfer to New York was negotiated separately from the fall of Manhattan.',eastTowns,point);
    if (name === 'Southold') li('1662','1664-12-10','Southold ? Connecticut claims jurisdiction','contested','Connecticut claimed the Long Island towns under its charter while New Haven remained a separate government. The commissioners? decision settled which province would govern the island.',eastTowns,point);
    li('1664-12-10','1673-08-13',name+' • New York','english','The Connecticut–New York commissioners assigned Long Island to New York on 30 November Julian. The town retained local offices.',commissioners,point);
    li('1673-08-13',name === 'Setauket (Brookhaven)' ? '1673-10-28' : '1674-11-10',name+' • disputed allegiance','contested','The Dutch summoned the towns and received a conditional submission from delegates. Enforcement varied. Southampton’s town meeting explicitly refused the oath in October.',name === 'Southampton' ? refusal : delegates,point);
    const setauket = name === 'Setauket (Brookhaven)';
    const confirmed = setauket ? '1674-11-10' : name === 'Southold' ? '1674-12-20' : '1675-04-16';
    if (!setauket) li('1674-11-10',confirmed,name+' • Connecticut and New York dispute jurisdiction','contested',
      'The town continued to press for Connecticut government after Andros took possession at Manhattan. His representative gave formal notice at Southold on December 10 Old Style. The Duke’s acknowledgment of April 6, 1675 Old Style confirms that all three towns had yielded by then. The precise local day of submission for each Hampton is unresolved.',eastEndReturn,point);
    li(confirmed,null,name+' • New York','english','The town seat marks local jurisdiction under the restored English province of New York.',setauket ? restored : eastEndReturn,point);
  }
  const dutchCourtOrder = archive+'order-defining-jurisdiction-magistrates-huntington-and-seatalcot';
  li('1673-10-28','1674-11-10','Huntington • local court under New Netherland','dutch',
    'The commissioners reported magistrates sworn at Huntington by October 28. Colve’s November 21 order authorized local judgments and reserved larger appeals to the governor and council. The outline shows the earlier settlement district. The record establishes civil government despite resistance to military obligations.',
    dutchCourtOrder,huntingtonGreen);
  li('1673-10-28','1674-11-10','Setauket • local court under New Netherland','dutch',
    'The commissioners reported a sworn Setauket magistrate by October 28. Colve’s November 21 instructions gave the court local civil jurisdiction and reserved larger appeals. The home-lot district locates the court community. The extent of provincial enforcement across the cross-island patent is unresolved.',
    dutchCourtOrder,setauketLots);
  // The eastern boundary uses the Wading River vicinity and the North Fork’s
  // approximate western end. The Smithtown boundary remained disputed.
  const brookhavenBounds = [[1891,6582],[2120,6544],[2392,6511],[2510,6580],
    [2530,6670],[2591,7008],[2591,7160],[2020,7290],[1962,7110],[1941,6828]];
  const brookhavenPatent = 'https://repository.library.noaa.gov/view/noaa/35544/noaa_35544_DS1.pdf';
  li('1667-03-17','1673-08-13','Brookhaven • Nicolls township bounds','english',
    'Nicolls confirmed the town on March 7, 1666/67 Old Style. The patent described lands purchased or to be purchased from the Smithtown line to Red Creek or Wading River, with the Sound and ocean as outer limits. The western line remained disputed and both cross-island lines are approximate. The patent did not settle title to individual holdings.',
    brookhavenPatent,brookhavenBounds);
  li('1674-11-10','1687-01-06','Brookhaven • English town administration restored','english',
    'English provincial government resumed after the Dutch restoration. The map shows the earlier town extent between the Smithtown and Wading River corridors, with the disputed western line generalized.',
    brookhavenPatent,brookhavenBounds);
  li('1687-01-06',null,'Brookhaven • Dongan trustees','english',
    'Dongan’s December 27 Old Style patent established elected trustees with powers over town property, taxes and local government. The outline follows the earlier town corridor. Private holdings, Indigenous claims and the unsettled Smithtown line remained distinct.',
    'https://www.brookhavenny.gov/525/Establishment-of-Brookhaven',brookhavenBounds);
  // The New Purchase meadows, individual patents and court jurisdictions
  // overlapped. A meadow interest does not describe an entire neck of upland.
  const masticBook = 'https://ldsgenealogy.com/NY/books/Long-Island-a-history-of-two-great-counties-Nassau-and-Suffolk-Volume-I-part-32.htm';
  const manorBook = 'https://ldsgenealogy.com/NY/books/Long-Island-a-history-of-two-great-counties-Nassau-and-Suffolk-Volume-I-part-33.htm';
  const smithHistory = 'https://archive.org/download/cu31924028834848/cu31924028834848.pdf#page=173';
  const morichesBook = 'https://ldsgenealogy.com/NY/books/History-of-Suffolk-county-New-York-1683-part-31.htm';
  li('1657-07-30',null,'Noccomock and Mastic • disputed meadow purchase','claim',
    'Wyandanch and Wenecoheage conveyed two meadow tracts between Connecticut (Carmans) River and Weganthotok (Forge River) through Richard Woodhull to Brookhaven. Indigenous residents contested possession. The town negotiated again in 1671–74. The point marks Noccomock, one part of the dispersed meadows. Bailey I, pp. 270–271, July 20 Old Style.',masticBook,[2407,7068]);
  li('1674-09-29',null,'Unkechaug • New Purchase meadow agreement','claim',
    'Tobaccus marked a second deed to Brookhaven covering mowable ground between the Connecticut and Mastic rivers, with passage and winter cattle shelters on the upland. The town clerk preserved the instrument. The point locates the Mastic meadow district. The separate upland patents excluded these rights. Bailey I, pp. 270–271, September 19 Old Style.',masticBook,[2459,7085]);
  li('1684-04-03',null,'Pattersquash Neck • Jennings transfer to Floyd','claim',
    'The Court of Sessions seized this Unkechaug tract for an unpaid fine and costs and sold it to John Jennings. Jennings conveyed it to Richard Floyd for £19 on March 24, 1683/84 Old Style. The point places the neck near the bay. A later patent grouped it with two other necks. Bailey I, p. 271.',masticBook,[2465,7074]);
  li('1686-12-19',null,'Winnecroscum’s Neck • Benjamin Smith patent','claim',
    'Governor Dongan patented about 100 acres of upland east of Snake Neck to Benjamin Smith of Setauket. Smith held adjacent New Purchase meadow by separate allotment. The point locates the eastern Mastic peninsula. The neck’s dividing lines are uncertain. Bailey I, p. 272, December 9 Old Style.',manorBook,[2485,7072]);
  li('1687-01-06',null,'Snake / Rattlesnake Neck • Eburne patent','claim',
    'Dongan patented roughly 300 acres to Samuel Eburne between Pattersquash Creek and Winnecroscum’s Neck, excluding New Purchase meadows. The point approximates the neck on the Mastic peninsula. Bailey I, pp. 271–272, December 27, 1686 Old Style.',manorBook,[2477,7074]);
  li('1687-01-16',null,'John’s, Mattamogue and Pattersquash • Floyd patent','claim',
    'Dongan patented 500 acres of upland to Richard Floyd, indexed as Lloyd according to the town history. Floyd obtained John’s and Mattamogue necks from Tobaccus and Pattersquash through Jennings. New Purchase meadows were excluded. The point locates the combined holdings west of Snake Neck. Bailey I, p. 271, January 6, 1686/87 Old Style.',masticBook,[2460,7072]);
  li('1700-11-02',null,'Snake Neck • Woodhull heirs','claim',
    'Samuel Eburne sold his patented upland to Richard Woodhull’s heirs. The point uses the same approximate Mastic locality as the original patent. Bailey I, p. 272, October 22, 1700 Old Style.',manorBook,[2477,7074]);

  const littleNeck = [[2034,6660],[2038,6650],[2032,6644],[2037,6639],
    [2033,6636],[2039,6627],[2044,6623],[2051,6629],[2050,6636],
    [2058,6639],[2055,6645],[2064,6656],[2045,6653],[2043,6660]];
  li('1691-05-24',null,'Mastic River to Seatuck • Mayhew conveyance','claim',
    'John Mayhew conveyed his interest east of the Forge or Mastic River toward the Southampton boundary to William Smith. Meritces (Moriches) and Mamanok necks were excepted. The point marks the river district, as the inland limits and exclusions remain uncertain. Brookhaven and South Haven, Manor of St. George, May 14 Old Style.',
    'https://brookhavensouthaven.org/manor-of-st-george-mastic-neck-ny/',[2515,7043]);
  li('1691-09-21',null,'Little Neck • Brookhaven confirms common interests','deed-extent',
    'The town ratified William Smith’s purchase of remaining undivided land, the tract the town described as Indian land and adjacent meadows on Little Neck, now Strong’s Neck at Setauket. The outline identifies the peninsula where these shares lay. Individual parcels remain unresolved. History of Suffolk County, Brookhaven, p. 25, September 11 Old Style.',smithHistory,littleNeck);
  li('1692-04-18',null,'Carmans to Forge • Unkechaug deed to William Smith','claim',
    'Tobaccus and fellow proprietors conveyed interests for £70 between the Connecticut–Yaphank and Mastic river systems, from the island’s middle across the bay and beach. Prior sales to Brookhaven, Richard Floyd and Samuel Eburne were excepted. The point marks Unkechaug land on Mastic peninsula. The 1693 survey extended beyond this deed. Bailey I, pp. 273–274, April 8 Old Style.',manorBook,[2435,7043]);
  li('1693-10-10',null,'Gore in the Hills • Graham survey disputed','contested',
    'Surveyor General Augustine Graham included land west of the Yaphank line toward the Connecticut River hollow and Country Road in William Smith’s survey. Brookhaven claimed this wedge by earlier purchase. The point identifies Yaphank. A later arbitration in 1753 favored the townspeople on the gore. Bailey I, p. 274, September 30 Old Style.',manorBook,[2300,6972],{timelineEvent:true});
  li('1693-10-19',null,'Manor of St. George • Little Neck seat and Mastic patent','english',
    'Fletcher granted William Smith a manor with courts leet and baron. The outline shows only the Setauket seat at Little Neck, using the harbor and an approximate isthmus crossing at the Woodhull fence. The grant also included Mastic to the Country Road, two eastern tracts, bay islands and 24 miles 7 chains of beach. Brookhaven reserved individual meadow rights in 1694. Unkechaug rights continued. Patent, pp. 1–4, October 9 Old Style.',
    'https://brookhavensouthaven.org/wp-content/uploads/2021/08/PatentOf1693-1.pdf',littleNeck);
  // Shared display edges with Brookhaven, Southold and Southampton. Only
  // draw to the Riverhead crossing, short of the disputed Red Creek reach.
  const stGeorgeInterior = [[2530,6670],[2820,6719],[2840,6717],[2591,7008]];
  li('1697-06-27',null,'St. George • Wading River to Seatuck addition','english',
    'Fletcher annexed land to William Smith’s manor. The survey ran from a pepperidge near Wading River through Riverhead to Red Creek (Toyonges), then back to Seatuck. The outline shows English jurisdiction from the approximate Brookhaven line to the Riverhead crossing. It stops short of the disputed Red Creek reach. Southampton also claimed land south of the Peconic. The Willett, Taylor and Townsend necks were excepted. History of Suffolk County, Brookhaven, pp. 25–26, June 17 Old Style.',smithHistory,stGeorgeInterior);
  li('1677-11-10',null,'Moriches • purchase license to Henry Taylor','claim',
    'Andros permitted Henry Taylor to seek land on the south side. Taylor later associated Thomas Willett and Thomas Townsend. The point places their subsequent Moriches purchases. The license itself conveyed no specified tract. Bailey I, p. 277, October 31 Old Style.',manorBook,[2530,7049]);
  li('1679',null,'Watchogue / Watshauge • Mayhew deed','claim',
    'John Mayhew conveyed a neck between Pomiches Creek and Mattuck Brook to the Taylor partnership. The deed calls for two miles of frontage and a mile inland, adjusting the depth if the width fell short. The point identifies the vicinity of East Moriches. The county history prints February 12, 1679 without clarifying the year convention. History of Suffolk County, Brookhaven, p. 28.',morichesBook,[2555,6994]);
  li('1681',null,'Maritches • competing Woodhull deed','claim',
    'John Mayhew conveyed a neck with a small island south of it to Richard Woodhull, extending a mile inland between Pung-plues Creek and Watchogue. Later disposition is uncertain. The point identifies the Moriches district. The county history gives January 7, 1681 without a dual year. History of Suffolk County, Brookhaven, pp. 28–29.',morichesBook,[2540,7016]);
  li('1697-11',null,'Moriches • Richard Smith patentship','claim',
    'Fletcher confirmed Richard Smith of Smithtown in the necks between Paquatuck (Terrell’s River) and Seatuck from the bay to a line through a marked oak by a pond. This separate jurisdiction was excepted from William Smith’s manor. The point places the district near Watchogue. The northern tree is unresolved. Bailey I, pp. 277–278, November 1697.',manorBook,[2553,6992]);
  const oysterTownSpot = [[1280,6827],[1289,6825],[1300,6827],[1310,6832],
    [1308,6839],[1299,6837],[1296,6843],[1288,6840],[1289,6833],[1280,6832]];
  li('1653','1663-11','Oyster Bay • English settlement','english','The purchasers built houses at the Town Spot and laid out about twenty six-acre lots between Mill River and Cove Hill, with South Street leading inland from the harbor. The outline approximates those home lots. The settlers handled their own affairs. Neither New Netherland nor the mainland English colonies exercised secure provincial authority over the settlement.','https://oysterbayhistory.org/freejh1.html',oysterTownSpot);
  li('1663-11','1664-09-08','Oyster Bay • competing jurisdictions','contested','Oyster Bay joined the English towns challenging New Netherland. The earlier boundary agreement had left competing interpretations.',revolt,[1295,6830]);
  li('1664-09-08','1673-08-13','Oyster Bay • New York','english','Oyster Bay participated in the English provincial town system. The outline shows the harbor home lots.',laws,oysterTownSpot);
  li('1673-08-13','1673-08-22','Oyster Bay • Dutch summons pending','contested','The Dutch council summoned the English towns to send deputies. Oyster Bay delivered its flag and staff nine days later. The harbor district marks the settlement whose provincial allegiance was then in question.',summons,oysterTownSpot);
  li('1673-08-22','1674-11-10','Oyster Bay • Dutch council','dutch','Deputies delivered their flag and staff to the council and were ordered to nominate magistrates. The outline carries forward the occupied harbor district.',oaths,oysterTownSpot);
  li('1674-11-10','1677-10-09','Oyster Bay • New York','english','The harbor village returned to English provincial administration. The larger statutory township followed under Andros.',restored,oysterTownSpot);
  const oysterHempsteadLine = [[1341,7343],
    [1330,7123],[1221,7123],[1221,7068],[1084,6993],[1082,6965],[1081,6945],
    [1073,6910],[1066,6881],[1051,6854],[1035,6814]];
  const oysterTownship = [[1351,6700],...coldSpringLine,[1432,7311],[1394,7321],
    ...oysterHempsteadLine,[1141,6740],[1220,6719]];
  const donganHempstead = [...littleNeckBay,[885,6935],[892,6890],[915,6850],
    [949,6818],[1020,6800],...oysterHempsteadLine.slice().reverse(),
    ...hempsteadSouth.slice(1)];
  li('1685-04-27',null,'Hempstead • coastal necks and Great Plains township','english',
    'Dongan’s April 17 Old Style confirmation explicitly traced the shore from Little Neck Bay around the northern necks to Hempstead Harbor and the Cantiagge division, then across the plains and southern meadows. Earlier lawful holdings remained protected. The local agreements with Flushing constrain the western line, and the 1698 Indigenous testimony locates the vicinity of Cantiagge. The lost stakes and shifting southern barrier are omitted or generalized.',
    'https://longislandgenealogy.com/LIpatents.pdf#page=178',donganHempstead);
  li('1677-10-09',null,'Oyster Bay • Andros township','english',
    'The September 29 Old Style patent assigned town government from Hempstead Harbor to Cold Spring and south to the Massapequa meadows. It preserved existing titles and required separate purchases from Indigenous owners. The outline follows the harbor shores and the Huntington division to Narraskatuck Creek. The Cantiagge tree, the plain and the western meadow creek are approximate. The offshore barrier is omitted. Matinecock and Massapequa families continued to live within the township.',
    'https://www.oysterbayhistorical.org/uploads/4/9/5/1/4951065/_transcription.pdf#page=3',oysterTownship);
  li('1687',null,'Massapequa families • reserved land at Hempstead Harbor','indigenous',
    'New York set aside two tracts at the head of Hempstead Harbor. Massapequa people lived there and also continued at Fort Neck on the south shore. The point locates the head of the harbor. No surveyed corners for either reserve are identified here.',
    'https://nysm.nysed.gov/sites/default/files/nysmrecord-vol5-1.pdf',[1085,6993]);
  li('1698-11-15',null,'Cantiagge • Indigenous witnesses identify the township boundary','claim',
    'On November 5 Old Style, Indigenous witnesses from Oyster Bay marked a white oak between Jericho and Hempstead to resolve which tree the towns meant by Cantiagge. The evidence identifies participants and the vicinity. The precise position of that seventeenth-century tree is unresolved.',
    'https://fromthepage.com/nyc-archives/records-of-slavery/mss0004-4-08-005?page=14');
  // Older deeds and Evans's grant cover far more than the two occupied
  // sites at the mouth of the Moodna. Only the sites contribute red fill.
  const newWindsorBook = 'https://upload.wikimedia.org/wikipedia/commons/1/1f/History_of_the_town_of_New_Windsor%2C_Orange_County%2C_N.Y._%28IA_historyoftownofn00rutte%29.pdf#page=';
  const newburghBook = 'https://upload.wikimedia.org/wikipedia/commons/a/a6/History_of_the_county%2C_of_Orange-_with_a_history_of_the_town_and_city_of_Newburgh-_%28IA_historyofcountyo00rutte%29.pdf#page=25';
  const packanasinck = 'https://static1.squarespace.com/static/53285698e4b0689686dbce6c/t/6936dfe722ccbc3d31f37ef8/1765203943836/CURRENT%2Brevision%2B11-2025%2B-%2B1738%2BLand%2BAgreement%2BPackanasinck.pdf#page=6';
  const fletcherdon = 'https://upload.wikimedia.org/wikipedia/commons/e/ec/The_history_of_Kingston%2C_New_York_-_from_its_early_settlement_to_the_year_1820_%28IA_cu31924028824402%29.pdf#page=121';
  const quassaickFront = [[471,4780],[469,4798],[451,4816],[427,4834],[407,4852],
    [386,4870],[379,4888],[376,4906],[367,4924],[360,4942],[357,4960],
    [358,4978],[360,4996],[361,5014],[358,5032],[352,5050],[351,5068],
    [344,5086],[340,5104],[335,5119],[344,5129],[340,5140],[330,5156]];
  const plumPointHill = [[324,5123],[335,5119],[344,5127],[342,5135],
    [336,5145],[331,5154],[325,5149],[322,5142],[324,5134]];
  h('1684-11-04',null,'Paltz to Moodna • Dongan’s west-bank purchase','deed-extent',
    'Mangenaett, Tsema and Keghgekapowell (Joghem), with the consent of Esopus sachem Peneranaghim, conveyed interests to Thomas Dongan for goods valued at £90 11s. The Hudson call ran south from the Paltz purchase to Indigenous lands at Murderer’s Kill. The line shows only the reach opposite Wappinger Creek down to the Moodna. The Shawangunk and inland pond calls remain open. Ruttenber, Orange County, October 25 Old Style.',newburghBook,null,{boundary:[quassaickFront]});
  h('1685-04-25',null,'Dancing Chamber to Haverstraw • Highlands conveyance','deed-extent',
    'Moringamaghan (Maringamus) and other proprietors conveyed a tract to Thomas Dongan from the earlier Esopus purchase toward Haverstraw, returning via Skonnemoghky and including the Moodna. The line shows the lower Moodna to the Highlands opposite Anthony’s Nose. Other claims included the MacGregorie settlement and Van Cortlandt’s west-bank deed. New York Land Patents V, pp. 108–110, April 15 Old Style, abstracted by J. Michael Smith.',packanasinck,null,
    {boundary:[[[330,5156],[335,5167],[376,5189],[412,5211],[422,5233],[437,5255],
      [450,5277],[458,5299],[472,5321],[499,5343],[489,5365],[479,5387],[475,5409],
      [470,5431],[466,5453],[458,5475],[446,5497],[430,5519],[412,5541],[408,5563]]]});
  h('1685',null,'Moodna mouth • MacGregorie group purchase','claim',
    'Patrick MacGregorie and associates reported purchasing 4,000 acres from Indigenous proprietors on both sides of the Moodna. They received no patent before his death. The point marks Plum Point. The precise deed date and inland extent remain unresolved. The year follows the documented settlement. Ruttenber, New Windsor, pp. 12–14.',newWindsorBook+22,[333,5134]);
  h('1685','1697-10-20','Plum Point • Scottish settlement under New York','english',
    'Dongan encouraged Patrick and Margaret MacGregorie’s company to settle at the Hudson and Moodna. The outline approximates the occupied hill north of the creek, between the swamp and the Hudson. Margaret later reported eviction under Evans. The family also documented a lease and continued occupation. The timing of the reported displacement remains uncertain. Ruttenber, New Windsor, pp. 12–15.',newWindsorBook+22,plumPointHill);
  h('1685','1689-12-13','Sloop Hill • Toshack trading post','english',
    'David Toshack and Patrick MacGregorie established a trading post on the south bank of the Moodna. The outline marks only the riverside hill near the creek outlet. Toshack died in 1689. The interval ends with the December 3 Old Style council order for Daniel Maskrig to inventory and dispose of the goods. Later operations here are uncertain. Orange County, Moodna Cultural Connections, pp. 1–2.',
    'https://www.orangecountygov.com/DocumentCenter/View/24478/Appendix-E---Moodna-Cultural-Connections---Maringamus-Wigwam-PDF?bidId=#page=2',
    [[327,5160],[330,5159],[336,5165],[339,5170],[332,5171],[327,5167]]);
  h('1694-08-19','1699-05-22','Fresh Water / Collect Pond • John Evans grant','claim',
    'Fletcher granted John Evans swamp and pond adjoining the King’s Farm on Manhattan. The survey ran by William Merritt’s land, the Hudson beach and the tan yard. The point places the former pond vicinity. The assembly annulled this separate grant with Fletcherdon in May 1699. Patents VI, p. 270, August 9 Old Style.',
    'https://upload.wikimedia.org/wikipedia/commons/d/da/Treatise_upon_the_estate_and_rights_of_the_corporation_of_the_city_of_New_York%2C_as_proprietors_%28IA_cu31924070686765%29.pdf#page=127',[452,7160]);
  h('1694-09-22','1699-05-22','Fletcherdon • John Evans manor patent','claim',
    'Fletcher granted John Evans a manor on the west bank below New Paltz, for twenty shillings and a buck annually. The line places the Hudson portion opposite Wappinger Creek south to the Moodna. The full mountain and inland river calls remain open. Bellomont challenged the acquisitions. The legislature annulled the grant in 1699. History of Kingston, pp. 99–100, September 12 Old Style.',fletcherdon,null,{boundary:[quassaickFront]});
  h('1696-06-25',null,'Kakyaghtaweeke • Honan and Hawdon deed','claim',
    'Maringamaham and fellow proprietors conveyed interests to Daniel Honan and Michael Hawdon west of the Haverstraw patent. The calls mention Sheamawack or Peasqua, Wesecorap Plain and a creek below Narranshaw. The point marks the inland Kakiat district, with the historic plain and tributaries unresolved. Kakiat papers, folder 1, June 15 Old Style, J. Michael Smith, p. 6.',packanasinck,[294,6066]);
  h('1696-07-05',null,'Kakiate / Kakiat • Honan and Hawdon patent','claim',
    'The provincial patent to Daniel Honan and Michael Hawdon incorporated the Kakyaghtaweeke conveyance west of Haverstraw. The point places the same district as the deed. The original bounds need comparison with the later partition. Kakiat papers, folder 1, June 25 Old Style, J. Michael Smith, p. 6.',packanasinck,[294,6066]);
  h('1697-10-20',null,'Plum Point • MacGregorie family lease','english',
    'John Evans leased the hill bounded by swamp and Hudson to Patrick MacGregorie Jr., his first wife and son for their lives. The shape approximates the occupied hill at the creek mouth. The Evans patent was annulled in 1699 and the family remained. Their later 160-acre award used additional lands. Ruttenber, New Windsor, pp. 14–15, quoting the 1712 petition, October 10 Old Style.',newWindsorBook+24,plumPointHill);
  h('1699-05-22',null,'Fletcherdon and Collect Pond • Evans grants annulled','contested',
    'The New York legislature vacated Fletcher’s grants to John Evans. The point marks the contested farm at Plum Point. The act ended the manorial claim. Settlement and Indigenous use of the Moodna valley had separate histories. History of Kingston, pp. 99–100, May 12 Old Style.',fletcherdon,[333,5134],{timelineEvent:true});
  const highlands = 'https://findingaids.library.columbia.edu/pdf/cul-4079215.pdf#page=24';
  h('1691-07-25','1697-06-26','Hudson Highlands • Dorlandt and Seberinge deed','claim','Anguikenagg, Raentagg, Wassawrawigh, Mannakahorint, Moakenap, Weaweinoww and Awanganugh signed the conveyance to Lambert Dorlandt and Jan Seberinge (Sebring). The tract reached inland from the Hudson to a marked tree on the Rombout line. The original is Columbia, Philipse–Gouverneur papers, box 2, folder 59, dated 15 July 1691 Old Style. No registered corner fixes that tree.',highlands);
  h('1697-06-26',null,'Hudson Highlands • release to Adolph Philipse','claim','Dorlandt and Seberinge released the land covered by their 1691 deed to Adolph Philipse. The provincial patent issued the next day claimed a larger tract. Columbia, Philipse–Gouverneur papers, box 2, folder 58, original release of 16 June 1697 Old Style. The marked inland boundary remains unregistered.',highlands);
  h('1686-08-01',null,'Livingston Manor patent','claim','Robert Livingston received a manorial grant in the eastern Hudson Valley. Dongan united his holdings into a manor. Land Patents V, pp. 491–498, 22 July 1686 Old Style. The riverbank and eastern interior claims lack registered survey corners.','https://www.newyorkfamilyhistory.org/knowledgebase/manors-new-york-part-one');
  // The manor charter incorporates several grants reaching the Saw Mill
  // River. Use that inner limit and leave the outer Bronx River lands open.
  // The Croton course and the diagonal follow the registration in grants-west.
  const crotonTwoMiles = [[693,5963],[702,5953],[705,5909],[709,5903],[709,5890],[716,5882]];
  const nepperhanWest = [[941,6010],[937,6027],[953,6027],[959,6045],[917,6092],
    [903,6118],[915,6143],[934,6143],[939,6152],[930,6165],[905,6179],[896,6194],
    [867,6204],[866,6235],[845,6240],[834,6273],[815,6288],[813,6302],[835,6307],
    [851,6324],[850,6332],[839,6343],[840,6355],[825,6382],[806,6383],[781,6426],
    [788,6479],[783,6491],[774,6491],[779,6512],[761,6544],[757,6574],[750,6579],
    [754,6601],[746,6621],[752,6625],[752,6652],[732,6666],[711,6699],[713,6705],
    [701,6712],[680,6706],[666,6722]];
  const hudsonManorBank = [[630,6721],[640,6698],[639,6677],[648,6672],[652,6650],
    [673,6629],[688,6564],[680,6532],[691,6491],[694,6412],[707,6380],[719,6307],
    [715,6303],[720,6293],[711,6292],[713,6278],[697,6268],[709,6248],[719,6106],
    [710,6085],[713,6075],[705,6071],[710,6054],[704,6045],[710,6036],[692,5987],
    [697,5981]];
  h('1685-09-03',null,'Sinck Sinck • purchase toward Kitchawan','claim',
    'Hall dates Frederick Philipse’s purchase between the earlier Pocantico holdings and Kitchawan (Croton River) to August 24 Old Style. The point locates the Ossining vicinity. The later patent ran to his son. The earlier interior division remains uncertain. Hall, p. 65.',
    hallHistory+103,[725,6090]);
  h('1685-09-06',null,'Upper Yonkers • Delaval’s third interest','claim',
    'The Delaval share passed to Frederick Philipse with one-third interests in the mills, dams, buildings and land. Hall identifies John as the transferor after Thomas’s death. The later patent recital names Thomas. The point marks the mills, without inventing a physical subdivision. August 27 Old Style. De Lancey, pp. 160a–b, Hall, p. 65.',
    manorCharter+156,lowerMillSite);
  h('1686-06-22',null,'Upper Yonkers • Lewis family’s third interest','claim',
    'Geertje Lewis and the children of Thomas Lewis conveyed their undivided third share to Frederick Philipse. The point marks the operating mill precinct. No separate parcel was described for this share. June 12 Old Style. De Lancey, p. 160b.',
    manorCharter+157,lowerMillSite);
  h('1686-11-21','1693-06-22','Sinck Sinck • Dongan patent to Philip Philipse','claim',
    'Dongan granted Philip Philipse land along the Hudson to Kichtawan, then two English miles up that river and east toward Nippiorha. The line shows the approximate two-mile Croton course only. A due-east projection misses the mapped Saw Mill headwaters. The son’s subsequent transfer to Frederick is undated in the charter recital. November 11 Old Style. De Lancey, pp. 160c–d.',
    manorCharter+159,null,{boundary:[crotonTwoMiles]});
  h('1687-07-07',null,'Tappan Creek • Lockhart meadow confirmation','claim',
    'Dongan confirmed Frederick Philipse’s half of a salt meadow on the Hudson south of Tappan Creek. George and Janet Lockhart’s earlier conveyance reserved a cart or wagon way. The point marks the Piermont marsh vicinity without drawing the half-share line. June 27 Old Style. De Lancey, p. 160d.',
    manorCharter+159,[599,6422]);
  h('1692-04-29',null,'Tappan Creek • Graham’s northern salt meadow survey','claim',
    'Surveyor General Augustine Graham returned a survey of six acres, three roods and eight perches for Frederick Philipse north of Tappan Creek. The point places the shore near Piermont. The starting stake and adjoining Claeter meadow have not been registered. April 19 Old Style. De Lancey, pp. 160d–e.',
    manorCharter+159,[597,6398]);
  h('1693-06-22',null,'Philipsburg Manor patent','claim',
    'Fletcher’s grant to Frederick Philipse of Phillipsborrough recites the east-bank titles, Paparinemo and two Tappan meadows. It authorizes the Kingsbridge toll crossing with free Crown passage. The line shows the Hudson and Croton frontage only. The due-east course to the Bronx River conflicts with the geography. Land Patents VI, pp. 409–429, June 12 Old Style.',
    'https://www.newyorkfamilyhistory.org/knowledgebase/manors-new-york-part-two',null,
    {boundary:[[...hudsonManorBank,...crotonTwoMiles]]});
  h('1693-06-22',null,'Philipsburg • western manor and working mills','english',
    'The charter empowered Philipse to hold courts over a working estate of tenant farms and mills operated by enslaved people. This partial outline follows the Hudson, Croton and Saw Mill rivers between the two mill districts and the north of the manor. The approximate northern diagonal follows Pelletreau’s interpretation. It omits the lands east of the Saw Mill, Lower Yonkers and the Tappan meadows. Indigenous use continued within the grant. De Lancey, pp. 160a–f.',
    manorCharter+160,[...crotonTwoMiles,...nepperhanWest,...hudsonManorBank]);
  const westchesterCortlandt = 'https://upload.wikimedia.org/wikipedia/commons/0/09/The_history_of_the_several_towns%2C_manors%2C_and_patents_of_the_county_of_Westchester%2C_from_its_first_settlement_to_the_present_time_%28IA_historyofseveral00bolt%29.pdf#page=';
  // Bedford retains the scale of the village green and surrounding home
  // lots. The six-mile patent leaves three sides without fixed monuments.
  const bedfordVillage = [[1301,5909],[1306,5903],[1315,5900],[1321,5906],
    [1318,5912],[1313,5917],[1306,5918],[1305,5913]];
  const bedfordPurchases = 'https://connecttomag.com/wp-content/uploads/2022/09/KC-2022-SeptOct-FINAL-sm.pdf#page=31';
  const bedfordRelease = 'https://ldsgenealogy.com/NY/books/The-bar-of-Rye-Township-Westchester-County-New-York-an-historical-and-biographical-record-1660-1918-part-2.htm';
  h('1681-01-02',null,'Bedford • Hopp Ground deed','claim',
    'Katoonah, Rockahway, Sepotah, Iovis, Tomacoppah and Kakenand conveyed meadow and upland to Richard and Abraham Ambler, Joseph Theal and nineteen other Stamford purchasers. The point marks Bedford Village. The three white oaks and west line are lost. A local estimate of 7,673 acres exceeds other accounts. The deed itself gives no acreage. Bolton I, pp. 14–16, December 23, 1680 Old Style.',westchesterCortlandt+52,[1311,5908]);
  h('1681-03-20',null,'Hopp Ground • proprietors authorize layout','claim',
    'The Stamford proprietors empowered Joseph Theale, Abraham Ambler, John Miller, Daniel Jones and John Cross to lay out their settlement. The point marks the planned common. Individual lot positions remain unresolved. Bolton I, p. 17, March 10, 1680/81 Old Style.',westchesterCortlandt+55,[1311,5908]);
  h('1681-05',null,'Hopp Ground • Connecticut permission to plant','claim',
    'The Connecticut General Court authorized settlement about twelve miles north of Stamford and appointed a committee. Bolton prints May 12 and the Bedford church history gives May 19 Old Style. The point marks the village. The separate 1682 action established local officers. Bolton I, pp. 17–19.',westchesterCortlandt+55,[1311,5908]);
  h('1681-12','1682-05-21','Hopp Ground • first inhabited lots','english',
    'The proprietors required construction on three-acre house lots and maintained common fields. Town records identify residents by December. The outline approximates the lots around the common at the head of the Stamford road. The larger pasture, meadow and timber purchases had different limits. Bolton I, p. 18.',westchesterCortlandt+56,bedfordVillage);
  h('1681-12',null,'Hopp Ground • William Sturdevant allotment','claim',
    'The proprietors allotted William Sturdevant three acres for a house, six in the east field and three of meadow, requiring payment and maintenance of twenty rods of common fence. The village point represents the unidentified home lot. Bolton I, p. 18, quoting the December vote.',westchesterCortlandt+56,[1311,5908]);
  h('1682-05-21','1697-01-29','Bedford • Connecticut plantation and local government','english',
    'Connecticut named Bedford, recognized the plantation and empowered Abraham Ambler to issue warrants and swear officers. The 1683–84 intercolonial agreement left provincial jurisdiction disputed. Bedford elected assessors, surveyors and fence viewers in 1690. The outline retains the occupied village. The surrounding purchases had separate histories. Bolton I, pp. 19–21, May 11 Old Style.',westchesterCortlandt+57,bedfordVillage);
  h('1683-05-12',null,'Koamong / Cohomong • southwest addition','claim',
    'Katoonah, his son Papiag, Tadaquid, Queranoy and Chickhoag conveyed marked upland and meadow southwest of Hopp Ground to the Bedford proprietors. The point marks the direction from the village. The marked perimeter is unknown. Bedford Records p. 115, entered in 1702, deed dated May 2, 1683 Old Style.',westchesterCortlandt+57,[1296,5923]);
  h('1688-01',null,'Bedford • four-acre additions to dividends','claim',
    'Eighteen town meeting participants voted four acres apiece to supplement their prior dividends. A common village point marks the recipients’ meeting place. Their separate allotments cannot be located from the vote. Bolton I, p. 21, January 1687/88 Old Style.',westchesterCortlandt+59,[1311,5908]);
  h('1692-06-04',null,'Bedford • Simpkins purchase','claim',
    'The regional chronology records an additional acquisition on the northwest side of Hopp Ground, labeled Simpkins. The point places that direction from the village. Named sellers, the individual purchaser and the surveyed limits need the underlying deed. Katonah Connect, September–October 2022, p. 29, May 25 Old Style.',bedfordPurchases,[1295,5891]);
  h('1693',null,'Bedford • Aspiung swamp allotment','claim',
    'Bedford assigned the round swamp south of Aspiung to David Clason for his four-acre share. Its identification among the local wetlands remains uncertain. Bolton I, p. 21.',westchesterCortlandt+59);
  h('1697-01-29','1697-05-31','Bedford • Connecticut protection renewed','english',
    'Bedford and Rye sought and received Connecticut protection on January 19 Old Style. New York protested and asserted its competing authority. The same settled village appears throughout the dispute.',bedfordRelease,bedfordVillage);
  h('1697-05-31','1700-10-21','Bedford • Connecticut township patent','english',
    'Robert Treat confirmed a six-mile square of about 23,000 acres to John Miller, Daniel Simkins, Zachariah Roberts, Cornelius Seely, Jeremiah Andrews, John Westcoate, John Miller Jr., John Holmes and fellow proprietors. Prior rights were protected. Only the village is plotted. Stamford formed the southern limit and the other three sides lack registered corners. Connecticut Deeds II, pp. 254–255, May 21 Old Style.',westchesterCortlandt+62,bedfordVillage);
  h('1699-11',null,'Bedford • John Copp land allowance','claim',
    'The town gave surveyor John Copp a home lot, twenty acres of outland, sixteen of plowland and four of meadow, with temporary use of additional town lands. The point locates the village where Copp served as town officer. His separate parcels remain unlocated. Bolton I, p. 27.',westchesterCortlandt+65,[1311,5908]);
  h('1700-09-17',null,'West / New Purchase • Bedford proprietors','claim',
    'The proprietors obtained land west of Hopp Ground. John Copp’s subsequent layout used two ten-rod roads between Broad Brook and Kisco Brook, with 36 fifty-acre lots. Jacobus Van Cortlandt held eight shares. The point locates the western corridor toward Mount Kisco. Copp’s accompanying map was already missing when the history appeared. Bolton I, pp. 27–28, September 6 Old Style.',westchesterCortlandt+65,[1163,5885]);
  h('1700',null,'Bedford • Cross’s Vineyard','claim',
    'The regional chronology lists this additional acquisition near Bedford Hills in the same year as the West Purchase. The locality point cannot establish its boundaries or the identity of the signatories. Katonah Connect, September–October 2022, p. 29.',bedfordPurchases,[1134,5810]);
  h('1700-10-21',null,'Bedford • provincial transfer to New York','english',
    'Following the Crown’s approval of the intercolonial settlement, Connecticut released Bedford and Rye from allegiance on October 10 Old Style. The outline retains the settled Bedford home lots. No new purchase or determination of private title accompanied the transfer.',bedfordRelease,bedfordVillage);
  h('1696-10-29',null,'North Castle • Heathcote purchase','claim',
    'Pathunck, Wampus, Cohawney and five other proprietors conveyed interests to Caleb Heathcote for £100. The calls name the Croton to the north, the Byram and Bedford to the east, Harrison and associates to the south and Philipse to the west. The point marks the inland district. The overlapping lines and prior claims prevent a secure perimeter. Scharf I, Great Patents, October 19 Old Style.',
    'https://ldsgenealogy.com/NY/books/History-of-Westchester-county-New-York-including-Morrisania-Kings-Bridge-and-West-Farms-which-have-been-annexed-to-New-York-City-Vol-I-part-217.htm',[1088,6043]);
  // The De Lancey plate (PDF page 99) distinguishes the two peninsulas,
  // the Lent and Krankhyte holdings, and the west-bank island and meadow.
  const navish = [[658,5937],[672,5949],[675,5959],[665,5962],[672,5971],
    [657,5983],[637,6003],[634,5997],[637,5985],[630,5976],[630,5957],
    [640,5962],[650,5955],[659,5944]];
  const meanagh = [[463,5738],[479,5718],[497,5706],[511,5704],[507,5721],
    [497,5745],[488,5749],[484,5762],[469,5773],[461,5761],[459,5749]];
  const sachus = [[550,5658],[571,5656],[577,5658],[585,5654],[601,5653],
    [615,5655],[631,5653],[613,5683],[592,5684],[571,5686],[558,5697],
    [533,5701],[523,5692],[517,5689],[524,5683],[538,5674],[547,5667]];
  // DEC graticule, west side of the Highlands. Omit the tidal marsh,
  // modern rail causeway and the adjoining headland now called Round Island.
  const wanakawaghkin = [[421,5597],[425,5596],[426,5592],[429,5590],
    [432,5592],[433,5596],[436,5597],[441,5603],[444,5605],[445,5612],
    [448,5615],[440,5617],[437,5619],[432,5613],[427,5607]];
  h('1677-11-26',null,'Highlands • Van Cortlandt purchase license','claim',
    'Governor Andros authorized Stephanus Van Cortlandt to negotiate purchases with Indigenous proprietors on the east bank, with payment in public. The license created no fixed estate. The point locates the first east-bank purchase at Meanagh six years later. De Lancey, pp. 118–119, November 16 Old Style.',manorCharter+104,[475,5743]);
  h('1682-06-13',null,'Navish and Senasqua • Croton Point purchase','deed-extent',
    'Ackemak and nineteen other proprietors conveyed the neck called Navish and the Senasqua meadow to Cornelius van Bursum (Van Burgum). The Hudson and half a creek bounded the tract. The outline follows the peninsula, later Teller’s or Sarah’s Point. The marked trees at the neck and marsh edge remain uncertain. A Kitchawank settlement occupied the high ground here. Westchester County Records A, p. 182, June 3 Old Style.',westchesterCortlandt+123,navish);
  h('1683-07-23',null,'Sakaghkemeck deed • Salisbury Island and the west Highlands','claim',
    'Sakaghkemeck, sachem of Haverstraw, and the other signing proprietors conveyed a west-bank Highlands tract to Stephanus Van Cortlandt on July 13 Old Style. The outline follows the main upland of Wanakawaghkin (Salisbury or Iona Island) on the DEC graticule. The larger deed includes adjoining meadow and hills between Sankapogh (Snake Hole Creek) and Assinipink (Hessian Lake outlet). Their limits remain uncertain. The 1697 charter includes the tract. Smithsonian NMAI.AC.378.',
    'https://sirismm.si.edu/EADpdfs/NMAI.AC.378.pdf#page=5',wanakawaghkin);
  h('1683-09-03',null,'Meanagh and Appamaghpogh • Verplanck’s Point deed','deed-extent',
    'Pewemine, Oskewans, Turham, Quweragwhintin, Siecham, Isighers and Prackises conveyed interests to Stephanus Van Cortlandt for £12 in wampum and other goods. The ring places the projecting part of Meanagh (Meahagh), using the Hudson shore and the approximate neck on the manor plate. The inland Appamaghpogh reach between Tammoesis and Kewightahagh remains unresolved. NYSL Deed Book G, pp. 26–27, August 24 Old Style.',manorCharter+104,meanagh);
  h('1685-03-16',null,'Wenebees • Dongan purchase license','claim',
    'Dongan licensed the De Kay, Abramsen and Harche associates to purchase land north of Van Cortlandt opposite Dunderberg. The point places the subsequent Sachus tract. The patent recites March 6, 1684/85 Old Style. Westchester County Records A, fol. 189.',westchesterCortlandt+126,[564,5679]);
  h('1685-05-01',null,'Sachus / Sackhoes • conveyance to the Ryck partners','deed-extent',
    'Sirham of Sachus and fellow proprietors conveyed the land to the De Kay, Abramsen and Harche group. The outline uses the Hudson reach between McGregory and Dickey brooks. The interior follows the general shape on the later manor map. The marsh and R-marked trees remain unlocated. County histories also refer to a prior Wenebees transaction. The December patent recites the April 21 Old Style deed. Bolton I, pp. 87–90.',westchesterCortlandt+126,sachus);
  h('1685',null,'Wishqua • Jacobus De Kay tract','claim',
    'Sirham and fellow signatories conveyed the west side of John Peake’s Creek to a smaller creek and fall for 400 guilders in seawant. This separate 300-acre holding passed to John Krankhyte. The point locates the north shore of Peekskill Bay. Bolton gives June 25 and the later county history gives April 25. The year is secure. Bolton I, p. 89.',westchesterCortlandt+127,[514,5627]);
  const kitchawanReach = [[486,5769],[501,5807],[520,5815],[554,5821],
    [555,5824],[588,5855],[610,5879],[635,5895],[655,5912],[664,5927]];
  h('1685-08',null,'Ketchtawong / Kitchawan • Dongan purchase','deed-extent',
    'Emigent, Askewans, Penarand and Tagehkint conveyed rights to Thomas Dongan from the Croton north to Van Cortlandt’s prior tract and east to Keakates pond, returning via its outlet and the Croton. The line shows the general Hudson reach up to the Verplanck peninsula. The separately acquired Croton Point is omitted. The 1686 conveyance recites August without a day. De Lancey, p. 120.',manorCharter+105,null,{boundary:[kitchawanReach]});
  h('1686-01-02',null,'Ryck’s patent • Sachus confirmation','claim',
    'Thomas Dongan patented about 1,800 acres to Teunis De Kay, Richard and Jacob Abramsen, Sybout and Jacob Harche and Samuel De Kay, reserving ten bushels of wheat yearly. The outline follows the later map’s tract 6, between McGregory and Dickey brooks. The eastern limit is approximate. Cortlandt later held jurisdiction while title remained separate. Westchester County Records I, p. 145, December 23, 1685 Old Style.',westchesterCortlandt+128,sachus);
  h('1686','1687-04-30','Kitchawan • Dongan conveyance to John Knights','claim',
    'Dongan transferred the tract from the Croton to Van Cortlandt’s earlier land to John Knights. The recital names Keakates pond and the stream leading to the Croton. The point marks the estuary. Bolton prints March 20, 1686 without a dual year. Westchester County Records A, p. 121.',westchesterCortlandt+130,[680,5928]);
  h('1687-04-30',null,'Kitchawan • Knights reconveyance to Dongan','claim',
    'John Knight or Knights reconveyed the same Hudson and Croton tract to Thomas Dongan. It later passed to Stephanus Van Cortlandt. The point places the Croton reach. The full Keakates line remains open. De Lancey, p. 120, April 20 Old Style.',manorCharter+105,[680,5928]);
  h('1691','1695-07-23','John Peake’s Creek • MacGregorie grant','claim',
    'English provincial authorities granted Margaret MacGregorie and her son Hugh about 1,500 acres after Patrick MacGregorie’s death. The point marks Peekskill Hollow Creek by the bay. The parcel adjoined the separate 1,800-acre Ryck patent. The date follows the local history of Peekskill. Ruttenber also names the widow.',
    'https://www.johngtesta.com/Articles%20with%20Peekskill/hist_brochure.pdf#page=8',[551,5627]);
  h('1695-07-23',null,'Paquingtuk • MacGregor transfer to Van Cortlandt','claim',
    'Hew MacGregor conveyed land east of the De Kay holding from Pohotasack along John Peak’s Creek to Acquasimink, with two ponds. The point locates the creek near Peekskill Bay. De Lancey reports the original Van Wyck deed dated July 13, 1695 Old Style. Ruttenber gives 1696. De Lancey, p. 121.',manorCharter+106,[551,5627]);
  h('1697-06-27',null,'Cortlandt Manor patent','claim',
    'Governor Fletcher granted Stephanus Van Cortlandt a manor on June 17 Old Style. The east-bank calls run from the Philipsburg line south of Kightawank (Croton River) to a marked red cedar north of Anthony’s Nose and twenty miles east. Ryck and Wishqua retained separate titles. The lines show generalized Hudson reaches and the main Salisbury Island upland. The cedar, west-bank ridge between Sinkapogh and Assinipink, adjoining meadow and original provincial line remain uncertain. Land Patents VII, pp. 165–170, De Lancey, pp. 116–118.',
    manorCharter+101,null,
    {boundary: [
      [[660,5943],[664,5927],[656,5911],[635,5895],[610,5879],[588,5855],
        [560,5831],[555,5823],[520,5815],[501,5807],[496,5791],[499,5783],
        [469,5775],[462,5759],[465,5743],[473,5727],[491,5711],[522,5687],
        [543,5671],[553,5655],[550,5647],[533,5639],[505,5631],[491,5623],
        [480,5615],[464,5607],[457,5599],[450,5591],[441,5583],[434,5575]],
      [[412,5583],[412,5591],[411,5599],[412,5604],[410,5607],[413,5610],[415,5615]],
      [...wanakawaghkin,wanakawaghkin[0]],
    ]});
  h('1697-06-27',null,'Cortlandt • Croton trading place','english',
    'The manor charter covered an established trading site on the north bank of the Croton by the crossing. De Lancey describes improvements and mills during Stephanus Van Cortlandt’s tenure. The shape marks only the vicinity of the stone house and landing. Construction dates and the original yard limits are uncertain. Kitchawank people lived at nearby Navish. De Lancey, pp. 123–124, 127.',manorCharter+112,
    [[689,5941],[695,5939],[699,5942],[701,5947],[698,5950],[693,5949],[689,5946]]);
  h('1697-06-27',null,'Cortlandt • Ryck patent settlement','english',
    'The Lent family settled on their own patent. The Cortlandt grant placed the district under manor jurisdiction, leaving its private title intact. The red outline uses the later survey’s approximate brook-bounded tract 6. It describes the governed district, with no count or location implied for individual farms. De Lancey, pp. 121–123 and map. Bolton I, p. 91.',manorCharter+99,sachus);
  h('1699-08-18',null,'Kightawonck • further confirmation to Van Cortlandt','claim',
    'Sachima-Wicker and twenty-two other signatories confirmed interests within Cortlandt to Stephanus Van Cortlandt. The deed follows Kightawonck Creek to Kewigheck and Peppeneghek, then east to Connecticut and north to Mattageteos before returning west. The point marks the lower Croton. The stream and provincial calls differ from the 1697 charter. New York Indian Deeds I, p. 88, August 8 Old Style.',manorCharter+107,[700,5917]);
  h('1700-12-06',null,'Meanagh • separate devise to Johannes Van Cortlandt','claim',
    'Stephanus Van Cortlandt’s will singled out Verplanck’s Point for Johannes in addition to his share in the manor. The point is shown as a peninsula on the later partition plate. This outline reuses the western reach of the 1683 purchase. The will was written April 14 and Stephanus died November 25, 1700 Old Style. De Lancey, pp. 127, 130–131.',manorCharter+112,meanagh);
  h('1697-06-27',null,'Philipse Highland Patent','claim','Governor Fletcher patented the Highland tract to Adolph Philipse. The letters patent extended to Connecticut, beyond the marked tree in the earlier Indigenous deed. A further deed followed in 1702. Columbia, Philipse–Gouverneur papers, box 2, folder 61, certified copy. The grant of 17 June 1697 Old Style is distinct from Frederick Philipse’s Philipsburg Manor.',highlands);
  h('1697',null,'Beekman Patent','claim','Henry Beekman received a patent in the eastern Hudson Valley. The tract east of Rombout extended to the Connecticut line. A replacement patent followed on 25 June 1703 Old Style. The survey remains unregistered. Hasbrouck, History of Dutchess County, chapter IV.','https://flexpub.com/epubs/history/epub/chap_0001_split_000');
  h('1697-06-06',null,'Great Nine Partners Patent','claim','Governor Fletcher patented the Great or Lower Nine Partners tract to Caleb Heathcote, Augustus Graham, James Emott, Henry Filkins, David Jamison, Hendryck Ten Eyck, John Aaretson, William Creed and Jarvis Marshall. Its calls include Fish Creek on the Hudson, Harmensen’s land, a marked oak and the Connecticut line. Later subdivisions created the individual lots. Hasbrouck, History of Dutchess County, pp. 39–40, patent of 27 May 1697 Old Style.','https://flexpub.com/epubs/history/epub/chap_0001_split_000');
  window.authorityRecords.push(...records);
}

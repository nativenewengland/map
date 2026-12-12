// Master-artwork pixels at zoom 5. Shoreline envelopes are clipped by the land mask.
{
  const norwalk = [1535,6310], block = [4750,6180], rock = [4946,5528];
  const hall = 'https://upload.wikimedia.org/wikipedia/commons/2/24/The_Ancient_Historical_Records_of_Norwalk%2C_Connecticut-_With_a_Plan_of_the_Ancient_Settlement_..._%28IA_ancienthistoric00hallgoog%29.pdf';
  const evidence = 'https://ldsgenealogy.com/RI/Rhode-Island-land-evidences-vol-I-1648-1696-abstracts.htm';
  const islandDeeds = 'https://ldsgenealogy.com/RI/books/Rhode-Island-land-evidences-vol-I-1648-1696-abstracts-part-5.htm';
  const conanicutLocality = [5100,5300];
  const norwichLocality = [3800,5283];
  const norwichBook = 'https://www.ctgenweb.org/county/conewlondon/deeds/NorwichRecords.html';
  const townPatents = [
    ["1685-06-04", "Milford town confirmation patent", [2070,5925], "Connecticut confirmed Robert Treat, Richard Bryan, Samuel Eells, John Beard, George and Thomas Clark, Samuel Burwell and the rest of the Milford inhabitants in the township. Dated May 25 Old Style. Subsequent purchases prompted a replacement after 1700. The point locates Milford. Lambert, History of the Colony of New Haven, Milford chapter, town-patent passage.", "https://www.cga.ct.gov/hco/books/History_of_the_Colony_of_New_Haven.pdf"],
    ["1685-06-05", "Hartford confirmation patent to the proprietors", [2867,4650], "Connecticut confirmed John Talcott, Samuel Wyllys, John Allyn, Richard Lord, John Haynes, Thomas Richards, Cyprian Nichols, Joseph Wadsworth, Nathaniel Stanley, Stephen Hosmer and fellow proprietors in the lands within Hartford bounds. May 26 Old Style. The point locates Hartford. Love, Colonial History of Hartford, Proprietors chapter, quoting the issued patent.", "https://occgs.com/projects/rescue/compiled/Richard%20Porter%20Research/Connecticut_1.pdf"],
    ["1687-02-18", "Waterbury (Mattatuck) proprietors’ patent", [2279,5131], "Connecticut confirmed Thomas Judd, John Stanley, Robert Porter, Edmund Scott, Isaac Brunson, John Wilton and fellow proprietors in agreed shares of the township. The patent names Farmington and common lands as neighbors. It follows town naming in 1686. Feb. 8, 1686/87 Old Style. The point locates the town. Bronson, History of Waterbury, pp. 67–69, patent transcription.", "https://webbgenealogy.com/wc_src/sm10/s10_148a.pdf"],
    ["1686-02-27", "Wethersfield town confirmation patent", [2845,4840], "Connecticut Governor and Secretary confirmed Wethersfield’s proprietors in the enlarged township, including the five-mile addition east of the river. Welles prints the instrument date as February 17, 1685 Old Style. The point locates Wethersfield. Welles, Newington Centennial, discussion of township bounds.", "https://upload.wikimedia.org/wikipedia/commons/8/81/Centennial_celebration_-_historical_address_by_Roger_Welles%2C_Esq._and_poem_by_Miss_Mary_K._Atwood%2C_delivered_in_the_Congregational_Church%2C_Newington%2C_Conn.%2C_July_4%2C_1876_%28IA_centennialcelebr00well%29.pdf"],
    ["1685", "Windsor proprietors’ confirmation patent", [2914,4465], "Connecticut Governor and Company confirmed Captain Benjamin Newberry and the other Windsor proprietors in the land they claimed through purchases and earlier grants. The point locates Windsor on the Connecticut. The later Massachusetts line survey affected its northern limit. Stiles, History and Genealogies of Ancient Windsor I, text of the patent after the town vote of June 23, 1685.", "https://ldsgenealogy.com/CT/books/The-history-and-genealogies-of-ancient-Windsor-Connecticut-Vol-I-part-29.htm"],
  ];
  for (const [from,name,point,detail,url] of townPatents) {
    window.authorityRecords.push({region:'Connecticut and the Sound',from,until:null,status:'claim',name,point,detail,url});
  }
  const derby = [2073,5682];
  const seymour = 'https://upload.wikimedia.org/wikipedia/commons/b/b7/Vital_statistics_of_Seymour,_Conn._(IA_cu31924092204076).pdf#page=';
  const transactions = [
    // Derby-area points locate the river district. Individual parcels cannot be traced at this scale.
    ['1671-04-15','Ebenezer Johnson’s conditional grant at Devil’s Jump',derby,'The Paugassett proprietors allotted Johnson land between the Great River to the west, Devil’s Jump to the south and common land north and east. He had two years to build, fence and occupy it or it reverted. He also owed a road between his fence and the hill. April 5 Old Style. Derby meeting, Seymour and Vicinity, p. 6.',seymour+'12'],
    ['1685-06-27','Scucurra tract to the Milford agents',derby,'Conquepotana and Ahuntaway conveyed land for themselves and fellow Paugussett to Robert Treat, Samuel Eells, Benjamin Fenn, Thomas Clark and Sylvanus Baldwin. They retained hunting rights. The New Haven–Derby path and Bladen’s Brook bounded the strip south and north. Milford’s lines with New Haven and Derby formed its sides. Width was one mile and 120 rods. June 17 Old Style. Seymour and Vicinity, p. 6, quoting Lambert.',seymour+'12'],
    ['1692-04-11','Long Plain on the Rimmon road to David Wooster',derby,'Huntawah and Conchupatany of Paguasuck conveyed a tract beside the road to Rimmon. The Naugatuck bordered it south and east, and a rock formation bounded it north and west. April 1 Old Style. Seymour and Vicinity, p. 6.',seymour+'12'],
    ['1693-08-25','Acesquantook and Rockhouse Hill to the Tomlinsons and associates',derby,'Eleven Weeseantook proprietors including Mawquash and Cockapatouch acted with their sagamores’ consent. William Tomlinson Sr. and Jr., Hannah Tomlinson, James Hard, Jonathan Lum and Timothy Wooster paid £20. Four Mile and Five Mile brooks formed the southern and northern bounds, the Woodbury road the east and the Housatonic the west. The road’s 1693 course remains unresolved. August 15 Old Style. Seymour and Vicinity, p. 7.',seymour+'13'],
    ['1700-03-11','Two Bit Purchase between Bladen’s and Lebanon brooks',derby,'Conquepotana, Ahantaway and seven fellow signers conveyed a strip one mile and 120 rods wide to Robert Treat, Thomas Clark, Samuel Buckingham, Sylvanus Baldwin and George Clark for Milford. The brooks marked the south and north ends, New Haven land the east and the Derby–Milford line the west. Recorded February 29, 1700 in the Julian calendar. Milford Records XI, reproduced in Seymour and Vicinity, p. 6.',seymour+'12'],
    ['1700-04-27','Little River tract to Ebenezer Johnson and Samuel Riggs',derby,'Cockupatain and Runsaway of Derby conveyed this tract for £4 10s. Little River lay to the south. Calls on other sides named David Wooster, the grantees, the Naugatuck and an earlier Indigenous purchase whose name is missing from the published extract. April 16 Old Style. Seymour and Vicinity, p. 7.',seymour+'13'],
    ['1700-04-27','Chestnut Tree Hill meadow and upland to Johnson and Riggs',derby,'Cockupatain and Huntaway of Derby separately conveyed about twenty acres of meadow and upland above Chestnut Tree Hill to Ebenezer Johnson and Samuel Riggs. The extract supplies no perimeter. April 16 Old Style. Seymour and Vicinity, p. 7.',seymour+'13'],
    ['1659-07-28','Caskottape and Wequaquaniutt’s Conanicut and Dutch Island deed',conanicutLocality,'Caskottape and Wequaquaniutt conveyed interests in Qinoniquocke and Aquidnesicke to Randall Holden, William Coddington, Benedict Arnold and William Brenton for £155 in peage. Quisaquance signed a separate deed a week later. The point identifies Conanicut. English civil date July 18, 1659. Rhode Island Land Evidences I, printed p. 68.',islandDeeds],
    ['1684-10-16','Rockwell house lot and Shetucket east-bank parcels',norwichLocality,'Nathaniel and Sarah Parke transferred to Nathaniel Leffingwell the former Rockwell house lot, a four-acre meadow, fifteen-acre upland, six acres near the river mouth and the unmeasured town grant to Parke, all east of the Shetucket. The house and orchard occupied about five acres. The point locates Norwich. English civil date October 6, 1684. Norwich deed book 2A, p. 431, entered June 11, 1696 by Richard Bushnell.',norwichBook],
    ['1688-09-12','Potapaug parcels of the Griswold children',norwichLocality,'Thomas Adgate and John Post, administrators for the children of Francis Griswold, conveyed four Potapaug upland and meadow parcels totaling about 150 acres to James Alline of Martha’s Vineyard. The point locates the Norwich recording district. English civil date September 2, 1688. Norwich deed book 2A, p. 22.',norwichBook],
    ['1688-09-14','Tracy’s eight-acre lot on the Norwich highway',norwichLocality,'Daniel Tracy conveyed eight acres southeast of the highway on the eastern side of Norwich to Israel Lothrop. The abstract does not trace the circuit. English civil date September 4, 1688. Norwich deed book 2A, pp. 38–39.',norwichBook],
    ['1692-03-26','Howard inheritance above and below Cross’s hill',norwichLocality,'Joseph and Sarah Geers conveyed to Nathaniel Rudd the two parcels Sarah had inherited from Thomas Howard. One contained 49 acres on the hill above Peter Cross and the other six acres below. English civil date March 16, 1691/92. Norwich deed book 2A, p. 93.',norwichBook],
    ['1693-01-19','Tracy estate division at Wequanuck and the mill dam',norwichLocality,'Administrator John Tracy assigned Daniel, Samuel and Solomon their shares. Named tracts include the home lot, little plain, little fort, Wequanuck, great pasture, upper mill swamp, Potapauge and a parcel by an Indigenous burial place. The common rights followed the respective parcels. English civil date January 9, 1692/93. Norwich deed book 2A, p. 91.',norwichBook],
    ['1694-09-20','Waterman’s Quinebaug and Shetucket exchange',norwichLocality,'Thomas Waterman conveyed 93 acres near Pabaqomsque west of the Quinebaug and seven acres by the sawmill east of the Shetucket to Jonathan Tracy in exchange for the sixteenth Pond Town lot in Windham. The point locates the Norwich recording district. English civil date September 10, 1694. Norwich deed book 2A, p. 176.',norwichBook],
    ['1698-04-10','Sluman’s fifty-acre Shetucket tract',norwichLocality,'Solomon Tracy conveyed to Samuel Bliss the fifty-acre former Thomas Sluman estate parcel at Shoutuckitt adjoining Bliss’s land. The deed explains the family dower payments. The point locates Norwich. English civil date March 31, 1698. Norwich deed book 2A, p. 63.',norwichBook],
    ['1665-01-29','Knight and Hall tract adjoining Pettaquamscutt',rock,'Cogamaquoant conveyed an estimated two miles square to Richard Knight and Henry Hall. The circuit named Qumatumpick, Chippachuat, Quowachauck and Winatompick. The deed required removal of Indigenous inhabitants before March and barred future Indigenous residence and planting. The point marks the adjoining purchase district. English civil date January 19, 1664/65. Rhode Island Land Evidences I, manuscript p. 3.',evidence],
    ['1658-07-16','Manchester’s one-three-hundredth shares in Conanicut and Dutch Island',conanicutLocality,'Thomas Manchester conveyed Richard Sisson a 1/300 interest in each island. No particular parcel was set apart. The point marks Conanicut. English civil date July 6, 1658. Rhode Island Land Evidences I, manuscript p. 91.',islandDeeds],
    ['1658-07-16','Hall’s one-three-hundredth shares in Conanicut and Dutch Island',conanicutLocality,'William Hall conveyed Richard Sisson his 1/300 interest in each island. This was a separate deed signed the same day as Manchester’s sale. The point marks Conanicut. English civil date July 6, 1658. Rhode Island Land Evidences I, manuscript p. 92.',islandDeeds],
    ['1659-08-04','Quisaquance’s two-island conveyance at Warwick',conanicutLocality,'Quisaquance conveyed interests in Quononoqutt and Aquednessett to William Brenton, William Coddington, Benedict Arnold, Richard Smith Sr. and Caleb Carr for £60. The point locates Conanicut, one of the two islands named. The purchase chain also includes Cachanaquoant’s 1657 and 1658 writings. English civil date July 25, 1659. Rhode Island Land Evidences I, manuscript p. 87.',islandDeeds],
    ['1660-10-04','Sisson’s island shares assigned to Peleg Sanford',conanicutLocality,'Richard Sisson sold Peleg Sanford his own share in Conanicut and Dutch Island plus the separate 1/300 interests acquired from Hall and Manchester. The deed gives no individual lot boundaries. The point locates Conanicut. English civil date September 24, 1660. Rhode Island Land Evidences I, manuscript p. 91.',islandDeeds],
    ['1661-02-03','Towasibbam’s confirmation of the Conanicut purchase',conanicutLocality,'Towasibbam, a Conanicut sachem, approved possession under the purchases by Brenton, Coddington, Arnold and associates after receiving £5 from Brenton and Arnold. This ratification names both Conanicut and Dutch Island. The point locates Conanicut. English civil date January 24, 1660/61. Rhode Island Land Evidences I, manuscript p. 88.',islandDeeds],
    ['1668-03-25','Mumford’s thousand-acre Pettaquamscutt tract',rock,'Thomas and Sarah Mumford conveyed Peleg Sanford one thousand acres of upland and meadow in the purchase for £25. The abstract gives the purchase district without individual survey lines. English civil date March 15, 1667/68. Rhode Island Land Evidences I, manuscript p. 92, printed p. 72.',islandDeeds],
    ['1670-04-04','Brenton’s three-rod Newport waterfront gift',[5210,5410],'William Brenton gave his son-in-law Peleg Sanford a three-rod frontage on Strand Street by John Cranston’s land, projecting into Newport harbor only as far as Brenton’s rights reached. The point locates the town. English civil date March 25, 1670. Rhode Island Land Evidences I, manuscript p. 94.',islandDeeds],
    ['1645-02-15','Nicholas Easton • remaining Newport town land',[5210,5410],'Newport’s old freemen agreed that Easton could have the remaining parcel, estimated at no more than sixty acres, for two shillings per acre. The same town record recites his earlier farm and cow-pasture rights. The point locates Newport. English civil date February 5, 1644/45. Rhode Island Land Evidences I, manuscript p. 12, printed pp. 15–16.',evidence],
    ['1662-12-15','Easton farm and Sachuest allotments • Newport town return',[5210,5410],'Town clerk Joseph Terry recorded Easton’s land account as 369 acres with 20 allowed for the mill. The farm bounds followed the mill pond, marked trees at Stony River, the falls, hillside and shore. The separate parcels include pasture near Aquidneck Point and ground at Sachuest. The point locates Newport. English civil date December 5, 1662. Rhode Island Land Evidences I, manuscript p. 12, printed pp. 15–16.',evidence],
    ['1666-04-26','Tristram Dodge’s Block Island tract • George, Dering and Williams',block,'Dodge conveyed the thirty-acre tract he had acquired from Thomas Terry, with its housing and goods, to Peter George, Samuel Dering and John Williams. The abstract identifies the island and predecessor. English civil date April 16, 1666. Rhode Island Land Evidences I, manuscript p. 11, printed p. 15.',evidence],
    ['1668-11-25','Peter George’s assignment of the Dodge tract',block,'George assigned his interest in the preceding thirty-acre Block Island conveyance to John Williams. Dering and Williams were the other original purchasers. English civil date November 15, 1668. Rhode Island Land Evidences I, manuscript p. 12, printed p. 15.',evidence],
    ['1671-12-04','George Brownell’s third share at Pettaquamscutt',rock,'Robert Hassard sold Brownell an undivided third of 310 acres, comprising the 250 acres from John Sanford and 60 adjoining acres from the seven proprietors. The point identifies the purchase district. English civil date November 24, 1671. The June 1698 acknowledgment is later. Rhode Island Land Evidences I, manuscript pp. 9–10, printed pp. 13–14.',evidence],
    ['1671-12-04','Gideon Freeborne’s two thirds at Pettaquamscutt',rock,'Hassard conveyed the remaining two undivided thirds of the same 310-acre tract to Freeborne in a separate deed. It expressly recognizes Brownell’s third. The point marks the purchase district. English civil date November 24, 1671. Rhode Island Land Evidences I, manuscript p. 10, printed p. 14.',evidence],
    ['1640-04-30','Sacunyte Napucke, Meanworth and Asumsowis • Patrick purchase',norwalk,'Mahackem, Naramake and fellow signatories conveyed interests to Daniel Patrick west of the Norwalk River, extending to Noewanton, with two adjoining islands and a day’s journey inland. The point locates the river district. English civil date April 20, 1640. Hall, Ancient Historical Records of Norwalk, pp. 31–32.',hall],
    ['1641-03-08','Norwalk–Soakatuck east-bank deed to Roger Ludlow',norwalk,'Mahachemo and other signers conveyed interests between the middle of the Norwalk and Saugatuck rivers, from the sea a day’s walk inland. The grantee was Roger Ludlow of Fairfield. The walking-distance call leaves the inland limit uncertain. English civil date February 26, 1640/41. Hall pp. 30–31.',hall],
    ['1650-06-29','Norwalk planting articles with Nathaniel Eli and Richard Olmsted',norwalk,'Roger Ludlow agreed to surrender his Norwalk purchase to Eli and Olmsted for the prospective planters upon repayment and provision of a lot for his sons. The articles required work toward settlement. The point marks Norwalk. English civil date June 19, 1650. Hall pp. 32–33.',hall],
    ['1650-07-11','West Norwalk deed confirmed to Stephen Goodier',norwalk,'Annanupp, also called Parrott, acted on instructions from Aashowshack and Chachoamer. He acknowledged two coats and four fathoms of wampum still owing on Patrick’s purchase and confirmed it to Goodier. The point locates the district described in the earlier deed. English civil date July 1, 1650. Hall pp. 33–34.',hall],
    ['1652-02-25','Runckinheage or Rooaton • westward deed to the Norwalk planters',norwalk,'Runckinheage, Piamikin, Cockenoe of Long Island and fellow signatories granted interests to Richard Webb and associates. The deed names the Patrick purchase to the east, Pampaskeshanke Brook and marked trees west, the sea south and Moehakes country north. The inland limit followed the grantors’ rights. English civil date February 15, 1651/52. Hall pp. 35–37.',hall],
    ['1654-04-23','Ludlow’s assignment to the Norwalk inhabitants',norwalk,'Ludlow acknowledged satisfaction and assigned his Norwalk purchase to Nathaniel Eli and the other inhabitants under their earlier planting articles. The point locates the plantation. English civil date April 13, 1654. Hall pp. 34–35.',hall],
    ['1671-10-02','Robert Hassard’s Saugatucket and adjoining parcels',rock,'The seven Pettaquamscutt proprietors conveyed 500 acres on the Saugatucket River and a separate 60 acres beside land Hassard had bought of John Sanford. Roads and Sherman lands bounded the larger parcel. The sellers reserved seven eighths of any minerals. The point marks the purchase district. English civil date September 22, 1671. Rhode Island Land Evidences I, manuscript p. 9, printed pp. 12–13.',evidence],
    ['1671-10-21','Rathbone’s Mill River allotment on Block Island',block,'John Williams, acting through John Greene for the Alcock estate, laid out 60 acres for John Rathbone to make up a deficiency in his joint lot with Edward Vose. The land lay east of Mill River, against Dering’s land on the south and the sea on the east. The October 18 endorsement calls the shortage 60 or 65 acres. The point locates Block Island. English civil date October 11, 1671. Rhode Island Land Evidences I, printed pp. 11–12.',evidence],
    ['1671-10-28','Samuel Dering’s release of the Rathbone allotment',block,'Samuel Dering released his interest in Rathbone’s replacement ground to the heirs of John Alcock and the Block Island company. The endorsement calls it recompense for 65 missing acres. The point locates the island. English civil date October 18, 1671. Rhode Island Land Evidences I, printed pp. 11–12.',evidence],
    ['1669-04-11','Block Island lease to the Dodge family',block,'Samuel Dering leased his Block Island land to Tristram Dodge Sr., Tristram Dodge Jr. and William Dodge. The 1671 sale to James Sands recites the April 1, 1669 English civil lease and expressly preserves its remaining term. The point marks the island. Rhode Island Land Evidences I, manuscript p. 8, printed p. 12.',evidence],
    ['1671-11-21','Dering’s leased Block Island tract to James Sands',block,'Mary Dering conveyed to James Sands the Block Island tract Samuel Dering had acquired from John Alcock. She reserved the existing Dodge lease through its term. The point identifies the island. English civil date November 11, 1671. Rhode Island Land Evidences I, manuscript p. 8, printed p. 12.',evidence]
  ];
  for (const [from,name,point,detail,url] of transactions) {
    const region = point === norwalk || point === norwichLocality || point === derby ? 'Connecticut and the Sound' : 'Rhode Island and Narragansett Bay';
    window.authorityRecords.push({region,from,until:null,status:'claim',name,point,detail,url});
  }
}
{
  const ct = 'Connecticut and the Sound';
  const ri = 'Rhode Island and Narragansett Bay';
  const ply = 'Plymouth and Wampanoag country';
  const pequot = 'https://www.mptn-nsn.gov/history/';
  const war = 'https://pequotwar.org/about/';
  const hartford = 'https://pequotwar.org/wp-content/uploads/2014/11/Grade-8-Treaty-of-Hartford-Guiding-Questions-Avery.pdf';
  const mohegan = 'https://www.mohegan.nsn.us/about/our-tribal-history/historical-figures/sachem-uncas';
  const colony = 'https://www.cga.ct.gov/asp/content/constitutions/HistoricDates.htm';
  const towns = 'https://portal.ct.gov/SOTS/Register-Manual/Section-VII/Connecticut-Towns-in-the-Order-of-their-Establishment';
  const hope = 'https://nc-chap.org/resources/colonialFortifications_jacobs.pdf';
  const ctcourt = 'https://www.cga.ct.gov/hco/books/The_Judicial_and_Civil_History_of_CT.pdf';
  const quinnipiac = 'https://peabody.yale.edu/sites/default/files/documents/public-education/08%20indigenous%2003%20indigenous%20atlantic.pdf';
  const pahquioque = 'https://www.bia.gov/sites/default/files/dup/assets/as-ia/ofa/petition/079_schagh_CT/079_fd.pdf';
  const narragansett = 'https://narragansettindiannation.org/history/early/';
  const riSurvey = 'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/survey_pdfs/narragansett.pdf';
  const charter = 'https://www.sos.ri.gov/divisions/civics-and-education/for-educators/themed-collections/rhode-island-charter';
  const riCourt = 'https://www.courts.ri.gov/Courts/SupremeCourt/Documents/AboutTheSupremeCourt.pdf';
  const kingPhilip = 'https://www.nps.gov/rowi/learn/historyculture/kingphilip.htm';
  const wampanoag = 'https://wampanoagtribe-nsn.gov/wampanoag-history';
  const localLeaders = 'https://plimoth.org/yath/unit-1/map-of-wampanoag-country-in-the-1600s';
  const plyArchaeology = 'https://plimoth.org/uploaded/uploads/history-in-a-new-light.pdf';
  const mashpee = 'https://mashpeewampanoagtribe-nsn.gov/timeline';
  const nantucket = 'https://nha.org/wp-content/uploads/PUB-Other-Islanders-1aWamp1o2.pdf';
  const islandCourt = 'https://mvmuseum.org/wp-content/uploads/2020/03/1991-C-Aug.pdf';
  const dartmouth = 'https://dartmouthhas.org/wp-content/uploads/history-_dartmouth_ma_libraries.pdf';
  const bristol = 'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/national_pdfs/bristol/bris_metacom-avenue_mount-hope-farm_gov-bradford-house.pdf';
  const lowerCape = 'https://irma.nps.gov/DataStore/FileSource/Get/2245755?filename=Historic_Resource_Study-2.pdf';
  const sakonnet = 'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/survey_pdfs/little_compton.pdf';
  const province = 'https://www.colonialsociety.org/node/350';
  const records = window.authorityRecords;
  function add(region, from, until, status, name, geometry, detail, url, options) {
    const record = {region, from, until, status, name, detail, url};
    if (options) Object.assign(record, options);
    if (geometry) record[Array.isArray(geometry[0]) ? 'ring' : 'point'] = geometry;
    records.push(record);
  }

  // Land common to both published descriptions. The Thames, Pawcatuck and Sound
  // are registered on the artwork. The northern reach between the rivers is schematic.
  const pequotCore = [[3863,5390],[3970,5280],[4090,5250],[4220,5350],
    [4254,5450],[4280,5560],[4281,5624],[4278,5700],[4296,5788],[4252,5834],
    [4140,5880],[3930,5900],[3846,5870],[3844,5800],[3830,5738],[3833,5660],
    [3836,5571],[3877,5500],[3865,5430]];
  const sowams = [[5097,4634],[5188,4609],[5279,4760],[5348,4865],[5325,5023],
    [5234,5070],[5120,5032],[5074,4920],[5097,4786]];
  const noepe = [[5990,5730],[6125,5698],[6250,5570],[6350,5450],[6460,5410],
    [6540,5435],[6800,5510],[6780,5810],[6220,5830],[6190,5890],[6010,5840]];
  const nantucketIsland = [[7100,5887],[7140,5830],[7400,5590],[7450,5600],
    [7500,5600],[7630,5810],[7650,6010],[7200,6020],[7090,5920]];
  // The founding footprint is the Common House vicinity at the harbor end
  // of Leyden Street. The larger reconstruction extends uphill toward Burial Hill.
  const plymouthFounding = [[6327,4352],[6329,4351],[6331,4352],[6330,4354],[6328,4354]];
  const plymouthCore = [[6321,4353],[6327,4349],[6332,4350],[6331,4355],[6324,4357]];
  // The New Haven Museum's reconstruction identifies the half-mile town plot;
  // the artwork preserves the harbor but omits West Creek and the street grid.
  const nineSquares = [[2376,5848],[2392,5841],[2399,5857],[2383,5864]];
  // Levermore reconstructs the administered upland as a two-mile square around
  // the half-mile town plot. Its outer corners are approximate on this sheet.
  const newHavenUpland = nineSquares.map(([x,y]) =>
    [Math.round(2387.5 + 4 * (x - 2387.5)), Math.round(5852.5 + 4 * (y - 5852.5))]);
  // The early Providence lots extended east from Towne Street for 1,600–3,000 ft.
  // Fit the inhabited strip between the western river and the Seekonk tidal arm.
  const towneStreet = [[5034,4645],[5049,4644],[5057,4673],[5055,4680],
    [5046,4681],[5039,4669],[5036,4658]];
  const dartmouthBounds = [[5570,4900],[5680,4846],[5940,4810],[6010,4860],
    [6070,5310],[5750,5490],[5520,5420],[5510,5170]];

  add(ct,'1500','1600','unresolved','Sound and river communities before sustained written records',null,
    'Pequot tribal history places an ancestral homeland between the Niantic and Pawcatuck rivers. The evidence does not identify sixteenth-century divisions among villages or the political reach of any one sachem along the Sound or up the valleys.',pequot);
  add(ct,'1600',null,'unresolved','River-valley and Sound boundaries between documented places',null,
    'River villages, colonial town centers and later deeds identify particular local authorities. The Housatonic and Naugatuck transactions involve multiple signers. They leave much of the interior division between Potatuck, Paugussett and neighboring communities open.',pahquioque);
  add(ct,'1600','1636-09','indigenous','Pequot communities between the Thames and Pawcatuck',pequotCore,
    'Early seventeenth-century village country. The museum identifies the Thames, Pawcatuck and Sound as its core. Tribal history reaches west to the Niantic, and some accounts extend east to Weekapaug. The northern edge approximates the inland village zone. The wider tributary network had different limits.',war);
  add(ct,'1620','1636-09','indigenous','Pequot tributary relationships on the Sound',null,
    'Wampum and fur trade, marriage, negotiation and coercion linked otherwise distinct communities. The museum dates expansion to the 1620s and describes dozens of tributaries by 1635. Surviving accounts support no common perimeter for the network.',war);
  add(ct,'1636-09','1637-06-05','contested','Pequot village country during the Pequot War',pequotCore,
    'Colonial raids and the siege at Saybrook disrupted movement. Sassacus and other Pequot leaders still held fortified villages at Mistick and Weinshauks. The core follows the estuaries. Military access changed week by week.',war);
  add(ct,'1636','1683','indigenous','Mohegan sachem Uncas at Shantok',[3824,5483],
    'Mohegan tribal history locates the seat of Uncas at Shantok, on the west side of the Thames, and describes his break with Sassacus and alliance with the English. The point marks the river locality. The alliance carried obligations without conveying the Mohegan homeland.',mohegan);
  add(ct,'1683',null,'indigenous','Mohegan community at Shantok after Uncas',[3824,5483],
    'Uncas died in 1683. Mohegan successors continued to govern and defend land on the Thames. A succession date cannot supply the outer bounds of their land.', 'https://www.mohegan.nsn.us/docs/default-source/educators-project/up---down-the-river-film/up-and-down-the-river-historical-understanding.pdf');
  add(ct,'1637-06-05','1638-10-01','contested','Pequot survivors and allied military forces',null,
    'Mistick burned on May 26 Old Style. Surviving families fled toward other Pequot villages and west to Sasqua. Armed pursuit and displacement make the prewar village footprint untenable as a continuing area of control.',war);
  add(ct,'1638-10-01','1651','contested','Pequot survivors under the Hartford agreement',null,
    'The English, Mohegan and Narragansett signatories divided survivors, imposed tribute and tried to prevent their return. No Pequot leader signed. Its clauses describe coercive claims over people and residence. The signatories did not survey a territorial partition.',hartford);
  add(ct,'1651','1666','indigenous','Cassacinamon’s Pequot community at Noank',[4008,5810],
    'Connecticut recognized a settlement of 500 acres at Morgan’s Point. The tribal account identifies the site, acreage and sachem. A verified contemporary perimeter is missing.',pequot);
  add(ct,'1666',null,'indigenous','Mashantucket Pequot reservation',[3994,5542],
    'The community resettled at Mashantucket on approximately 2,500 acres. Cassacinamon led until 1692. The point marks the inland locality without importing the present-day reservation boundary.',pequot);
  add(ct,'1683',null,'indigenous','Eastern Pequot community at Lantern Hill',[4050,5527],
    'The Eastern Pequot Tribal Nation identifies the land beside Long Pond and Lantern Hill and the 1683 deed for the leader, followers and descendants. Descriptions vary from several hundred to over a thousand acres.', 'https://www.easternpequottribalnation.org/history');
  add(ct,'1633','1653-07-07','dutch','West India Company at the House of Hope',[2872,4677],
    'Fortified trading house at Dutch Point, on the west bank of the Connecticut near the Little River. The site coexisted with English Hartford. The small post and attached land were the Dutch foothold here.',hope);
  add(ct,'1633','1639-01-24','english','Plymouth trading post and Windsor plantation',[2914,4465],
    'The Plymouth traders built a post near the Farmington River mouth. Subsequent settlers established their own town. The location is approximate along the west bank of the Connecticut.',towns);
  add(ct,'1634','1639-01-24','english','Wethersfield plantation at Pyquag',[2845,4840],
    'English settlers occupied river meadows in 1634, in the homeland of the river communities. The settlement acquired the name Wethersfield in 1637.',towns);
  add(ct,'1635','1639-01-24','english','Newtown plantation at Suckiaug',[2867,4650],
    'English settlers established Newtown near Suckiaug before adopting the name Hartford in 1637. The Dutch fort remained nearby.',towns);
  for (const [name,point,until] of [['Hartford',[2867,4650],'1687'],['Windsor',[2914,4465],null],['Wethersfield',[2845,4840],null]]) {
    add(ct,'1639-01-24',until,'english',name + ', a Connecticut River town',point,
      'The residents of Hartford, Windsor and Wethersfield agreed to a common representative government in the Fundamental Orders of January 14, 1638/9 Old Style. Each town remained a local jurisdiction.', 'https://avalon.law.yale.edu/17th_century/order.asp');
  }
  add(ct,'1636','1637','indigenous','Sequassen at Suckiaug',[2902,4646],
    'Later accounts identify Sequassen as the local sachem who negotiated with settlers about Hartford land in 1636. This record identifies the documented transaction year. It leaves the extent of his authority over neighboring Tunxis lands unresolved.', 'https://portal.ct.gov/-/media/csc/3_petitions-medialibrary/petitions_medialibrary/mediapetitionnos1601-1700/pe1696/petitionerssubmissions/appendix-h---shpo-letter-and-phase-1a-report.pdf');
  add(ct,'1643',null,'indigenous','Wangunk land at Mattabesett',null,
    'Sowheage’s heirs and town proprietors later confirmed the earlier agreement at Mattabesett. Wangunk and English residents farmed nearby lands under different arrangements. The sources identify Wangunk retained land on both sides of the Connecticut River.', 'https://events.wesleyan.edu/live/files/9-timelines-for-wangunk-symposiumpdf');
  add(ct,'1665','1672','indigenous','Western Nehantic lands at the Saybrook–Lyme division',null,
    'The agreement dividing the English town acknowledged lands secured to the people at Nehanick under earlier covenants. This record preserves Indigenous tenure between the Connecticut and Niantic rivers. The covenants do not give a recoverable outline.', 'https://portal.ct.gov/lib/csc/pending_petitions/3_petition_1301through1400/pe1385/appendix_a_-_old_lyme_-_environmental_assessment.pdf');
  add(ct,'1672',null,'indigenous','Joshua and the Nehantic community',null,
    'The Connecticut legislature granted Joshua of Niantick and his people land north of Eightmile River. The acreage and bounds in the cited proceeding are unspecified. This grant and the accounts of a coastal reserve identify different tracts.', 'https://portal.ct.gov/lib/csc/pending_petitions/3_petition_1301through1400/pe1385/appendix_a_-_old_lyme_-_environmental_assessment.pdf');
  add(ct,'1653-07-07','1654-04','contested','House of Hope seized by John Underhill',[2872,4677],
    'Underhill posted his seizure on the house on June 27, 1653 Old Style. The claim to dispose of Dutch property remained disputed until the Connecticut court acted.',hope);
  add(ct,'1654-04','1655','english','Connecticut court sequestration at Dutch Point',[2872,4677],
    'The court sequestered the former Dutch holding in April 1654. This entry records the disposition of the property. A continuing fort administration is undocumented.',ctcourt);
  add(ct,'1635','1644-12','english','Saybrook patentees at the river mouth',[3374,5919],
    'English fort and settlement defended the Connecticut River entrance. Its reach was sharply limited during the 1636–37 siege.',war);
  add(ct,'1644-12',null,'english','Saybrook under Connecticut',[3374,5919],
    'The December 1644 agreement transferred Saybrook to Connecticut. The point represents the settlement on the west side of the river mouth. Specific inland claims require separate evidence.',ctcourt);
  add(ct,'1638-04','1639','english','New Haven plantation at Quinnipiac',[2390,5860],
    'The English plantation occupied the head of New Haven Harbor in April 1638. It subsequently governed a confederation of towns. Connecticut’s 1662 patent did not immediately replace its institutions.',towns);
  add(ct,'1639','1640-01-14','english','New Haven • nine-square town plot',nineSquares,
    'Accounts date the original layout to 1638 or 1639. This reconstruction uses 1639, when the town government was organized. The map of households for 1641 locates the half-mile square around the market, northwest of the harbor. The original two creeks are generalized on the artwork.',
    'https://www.newhavenmuseum.org/library/research-guides/brockett-map-of-1641/');
  add(ct,'1640-01-14','1665-01-15','english','New Haven • first upland division around the town plot',newHavenUpland,
    'The January 4, 1639/40 Old Style court directed the quarters to take upland and meadow shares from the seaside and Oyster Point toward the cattle pastures. The first upland division is reconstructed as a two-mile square centered on the earlier half-mile town plot. The same court ordered cultivation for seven years on the separate neck between the Mill and Quinnipiac rivers. The artwork cannot resolve that neck or the scattered meadows.',
    'https://upload.wikimedia.org/wikipedia/commons/d/dc/Records_of_the_colony_and_plantation_of_New-Haven%2C_from_1638_to_1649_%28IA_cu31924082451406%29.pdf');
  add(ct,'1665-01-15',null,'english','New Haven town under Connecticut',newHavenUpland,
    'The New Haven committee submitted on January 5 Old Style. A joint General Court followed in May. The town retained its settled core and surrounding upland division through the transfer. The independent colony’s other plantations, scattered farms and Quinnipiac reserved lands had separate boundaries.',
    'https://archontology.org/nations/us/new_haven/01_polity.php');
  add(ct,'1638-12-04',null,'indigenous','Quinnipiac retained land and use rights',[2437,5890],
    'Momauguin and his council negotiated with Eaton and Davenport on November 24 Old Style. They retained a planting place and conditional hunting and fishing rights. The point marks the east side of the harbor. The historical shoreline and reserved parcel are incompletely registered.',quinnipiac);
  add(ct,'1639','1641','english','Milford at Wepawaug town settlement',[2151,6044],
    'The planters met on November 20 Old Style and authorized the division of land. The marker locates their settlement at the head of the harbor. Milford Land Records I, opening town orders.',
    'https://milfordct.us/1053/Historic-Land-Records', {timelineEvent: true});
  add(ct,'1641','1646','english','Milford • meetinghouse and mill at the Wepawaug',
    [[2148,6040],[2152,6037],[2155,6039],[2154,6044],[2151,6046],[2148,6044]],
    'The early meetinghouse and Fowler’s mill locate the inhabited reach of the Wepawaug above the harbor. The short outline approximates these town sites. The surviving reconstruction of the larger enclosure and sixty-six house lots dates to 1646. The city’s Downtown Plan, pp. 10–11, places the 1641 meetinghouse at the site of the First Church.',
    'https://www.milfordct.us/DocumentCenter/View/582/Milford-Downtown-Plan-PDF#page=11');
  const oldGreenwich = [1245,6478];
  const grimesBook = 'https://ldsgenealogy.com/CT/books/Ye-historie-of-ye-town-of-Greenwich-county-of-Fairfield-and-State-of-Connecticut-with-genealogical-notes-on-the-Adams-part-4.htm';
  add(ct,'1640-07-28',null,'claim','Asamuck and Patomuck • Old Greenwich purchase',oldGreenwich,
    'Amogerone and other Munsee-speaking grantors conveyed interests between two streams to Robert Feake and Daniel Patrick. Monakewego, now Greenwich Point, was Elizabeth Feake’s particular purchase. The price was twenty-five coats, partially paid at the signing on July 18 Old Style. The point locates the eastern side of Greenwich Cove. The instrument and the settlers’ later submission to Dutch protection concern distinct rights.',
    'https://greenwichhistory.org/founders-day/');
  add(ct,'1645','1650','dutch','Greenwich • Feake homestead under Dutch protection',oldGreenwich,
    'Tree-ring analysis dates the oldest part of the house near the entrance to Greenwich Point to about 1645. Elizabeth Feake and Daniel Patrick had accepted Dutch protection in 1642. The location marks the house vicinity. The 1650 Hartford boundary agreement and the later transfer to Stamford have distinct dates.',
    'https://www.greenwichpoint.org/feakferris-house', {timelineEvent: true});
  const grimesShore = [[1240,6468],[1245,6469],[1247,6472],[1245,6476],[1241,6475],[1241,6472]];
  add(ct,'1670-07-28',null,'claim','Greenwich • William Grimes’s gift at Shorelands',[1243,6472],
    'Grimes signed his gift on July 18 Old Style, effective at his death. Joseph Mead, John Renolds and Eliphalet Jones were to settle inhabitants. Mead identifies the tract as thirty-one acres on Greenwich Cove. In 1691 Jones described its assignment for the minister’s support and for teaching children when the town lacked a minister. Mead, pp. 36–37.',
    grimesBook);
  add(ct,'1670',null,'english','Greenwich • meetinghouse district on the cove',grimesShore,
    'Greenwich built its first church near the cove on what became Shorelands. The outline locates the occupied portion of the Grimes tract on the east side of the inlet. The parcel extended beyond the church. The shore is generalized and the house lots are too small to distinguish individually. A second meetinghouse opened inland in 1694.',
    'https://ldsgenealogy.com/CT/books/Greenwich-old-new-a-history-part-2.htm');
  add(ct,'1672',null,'claim','Horseneck • first division among twenty-seven proprietors',[1135,6462],
    'The town had examined Horseneck in 1669. In 1672 its proprietors began drawing lots in present central Greenwich. The point locates the vicinity west of the Mianus. The published town orders distinguish this from a 1675 survey commission for land south of the Westchester Path.',
    'https://greenwichhistory.org/greenwich-historic-communities/');
  add(ct,'1639',null,'english','Stratford at Cupheag town settlement',
    [[2017,6133],[2023,6132],[2025,6139],[2028,6147],[2025,6150],[2021,6147],[2019,6141]],
    'At Sandy Hollow on the west bank of the Housatonic, settlers built near the tidal inlet later called Mac’s Harbor. Home lots followed Front and Main streets north toward Watch House Hill. The outline follows that short occupied reach using the river mouth and the shore opposite Nells Island. The inlet has silted in. Its former edge and individual two-acre lots are approximate. Cupheag was already an Indigenous settlement.',
    'https://www.towngreens.com/datacenter/historical/academy-hill-common');
  add(ct,'1641',null,'english','Rippowam / Stamford • Mill River and meetinghouse settlement',
    [[1267,6431],[1275,6428],[1279,6430],[1279,6435],[1271,6437],[1267,6435]],
    'The settlers occupied high ground above the harbor in 1641. The first mill on the Rippowam and the meetinghouse near the later Main and Atlantic streets locate the village center. The outline approximates that short corridor. The 1640 agreement retained planting ground for Ponus and others. Later negotiations and Stamford’s transfer from New Haven to Connecticut concerned a wider area.',
    'https://www.stamfordhistory.org/m_sabbath.htm');
  add(ct,'1644-06-28',null,'english','Branford at Totoket town settlement',
    [[2574,5934],[2582,5932],[2586,5935],[2584,5940],[2580,5941],[2574,5939]],
    'The first town-book entry, June 18 Old Style, distinguishes the settled place from four meadow divisions. The mapped village follows the old path near present South Main Street and the first meetinghouse at the burying ground above the tidal river. Its edges are approximate. The settlers used primarily the west side of the river, and Indigenous residents continued to use the east. The later meetinghouse on the Green dates to 1701.',
    'https://upload.wikimedia.org/wikipedia/commons/c/c4/A_history_of_the_First_Church_and_Society_of_Branford%2C_Connecticut%2C_1644-1919_%28IA_historyoffirstch00simo%29.pdf#page=26');
  // Retain the beach-road alignment and locate the core west of Ash Creek.
  // The artwork omits the five original streets, so the corners are approximate.
  add(ct,'1639',null,'english','Fairfield • four-square town core',
    [[1827,6190],[1837,6185],[1843,6196],[1833,6202]],
    'The 1639 English settlement at Unquowa laid out four connected blocks of approximately 25 to 30 acres each around the old Meeting House Green and what became Old Post and Beach roads. The geometry approximates this documented core west of Ash Creek. The larger Paugussett purchases and later town patent covered a different area.',
    'https://ldsgenealogy.com/CT/books/Fairfield-Connecticut-tercentenary-1639-1939-part-5.htm');
  // At the Sound, west to east: Compo, Sasco, Southport, Ash Creek,
  // Division Street and the Pequonnock. The western half of the sheet
  // omits most watercourses inland. Project only named reaches and offsets.
  const fairfieldBook = 'https://ldsgenealogy.com/CT/books/This-is-Fairfield-1639-1940-part-';
  const norwalkHistory = 'https://ldsgenealogy.com/CT/books/Norwalk-history-from-1896-part-4.htm';
  const stratfordBook = 'https://upload.wikimedia.org/wikipedia/commons/1/17/A_history_of_the_old_town_of_Stratford_and_the_city_of_Bridgeport%2C_Connecticut_%28IA_historyofoldtown01orcu%29.pdf';
  const soundCourt = 'https://www.cga.ct.gov/hco/books/The_Public_Records_of_the_Colony_of_Connecticut_1678-1689.pdf';
  const fairfieldLots = 'https://www.franklinmason.com/PDFs%20-%20Ancesters/Fairfield%20-%20The%20Long%20Lots%20of%20Fairfield%20Connecticut.pdf';
  const greenwichPatent = 'https://ldsgenealogy.com/CT/books/Ye-historie-of-ye-town-of-Greenwich-county-of-Fairfield-and-State-of-Connecticut-with-genealogical-notes-on-the-Adams-part-5.htm';
  const stamfordPapers = 'https://ldsgenealogy.com/CT/books/History-of-Fairfield-County-Connecticut-with-illustrations-and-biographical-sketches-of-its-prominent-men-and-pioneers-part-173.htm';
  // 1684 commissioners: from the Byram wading place NNW 6½ miles
  // to the three oaks, then ENE. Stop on the colonial line even where
  // a township instrument names a longer reach. Local scale ~35 px/mile.
  const byram = [1106,6542], ford = [1111,6487], threeOaks = [1024,6277];
  const tomac = [1265,6468], stamfordWest = [1126,6235];
  const greenwichLine = [tomac,[1242,6420],[1242,6385],stamfordWest];
  const fiveMile = [1433,6398], stamfordEast = [1266,6177];
  const meadMargin = [[1162,6547],[1167,6467],[1194,6458],[1207,6461]];
  const mianus = [[1224,6405],[1176,6328],[1122,6237]];
  const horseNeck = [byram,...meadMargin,mianus[0],[1156,6449],ford];
  const greenwich = [byram,...meadMargin,[1211,6541],[1261,6523],...greenwichLine,threeOaks,ford];
  const stamford = [...greenwichLine,stamfordEast,fiveMile,[1425,6458],[1314,6501]];
  const norwalkBanks = [fiveMile,stamfordEast,[1482,6088],[1564,6090],[1607,6188],
    [1602,6248],[1598,6290],[1580,6361],[1499,6410]];
  add(ct,'1671-05-21',null,'claim','Greenwich • General Court inland grant',[1245,6478],
    'Connecticut set a twelve-mile northern depth for Greenwich on May 11 Old Style. The point locates Old Town. Side calls followed in 1673. The subsequent agreement with New York limited the area Connecticut could administer. Mead, Greenwich, pp. 45–46.',grimesBook);
  add(ct,'1673-05-18',null,'claim','Greenwich • Byram and Tatomok boundary order',[1265,6450],
    'Connecticut defined the town from Byram River to Tatomok Brook. The east line refers to a mile west of the falls of Stamford Mill River, a north course to the Rye road and then the Norwalk–Stamford bearing. The point locates the brook district. The crossing stone and pre-1684 inland corners remain uncertain. May 8 Old Style. Mead, Greenwich, pp. 45–46.',grimesBook);
  add(ct,'1675-05-07','1688-05-31','english','Horseneck • lots below the Westchester Path',horseNeck,
    'On April 27 Old Style Greenwich empowered Jonathan Lockwood and six others to lay out the lands south of the Westchester Path between the Mianus and Byram. Angell Husted was to draw shares in May. The sketch joins the river crossings along the approximate road corridor. A generous gap near Mead Point keeps later documented Indigenous planting land clear. The division preceded the surviving deed. Mead, Greenwich, ch. V.',grimesBook);
  add(ct,'1686',null,'deed-extent','Mianus–Byram conveyance and Mead Point planting reservation',
    [byram,...meadMargin,...mianus,threeOaks,ford],
    'Four Indigenous proprietors conveyed an interest to seven Greenwich proprietors between the Mianus and Byram, inland to the New York line. They received thirty acres of fenced planting ground near present Indian Field Road. The sketch uses both river mouths and the commissioners’ eight-mile reach. The Mianus above its estuary is generalized and the Mead Point gap exceeds the unregistered field. Greenwich Historical Society, Putnam scrapbook, copy of the 1686 instrument.',
    'https://greenwichhistory.org/serious-business-of-yesteryear/');
  add(ct,'1688-05-31',null,'english','Greenwich • Old Town and Horseneck jurisdiction',greenwich,
    'The May 21 Old Style roll lists fifty-two landowners. The bridge built at Dumpling Pond in 1688 links the two sides of the Mianus. This shows the town’s administrative reach between the 1673 side calls and the intercolonial survey, including woodland. The inland bearings, road crossings and Mead Point exclusion are approximate. Mead, Greenwich, pp. 45–47.',grimesBook);
  add(ct,'1696-05-24',null,'claim','Greenwich • Assembly reconfirmation of bounds',oldGreenwich,
    'The General Court confirmed the earlier Greenwich bounds on May 14 Old Style. The point marks the original settlement. This boundary decision precedes the separate patent under seal in 1697. Mead, Greenwich, p. 46.',grimesBook);
  add(ct,'1697-05-30',null,'deed-extent','Greenwich • proprietors’ patent',greenwich,
    'On May 20 Old Style the Governor and Company confirmed Angell Huisted, John Mead, John Hobbie, John Reynolds and fellow proprietors in the township from Byram to Tototnock Brook. The wording continues twelve miles inland. The drawing stops at the earlier New York agreement and estimates the road, Mill River offset and inland lines. It omits offshore rights and leaves a margin for the Mead Point planting reservation. Mead, Greenwich, pp. 49–51, certified copy compared May 21.',greenwichPatent);
  add(ct,'1640-07-11',null,'claim','Toquams and Shippan • acknowledgment to Turner',[1302,6418],
    'Ponus and Wascussue acknowledged an agreement with Nathaniel Turner of Quinnipiac on July 1 Old Style for lands under their authority, with planting ground reserved for Ponus and others. The point marks the harbor. A full perimeter is absent. Huntington, Stamford, ch. VI, no. 1.',stamfordPapers);
  add(ct,'1646-04-03',null,'claim','Roatan • Pine Brook to Five Mile River',[1415,6381],
    'Piamikin’s March 24, 1645 Old Style deed to Andrew Ward and Richard Law for Stamford concerned the tract west of Five Mile River. Testimony recorded June 9, 1654 stressed protection of planting land, restrictions on building and herding obligations. The Norwalk planters later claimed overlapping rights. Pine Brook is unregistered. Huntington, Stamford, ch. VI, nos. 2–3.',stamfordPapers);
  add(ct,'1655-08-25',null,'claim','Ponus and Onax • Stamford renewal',[1273,6433],
    'The August 15 Old Style renewal refers to two marked white oaks, four miles to each side and two miles farther for grazing, preserving planting liberty. The 1667 agreement puts the trees two miles short of a sixteen-mile extent. The texts differ on the oak distance. Only the town-plot origin is placed. Huntington, Stamford, ch. VI, nos. 4–5.',stamfordPapers);
  add(ct,'1668-01-17',null,'claim','Shehauge and Hoquetch • Stamford confirmation',[1302,6418],
    'Taphance and Powahay confirmed prior sales on January 7, 1667 Old Style, including former planting grounds between Tatomock and the Piamikin lands. The town granted twenty acres of planting land with restrictive fencing, residence, inheritance, alienation and reversion conditions. Neither the new field nor the earlier reserved tracts can be isolated. Huntington, Stamford, ch. VI, no. 5.',stamfordPapers);
  add(ct,'1700',null,'claim','Catoona and Coee • confirmation toward Bedford',null,
    'Huntington places this undated acknowledgment around 1700 from its position in the records. It recites earlier conveyances to English purchasers toward Bedford, including a lost Hawatonaman deed. The year is approximate and no specific parcel can be placed. Stamford, ch. VI, no. 6.',stamfordPapers);
  add(ct,'1685-06-05',null,'deed-extent','Stamford town confirmation patent',stamford,
    'Connecticut Governor and Company confirmed John Bishop, Jonathan Law, Jonathan Selleck, Francis and Jonathan Bell, John Bates, Abraham Ambler, Peter Ferrys and Joshua Hoyte. The grant ran twelve miles inland between Tulomah Brook and Greenwich on the west and Norwalk on the east. This partial drawing uses the later approved side lines and stops on the 1684 colonial survey. Mill River, road offsets and inland limits are approximate. The twenty-acre planting right is unresolved. May 26 Old Style. Lambert p. 178.',
    'https://www.cga.ct.gov/hco/books/History_of_the_Colony_of_New_Haven.pdf');
  add(ct,'1686-10',null,'english','Stamford • surveyed township south of the York line',stamford,
    'Connecticut approved the Greenwich and Norwalk survey return in the October session only within the New York boundary. The outline runs from the Tomac district and Five Mile harbor to the approximate eight-mile colonial line. It includes common woods and ongoing planting rights. Distributions accelerated in 1687 and the northern long lots were divided in 1697–99. Connecticut Public Records III, pp. 173, 217, 337–338.',soundCourt+'#page=230');
  add(ct,'1697',null,'claim','Stamford • northern Long Lots distributions',[1189,6235],
    'From 1697 through 1699 the town distributed northern long lots to sixty-nine qualifying families using the 1687 grand list. The point indicates the northern district only. Individual strips and dates need the proprietors’ book. Stamford Historical Society, Grand Lists, introduction.',
    'https://stamfordhistory.org/grandlist-intro.htm');
  add(ct,'1674-06-14',null,'claim','Norwalk • East Saugatuck allotment vote',[1611,6254],
    'On June 4 Old Style Norwalk voted lots fronting the east bank of the Saugatuck and extending across the plain to the disputed Fairfield bounds. Connecticut later ordered compensation proceedings. This point marks the river frontage. Selleck, Norwalk, p. 30.',norwalkHistory);
  add(ct,'1686-07-18',null,'deed-extent','Norwalk town confirmation patent',norwalkBanks,
    'Connecticut Governor and Company granted the proprietors, including Thomas Seamore, their agreed shares. The patent extended twelve miles inland between Stamford and Fairfield and included adjoining islands. This conservative sketch uses the Five Mile River perambulation bearing and the later Fairfield line above the path, stopping near the eight-mile colonial survey. Islands, disputed East Saugatuck lots and the inland remainder are omitted. Sealed July 8 Old Style, after the May 1685 application. Hall, Ancient Historical Records of Norwalk, pp. 38–40.',
    'https://static1.squarespace.com/static/590be125ff7c502a07752a5b/t/5b80c9c0575d1f3286bee5f5/1535166924652/Hall%2C%2BSr.%2C%2BEdwin%2C%2BThe%2BAncient%2BHistorical%2BRecords%2Bof%2BNorwalk%2C%2BConnecticut.pdf');
  add(ct,'1687-05',null,'english','Norwalk • district between Five Mile and Saugatuck',norwalkBanks,
    'Connecticut approved the western survey in October 1686 and settled the Fairfield side in May 1687. The sketch follows the Perambulation Line approximately 37½ degrees west of north from Five Mile harbor toward the colonial survey, then the estimated parallel to the Stratford division above the path. The disputed eastern shore and the unsurveyed remainder toward the Oblong are omitted. This is town jurisdiction over farms and commons. Connecticut Public Records III, pp. 217, 232–233.',soundCourt+'#page=245');
  add(ct,'1687-05',null,'english','East Saugatuck • contested Fairfield jurisdiction',
    [[1607,6188],[1650,6304],[1598,6316],[1598,6290],[1602,6248]],
    'The May session awarded Fairfield land east of the Saugatuck south of the Stamford path line. Norwalk had voted allotments there and its inhabitants continued to occupy land. The court directed settlement of compensation for Norwalk’s purchases. The tidewater strip toward Compo is approximate. The exact path, Frost oak and settlement of private interests remain open. Connecticut Public Records III, pp. 224, 232–233, Deeds II, 198.',soundCourt+'#page=245');
  const division = [1910,6190], commonEast = [1870,6095], commonWest = [1607,6188];
  const upperDivision = [1744,5796], twelveWest = [1571,5861];
  const longLots = [commonWest,commonEast,[1687,5658],[1424,5751]];
  // Give the Indian Field a wide margin on the landward side of Ash Creek.
  const ashCreekMargin = [[1877,6225],[1874,6159],[1849,6159],[1849,6235]];
  const bankside = [[1691,6244],[1730,6236],[1735,6274],[1696,6294]];
  add(ct,'1648','1666-07-09','english','Maxumux • Bankside farms',bankside,
    'Five English farming households settled the higher shore between New Creek and Sasco Creek near Frost Point. The outline approximates their mile of coastal ground near the head of Sherwood Island, leaving the island out. Their Maxumux acquisition and status relative to Fairfield were disputed.',
    'https://www.westportct.gov/government/appointed-boards-a-z/historic-district-commission/additional-information/westport-history');
  add(ct,'1649-02-12',null,'claim','Uncoway Creek • Henry Jackson’s mill privilege',[1863,6175],
    'Fairfield authorized Jackson’s gristmill on February 2, 1648/49 Old Style. Schenck places the creek mouth near the west side of the Uncoway River at Black Rock bridge. The point marks that general reach. Fairfield Town Votes B, 1648.',
    'https://upload.wikimedia.org/wikipedia/commons/c/cb/The_history_of_Fairfield%2C_Fairfield_County%2C_Connecticut%2C_from_the_settlement_of_the_town_in_1639_to_1818_%28IA_historyoffairfie01sche%29.pdf#page=95');
  add(ct,'1650-05-31',null,'claim','Fairfield • conditional enlargement toward Sagatuck',[1738,6235],
    'On May 21 Old Style Connecticut granted Fairfield additional ground toward the Saugatuck subject to a two-mile condition. The committee had been appointed in 1649. Norwalk also claimed land east of the river. The point marks the district west of Mill River. Selleck, Norwalk, pp. 29–30.',norwalkHistory);
  add(ct,'1656',null,'deed-extent','Pequonnock and Uncoway • Fairfield deed',
    [division,[1814,5962],[1769,5979],[1874,6159],[1877,6225]],
    'Umpeter Nosset, Nimrod or Pocunnoe, Matamuck and others acknowledged a prior Sasqua purchase and conveyed Uncoway to the inhabitants. The sketch uses seven of the stated seven or eight miles inland, the tide-mill creek near Black Rock and the later agreed Stratford line. The small neck called Indian Field was excepted. Deer hunting continued without traps. The town promised transport for building a fort. The printed deed gives March 20, 1656 and the account places it in spring 1656. Year only pending calendar verification. This Is Fairfield, pp. 27–29.',fairfieldBook+'4.htm');
  add(ct,'1661-03-30',null,'deed-extent','Sasqua • Maxumux to Uncoway',
    [[1735,6274],[1653,6054],[1766,6015],[1849,6159],[1849,6235]],
    'Musquot and the other signers conveyed Sasqua to the Fairfield inhabitants on March 20, 1660/61 Old Style. This shows approximately the first six miles inland beside the Bankside farms toward Uncoway, leaving the field by the creek out. The deed allowed hunting without traps, future planting land for Sasqua families and common use by Fairfield farther inland. It recites an earlier eight-acre gift to James Beers. The April agreement addresses competing interests westward. Fairfield Town Deeds A, p. 439. This Is Fairfield, pp. 30–32.',fairfieldBook+'4.htm');
  add(ct,'1661-04-21',null,'claim','Werappamaucke • Sasqua and Norwalk agreement',[1653,6265],
    'Sasqua and Norwalk proprietors acknowledged Fairfield’s claim west to Muddy Creek near Compo and inland toward the Aspetuck. Receipt for thirteen coats and the balance in wampum accompanied the agreement. The point identifies the creek district. April 11 Old Style. Fairfield Town Deeds A, pp. 672–673.',fairfieldBook+'5.htm');
  add(ct,'1662-12-02',null,'claim','Pequonnock • Fairfield–Stratford line',[1910,6176],
    'A commission reported agreement on November 22 Old Style after repeated boundary disputes. The division ran inland twelve miles north by northwest from the Sound. Mutton Lane, later Division Street and Park Avenue, follows the southern reach marked here. The line divided the Pequonnock settlement. Hubbell Annual, 2023, map 2 and discussion.',
    'https://www.hubbell.org/wp-content/uploads/2024/01/2023-Annual-Final-for-Web.pdf#page=11');
  add(ct,'1666-07-09',null,'deed-extent','Bankside • agreement with Fairfield',bankside,
    'The June 29 Old Style agreement joined the farmers’ mile to Fairfield with town rights and charges. Farmers retained fenced lands and mowable marsh east of Compo Creek. Fifteen-acre rights were limited to five original farmers. The text also addresses five acres for Green subject to approval, Beacham’s two acres, bridge obligations and surrender of deeds. The outline identifies the coastal farms only. This Is Fairfield, p. 33.',fairfieldBook+'5.htm');
  add(ct,'1666-07-09','1671-02-05','english','Bankside • subject to Fairfield town orders',bankside,
    'The farmers came under Fairfield’s fencing rules and town charges through the June agreement. The outline approximates the original coastal farms before their inclusion in the wider town district shown from 1671. This Is Fairfield, pp. 32–33.',fairfieldBook+'5.htm');
  add(ct,'1671-01-29',null,'deed-extent','Fairfield • inland purchase above the coastal tracts',
    [[1577,6078],[1827,5993],upperDivision,[1494,5881]],
    'The January 19, 1670 Old Style deed, placed immediately before the 1670/71 woodland vote, describes earlier purchases six miles inland and extends to at least twelve miles over a stated seven-mile breadth. Crecro and James consented. Previously reserved livelihood lands and Nathaniel Seeley’s Aspetuck Neck tract were excluded. The sketch projects the six-to-twelve-mile band from the coast using the Stratford direction. It cannot locate those exceptions or resolve the later patent’s different width. This Is Fairfield, pp. 35–36.',fairfieldBook+'5.htm');
  add(ct,'1671-02-05',null,'deed-extent','Fairfield • Long Lots and common lands',longLots,
    'On January 26, 1670/71 Old Style the town voted to apportion northern woodland. The recorded list of interests dates to December 1681. This approximate division district extends from the Half Mile Common toward Cross Highway, parallel to the Stratford line, including a central Mile Common. Individual widths, roads and disputed internal boundaries are omitted. Notes and Documents on the Long Lots, pp. 1, 5–6.',fairfieldLots);
  add(ct,'1671-02-05',null,'english','Fairfield • shore farms to the Half Mile Common',
    [commonWest,commonEast,division,...ashCreekMargin,[1756,6270],[1735,6274],[1696,6294],[1650,6304]],
    'The common laid out across the town about two miles above the King’s Highway bounds this coastal farming district. The drawing runs from the vicinity of Compo Creek and the Bankside farms to the agreed Stratford division, with a margin for the Indian Field by Uncoway. It approximates local administration and includes woodland. Hunting and planting rights under the earlier deeds continued. Fairfield Museum, English Settlement, p. 2.',
    'https://www.fairfieldhistory.org/wp-content/uploads/2022/09/EnglishSettlement.pdf#page=2');
  add(ct,'1682',null,'english','Fairfield • surveyed Long Lots district',longLots,
    'The town formally laid out its woodland divisions in 1682. This shows proprietors’ management, including the central common and road corridors, across approximately thirteen and a half miles of strips above the Half Mile Common toward Cross Highway. Many owners lived elsewhere and boundaries remained disputed. The outline estimates the road termini and excludes any further projection beyond the recorded division. Notes and Documents on the Long Lots, p. 1.',fairfieldLots);
  add(ct,'1685-06-05',null,'deed-extent','Fairfield town confirmation patent',
    [upperDivision,division,...ashCreekMargin,[1735,6274],twelveWest],
    'The Connecticut Governor and Company confirmed Fairfield proprietors on May 26 Old Style. This maps the narrower five-mile reading in Todd, Burr Family, and twelve-mile depth approximately from the Stratford division toward Southport, leaving a margin for the field by Uncoway. History of Fairfield County, p. 280, instead prints seven miles, consistent with the 1687 court order. The disputed difference and the conditional strip toward the Saugatuck are omitted.',
    'https://upload.wikimedia.org/wikipedia/commons/c/cd/A_general_history_of_the_Burr_family_%28IA_generalhistoryof00todd%29.pdf#page=192');
  // The upper river is missing on the base. Above the tidal mouth use
  // the Coram, Derby and Halfway reaches, without adding modern reservoirs.
  const tidalHousatonic = [[2078,6000],[2061,6030],[2055,6060],[2059,6085],
    [2048,6110],[2038,6137],[2049,6159],[2080,6190],[2084,6225]];
  const stratfordShore = [[1992,6230],[1948,6195],[1948,6102],[1909,6102],[1909,6141],division];
  const stratfordLower = [[2113,5933],...tidalHousatonic,...stratfordShore,commonEast];
  const stratfordRiverEdge = [[2093,5805],[2127,5873],[2084,5873],[2084,5933],...stratfordLower];
  const whiteHills = [upperDivision,[1848,5730],[1896,5678],[1933,5667],[1950,5688],
    [1999,5750],...stratfordRiverEdge];
  add(ct,'1661-12-14',null,'claim','Paugassett • between the Mill Rivers',[2001,5880],
    'Towtanamy and his mother, wife of Ansantaway, conveyed land to Samuel Sherman, John Hurd and Caleb Nichols for Stratford. The deed of December 4 Old Style names the nearer and farther Mill Rivers, Stratford River, Makoron swamp and the mouth of Black Brook. The point indicates the western river district only. Orcutt, Stratford, deed note before the April 1662 gift.',stratfordBook+'#page=40');
  add(ct,'1662-05-02',null,'claim','Okenonge • western Paugassett gift',null,
    'Okenonge or Okenuck conveyed to Joseph Judson, Joseph Hawley and John Minor the interest he and other Paugassett people held west of Stratford’s prior purchase. The April 22 Old Style deed does not resolve the western reach. Orcutt, Stratford, note 7.',stratfordBook+'#page=41');
  add(ct,'1664','1685-10','english','Stratford • Cupheag and Pequannock fields',
    [[2057,6081],...tidalHousatonic.slice(3),...stratfordShore,commonEast],
    'By the 1664 division vote the town had fenced ground toward Fairfield, assigned land in the field south of Golden Hill and managed pasture and planting ground beyond Cupheag. The outline follows the approximate country highway corridor to the tidal Stratford River and leaves a generous opening west of the Pequonnock for the eighty-acre reservation. Orcutt, Stratford, pp. 167–168.',stratfordBook+'#page=186');
  add(ct,'1671-06-04',null,'deed-extent','White Hills purchase • Stratford confirmation',whiteHills,
    'The May 25 Old Style agreement confirmed earlier sales to Stratford and provided payment to Musquatt or his assigns. It excepted court reservations. The description runs twelve miles up the Fairfield division, then toward a pine swamp and down Halfway River to Stratford River. The sketch uses the river mouths and Derby reach but the swamp and connecting line are uncertain. The gaps near Golden Hill and Coram protect retained interests and do not survey the later Coram layout. Orcutt, Stratford, note 13.',stratfordBook+'#page=46');
  add(ct,'1680-08-26',null,'indigenous','Coram Hill • Stratford reservation layout',[2101,5906],
    'Stratford accepted the hundred acres laid out by Captain Fowler and Jehu Burr for Paugussett use at Coram Hill. The August 16 Old Style writing names the river, Samuel Judson’s land and marked trees, restricts sale, requires fencing and allows roads and fishing access. The point marks the west-bank hill. Connecticut Public Records III, p. 68, item 18.',soundCourt+'#page=81',{timelineEvent:true});
  add(ct,'1680-08-27',null,'indigenous','Turkey Hill • Milford reservation layout',[2137,5883],
    'Jehu Burr and Joseph Hawley returned a hundred-acre layout for Indigenous use on the east side, with Robert Treat and William Fowler consenting for Milford. The August 17 Old Style survey names Two Mile Brook, Turkey Hill Brook and a white oak 160 rods inland, allowing highways. The point marks the district south of the Derby line. Connecticut Public Records III, p. 68, item 18.',soundCourt+'#page=81',{timelineEvent:true});
  add(ct,'1685-10',null,'english','Stratford • town and first six miles of divisions',stratfordLower,
    'In the October session Connecticut ordered the town to implement the April arbitration, beginning two miles out and assigning the petitioners shares within six miles of town. The sketch joins the earlier fields to that approximate inland limit between the Fairfield line and the river, below Coram. The gap near the river mouth accommodates Golden Hill. This records administration of divided and common lands, including unsettled woodland. Towns and Lands I, 218, 219, 221. Connecticut Public Records III, p. 186.',soundCourt+'#page=199');
  add(ct,'1686-05-24',null,'deed-extent','Stratford town confirmation patent',
    [upperDivision,...stratfordRiverEdge],
    'Connecticut Governor and Company confirmed William Curtiss, Joseph Hawley and ten other named proprietors with their fellow inhabitants. Sealed May 14 Old Style and registered May 19. The reconstruction follows the twelve-mile Fairfield division, then runs easterly to the middle of Stratford River. The river above the estuary is approximate. The Golden Hill and Coram gaps are precautionary. The five islands in the postscript are unresolved. Colonial public records P:158–159, Stratford 2:489, Fairfield County Historical Society pp. 95–97.',
    'https://ldsgenealogy.com/CT/books/Reports-and-papers-Fairfield-County-Historical-Society-Bridgeport-Conn-1882-1896-97-part-24.htm');
  // Rights and later instruments in the same districts are kept separate
  // from the town layers, including cases where no secure point survives.
  for (const [from,status,name,place,detail,page] of [
    ['1659-04-22','claim','Nayump • Potatuck tract to Moses Wheeler',null,
      'Wampeag, Sequachana and Sewatam conveyed river land to Wheeler on April 12 Old Style. The deed names Nayump, a great rock, two and a half miles of upland and associated meadow. Stratford absorbed the tract in its enlargement and laid out lots, prompting Wheeler’s petition. The former rock and stream identification need checking. Colonial Records of Lands I, 429. Towns and Lands I, 213–214.',177],
    ['1678-05','indigenous','Golden Hill • protection against Stratford allotments',[1926,6121],
      'Following attempts to lay out lots on Golden Hill, Connecticut confirmed the earlier reservation and required public relinquishment recorded before the court for any surrender. The court ordered Stratford to provide two coats. The point marks the hill. Connecticut Public Records III, p. 7.',20],
    ['1680-05','indigenous','Ackenach • planting grants and hunting rights',[2112,5900],
      'Ackenach of Milford and Paugassett complained that Stratford settlers had used reserved land without leave. Connecticut ordered a hundred acres on Corum Hill and another hundred on the Milford side. It protected hunting, fowling and fishing across Stratford, Milford and Derby subject to avoiding damage. The point marks the river district. The actual August layouts follow separately. Connecticut Public Records III, p. 55, Indians I, 39.',68],
    ['1680-10','indigenous','Connecticut River and Mohegan hunting agreement confirmed',null,
      'After a complaint over hunting, Connecticut upheld the May 17, 1666 agreement dividing hunting rights between Uncas to the east and the Windsor, Podunk and Hartford communities to the west. The court recites Ashowat, Wongushock and Washiack. The August 1666 written agreement remains a separate record. Connecticut Public Records III, pp. 69–70.',82],
    ['1685-05','claim','Stratford • order settling the Wheeler purchase',null,
      'Connecticut ordered Moses Wheeler to transfer the tract to Stratford. The town owed him half by quantity and quality or equivalent land elsewhere, to be judged by Captains Eales and Bird. The eventual allotment and the full location of the 1659 purchase remain uncertain. Connecticut Public Records III, p. 176.',189],
    ['1687-02-05','claim','Hartford and Windsor • western lands grant',[2020,4670],
      'On January 26, 1686/87 Old Style Connecticut assigned the two plantations land north of Woodbury and Mattatuck, west of Farmington and Simsbury, east of the Housatonic and south of the Massachusetts line. Prior grants were excepted. This defensive colonial title was disputed in 1722–26. The point marks the district only. The upper river and adjoining grants cannot be traced reliably here. Connecticut Public Records III, p. 225, including the editor’s note.',238],
    ['1687-02-05','claim','Wethersfield, Middletown and Farmington • village grant',[2650,5106],
      'The same special General Court granted the three towns land it called vacant between their bounds and Wallingford for a village. The point indicates the intervening district. Unresolved prior rights and town limits preclude a perimeter. January 26, 1686/87 Old Style. Connecticut Public Records III, p. 225.',238],
    ['1687-02-05','claim','Kenilworth • grant toward Coginchaug swamp',[2840,5340],
      'Connecticut granted Kenilworth land north of its bounds and Guilford, west of Haddam and reaching to Cawgenchaug swamp in the Durham district. Prior town and private grants were excepted. The point indicates the northern district. January 26, 1686/87 Old Style. Connecticut Public Records III, p. 225.',238],
    ['1687-05','claim','Bankside • order to complete proportional allotments',[1710,6250],
      'Simon Couch, successor to Francis Andrews, petitioned over missing portions. The court ordered Fairfield’s selectmen and John Burr to set out the shares owed under the farmers’ agreement. The point locates the coastal farms. Connecticut Public Records III, p. 232.',245],
    ['1687-05','claim','New Haven • Potter and Moulthrop purchase approved',null,
      'The General Court approved John Potter and Mathew Moulthrop’s purchase from Indigenous proprietors of about a quarter acre for a special use and about six acres of swamp or pond. The court text does not name the pond. Connecticut Public Records III, p. 233.',246],
    ['1687-05','claim','Robert Treat • grant north of Milford',[2190,5640],
      'Connecticut granted its governor, as far as it had power, land north of the Milford patent to twelve miles from the sea or as far north as New Haven, parallel to those bounds. The point indicates the inland district only. Connecticut Public Records III, p. 233.',246],
    ['1687-10-23','claim','Paquiag / Danbury • six-mile town grant',[1530,5600],
      'Connecticut named the Paquiag settlement Danbury and granted six miles square, protecting prior individual grants. The petition’s proposed limits differed from the order. The point marks the Still River settlement. The later survey used different dimensions. October 13 Old Style. Connecticut Public Records III, p. 240 and petition note.',253]
  ]) add(ct,from,null,status,name,place,detail,soundCourt+'#page='+page,{timelineEvent:true});
  const meridenBook = 'https://archive.silentgroundscollective.com/collections/meriden-britannia-company/items/mbr-010';
  const pilgrimHarbor = [2620,5204];
  add(ct,'1680',null,'claim','Pilgrims Harbor • William Jones’s original farm',pilgrimHarbor,
    'The Assembly’s 300-acre grant was laid out in 1680 from the old road crossing on Harbor Brook along Wallingford’s line one mile east to a marked walnut, then toward a white oak and back by the stream. The point locates the Meriden district. Neither the ford nor the pond edge can be matched here. Deeds and Patents II, p. 148, cited in A Century of Meriden, p. 77.',meridenBook);
  add(ct,'1680',null,'claim','Pilgrims Harbor • Wallingford addition for Jones',pilgrimHarbor,
    'The town added 150 acres immediately south of the first farm. The additional grant followed the first farm’s southern boundary near the present Liberty Street corridor. The locality is approximate. A Century of Meriden, p. 77.',meridenBook);
  add(ct,'1687-05',null,'claim','Pilgrims Harbor • Jones farm extension to Street’s land',pilgrimHarbor,
    'Connecticut added approximately a hundred acres between William Joanes’s farm and Samuel Street’s land. Thomas Yale was to lay it out. A Century of Meriden, p. 77, places this last addition east to the South Branch. The point identifies the district. Connecticut Public Records III, p. 235.',soundCourt+'#page=248');
  for (const [recipient,description,page] of [
    ['John Burr','Two hundred acres subject to previous grants. Laid out with other Burr interests in April 1693 in a two-square-mile purchase at Wenasheage or Wemesseage Brook. Deeds III, 229–233.',246],
    ['Samuel Sherman Jr.','Two hundred acres out of his father’s square-mile purchase. The 1693 layout lay on both sides of Potatuck Brook west of the Bear Hills. Deeds II, 57.',247],
    ['John Stanly','An addition to bring his earlier grant up to two hundred acres, to be taken with John Wadsworth from a prior purchase. Talcott and Wells were appointed to lay it out.',247],
    ['John Minor','A hundred acres. Only in 1721 did the recorded layout to his heirs locate the interest on the west branch of the Aspetuck north of New Milford. Deeds III, 383–384.',247],
    ['Jonathan Bell','A hundred acres. His sons later assigned the grant and the resulting patent of 1716 places it west of Captain Osborn’s ridge between Fairfield and Danbury. Deeds III, 201–204.',247]
  ]) add(ct,'1687-05',null,'claim','Connecticut • May land grant to '+recipient,null,
    description+' No parcel is placed from the award alone. Connecticut Public Records III, pp. 233–234 and notes.',soundCourt+'#page='+page);
  add(ct,'1685',null,'claim','Pahquioque • Potatuck purchase on the Still River',[1530,5600],
    'Eight households from the Sound towns settled on the plain along the Still River following a Potatuck purchase. The date uses the settlement year as an approximate marker. The specific purchase date and corners require further evidence. Connecticut Historical Preservation, Northwest Highlands, settlement history.',
    'https://portal.ct.gov/-/media/decd/historic-preservation/03_technical_assistance_research/research/hpct-vi_northwesthighlands.pdf#page=30');
  add(ct,'1693',null,'claim','Danbury • Platt and Hayes survey',[1530,5600],
    'John Platt and Samuel Hayes returned an eight-mile north–south by six-mile east–west survey in February 1693 as reported by Bailey. Year precision reflects uncertain calendar usage. The later 1702 patent recites rocks and a white ash by a pond that cannot be placed here. The point locates the settlement. Bailey, History of Danbury, survey and patent passages.',
    'https://irp.cdn-website.com/66d6cd3a/files/uploaded/history-of-danbury.pdf#page=62');
  for (const [from,name,place,detail] of [
    ['1655','Half-Mile Island • grant to Stephen Beckwith',null,
      'Norwalk granted Beckwith the island immediately west of Canfield’s Island. The exact offshore component is unresolved.'],
    ['1666-09-28','Judah’s Island • Norwalk grant to Judah Gregory',[1519,6350],
      'The town voted the island west of Gregory’s Point to Judah Gregory on September 18 Old Style. Selleck identifies Peach Island as at least part of the grant. The point marks the harbor vicinity.'],
    ['1669-04-11','Canfield’s Island • assignment to Samuel Canfield',null,
      'Matthew Canfield assigned his Norwalk interests to his son Samuel on April 1 Old Style. The underlying town grant of the island is undated, Norwalk I, fol. 30. The island and any associated lots cannot be isolated here.'],
    ['1670','Cockenoes Island • contested Gregory claim',null,
      'Norwalk challenged John Gregory Sr.’s claim. Selleck cites later town action of February 20, 1672 but does not establish a final judgment or the historic shoreline.'],
    ['1690-12-12','Rowerton • Winnipauk’s island gift to Thomas Hanford',[1442,6396],
      'Winnipauk conveyed an island of approximately twenty acres between Rowerton Point and Mamachimins and Chachanenas on December 2 Old Style, asserting individual title. The point marks the vicinity of Rowayton. Norwalk Land Records VII, fol. 313.']
  ]) add(ct,from,null,'claim',name,place,detail+' Selleck, Norwalk, p. 28.',norwalkHistory);
  add(ct,'1646','1647','english','Massachusetts-backed settlement at Nameaug',[3829,5813],
    'John Winthrop Jr. founded the settlement on the west side of the Pequot (Thames) River under Massachusetts auspices. Connecticut obtained jurisdiction in 1647.', 'https://www.cga.ct.gov/hco/books/History_of_Middlesex_County.pdf');
  add(ct,'1647',null,'english','Nameaug / New London under Connecticut',[3829,5813],
    'Connecticut obtained the English plantation at Pequot Harbor. The emerging town was later named New London. The transfer concerned settlers’ government at the harbor.', 'https://www.cga.ct.gov/hco/books/History_of_Middlesex_County.pdf');
  add(ct,'1659-05',null,'indigenous','Paugussett / Pequanock at Golden Hill',[1926,6121],
    'In May 1659 Connecticut formally reserved eighty acres at Golden Hill for the Pequannock. The historical tract differed from later Paugussett parcels. The symbol marks the hill west of the Pequonnock River in what became downtown Bridgeport. BIA, Golden Hill Paugussett petition, historical report.', 'https://www.bia.gov/sites/default/files/media_document/081_pf2.pdf#page=34',{timelineEvent:true});
  add(ct,'1670',null,'contested','Potatuck and Paugussett at the Derby neck',[2073,5682],
    'The 1670 deed records multiple signers and a sachem’s consent to sell land between the Naugatuck and Housatonic. The surviving account suggests intersecting claims. The survey and riverbanks have not been reconciled for a parcel fill.',pahquioque);
  add(ct,'1687','1689','english','Dominion of New England administration at Hartford',[2867,4650],
    'Andros assumed government of Connecticut in 1687. The colony resumed charter government in 1689. The local town continued under the change of provincial administration.',colony);
  add(ct,'1689',null,'english','Restored Connecticut charter government at Hartford',[2867,4650],
    'Connecticut resumed its charter government after the Dominion collapsed. The point identifies the seat of government.',colony);

  add(ri,'1500','1635','unresolved','Narragansett and Niantic homeland before colonial documentation',null,
    'The Nation relates long occupation, seasonal movement and distinct local communities on the Bay and south coast. The evidence here does not date a specific precontact perimeter or assign each bay island to one sachem.',narragansett);
  add(ri,'1524-04','1524-05','unresolved','Local communities encountered near Aquidneck',null,
    'Verrazzano described inhabited and cultivated land in Narragansett Bay during an April visit. The state historical survey identifies the people he met as possibly Narragansett or Wampanoag. The observation supplies neither a village boundary nor a secure political identification.', 'https://planning.ri.gov/sites/g/files/xkgbur826/files/documents/guide_plan/shpp140.pdf');
  add(ri,'1635','1675','indigenous','Narragansett and Niantic sachems and tributaries',null,
    'Narragansett tribal history distinguishes local sachems and relations of tribute or protection, including with some Niantic, Manissean, Wampanoag and Nipmuc communities. A tribute relationship could overlap local government.',narragansett);
  add(ri,'1636','1638','english','Providence at the head of the Bay',[5037,4649],
    'Canonicus and Miantonomi granted Roger Williams use of land. Providence developed its own local arbitration and town government. The symbol marks the early Moshassuck settlement near the head of tide.',charter);
  add(ri,'1638','1676-04-08','english','Providence proprietors’ house lots on Towne Street',towneStreet,
    'From 1638 long house lots extended eastward from Towne Street to the ridge now followed by Hope Street. Houses stood along the river end of the lots. The narrow strip approximates this occupied nucleus and leaves outlying lands unresolved.', 'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/national_pdfs/providence/prov_college-hill-hd-nhl.pdf');
  add(ri,'1676-04-08','1676-08-24','contested','Providence after the burning of the settlement',towneStreet,
    'The town burned on March 29 Old Style. The outline marks the destroyed English settlement. The attack disrupted residence and government. The sources document rebuilding and a subsequent local town meeting.',kingPhilip);
  add(ri,'1676-08-24',null,'english','Providence town government and rebuilding',towneStreet,
    'A town meeting on August 14 Old Style ordered the disposal of Indigenous captives, including enslavement. The town rebuilt on its former plan. The outline identifies the old core and does not date the repair of individual houses.', 'https://www.providenceri.gov/wp-content/uploads/2022/08/Apology_EO.pdf');
  add(ri,'1638',null,'english','Portsmouth on Aquidneck',[5337,5115],
    'The settlers formed a civil body at the north end of Aquidneck. The point identifies the settlement. Newport developed a separate government on the same island.',riCourt);
  add(ri,'1639',null,'english','Newport on Aquidneck',[5210,5410],
    'The English settlement at the southern harbor later joined the other Bay towns in a colonial legislature.',riCourt);
  add(ri,'1643','1647','contested','Shawomet purchase and rival claims',[4940,4921],
    'Miantonomi’s sale to Gorton and associates brought claims from settlers, local sachems and Massachusetts. The later survey occurred in 1692 and western lots remained undivided throughout this timeline.', 'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/survey_pdfs/coventry.pdf');
  add(ri,'1647',null,'english','Warwick town at Shawomet',[4940,4921],
    'Warwick joined the Bay towns in common government in 1647. The point identifies the settlement. The jurisdiction over land in the much larger Shawomet purchase remained uneven.',riCourt);
  add(ri,'1647','1651','english','General Assembly of the four Bay towns',null,
    'Providence, Portsmouth, Newport and Warwick began operating a common system in 1647 under the earlier parliamentary patent. The participating towns remained separate municipalities.',riCourt);
  add(ri,'1651','1654-09-10','contested','Coddington’s separate island government',null,
    'Coddington’s commission created a separate administration for Aquidneck and Conanicut. It was proclaimed locally in August or September 1651 and challenged after revocation in England. The commission changed jurisdiction at the English island towns.', 'https://www.archontology.org/nations/us/rhode_island/00_1651_1654.php');
  add(ri,'1654-09-10','1663','english','Reunited government at the Aquidneck towns',null,
    'The separate island government ended at the general election of August 31 Old Style. The four towns resumed common government under the parliamentary patent.', 'https://www.archontology.org/nations/us/rhode_island/00_1651_1654.php');
  add(ri,'1663-07-18','1686','english','Rhode Island charter government at Newport',[5210,5410],
    'Charles II granted the Governor and Company of Rhode Island and Providence Plantations the mainland tract, Rhode Island and Block Island, and empowered a governor, assistants and assembly. The western limit followed the Pawcatuck and the eastern limit extended three miles beyond the bay. These bounds overlapped competing interests. The point marks one seat of government. Royal letters patent, witness clause, 8 July 1663 Old Style.', 'https://avalon.law.yale.edu/17th_century/ri04.asp');
  add(ri,'1686','1689','english','Dominion government in Rhode Island',null,
    'The Dominion replaced the colony’s separate charter government. Locally, East Greenwich was renamed Dedford. The original name was restored in 1689.', 'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/survey_pdfs/east_greenwich.pdf');
  add(ri,'1689',null,'english','Restored Rhode Island charter government',null,
    'The fall of the Dominion restored the colonial assembly. The charter remained the basis of governance in the Bay towns.', 'https://www.nps.gov/rowi/learn/historyculture/rowi-timeline.htm');
  add(ri,'1635','1676','indigenous','Ninigret and the eastern Niantic sachemship',null,
    'Ninigret led Niantic and Narragansett people from the mid-1630s to the mid-1670s, exercising power through diplomacy and alliances. His stance during King Philip’s War differed from that of other Narragansett leaders. Years approximate his documented period of leadership.', 'https://www.jstor.org/stable/10.7591/j.ctt5hh17c');
  add(ri,'1658','1665-03-30','claim','Pettaquamscutt and Atherton purchases',null,
    'In 1658 three sachems conveyed land around Pettaquamscutt. In 1659 Kachanaqunt granted two tracts to the Atherton company. Neither company comprised a colonial government. These private claims helped produce competing jurisdictional demands.',riSurvey);
  add(ri,'1663-07-18','1665-03-30','claim','Competing Connecticut and Rhode Island charter claims',null,
    'Connecticut’s 1662 charter used Narragansett River. Rhode Island’s 1663 charter used the Pawcatuck as its western limit. Narragansett sachems, settlers and purchase companies exercised differing rights within the disputed country.',riSurvey);
  add(ri,'1665-03-30',null,'contested','King’s Province in Narragansett Country',null,
    'The royal commissioners authorized Rhode Island magistrates on March 20, 1664/5 Old Style. Their instructions assigned judicial power while rival claims continued. Neither a single surveyed line accepted by all parties nor uniform settler occupation follows.', 'https://upload.wikimedia.org/wikipedia/commons/1/16/Collections_of_the_Massachusetts_Historical_Society_%28IA_collectionsofmas00mass_8%29.pdf');
  const westerlySurvey = 'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/survey_pdfs/westerly.pdf';
  // Follow the lower Pawcatuck and approximate the diagonal to Weekapaug.
  const misquamicutPurchase = [[4241,5834],[4282,5816],[4300,5791],[4290,5762],
    [4292,5736],[4297,5712],[4280,5650],[4298,5627],[4331,5609],[4360,5615],
    [4426,5831],[4331,5864],[4241,5882]];
  add(ri,'1660-07-09',null,'deed-extent','Sosoa • Misquamicut deed',misquamicutPurchase,
    'Sosoa’s June 29 Old Style deed describes the sea, Pawcatuck River, Quequatuck and Weekapaug beside Niantic land. The river and shore anchor the sketch. The upstream turn and diagonal east boundary are approximate. A later historical account dates the deed differently, and Ninigret disputed title. Rhode Island’s subsequent township covered a different area.',
    'https://ldsgenealogy.com/RI/books/Westerly-Rhode-Island-and-its-witnesses-for-two-hundred-and-fifty-years-1626-1876-including-Charlestown-Hopkinton-and-Richmond-until-their-separate-organization-with-the-principal-points-part-5.htm');
  const pawcatuckLots = [[4292,5737],[4305,5736],[4316,5752],[4321,5771],
    [4316,5788],[4300,5794],[4300,5784],[4292,5763]];
  add(ri,'1661','1669-05-24','english','Misquamicut • Pawcatuck house-lot district',pawcatuckLots,
    'The 1661 layout placed English house lots along the east side of the Pawcatuck. The outline generalizes the local settled corridor and leaves individual lot lines and colonial jurisdiction over the wider disputed country open.',westerlySurvey);
  add(ri,'1669-05-24',null,'english','Westerly • Pawcatuck town core',pawcatuckLots,
    'The Rhode Island Assembly incorporated Westerly on May 14 Old Style. The outline retains the documented east-bank village core. The town’s claimed jurisdiction also included country later divided into Charlestown, Richmond and Hopkinton. Its larger seventeenth-century limits and the competing Connecticut claim remain distinct.',
    'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/survey_pdfs/westerly.pdf');
  const greenwichSurvey = 'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/survey_pdfs/east_greenwich.pdf';
  const clarkeSurvey = 'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/national_pdfs/richmond/rich_lewiston-avenue-106_samuel-clarke-farm.pdf#page=17';
  const clarkeFarm = [4638,5528];
  add(ri,'1661',null,'claim','Wuttiashtant • Wayunckeke to Pamechipsk',[4826,4510],
    'Providence proprietors Thomas Olney Sr., John Brown and Roger Williams acquired an interest from Nipmuc sachem Wuttiashtant between Wionkhiege and Wolf Hill. The town appointed viewers to consider a settlement. The point represents the vicinity of the two hills. The surveyors’ charge supplies no perimeter. Smithfield Comprehensive Plan, historical resources.',
    'https://planning.ri.gov/sites/g/files/xkgbur826/files/documents/comp/2017/Smithfield-comp-plan-9-29-R-2017.pdf#page=226');
  add(ri,'1663-07-13',null,'claim','William Hawkins • Wayunkeake at Reaper Brook',[4826,4556],
    'On July 3 Old Style Providence granted Hawkins fifty acres near present Greenville Avenue on both sides of the brook. He was to build, cut hay and live there for three years. Early sale or removal required the town’s consent. The point locates the brook near the Smithfield–Johnston line. Neither the house nor the parcel corners have been located.',
    'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/survey_pdfs/smithfield.pdf#page=50');
  add(ri,'1662',null,'claim','Wannumachon • Stanton and Gardiner purchase',clarkeFarm,
    'Narragansett sachem Wannumachon conveyed an interest to Robert Stanton and George Gardiner in a neck described as one mile wide and five miles long, between the Beaver and Usquepaug rivers, south to the Pawcatuck. The point locates the southern part of the neck. Its northern limit is unregistered. Brayton, pp. 101–109, cited in the Samuel Clarke Farm nomination, section 8.',clarkeSurvey);
  add(ri,'1692',null,'claim','Westerly • Joseph Clarke’s overlapping town grant',clarkeFarm,
    'Westerly granted Joseph Clarke two hundred acres east of Beaver River and north of the Pawcatuck, overlapping the earlier purchase. He requested a survey. The point identifies the farm vicinity. The present forty-acre registered historic property covers only part of the grant. Westerly Town Records and Land Evidence I, p. 138.',clarkeSurvey);
  add(ri,'1694',null,'claim','Joseph Clarke • purchase from the Stanton and Gardiner heirs',clarkeFarm,
    'To secure his title under the overlapping town grant Clarke purchased the same two hundred acres from the earlier purchasers’ heirs. His subsequent deed to Samuel recited long-standing occupation and improvements. Westerly Land Evidence I, p. 138 and II, p. 100.',clarkeSurvey);
  add(ri,'1677-11-10',null,'claim','East Greenwich • 5,000-acre township grant',[4934,5031],
    'The October 31 Old Style charter allotted 500 acres near the sea for house lots and 4,500 acres for farms. The earliest plat is missing and the later 1716 survey incorporates boundary changes. The point identifies the Greenwich Cove locality.',greenwichSurvey);
  add(ri,'1678',null,'english','East Greenwich • Greenwich Cove house-lot district',
    [[4901,5006],[4939,5001],[4957,5012],[4951,5039],[4934,5057],[4904,5048]],
    'The town was divided in 1678. Its charter reserved 500 acres by Greenwich Cove for the town lots. The outline approximates that coastal civic district between the cove and inland ridge. Connecticut’s wider jurisdictional claim and the exact edges of the farm divisions remained separate.',
    'https://eghps.org/cpage.php?pt=8');
  add(ri,'1675','1675-12-29','contested','Narragansett refuge and neutrality negotiations',null,
    'Narragansett people sheltered Wampanoag refugees. The Nation describes an alliance. The National Park Service records an October neutrality agreement followed by a demand to surrender refugees. The distinction matters for interpreting control before the attack.',kingPhilip);
  add(ri,'1675-12-29',null,'indigenous','Narragansett and Niantic communities after Great Swamp',null,
    'The attack on the winter settlement killed and dispersed families. The Narragansett Nation describes survivors retreating into southern forests and swamps. Neither the attack nor colonial purchases establish the limits of surviving communities.',narragansett);

  add(ply,'1500',null,'unresolved','Mainland Wampanoag, Cape and islands beyond documented places',null,
    'Wampanoag tribal history identifies numerous communities in southeastern Massachusetts and eastern Rhode Island. Local leaders exercised different powers. Neither the earliest divisions nor all inland and inter-island limits can be reconstructed for each generation.',wampanoag);
  add(ply,'1500','1642','indigenous','Wampanoag communities of Noepe',noepe,
    'The Aquinnah Tribe identifies sustained Wampanoag occupation of Noepe and thousands of island inhabitants in the 1500s. The shoreline encloses several communities. Divisions among island sachems are unresolved. A separate settlement point appears with the Mayhews.',wampanoag);
  add(ply,'1642',null,'indigenous','Aquinnah Wampanoag at the western end of Noepe',[6103,5784],
    'The Tribe identifies the Aquinnah cliffs and continuing tribal lands. Colonization and missionization changed landholding in different parts of Noepe. The evidence supports this community and offshore resource use without a surveyed seventeenth-century perimeter.',wampanoag);
  add(ply,'1643','1650','indigenous','Chappaquiddick sachem Pahkehpunnassoo',[6700,5680],
    'The tribal history names a Chappaquiddick sachem who challenged the influence of Hiacoome, a Wampanoag convert, in the early mission years. This evidence window identifies a local political authority. His full tenure is undated.', 'https://wampanoagtribe-nsn.gov/ancientways');
  add(ply,'1500','1659','indigenous','Wampanoag sachemships of Nantucket',nantucketIsland,
    'The island contained multiple Wampanoag communities under local sachems. The shoreline gives their shared island setting. The historical account identifies later leaders but supplies no internal sixteenth-century district lines.',nantucket);
  const forrett = 'https://www.seekingmyroots.com/members/files/H003424.pdf';
  const gayHead = 'https://www.bia.gov/sites/default/files/dup/assets/as-ia/ofa/petition/076_wmpghd_MA/076_pf.pdf';
  const aquinnah = [6103,5784];
  add(ply,'1662',null,'contested','Brenton claim at Aquinnah (Gay Head)',aquinnah,
    'William Brenton obtained a deed from Wamsutta, a mainland sachem. Local sachem Nohtoaksset resisted the claim. Brenton did not establish residence. The point marks the existing Aquinnah settlement. Bureau of Indian Affairs, Gay Head petition historical report, pp. 16–17.',gayHead);
  add(ply,'1675',null,'indigenous','Aquinnah • Ompohhannut’s quarter share',aquinnah,
    'A twelve-member jury called by Mittark, his council and people at Gay Head heard testimony and upheld Ompohhannut’s right to a quarter share. The decision was deposited in the Dukes County deed records. The undivided share has no registered parcel boundary. Gay Head petition historical report, p. 16.',gayHead);
  add(ply,'1684-10-30',null,'claim','Nashowaquidsae • Joseph Mittark deed',aquinnah,
    'Joseph Mittark conveyed the neck east of Gay Head to John Mayhew. The point marks nearby Aquinnah. The older settlement name and the deed locate the vicinity, but the neck boundary remains unresolved. Gay Head petition historical report, pp. 16–17, citing Massachusetts House report of 1856, pp. 6–7. Deed dated 20 October 1684 Old Style.',gayHead);
  add(ply,'1685-05-05','1685-05-22','deed-extent','Manor of Martin’s Vineyard • Dongan patent',noepe,
    'New York governor Thomas Dongan patented Martha’s Vineyard, the Elizabeth Islands and Noman’s Land as a manor to Matthew Mayhew. The polygon represents the Vineyard component on the existing shore mask. This instrument overlapped earlier titles. New York Land Patents V, pp. 56–60 (English Manuscripts XXXII:60), 25 April 1685 Old Style.', 'https://www.newyorkfamilyhistory.org/knowledgebase/manors-new-york-part-one');
  add(ply,'1685-05-22',null,'claim','Vineyard manor reconveyance • retained holdings',aquinnah,
    'Matthew Mayhew conveyed the manor to Governor Dongan with exceptions for lands previously conveyed and interests retained by Mayhew. The point marks Gay Head, where Dongan asserted a proprietary interest. A full island polygon would include the excepted holdings. Banks, History of Martha’s Vineyard I, pp. 175–177, deed of 12 May 1685 Old Style.', 'https://www.newyorkfamilyhistory.org/knowledgebase/manors-new-york-part-one');
  add(ply,'1687-05-16',null,'contested','Aquinnah • contested Mittark–Mayhew conveyance',aquinnah,
    'Joseph Mittark conveyed an interest at Gay Head to Matthew Mayhew, Dongan’s agent, for £30. Residents protested that the transfer violated a 1681 covenant against alienation. A later inquiry disputed the covenant’s authenticity, and residents continued contesting the decision. The point locates Aquinnah. Gay Head petition historical report, p. 17, deed of 6 May 1687 Old Style.',gayHead);
  add(ply,'1641-10-23','1659-07-12','deed-extent','Mayhew’s proprietary claim to Nantucket',nantucketIsland,
    'James Forrett, agent for the Earl of Stirling, granted Thomas Mayhew, his son Thomas and their associates settlement rights on Nantucket and two adjacent small islands. Annual acknowledgment was due to Stirling. The polygon uses the existing Nantucket shore envelope for the named island. The two small islands are unnamed in the text. Wampanoag sachems continued to negotiate individual land transactions. Indenture of 13 October 1641 Old Style, Wightman, The Mayhew Manor, pp. 7–8.',forrett);
  add(ply,'1641-11-02','1641-11-04','deed-extent','Forrett enlargement • Martin’s Vineyard and Elizabeth Islands',noepe,
    'Forrett extended the Nantucket terms to Thomas Mayhew, his son and associates for planting on Martha’s Vineyard and the Elizabeth Islands. He recited that Nantucket had yet to be wholly surrendered. The polygon marks the Vineyard component only. Wampanoag communities continued on the islands. Edgartown Records I, p. 11, 23 October 1641 Old Style. Wightman, pp. 8–9.',forrett);
  add(ply,'1641-11-04','1685-05-05','deed-extent','Capawok • competing Gorges grant of Martha’s Vineyard',noepe,
    'Richard Vines, acting for Ferdinando Gorges, granted Thomas Mayhew and associates rights to settle Capawok (Martha’s Vineyard, Noepe), subject to an annual acknowledgment. The same island was already named in the Stirling grant issued by Forrett on November 2 Gregorian. This outline carries both overlapping English proprietary claims until the Dongan patent. The polygon uses the existing shore envelope. The grant supplies no internal boundaries or acreage. Edgartown Records I, p. 9, 25 October 1641 Old Style. Wightman, pp. 9–10.',forrett);
  add(ply,'1659',null,'indigenous','Nantucket Wampanoag sachems and retained lands',null,
    'Sachems Wanackmamack and Nickanoose negotiated with the proprietors. Wampanoag-written legal instruments also document the authority of Askammapoo and her delegation to Daniel Spotso. Purchases accumulated in parcels and left Indigenous land elsewhere on the island.',nantucket);
  const tuckernuckIsland = [[6942,5800],[6970,5800],[7005,5826],[7046,5817],
    [7103,5823],[7110,5857],[7094,5887],[7076,5887],[7042,5868],[6980,5843],[6940,5812]];
  const nantucketDeeds = 'https://www.gutenberg.org/files/70447/70447-h/70447-h.htm';
  add(ply,'1659-07-12','1687-07-07','deed-extent','Mayhew’s Nantucket patent rights to nine purchasers',nantucketIsland,
    'Mayhew conveyed his English patent interest on July 2 Old Style. The outline shows Nantucket as named in the instrument. He retained a twentieth share and a choice of neck. The purchasers negotiated separate deeds with Wampanoag landholders, whose houses, planting and land rights continued.',nantucketDeeds);
  add(ply,'1687-07-07',null,'deed-extent','Dongan patent to the trustees of Sherburne',nantucketIsland,
    'On June 27 Old Style Dongan granted corporate rights to the Sherburne trustees. On land that Wampanoag proprietors still held, the trustees received an exclusive right to purchase. This outline depicts the patent scope with its existing Indigenous land interests.',
    'https://www.gutenberg.org/files/70447/70447-h/70447-h.htm');
  add(ply,'1659-10-20','1662-03-02','deed-extent','Mayhew’s Tuckernuck patent conveyance',tuckernuckIsland,
    'On October 10 Old Style Thomas Mayhew conveyed his patent interest on Tuckernuck to four members of the Coffin family. The island establishes the asserted geographic scope. Wampanoag title was the subject of a later, separate deed.',
    'https://upload.wikimedia.org/wikipedia/commons/4/4d/The_life_of_Admiral_Sir_Isaac_Coffin%2C_baronet%2C_his_English_and_American_ancestors%3B_%28IA_lifeadmiralsiris00amor%29.pdf');
  add(ply,'1662-03-02',null,'deed-extent','Wanackmamack’s undivided Tuckernuck interest',tuckernuckIsland,
    'Wanackmamack conveyed a half interest to the Coffins on February 20, 1661/62 Old Style. The outline locates the entire island because the deed gives no line dividing the half interest. A second payment depended on determining the sachem’s ownership, and Ahkeiman later asserted a competing claim.',nantucketDeeds);
  const nantucketSurvey = 'https://www.nantucket-ma.gov/DocumentCenter/View/37711/National-Historic-Landmark-Registration-Report-PDF';
  const sherburnePlan = 'https://www.nantucket-ma.gov/DocumentCenter/View/12329/Building-With-Nantucket-In-Mind-1992-PDF#page=22';
  add(ply,'1659','1660','english','Macy party at Madaket Harbor',[7154,5901],
    'The first party wintered beside Madaket Harbor. The landmark survey places its shelter in the harbor vicinity. Its lot boundaries are unknown.',nantucketSurvey);
  add(ply,'1660','1661','english','Nantucket proprietors in the northern pond district',[7280,5878],
    'Households settled around the ponds west of the Great Harbor. The 1661 selection of home lots provides the first mapped layout.',nantucketSurvey);
  // Separate outlines for the detached groups hatched in figure 11. Register the
  // plan locally to Capaum, Hummock Pond and the two harbors on the artwork.
  const nantucketLots = [
    ['western arm of Hummock Pond', [[7238,5928],[7246,5903],[7273,5877],[7281,5875],[7286,5879],[7282,5885],[7278,5884],[7256,5904],[7250,5927]],'1678'],
    ['west of Capaum', [[7268,5866],[7285,5865],[7286,5873],[7267,5873]],'1678'],
    ['east of Capaum', [[7297,5855],[7314,5855],[7313,5864],[7296,5864]]],
    ['eastern inland lots', [[7318,5875],[7335,5873],[7333,5887],[7316,5887]]],
    ['head of Hummock Pond', [[7287,5882],[7304,5882],[7308,5894],[7293,5896]]],
  ];
  for (const [locality, ring, until = null] of nantucketLots) {
    add(ply,'1661',until,'english','Nantucket home lots • ' + locality,ring,
      'The proprietors selected home lots in 1661. Figure 11 of the town’s architectural history locates this group (' + locality + ') within the dispersed settlement. The edges approximate the hatched group on the plan. Wampanoag communities and landholdings continued elsewhere on the island.',sherburnePlan);
  }
  add(ply,'1673','1692-05-26','english','Sherburne, Nantucket, under New York',[7280,5878],
    'Governor Lovelace renamed the existing town Sherburne. Its homes still lay in the northern pond district. Wampanoag residents continued to exercise authority through their own leaders and transactions.',nantucketSurvey);
  add(ply,'1678',null,'english','Sherburne • Wescoe Acre Lots',[[7346,5876],[7354,5874],[7355,5878],[7347,5880]],
    'The proprietors laid out twenty acre lots on the west side of the Great Harbor. Each strip measured two by eighty rods. The outline estimates the block between the harbor and Gardner Street, bounded on the south by Liberty Street. The early home lots near Capaum remained occupied.',nantucketSurvey);
  const greatHarborLots = [[6624,5635],[6631,5636],[6627,5642],[6623,5647],[6624,5655],[6629,5665],[6631,5673],[6621,5675],[6616,5663],[6613,5654],[6614,5645],[6619,5639]];
  add(ply,'1642','1654','english','Mayhew settlement on eastern Noepe',[6614,5648],
    'The Mayhews established their settlement near the harbor opposite Chappaquiddick. The grant authorized settlement and purchases. The sachems retained substantial local powers.',islandCourt);
  add(ply,'1654','1671-07-18','english','Great Harbor • west-shore home lots',greatHarborLots,
    'By 1654 the settlers had apportioned the west harbor frontage among twenty-five landowners. The outline follows the inhabited waterfront toward Katama, opposite Chappaquiddick. Lot depths varied. Planting fields and woodlots farther inland are outside this approximation.', 'https://www.edgartown-ma.us/home/showpublisheddocument/12094/637404240458100000');
  add(ply,'1602-06-04','1602-06-28','english','Gosnold expedition at Cuttyhunk',[5851,5608],
    'Temporary fortified post in the vicinity of Westend Pond on Cuttyhunk. A later site description estimated the islet at half an acre. The artwork omits the islet. The point marks the adjacent shore. Expedition member John Brereton dates departure to June 18 Old Style.',
    'https://upload.wikimedia.org/wikipedia/commons/6/69/A_briefe_and_true_relation_of_the_discouerie_of_the_north_part_of_Virginia-_being_a_most_pleasant%2C_fruitfull_and_commodious_soile-_-_made_this_present_yeere_1602_%28IA_briefetruerelati00brer%29.pdf');
  add(ply,'1600','1616','indigenous','Patuxet community at Town Brook',[6331,4352],
    'Early accounts and archaeology place a Native village at the harbor and planting grounds inland. The bounds of its sachemship have not been surveyed.', 'https://npgallery.nps.gov/GetAsset/25464586-79c7-423d-8048-307ee7d26223/');
  add(ply,'1616','1621-01-04','unresolved','Patuxet during and after the epidemic',[6331,4352],
    'Between 1616 and 1619 epidemic disease devastated the coast. Samoset’s later account identifies Patuxet. It does not establish a transfer of jurisdiction to settlers.', 'https://plimoth.org/yath/unit-1/arrival-of-samoset-excerpt-from-mourts-relation');
  add(ply,'1621-01-04','1622-03','english','Plymouth at Patuxet · founding settlement',plymouthFounding,
    'Occupied settlement. Construction of the first Common House began on December 25, 1620 Old Style (January 4, 1621 on this Gregorian timeline). The small outline marks the approximate building site near lower Leyden Street, just north of Town Brook, at the Wampanoag village site of Patuxet. The precise founding perimeter is unknown.',plyArchaeology);
  add(ply,'1622-03','1692-05-26','english','Plymouth at Patuxet · palisaded village core',plymouthCore,
    'Occupied settlement. By March 1622 the palisade enclosed the village along Leyden Street between the harbor and Burial Hill. The polygon approximates that early core. Plymouth later expanded beyond it, and the enclosure changed.',
    'https://www.plymouth-ma.gov/DocumentCenter/View/6812/22426-Addendum-1?bidId=');
  add(ply,'1623',null,'english','Plymouth cultivation · North Street allotments',
    [[6325,4346],[6336,4345],[6337,4348],[6332,4350],[6327,4349]],
    'Cultivation allotments. The 1623 division placed several Fortune households’ lots immediately north of the palisade. The archaeological reconstruction puts them between the village and the north side of present North Street, with narrow fronts facing the harbor. The outline marks the approximate group of plots. The duration of individual allotments is unknown.',
    'https://plymoutharch.com/wp-content/uploads/2015/05/final-report.pdf');
  add(ply,'1623',null,'english','Plymouth cultivation · south of Town Brook',
    [[6325,4361],[6335,4358],[6338,4361],[6335,4365],[6325,4366]],
    'Cultivation allotments. The 1623 land division placed plots on the south side of Town Brook, including land toward today’s Training Green. The compact outline locates the near-town fields approximately. Some grants extended farther toward Hobshole Brook and Eel River. Individual sidelines and the duration of particular allotments are unknown.',
    'https://www.plymouth-ma.gov/DocumentCenter/View/7123/2024-OSRP-_-Final-Draft-Plan_12192024');
  const rockyNook = [[6253,4253],[6260,4254],[6264,4258],[6262,4262],[6253,4261]];
  add(ply,'1628','1639-02-12','english','Plymouth outlying settlement · Rocky Nook',rockyNook,
    'Occupied settlement. John Jenney is reported to have moved from Plymouth to Rocky Nook near the Jones River in 1628. The outline marks the approximate homesite vicinity beside the later Howland site. Jenney conveyed his holding to John Howland on February 2, 1638/39 Old Style. This footprint does not define the full holding.',
    'https://alden.org/content/aldenhistory1.pdf');
  add(ply,'1639-02-12',null,'english','Howland holding · Rocky Nook',rockyNook,
    'John Howland bought roughly 100 acres at Rocky Nook from John Jenney. The outline follows the homesite vicinity on the Jones River peninsula. The full deed boundaries remain unresolved. Plymouth Colony Records XII, page 41.',
    'https://pjhs.starchapter.com/images/downloads/Howland_Records/chapter_3.pdf');
  add(ply,'1621-04-01','1653','indigenous','Ousamequin and the Pokanoket–Plymouth alliance',sowams,
    'Ousamequin negotiated reciprocal obligations at Plymouth on March 22 Old Style. Sowams around the Warren and Bristol peninsulas was his political center. The inland margin is approximate. Other Wampanoag sachems negotiated for themselves.', 'https://plimoth.org/yath/unit-2/plymouth-pokanoket-alliance');
  add(ply,'1653','1661','indigenous','Ousamequin’s retained Mount Hope lands',[5296,4970],
    'The Sowams purchase excluded ancestral lands at Mount Hope. The earlier regional footprint is withdrawn because individual purchases and retained land had different limits.',bristol);
  add(ply,'1661','1662','indigenous','Wamsutta, sachem of Pokanoket',[5296,4970],
    'Wamsutta succeeded his father Ousamequin. The Mount Hope point marks the community’s seat. It does not imply political control of every Wampanoag town.',localLeaders);
  add(ply,'1662','1675-07-04','indigenous','Metacom, sachem of Pokanoket',[5296,4970],
    'Metacom succeeded his brother Wamsutta. His political seat was at Mount Hope. Local leadership also continued at Pocasset, Sakonnet and other Wampanoag communities.',localLeaders);
  add(ply,'1675-07-04','1676-08-22','contested','Pokanoket and Plymouth forces around Mount Hope',[5296,4970],
    'Fighting spread from Swansea and forced Metacom from his seat. The point marks the contested home country, not his whereabouts on each day. He died near Mount Hope on August 12 Old Style.',bristol);
  add(ply,'1676-08-22','1680','claim','Competing colonial claims to Mount Hope',[5296,4970],
    'After Metacom’s death, Massachusetts Bay, Plymouth, Rhode Island and Connecticut claimed Mount Hope. Plymouth later prevailed. The claims date from conquest and describe no agreed division among Wampanoag survivors.',bristol);
  const southeastSurvey = 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/regional-reports/archives/SoutheasternMA.pdf';
  const bridgewaterRecords = 'https://plymouthcolony.net/magenweb/plymouthcounty/cdates.html';
  add(ply,'1630-01-23','1691-10-17','claim','Plymouth Colony land and trading patent',null,
    'The Council for New England confirmed William Bradford and his associates in a Plymouth tract between the Coahassett (Conahassett) and Narragansetts rivers and the Atlantic. Two lines were to run west from the river mouths to the furthest extent of Pokenacutt (Sowamsett). That extent is not fixed on this map. Half of each named river was included. A separate clause granted a trading tract on the Kennebec. January 13, 1629/30 Old Style. The polygon for any later town or provincial boundary would describe a different instrument.',
    'https://avalon.law.yale.edu/17th_century/mass02.asp');
  add(ply,'1636','1643-03-17','english','Scituate town on the North River',[6222,3801],
    'Settlement spread north from Plymouth Bay. The historical survey dates Scituate as a town to 1636. The point marks the town vicinity.',southeastSurvey);
  add(ply,'1637','1641-03-11','english','Duxbury town on Plymouth Bay',[6297,4183],
    'Plymouth families established farms around Duxbury Bay before Duxbury became a town in 1637.',southeastSurvey);
  add(ply,'1640','1643-03-17','english','Marshfield town at Green Harbor',[6321,4074],
    'Farms around Green Harbor formed part of the northern expansion from Plymouth. The regional survey dates the founding of Marshfield to 1640.',southeastSurvey);
  const satucketDeed = 'https://www.pilgrimhall.org/in-their-own-right/';
  // Use the registered East Bridgewater locality for the Satucket transaction.
  const satucket = [5837,4161];
  add(ply,'1645','1649','claim','Plymouth authorizes Duxbury to purchase land',satucket,
    'The General Court authorized Duxbury inhabitants to purchase land from Indigenous owners. The marker identifies the area of the later Satucket purchase. The authorization preceded a negotiated deed.',satucketDeed);
  add(ply,'1649','1656','claim','Bridgewater purchase from Ousamequin',satucket,
    'Ousamequin conveyed the Satucket tract to Myles Standish, Samuel Nash and Constant Southworth for Duxbury. The surviving deed gives seven-mile calls north, west and south from the Satucket weir. Damage to the deed interrupts the remaining boundary description. The marker locates the East Bridgewater vicinity.',satucketDeed);
  // The Blackwater boundary reaches the western shore of Duxbury Bay.
  // Plymouth's separately reserved island and outer headlands lie across the bay.
  const blackwaterLine = [[6209,4230],[6225,4221],[6254,4216],[6273,4218]];
  const plyCourtOrders = 'https://archive.org/details/recordsofcolonyo0102newp';
  const duxburyHistory = 'https://tile.loc.gov/storage-services/public/gdcmassbookdig/historyoftownofd02wins/historyoftownofd02wins.pdf';
  add(ply,'1632','1641-03-11','english','Duxbury • meetinghouse and the Nook',
    [[6292,4178],[6304,4178],[6311,4187],[6315,4199],[6324,4206],[6321,4218],
      [6297,4217],[6289,4210],[6302,4203],[6304,4194],[6297,4189]],
    'Families had used farms on this shore seasonally. A resident church took shape in 1632. The first meetinghouse and burying ground on the way to Captain’s Nook, and the farms on the Nook itself, locate this settlement. The outline is approximate and excludes the wider commons and inland farms.', 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/dux.pdf');
  add(ply,'1636','1643-03-17','english','Green Harbor • resident Winslow household at Careswell',[6321,4074],
    'Winslow received land in 1632 and moved his family permanently to Careswell in 1636. The estate history places the earliest dwelling near the later family house. The estate perimeter and the boundaries of neighboring farms are unresolved.', 'https://www.winslowhouse.org/generations-of-history');
  const clarksIsland = [[6371,4209],[6385,4206],[6394,4216],[6390,4230],[6377,4237],[6371,4228]];
  const saquishGurnet = [[6375,4241],[6393,4234],[6404,4221],[6426,4211],[6428,4203],
    [6436,4203],[6458,4221],[6460,4238],[6443,4245],[6422,4239],[6393,4258],[6375,4257]];
  const harborCommons = 'https://upload.wikimedia.org/wikipedia/commons/5/56/Collections_%28IA_collectionss2v3mass%29.pdf';
  add(ply,'1639-01-17',null,'english','Plymouth • Clark’s Island',clarksIsland,
    'The January 7, 1638/39 Old Style court order reserved the island and its woods to Plymouth. The June 1678 description of Duxbury expressly excluded this island from that town’s jurisdiction. The artwork supplies the island shore. Its exact shape changed over time.',harborCommons);
  add(ply,'1639-01-17',null,'english','Plymouth • Saquish and Gurnet’s Nose',saquishGurnet,
    'The court assigned these two harbor headlands and their woods to Plymouth. In 1678 it expressly excepted both from Duxbury’s beach jurisdiction. The dry-land mask follows the illustrated spits; the exact seventeenth-century beach junction is uncertain.',harborCommons);
  add(ply,'1639-01-17','1640-11-12','english','Plymouth • Eel River Beach',
    [[6350,4287],[6364,4287],[6387,4332],[6414,4361],[6404,4370],[6371,4337],[6351,4305]],
    'The court assigned Eel River Beach, now Plymouth Beach, to the town in the same order as the outer harbor headlands. Its narrow spit protects the main settlement. The mainland township footprint includes the beach from November 1640.',harborCommons);
  // Follow the North and Indian Head drainage from the historical outlet
  // at Rexhame to Indian Head Pond, including Indian Head Brook upstream.
  const northRiver = [[6311,3953],[6298,3943],[6280,3920],[6270,3912],[6260,3888],
    [6254,3874],[6246,3856],[6234,3850],[6220,3850],[6213,3857],[6209,3867],
    [6201,3864],[6193,3870],[6184,3864],[6178,3865],[6173,3874],[6166,3877],
    [6155,3874],[6150,3884],[6134,3881],[6126,3880],[6122,3896],[6119,3904],
    [6126,3914],[6133,3932],[6130,3944],[6137,3956],[6139,3975],
    [6133,3973],[6126,3981],[6121,3979],[6113,3987],[6108,3984],[6098,3997],
    [6086,3987],[6077,3985],[6075,4001],[6060,4014]];
  const headwaters = [[6049,4011],[6033,4014],[6013,4025],[6002,4033],[6008,4041],
    [6014,4050],[6010,4066],[6007,4085],[6011,4106],[6012,4134]];
  add(ply,'1643-03-17',null,'english','Scituate • North River and Indian Head Pond township',
    [[5940,3850],[6118,3702],[6116,3684],[6131,3650],[6156,3645],[6170,3646],
      [6326,3900],[6323,3952],...northRiver,...headwaters],
    'Plymouth’s March 7, 1642/43 Old Style court order follows the river to Indian Head Pond, then Accord Pond and the intercolonial line to the sea. Bound Brook and Cohasset Harbor anchor the northern end. At Humarock the North River formerly flowed south to Rexhame. The 1898 inlet is younger than the survey. This footprint covers the principal township. Scituate’s additional Two Mile tract on the other bank depended on earlier allotments whose ends are uncertain. Indigenous rights inside the court district are not delineated by this order.',plyCourtOrders);
  add(ply,'1640-12-10',null,'claim','Scituate • conditional Two Mile tract on the North River',[6130,3925],
    'The November 30 Old Style order allowed two miles upstream and up to one mile inland after existing allotments exceeding 500 acres were measured. The historic Two Mile district lay on the Marshfield side. The order alone cannot establish the position of its first stake or its full width.', 'https://www.woodworth-ancestors.com/resources/earlyplantersofscituate-hpratt.pdf');
  const marshfieldDivision = [[6138,3961],[6198,4020],[6238,4059],[6264,4072],
    [6283,4088],[6301,4108],[6333,4095],[6360,4083]];
  const duxburyCoast = [[6355,4108],[6353,4126],[6371,4154],[6366,4211],[6345,4240]];
  const plymouthPath = [[6164,4176],[6123,4129],[6084,4080],[6074,4050],[6060,4014]];
  add(ply,'1641-03-11',null,'english','Duxbury • township from Blackwater to the Massachusetts Path',
    [...blackwaterLine,...duxburyCoast.slice().reverse(),...marshfieldDivision.slice().reverse(),
      ...northRiver.slice(northRiver.findIndex(p => p[0] === 6139)),...plymouthPath.slice(0,-1).reverse()],
    'The court session of March 1, 1640/41 Old Style used the Massachusetts Path from Blackwater to the North River. The early ford was at the Indian Head River, before the 1656 bridge. The agreement of December 1640 locates the Green Harbor division, refined in 1643. The path and inland corners are generalized. Neighboring inhabitants retained particular grants and common grazing rights. The independent Bridgewater purchase and the eastern beach are outside this footprint.',duxburyHistory);
  add(ply,'1643-03-17',null,'english','Marshfield • Green Harbor and South River district',
    [...marshfieldDivision,[6388,4076],[6385,4041],[6330,3944],...northRiver.slice(0,11),
      [6204,3882],[6192,3899],[6183,3924],[6177,3946],[6155,3961]],
    'The March 7 Old Style order extended the Parting Rock line northwest to the North River and included Edward Bumpas’s land by Green Harbor. The earlier agreement names South River and the bridge over Green Harbor Fresh. The eastern marsh was divided separately in 1674. The map follows the coastal settlements and leaves room on the east bank of the North River for Scituate’s Two Mile allotments. Individual holdings, the Pooles tree and the inland edge of those allotments cannot be located securely.',plyCourtOrders);
  add(ply,'1678-06',null,'english','Duxbury • outer beach jurisdiction',
    [[6355,4108],[6355,4086],[6363,4076],[6370,4081],[6371,4107],[6407,4160],
      [6436,4203],[6428,4203],[6407,4188],[6378,4148],[6363,4128]],
    'The June court extended Duxbury jurisdiction down the beach from the Marshfield line. It explicitly excepted Gurnet, Saquish and Clark’s Island and preserved private land and meadow rights. The sand barrier has moved. The drawing follows the artwork’s shore and stops where the reserved headlands begin.',duxburyHistory);
  add(ply,'1640-11-12',null,'english','Plymouth township bounds set by the court',
    [[6060,4230],...blackwaterLine,[6305,4260],[6349,4272],[6450,4265],
      [6585,4447],[6675,4673],[6555,4702],[6340,4654],[6200,4535],[6080,4395]],
    'The court set town jurisdiction on November 2 Old Style. Its order set an approximate eight-mile inland reach from the coast, with the Sandwich line in the south and a brook near the Duxbury commons in the north. The footprint generalizes those lines and omits the uncertain extension for South Meadows toward Agawam. The separate occupied village core shows settlement at a smaller scale.',
    'https://upload.wikimedia.org/wikipedia/commons/f/f9/Annual_report_of_the_Town_of_Plymouth%2C_MA_%28IA_annualreportofto1636unse%29.pdf');
  add(ply,'1656','1662','english','Bridgewater township',[5766,4307],
    'Plymouth established a separate township from part of Duxbury. The point marks its vicinity.',bridgewaterRecords);
  add(ply,'1662','1686-03-12','english','Bridgewater township after additional grant',[5766,4307],
    'The colony granted additional lands to Bridgewater. The point identifies the township. The added tract boundaries are unresolved here.',bridgewaterRecords);
  add(ply,'1686-03-12',null,'english','Bridgewater • township bounds agreed with neighbors',
    [[5585,4022],[5768,4030],[5945,4093],[5982,4234],[5953,4400],[5832,4471],[5728,4438],[5627,4276]],
    'On March 2, 1685/86 Old Style the Plymouth court acknowledged the bounds settled with adjoining towns. The sketch uses the surveyed Taunton line on the west and the distance calls from the town center. The pond and river crossings on the south and the adjoining town lines on the east remain approximate. The earlier Satucket deed and the later agreement establish different extents.',
    'https://ldsgenealogy.com/MA/books/History-of-Bridgewater-Massachusetts-part-2.htm');
  const bristolDeed = 'https://storage.googleapis.com/stateless-navigator-rihs-org/3550/13/35_Rebel-Treatment-of-the-Tories-During-the-Revolution.pdf';
  // The deed covers the two named necks south of Sowams. The land mask clips
  // the marine sides of this envelope. The cross-neck line is approximate.
  const mountHopeNecks = [[5206,4915],[5230,4894],[5300,4894],[5350,4915],
    [5351,5050],[5320,5085],[5200,5085],[5190,4970]];
  add(ply,'1680-09-24','1681-09-11','deed-extent','Mount Hope and Poppasquash Grand Deed',mountHopeNecks,
    'Plymouth conveyed the two necks to John Walley, Nathaniel Oliver, Nathaniel Byfield and Stephen Burton on September 14 Old Style. The land lay south of Sowams between Narragansett and Mount Hope bays. The northern line is approximate. Rhode Island continued to claim the area.',bristolDeed);
  add(ply,'1681-09-11',null,'english','Bristol township on the Mount Hope lands',mountHopeNecks,
    'The proprietors and inhabitants organized locally and chose the name Bristol on September 1 Old Style. Plymouth incorporation was a separate event. The polygon shows the earlier conveyance around the smaller waterfront plan. The cadastral reconstruction shows subsequent allotments through the 1690s. The competing Rhode Island claim persisted.',
    'https://www.bristolri.gov/DocumentCenter/View/573/Settlement-and-Early-History-of-Bristol-PDF');

  const plymouthTownDates = 'https://www.sec.state.ma.us/divisions/cis/historical/incorporation-settlement.htm';
  // Master-artwork points use the existing town layer's registered localities.
  const shawmeCore = [[6775,4833],[6785,4831],[6797,4840],[6798,4854],
    [6786,4857],[6775,4848]];
  const sandwichHistory = 'https://sandwichhistory.org/about-history/history/';
  add(ply,'1637','1639-06-14','english','Sandwich plantation • Shawme settlement core',shawmeCore,
    'Plymouth authorized settlement in April 1637. The early village formed near the Shawme mill stream and the later town-house site. The outline fits the approximate village core inland of the bay throughout the plantation phase. It leaves the outlying farms and the larger conditional grant unresolved.',sandwichHistory);
  add(ply,'1639-06-14','1681-07-23','english','Sandwich township • Shawme civic core',shawmeCore,
    'Sandwich sent deputies to the Plymouth General Court session of June 4 Old Style. The town house and grist mill anchored the early civic and agricultural center. The polygon retains the local core at Shawme without assigning the limits of the wider township.',
    'https://archive.org/details/recordsofcolonyo0102newp/page/126/mode/2up');
  add(ply,'1639','1692','english','Barnstable • Cobb’s Hill settlement',
    [[6974,4919],[6983,4916],[6993,4915],[7001,4917],[7000,4922],[6986,4924],[6974,4925]],
    'Barnstable’s preservation survey places one cluster of permanent settlement at Cobb’s Hill in 1639, on the trail south of Barnstable Harbor. The outline follows the ridge occupied by these households. Other households settled separately around Pond Village.', 'https://barnstable.gov/BoardsCommittees/CommunityPreservation/Project_Information/Historic-Preservation-Plan--.pdf');
  add(ply,'1639','1641-06-27','english','Yarmouth • northern settlement at Mattacheese',
    [[7052,4912],[7060,4908],[7069,4907],[7078,4909],[7079,4913],[7067,4915],[7056,4917]],
    'The Taylor–Bray archaeological survey places the first permanent English households along the northern trail in 1639, near the later meetinghouse. The outline approximates the settled frontage. Mattacheese and Nobscusset sachems retained interests nearby. A Native community on the Bass River was still documented in 1674.', 'https://plymoutharch.com/wp-content/uploads/2014/11/50079782-Reconnaissance-Report-on-the-Taylor-Bray-Farm-Richard-Taylor-1640-Homesite.pdf');
  // The 1641 order uses both shores. Bound Brook stayed the northern end
  // when the Purchasers and Yarmouth moved their southern line in 1681.
  const stonyCoveLine = [[7044,4860],[7042,4884],[7043,4907],[7041,4917],[7014,5040]];
  const quivettLine1681 = [[7280,4762],[7282,4807],[7274,4864],[7265,4946],[7261,5025]];
  // The court reserved land from Nobscusset Pond to the bay. The swamp
  // and marked trees on the west side cannot be identified precisely.
  const nobscussetField = [[7185,4775],[7185,4814],[7179,4824],[7157,4824],[7159,4778]];
  function yarmouthDistrict(easternLine) {
    return [...stonyCoveLine,[7022,5137],[7180,5082],...easternLine.slice().reverse(),
      ...nobscussetField,[7120,4772]];
  }
  records.push({
    region: ply, from: '1641-06-27', until: null, status: 'indigenous',
    name: 'Nobscusset • land reserved from the pond to Cape Cod Bay',
    territoryLabel: 'Nobscusset', ring: nobscussetField,
    detail: 'The June 17 Old Style court record expressly reserved land to the sachem Massatanpaine (Mashantampaine). It names the western side of Nobscusset Pond, a swamp, marked trees and the sea. Dennis’s heritage inventory locates the surviving Indian Field on the north shore of Scargo Lake. The shore and lake anchor this approximate footprint. The marked trees are lost, and the later burial ground occupies only part of the reserved land.',
    url: 'https://www.yalelawjournal.org/pdf/133.5.ParkFinalDraft_3gms7t1t.pdf#page=21',
  });
  const dennisSurvey = 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/den.pdf';
  const capeBenchmark = 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/regional-reports/archives/capeandislands.pdf';
  const pondVillage = [[6927,4921],[6937,4916],[6946,4916],[6948,4921],[6935,4926],[6928,4925]];
  add(ply,'1639','1692','english','Barnstable • Pond Village settlement',pondVillage,
    'The town preservation inventory identifies two settlement clusters in 1639. Pond Village lay near Hinckley Pond, west of Cobb’s Hill, on the existing east–west trail. This small outline locates the settlement near the pond. Its house-lot limits are approximate.', 'https://barnstable.gov/Departments/ComprehensivePlanning/Plans_and_Documents/Barnstable-Preservation-Plan-Update-2010.pdf');
  add(ply,'1692',null,'english','Barnstable • township documented on the 1692 map',
    [[6842,4800],[6950,4810],[7016,4822],[7024,4869],...stonyCoveLine,
      [7005,5114],[6815,5160],[6771,5157],[6773,5120],[6778,5090],
      [6742,5048],[6730,5002],[6721,4965],[6780,4898]],
    'Map 6 reconstructs the municipality between Sandwich and Yarmouth in 1692. The town grew from Pond Village and Cobb’s Hill, through northern purchases in 1644 and 1647 and later southern transactions. The reconstruction follows Sandy Neck, Barnstable Harbor and the Stony Cove line. It leaves the broader Cotuit–Santuit area on the Mashpee side. The western corners are approximate. The year marks a documented extent reached by this time. It does not date a single annexation.',capeBenchmark);
  add(ply,'1641-06-27','1681','english','Yarmouth • court bounds from Stony Cove to Shuckquam',
    yarmouthDistrict([[7280,4762],[7282,4807],[7345,5009]]),
    'On June 17 Old Style the Plymouth commissioners described both sides of the township. At the west the line followed Stony Cove to Hallet’s lot and ran south-southwest to the Sound. At the east it ran from Shuckquam (Bound Brook, now Quivett Creek) to the Sound east of Herring River. The map approximates the lost marked trees. This was a municipal district extending into Nobscusset country. Native households and landholding continued, including on Bass River.',dennisSurvey);
  add(ply,'1681',null,'english','Yarmouth • eastern boundary moved west of Herring River',
    yarmouthDistrict(quivettLine1681),
    'A boundary adjustment with the Purchasers’ Lands kept Quivett Creek as the northern landmark and moved the south end west of Herring River. This reduced Yarmouth’s jurisdiction. The land removed on the Sound became part of Harwich township in 1694. The town survey gives the year. The 1692 regional map independently shows the intervening unincorporated district.',dennisSurvey);
  add(ply,'1639',null,'english','Taunton township at Cohannet',[5707,4508],
    'The colony established Taunton in the Cohannet area. A later confirmation dates the original purchase to 1638. The original deed is lost, so the point locates Cohannet without assigning parcel limits.',
    'https://ldsgenealogy.com/MA/books/Our-country-and-its-people-a-descriptive-and-biographical-record-of-Bristol-County-Massachusetts-part-23.htm');
  add(ply,'1645',null,'english','Rehoboth township at Seekonk',[5070,4740],
    'Plymouth Colony incorporated Rehoboth in 1645. Its settlement at Seekonk preceded the 1667 division that created Swansea to the south.',plymouthTownDates);
  const freetownBounds = [[5528,4630],[5669,4607],[5736,4778],[5702,4900],[5570,4900],
    [5530,4935],[5500,4900],[5520,4800],[5546,4734]];
  add(ply,'1659-04-12','1683-07','deed-extent','Freemen’s Purchase on the Taunton River',freetownBounds,
    'A group of 26 Plymouth Colony purchasers acquired land from Wamsutta and Tattapanum. The approximate footprint follows the east side of the Taunton River from the northern brook vicinity toward the Quequechan in what became Fall River. The published descriptions put the inland reach at about four miles. Several individual corners remain unregistered.',
    'https://www.mass.gov/doc/freetown/download');
  add(ply,'1683-07',null,'english','Freetown township',freetownBounds,
    'Freetown was established as a town out of the earlier Freemen’s Purchase. The approximate historic footprint includes the north part of later Fall River. The town date describes jurisdiction and leaves the extent of individual farm occupation open.',
    'https://www.freetownma.gov/DocumentCenter/View/3509/Fiscal-Year-2023-PDF');
  add(ply,'1667-11-09',null,'english','New Swansea township grant',
    [[5090,4761],[5258,4658],[5396,4647],[5528,4630],[5546,4734],[5520,4800],[5500,4890],
      [5399,4911],[5350,4887],[5300,4884],[5230,4884],[5206,4899],[5127,4893],[5077,4833]],
    'Plymouth created New Swansea between the bay, Taunton River, and the lands of Taunton and Rehoboth. The approximate outline uses the river and bay frontage and includes land later divided into Warren, Barrington and Somerset. The inland boundaries and the shared Wannamoisett meadows are generalized. October 30 Old Style is November 9 Gregorian.',
    'https://ldsgenealogy.com/MA/books/Our-country-and-its-people-a-descriptive-and-biographical-record-of-Bristol-County-Massachusetts-part-3.htm');
  // Anawan Historical Society's North Purchase outline, with the Blackstone
  // traced from the present Cumberland boundary and tied to the same
  // Norton–Attleborough line as the Taunton North Purchase.
  const northPurchase = [[4887,4185],[5029,4185],[5029,4260],[5051,4258],
    [5199,4199],[5342,4443],[5307,4435],[5171,4451],[5022,4471],
    [5013,4457],[4998,4459],[4989,4447],[4983,4431],[4972,4422],
    [4949,4404],[4936,4398],[4933,4383],[4920,4357],[4897,4340],
    [4877,4322],[4869,4294],[4846,4276],[4831,4272],[4857,4242],
    [4884,4208]];
  add(ply,'1661-04-18','1666-04-20','deed-extent','Rehoboth North Purchase from Wamsutta',northPurchase,
    'Thomas Willett negotiated the purchase from Wamsutta, recorded April 8 Old Style. The approximate outline includes the Attleborough Gore, later Cumberland. It follows the Blackstone, the reconstructed Massachusetts Bay line, Taunton North Purchase and the northern edge of original Rehoboth.',
    'https://www.town.rehoboth.ma.us/sites/g/files/vyhlif4911/f/uploads/rehoboth_historic_sites_booklet.pdf#page=3');
  add(ply,'1666-04-20','1694-10-29','deed-extent','Plymouth confirmation of the Rehoboth North Purchase',northPurchase,
    'Plymouth confirmed the purchase to the inhabitants of Rehoboth on April 10 Old Style. This outline includes the Gore west of the modern state border. The confirmation did not establish occupancy across the tract.',
    'https://ldsgenealogy.com/MA/books/The-History-of-Rehoboth-Bristol-County-Massachusetts-1836-part-5.htm');
  add(ply,'1694-10-29',null,'english','Attleborough township in the Province of Massachusetts Bay',northPurchase,
    'The province incorporated the North Purchase as Attleborough on October 19 Old Style, preserving former grants. The law kept Rehoboth officers in charge until local officers were appointed. This was a later administrative change to a Plymouth-era acquisition.',
    'https://www.attleboro.org/collection/attleborough-township/');
  // Clark's solid lines, fitted to MassGIS Easton boundary junctions and
  // registered to the artwork using local Census town anchors.
  const tauntonNorth = [[5585,4022],[5627,4276],[5326,4206],
    [5368,4440],[5342,4443],[5199,4199]];
  add(ply,'1668-06-11',null,'deed-extent','Taunton North Purchase',tauntonNorth,
    'Plymouth Colony agents conveyed this tract on June 1 Old Style, as dated in Chaffin’s deed transcription. Clark’s 1859 reconstruction follows Bridgewater’s western bound, turns at Cobbler’s Corner around the older Taunton tract, and meets the Rehoboth and Attleborough lines. The northern edge follows Clark’s later reconstruction of the Massachusetts line, disputed into the eighteenth century. The separately excepted Bundy and Briggs grants are unlocated within this outline. Punkapoag people also asserted a claim to part of the tract.',
    'https://upload.wikimedia.org/wikipedia/commons/f/f8/A_history_of_the_town_of_Norton%2C_Bristol_County%2C_Massachusetts%2C_from_1669-1859%3B_%28IA_historyoftownofn00clar_0%29.pdf#page=38');
  const pocassetLots = [[5383,5089],[5390,5091],[5389,5103],[5385,5113],[5387,5120],
    [5395,5125],[5408,5129],[5410,5134],[5405,5133],[5391,5129],[5381,5123],
    [5376,5117],[5376,5112],[5379,5104],[5381,5098]];
  const pocassetBook = 'https://ldsgenealogy.com/RI/books/History-of-Newport-County-Rhode-Island-From-the-year-1638-to-the-year-1887-including-the-settlement-of-its-towns-and-their-subsequent-progress-part-84.htm';
  const tivertonSurvey = 'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/survey_pdfs/tiverton.pdf#page=21';
  for (const [grantee, acres] of [['Roger Goulding',100],['David Lake',60],['Thomas Lake',40]]) {
    add(ply,'1676-11-11',null,'claim',grantee + ' • Plymouth award east of Nonquit Pond',[5444,5348],
      'On November 1 Old Style Plymouth awarded ' + grantee + ' land for service in the war. The Rhode Island survey gives his share as ' + acres + ' acres, north of the Sakonnet boundary and east of Nonquit Pond. The later Pocasset deed excepted Goulding’s hundred acres and the Lakes’ combined hundred. The point identifies the vicinity of the awards. Individual bounds are unresolved.',
      'https://www.sailsinc.org/durfee/phillips1-10.pdf#page=9', {authority:'Plymouth General Court', grantee, acreage:acres});
  }
  add(ply,'1681-05-01','1694','english','Pocasset • ferry and shore house lots',pocassetLots,
    'The proprietors recorded thirty house lots on April 21 Old Style. The first, allotted to Gideon Freeborn, measured eight by eighty rods. The outline approximates the waterfront district between the north ferry and Sin-and-Flesh Brook at the head of Nannaquaket Pond. The road, beaches, ferry and ministry lots had distinct uses. Nannaquaket Neck was excluded. The lots formed the center of the provisional government in Pocasset Wampanoag country. See the lot book transcribed on pp. 892–893 and the 1715 copy in Rhode Island Historical Society MSS 219, folder 6.',
    pocassetBook);
  add(ply,'1694',null,'english','Tiverton township in the Province of Massachusetts Bay',pocassetLots,
    'The province incorporated the earlier Pocasset settlement as Tiverton. Twenty-seven official residents were recorded. The outline retains the shore house-lot district. The municipality extended inland and into present Fall River, and the northern and eastern bounds remained disputed.',
    'https://www.tiverton.ri.gov/242/History');
  add(ply,'1695-01-25',null,'claim','Pocasset • Puncatest–Dartmouth division',null,
    'On July 25, 1694 Old Style the purchasers ordered thirty shares surveyed between Puncatest and Dartmouth. After the December survey, seventeen proprietors drew lots on January 15 Old Style. Nathaniel Thomas drew five and Lydia Gray drew lot three. Common ways were reserved. The tract is identified regionally. The book gives lot numbers without corners that can be located on this sheet. Newport County history, p. 896.',
    pocassetBook);
  add(ply,'1696-06',null,'claim','Pocasset • second division toward South Watuppa Pond',[5500,4985],
    'The proprietors subdivided land between the Eight Rod Way and South Watuppa Pond, extending from the Quequechan River to the Puncatest outlots. The June division is dated to the month in the Rhode Island survey, p. 7. The unbuilt stretches of the road and the outlot boundary prevent a closed outline.',
    tivertonSurvey);
  add(ply,'1700',null,'claim','Pocasset • fifty-acre allotments south of Stafford Pond',[5485,5111],
    'The proprietors allotted the remaining undivided land in fifty-acre parcels south of Stafford Pond. The state survey identifies this as the sixth division. The surviving locality description does not locate individual lot corners. Rhode Island survey, p. 7.',
    tivertonSurvey);
  add(ply,'1670-06-17',null,'english','Plymouth and Sandwich boundary agreement',[6781,4823],
    'The town chronology records that the bounds with Sandwich were established on June 7 Old Style. This marker locates Sandwich. The actual boundary requires the surviving court entry or survey.',
    'https://plymouthcolony.net/magenweb/plymouthcounty/cdates.html');
  const nemasketTown = 'https://ldsgenealogy.com/MA/books/Celebration-of-the-two-hundredth-anniversary-of-the-incorporation-of-Middleborough-Massachusetts-October-3-1869-part-4.htm';
  // Shared vertices from the Bridgewater, Plymouth and Taunton reconstructions.
  // The ford on the Plymouth path is near [5927,4485]. Six miles south at
  // local scale (~35 px/mi) stops near the Rochester ponds. The southeast
  // limit is cut short at the unresolved South Meadows / Agawam reach.
  const middleboroughBounds = [[5661,4438],[5728,4438],[5832,4471],[5953,4400],
    [5982,4234],[6060,4230],[6080,4395],[6200,4535],[6340,4654],
    [6214,4686],[6131,4692],[5698,4692],[5698,4613]];
  add(ply,'1669-06-11','1675-08-01','english','Middleborough township at Namassakett',middleboroughBounds,
    'On June 1 Old Style Plymouth established Middleberry at Namassakett. The order names Bridgewater, Plymouth and Taunton, with a southern limit six miles from the Nemasket ford at later Star Mills and a north turn to Taunton. The town lines are approximate, especially near Titicut, the Rochester ponds and the unresolved Agawam extension. These are municipal bounds. Native communities, individual holdings and burial grounds continued within them. Middleborough bicentennial, pp. 49–50, quoting the court order.',
    nemasketTown);
  add(ply,'1675-08-01','1679','contested','Middleborough • township during evacuation and early rebuilding',middleboroughBounds,
    'English inhabitants withdrew to Plymouth in 1675. The town’s bounds locate the interrupted administration. Proprietors voted in 1677 to rebuild. The date of full resumption is uncertain, so the map uses the meetinghouse at the Green around 1679 as a visible milestone. Massachusetts Historical Commission, Middleborough survey, pp. 7–8.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/mid.pdf#page=8');
  add(ply,'1679',null,'english','Middleborough • township after resettlement',middleboroughBounds,
    'By about 1679 the resettled community had a meetinghouse at the Green. The outline resumes the approximate 1669 jurisdiction between Bridgewater, Taunton and Plymouth. Houses occupied scattered neighborhoods. The court’s six-mile southern reach did not convey every tract within it. Titicut and Assawompsett rights and the Muttock burial reservation remain separate. Massachusetts Historical Commission, Middleborough survey, pp. 7–8.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/mid.pdf#page=8');
  add(ply,'1677-07-07',null,'english','Middleborough vote to rebuild',[5968,4531],
    'The inhabitants and proprietors voted to reoccupy their holdings and rebuild after wartime destruction. The meeting took place in Plymouth on June 27 Old Style. The marker locates Middleborough, the town to be rebuilt.',nemasketTown);
  const tauntonRecords = 'https://highlanderjuan.com/wp-content/uploads/2019/02/Samuel-H-Emery-History-of-Taunton-Massachusetts.pdf';
  // Three Mile River and the Great River anchor the deeds. The inland
  // corners follow the bearing and distance calls at local artwork scale.
  const southPurchase = [[5558,4589],[5550,4612],[5560,4637],[5541,4666],
    [5535,4690],[5395,4665],[5418,4565]];
  const southStrip = [[5535,4690],[5528,4714],[5522,4728],[5382,4703],[5395,4665]];
  add(ply,'1672-10-11','1672-11-05','deed-extent','Metacom • Taunton South Purchase first deed',southPurchase,
    'Metacom’s deed is dated September 28 Old Style and was acknowledged and delivered October 1. It begins at Nonestecomeck (Three Mile River), runs three miles south by west and four miles inland, and meets the older Taunton bounds. The inland corners are approximate. The deed concerns title and does not establish the date of farm occupation.',
    tauntonRecords);
  add(ply,'1672-10-11',null,'deed-extent','Metacom • Taunton South Purchase second deed',southStrip,
    'The October 1 Old Style instrument conveyed an adjoining mile of river frontage, extending four miles west, to Constant Southworth. He assigned the interest to Taunton’s committee. The approximate strip also fell within the dispute with Swansea. The later agreement distinguished river frontage from inland property and left meadow rights in both towns.',
    tauntonRecords);
  add(ply,'1672-11-05',null,'english','Taunton • South Purchase jurisdiction',southPurchase,
    'The Plymouth court assigned the first three-mile tract to Taunton township on October 26 Old Style, subject to conditions involving payment and access to meadows at Swansea. The red outline shows the approximate area of the court’s township award. Swansea’s prior grant and later proprietary agreement complicate the precise southwest boundary.',
    tauntonRecords);

  // Follow the peninsula between the Taunton and Assonet channels.
  // The northern closure approximates the inland cross-neck boundary.
  const assonetNeck = [[5549,4684],[5576,4685],[5583,4704],[5579,4715],
    [5570,4727],[5564,4737],[5551,4755],[5542,4756],[5538,4737],[5534,4722],[5537,4704]];
  const assonetRecords = 'https://www.colonialsociety.org/node/398';
  add(ply,'1673','1676','indigenous','Piowant • Assonet Neck',assonetNeck,
    'A 1673 record identifies Piowant’s land bounded in part by the Taunton and Assonet rivers. The rivers locate the peninsula and the inland line is approximate. Plymouth later took the neck as conquered land.',assonetRecords);
  add(ply,'1677-11-22','1682-07-17','deed-extent','Plymouth sale of Assonet Neck',assonetNeck,
    'Plymouth seized the neck in the war and sold it to six men of Taunton on November 12 Old Style to meet war debts. This deed follows a documented Indigenous holding and records a colonial sale. The township annexation followed in 1682.',assonetRecords);
  add(ply,'1682-07-17',null,'english','Taunton • Assonet Neck annexation',assonetNeck,
    'The Plymouth General Court’s July 7 Old Style session ordered Assonet Neck into Taunton township. The two waterways define the peninsula; the inland cut is approximate. The municipal decision followed the colonial seizure, sale and division.',
    'https://upload.wikimedia.org/wikipedia/commons/c/c7/Records_of_the_colony_of_New_Plymouth%2C_in_New_England_-_printed_by_order_of_the_legislature_of_the_Commonwealth_of_Massachusetts_%28IA_cu31924070695105%29.pdf#page=110');
  const sakonnetSurvey = 'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/survey_pdfs/little_compton.pdf';
  const sakonnetAllotments = 'https://tile.loc.gov/storage-services/public/gdcmassbookdig/twohundredthanni00unit/twohundredthanni00unit.pdf';
  // The first surveyed block runs from the river to the line of the Common,
  // between the Tiverton line and Taylor's Lane. The land mask cuts the shore.
  const sakonnetFirst = [[5370,5314],[5458,5314],[5456,5417],[5375,5417]];
  add(ply,'1673-08-10','1673-11-11','claim','Awashonks’s initial Sakonnet deed',[5420,5374],
    'Awashonks conveyed land on July 31 Old Style. The deed ran from the Sakonnet River to the head of Packet Brook and referenced a marked oak in Tempe Swamp. Weetamoo and Mammanuah subsequently asserted rights. The oak and the eastern survey line remain unlocated.',
    'https://sailsinc.org/durfee/phillipsfascicle1.pdf#page=140');
  add(ply,'1673-11-11','1675-03-11','deed-extent','First Sakonnet proprietors’ purchase',sakonnetFirst,
    'An enlarged conveyance on November 1 Old Style followed Awashonks’s July deed and competing claims. This approximate outline covers the first surveyed block along the Sakonnet River, from the Tiverton line near Packet Brook south to Taylor’s Lane and inland to the line of the Common. The Rhode Island survey estimates about four and a half square miles.',
    sakonnetAllotments);
  add(ply,'1675-03-11','1682','english','Plymouth’s Sakonnet township',sakonnetFirst,
    'The March 1, 1674/75 Old Style court grant authorized the proprietors to govern as a township. The polygon shows the first allotment block, drawn in 1674. Sakonnet people continued to live in the area. Court records, volume 5, page 162.',
    'https://upload.wikimedia.org/wikipedia/commons/0/0b/Records_of_the_colony_of_New_Plymouth%2C_in_New_England_-_printed_by_order_of_the_legislature_of_the_Commonwealth_of_Massachusetts_%28IA_cu31924070695113%29.pdf');
  add(ply,'1682',null,'english','Little Compton township • first allotment district',sakonnetFirst,
    'The town was incorporated under Plymouth Colony. The outline retains the first surveyed allotment district as a documented part of the township. It omits later allotments with unresolved perimeters. Sakonnet landholding continued nearby.',sakonnetSurvey);
  add(ply,'1661','1673-08-10','claim','Plymouth authorization to buy Sakonnet lands',[5395,5406],
    'The Plymouth court let freemen and former servants with land due to them organize a purchase on the Sakonnet River. The authorization preceded the deed and its surveyed allotments.',sakonnetSurvey);
  add(ply,'1673',null,'claim','Second Sakonnet proprietors’ purchase',[5395,5406],
    'A second purchase by the same proprietors included south-shore land east of Bailey’s Swamp. The marker locates Sakonnet. The historical survey and lot plan are needed for a parcel outline.',sakonnetAllotments);
  add(ply,'1675',null,'indigenous','Sakonnet land set aside for Awashonks',[5395,5406],
    'At the outbreak of the war the proprietors set aside a tract described as three-quarters of a mile square south of Taylor’s Lane for Awashonks. The marker locates Sakonnet. The original lot corners remain unregistered.',sakonnetAllotments);
  add(ply,'1680-03-15',null,'claim','Pocasset Purchase from Plymouth Colony',[5479,4945],
    'Plymouth officials conveyed land to Edward Gray and seven associates. The deed uses the Freemen’s lot near Fall River, the Sakonnet passage, the Sakonnet and Dartmouth bounds, earlier grants and the Middleborough line and Quitiquissit ponds as limits. The point marks the Pocasset vicinity. March 5, 1679/80 Old Style is March 15, 1680 Gregorian.',
    'https://www.sailsinc.org/durfee/fowler3.pdf');
  add(ply,'1680-10-08',null,'claim','Assawompsett Neck grant to Middleborough',[5859,4608],
    'Plymouth granted lands at Assawompsett Neck and adjoining places on September 28 Old Style. The point locates the grant near the north shore of Assawompsett Pond. The exact included parcels need the court order and survey.',
    'https://plymouthcolony.net/magenweb/plymouthcounty/cdates.html');
  const countyDates = 'https://www.sec.state.ma.us/divisions/cis/historical/incorporation-abolishment.htm';
  for (const [county, point] of [['Plymouth',[6326,4352]],['Bristol',[5265,4990]],['Barnstable',[7061,5032]]]) {
    add(ply,'1685-06-12','1692-05-26','english',county + ' County established under Plymouth Colony',point,
      'The colony established three counties on June 2 Old Style. The marker identifies this county’s namesake town. The county continued when the Province of Massachusetts Bay took over in 1692.',countyDates);
  }
  const rochesterHistory = 'https://buzzardsbay.org/download/mattapoisett_and_old_rochester_mass.pdf';
  const sepecanStudy = 'https://plymoutharch.com/wp-content/uploads/2014/11/70367470-Analysis-of-the-Native-American-Artifacts-in-the-Collections-of-the-Mattapoisett-Historical-Society.pdf';
  add(ply,'1651',null,'claim','Sepecan • conditional coastal pasturage grant',[6194,4862],
    'Plymouth’s grant described eight miles of coast and four miles inland, conditional on purchase from the Native owners. Herding, leases and the school revenues that followed applied to particular lands. The order supplies no single date of municipal control across that rectangle.',rochesterHistory);
  add(ply,'1668',null,'historical-map','Sepecan • Metacom’s map and continuing residence',[6194,4862],
    'The clerk’s copy of Metacom’s map and declaration identifies Watashpoo and other local rights holders, lands available for sale, and continued residence by the people on them. Versions differ and several place-names remain unidentified. The river and paths establish relative positions. The drawing cannot define an exclusive English perimeter. Related statements of authority are dated 1666.', 'https://newworld.leventhalmap.org/wp-content/uploads/2016/11/Day5_Pearce_Margaret_Native-Mapping.pdf');
  add(ply,'1673-10-13',null,'historical-map','Mattapoisett • owners record land for their children',[6057,5072],
    'Papamo, Machacam and Achawanamett recorded the boundaries of their tract on October 3 Old Style. Dartmouth, the water’s edge, the Sandwich path and an inland pond are named. The marked spruce, swamp and two rocks have not been identified securely. They later acknowledged Tuspaquin’s sale of part of this land. No transaction here covers the whole tract.',rochesterHistory);
  add(ply,'1676',null,'historical-map','Sepecan • wartime refuge west of the river',[6194,4862],
    'Plymouth directed Native people seeking protection to reside between Sepecan River and Dartmouth. Numpus, Isacke and Ben Petananuett had charge of those who came, under colonial supervision. The record concerns a wartime refuge and does not establish later title or the outer extent of a permanent town.',sepecanStudy);
  const oldRochester = [[5940,4810],[5935,4762],[5962,4756],[5992,4773],
    [6042,4728],[6131,4692],[6214,4686],[6240,4708],[6250,4731],[6247,4761],
    [6257,4815],[6270,4835],[6265,4871],[6287,4947],[6255,5009],
    [6155,5091],[6044,5115],[6010,4860]];
  add(ply,'1679-08-01','1686-06-14','deed-extent','Rochester proprietors • Sippican and Mattapoisett grant',oldRochester,
    'The July 22 Old Style instrument describes the tract on Buzzards Bay between Dartmouth, Middleborough and Agawam. The history reports more than seventy square miles, with the Wankinco and Westerly Jumping Brook at the east. Plymouth town disputed earlier interests. Interior boundaries toward Snipatuit and the brook are generalized. The colony’s proprietary grant preceded town government.',rochesterHistory);
  add(ply,'1680-04-25','1686-06-14','english','Sippican • first home lots at Little Neck',
    [[6168,4897],[6177,4899],[6183,4906],[6181,4911],[6176,4914],[6170,4909]],
    'On April 15 Old Style the proprietors divided twenty-acre home lots and forty-acre woodlots. Sixteen home lots were assigned at Sippican and sixteen at Mattapoisett. Little Neck is documented as an early residential site. This small outline locates it at the head of Sippican Harbor. The separate woodland lots and individual frontage lines remain uncertain.',rochesterHistory);
  add(ply,'1686-06-14',null,'english','Rochester • township from Mattapoisett to the Wankinco',oldRochester,
    'The June 4 Old Style court established Rochester from Sippican. Its shore included Mattapoisett and the harbor now at Marion, and it extended inland toward the Rochester ponds. The map follows the proprietary district, stopping on the Wankinco side of Agawam. The Jumping Brook corner, northwestern line and later holdings east of the Wankinco remain uncertain. Connett held a separate proprietary share from 1683. Incorporation supplies a municipal boundary, not a record of purchase from every Native owner.',rochesterHistory);
  const falmouthNeck = [[6409,5283],[6414,5279],[6419,5281],[6417,5286],[6411,5293],[6408,5295],[6405,5294]];
  add(ply,'1660','1681-07-23','english','Suckanesset • Salt Pond and Fresh Pond settlement',falmouthNeck,
    'The heritage landscape inventory locates the first permanent English settlement on the neck between Salt Pond and Fresh Pond (Siders Pond), along the later Mill Road. The water bodies constrain this outline. Outlying Wampanoag lands and later English divisions are outside it.', 'https://www.mass.gov/doc/falmouth/download');
  add(ply,'1677-08-02','1681-07-23','english','Woods Hole • Little Harbor allotments',
    [[6336,5352],[6334,5341],[6338,5332],[6345,5328],[6354,5331],[6361,5340],[6365,5358],[6355,5357],[6345,5348]],
    'On July 23 Old Style the proprietors divided upland around Little Harbor in sixty-acre shares. The outline approximates the harbor-side settlement from Little Neck toward Nobska. The inland ends of the strips are uncertain. Job Notantico’s separate deed followed in 1679.', 'https://www.fisheries.noaa.gov/new-england-mid-atlantic/about-us/woods-hole-early-years');
  const suckanessetDistrict = [[6320,5032],[6420,5032],[6553,5032],[6566,5074],
    [6561,5110],[6563,5171],[6550,5221],[6552,5273],[6535,5306],[6380,5370],
    [6338,5357],[6323,5348],[6311,5329],[6351,5230],[6348,5134]];
  add(ply,'1681-07-23',null,'english','Sandwich • district between Cape Cod Bay and Buzzards Bay',
    [[6420,5032],[6320,5032],[6330,4950],[6365,4862],[6413,4832],[6438,4813],
      [6480,4797],[6550,4791],[6580,4770],[6592,4752],[6825,4748],[6842,4800],
      [6780,4898],[6758,4923],[6716,4904],[6685,4901],[6648,4916],[6611,4964],
      [6592,5014],[6553,5032]],
    'The court copy dated July 13 Old Style locates the southern boundary with Suckanesset. Earlier proceedings named the Plymouth and Barnstable sides. The archaeological survey identifies the north shore, Pocasset and the Manomet–Scusset crossing, and the county laid out its western coastal road in 1684. Map 6 corroborates the wider Sandwich district by 1692. This reconstruction omits the uncertain northwestern sector around the Herring Pond Wampanoag community and the Mashpee pond country to the south. Local settlement began decades earlier at Shawme.', 'https://plymoutharch.com/wp-content/uploads/2015/02/nye-wharf-final-report.pdf');
  add(ply,'1681-07-23','1686-06-14','english','Suckanesset • village district bounded by Plymouth',
    suckanessetDistrict,
    'The court required people inside these bounds to perform duties at Suckanesset. A certified copy dated July 13 Old Style in the proprietors’ book places the northern limit at Hope Spring near Pocasset Neck and the eastern limit at the Christian Indian lands. The red district takes in Woods Hole and the Nobska–Five Mile River allotments. The inland line towards Ashumet and the approach to Waquoit Bay are approximate. The court obligation extended farther than the numbered house lots.', 'https://woodsholemuseum.org/oldpages/sprtsl/v15n2-Deeds.pdf');
  add(ply,'1686-06-14',null,'english','Falmouth • township succeeds Suckanesset village district',suckanessetDistrict,
    'On June 4 Old Style Plymouth granted town government. The district already had compulsory local duties. Map 6 places Falmouth west of Mashpee in 1692. Incorporation keeps the same generalized district on the map. Later lot divisions and later changes to its boundary with Sandwich are outside this reconstruction.',capeBenchmark);
  add(ply,'1694-09-24',null,'english','Harwich • Satuckett township from bay to sound',
    [[7428,4695],[7460,4717],[7490,4720],[7545,4724],[7541,4770],[7504,4842],[7495,4865],[7453,4907],[7444,4983],[7320,5018],...quivettLine1681.slice().reverse()],
    'The province incorporated Satuckett on September 14 Old Style. Old Harwich included the later north parish of Brewster. Quivett (Bound Brook) and Namskaket locate the bay frontage. On the Sound the western line passed west of Herring River and the eastern bounds ran by the Red River and Muddy Creek. Disputes with Monomoit affected south-shore households. The outline represents municipal jurisdiction, with local Sawkatukett and Potonumecot communities continuing within it. Interior corners and former grants are approximate.', 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/hrw.pdf');
  add(ply,'1621-06','1622','indigenous','Aspinet, sachem of Nauset',[7548,4563],
    'Mourt’s Relation describes Plymouth’s delegation to Aspinet to recover John Billington. The episode documents Nauset’s own political authority near present Eastham. The record dates this encounter more closely than Aspinet’s tenure.', 'https://plimoth.org/yath/unit-2/excerpt-from-a-voyage-made-by-ten-of-our-men-to-the-kingdom-of-nauset');
  add(ply,'1605','1644-04','indigenous','Lower Cape villages and sachemships',null,
    'Champlain visited Nauset Harbor in 1605 and Stage Harbor in 1606. The early sources distinguish Nauset and Monomoy communities. Pamet, Meeshawn, Punonakanit and Potanumaquut were other village localities. The villages’ affiliations varied along the Cape.',lowerCape);
  // The north and south cross-Cape lines approximate the Herring Brook
  // meadows and the Namskaket–Pleasant Bay reach. The mask clips the coasts.
  const nausetTown = [[7340,4380],[7364,4358],[7410,4331],[7475,4326],
    [7642,4325],[7668,4692],[7608,4730],[7564,4725],[7460,4717],[7428,4724]];
  const townCoveCore = [[7534,4594],[7559,4585],[7586,4597],[7597,4614],
    [7584,4629],[7559,4635],[7539,4623]];
  const nausetRecords = 'https://www.sturgislibrary.org/deeds/ssdeeds-3-1-1644/';
  add(ply,'1644','1646-06-12','deed-extent','Plymouth grant at Nauset',nausetTown,
    'The 1644 Plymouth grant describes land from the Purchasers’ bounds at Namskaket to Herring Brook at Billingsgate, including its meadows. The outline approximates the cross-Cape extent based on those calls and the historic Pleasant Bay reach. The northern meadow edges, individual parcels and shifting historic shoreline are unresolved.',nausetRecords);
  add(ply,'1644-04','1646-06-12','english','Plymouth settlers at Nauset • Town Cove core',townCoveCore,
    'Seven Plymouth families began settlement in April 1644. The inventory places six of the early holdings near Town Cove, with an early meetinghouse near the later burial ground. The outline approximates the nucleus north and west of the cove. Nauset communities continued nearby.',
    'https://www.capecodcommission.org/resource-library/file?url=%2Fdept%2Fcommission%2Fteam%2FWebsite_Resources%2Fhistoricpreservation%2FEastham_2010HeritageLandscapeInventory.pdf');
  add(ply,'1646-06-12','1651-06-17','english','Town of Nauset • Plymouth township',nausetTown,
    'The June 2 Old Style order gave Nauset the privileges of a Plymouth township. The outline depicts English municipal jurisdiction over the reconstructed grant, with settlement centered near Town Cove and Indigenous communities and landholding continuing separately.',nausetRecords);
  add(ply,'1651-06-17',null,'english','Eastham • former township of Nauset',nausetTown,
    'The June 7 Old Style Plymouth order renamed Nauset as Eastham. The outline retains the earlier extent, including country later separated as Wellfleet and Orleans. The boundary is generalized and leaves separate Indigenous holdings and town lots unresolved.',
    'https://www.lacolony.org/The_ancient_Nawsett.pdf');
  add(ply,'1644-04',null,'unresolved','Lower Cape sachemships and expanding English settlements',null,
    'English settlements spread among the Nauset, Pamet, Monomoy and other communities. Archaeological occupation and colonial place-names document coexistence. This inventory lacks a continuous series of dated village, mission and town bounds across the outer Cape.',lowerCape);
  add(ply,'1620','1665','indigenous','Wampanoag sachems on Nantucket Sound',[6667,5043],
    'Evidence summarized by the federal acknowledgement research identifies local hereditary sachems at one or more villages in a loose alliance. The point identifies the Mashpee locality on the south Cape.', 'https://mashpeewampanoagtribe-nsn.gov/s/IA11147-Mashpee-Wampanoag-Tribe-Land-into-Trust-Decision-FINAL-ASIA-122221.pdf');
  add(ply,'1665','1685','indigenous','Mashpee community on communally deeded land',[6667,5043],
    'Tribal leaders reserved about 25 square miles by deed. Mashpee maintained its own government within a praying town. The acreage and place are documented, but the deed lines are not registered on this artwork.',mashpee);
  records.push({
    region: ply, from: '1685', until: null, status: 'indigenous',
    name: 'Mashpee • court recognizes Wampanoag communal lands',
    territoryLabel: 'Mashpee Wampanoag',
    ring: [[6566,5074],[6584,5038],[6610,4990],[6643,4958],[6674,4940],
      [6716,4928],[6728,4965],[6739,5038],[6758,5090],[6744,5144],
      [6725,5195],[6705,5245],[6640,5276],[6579,5275],[6570,5220],[6577,5160]],
    detail: 'The 1692 reconstruction distinguishes Mashpee from the neighboring English towns. Deeds in 1665 and 1666 and court recognition in 1685 document communal lands governed by a Mashpee council. The outline follows the inland pond country towards Waquoit and Cotuit. The northern and eastern limits are especially uncertain. Accounts differ on the acreage and on the reach into Sandwich. This approximate district is smaller than the full extent described in some tribal testimony.',
    url: capeBenchmark,
  });
  add(ply,'1652-12-09','1664-06-18','deed-extent','Dartmouth proprietors’ purchase',dartmouthBounds,
    'Ousamequin and Wamsutta conveyed land at Buzzards Bay to Plymouth purchasers on November 29, 1652 Old Style. The polygon approximates the purchase district around Acushnet, Sconticut, Ponagansett and Coaksett using the later town footprint. The inland deed lines were clarified in 1664 and are schematic here.',dartmouth);
  add(ply,'1664-06-18','1675-07','english','Old Dartmouth under Plymouth Colony',dartmouthBounds,
    'The Plymouth court recognized Dartmouth as a town on June 8 Old Style. The envelope covers Acushnet, Sconticut, Ponagansett and Coaksett using the later survey as a guide. Philip’s agent John Sassamon set out boundary courses beginning November 19 Old Style. The return gives three- and eight-mile calls at Acushnet and a six-and-a-half-mile call at Acoaxet. The inland corners remain schematic. Wampanoag people continued to live here.',
    'https://cms2.revize.com/revize/westportma/Documents/Departments/Planning/GIS%20And%20Maps/lib.2008.049.pdf?t=202508080914350');
  add(ply,'1675-07','1678-06-30','contested','Dartmouth during war and rebuilding',dartmouthBounds,
    'Most houses were destroyed in 1675. Plymouth ordered residents to rebuild in compact villages that October. The old municipal outline shows where claims continued while occupation and defense contracted. The next surviving town meeting record is from June 1678.', 'https://firearmslaw.duke.edu/assets/1856%2C-ma%2C-records-of-the-colony-of-new-plymouth-in-new-england%2C-vol.-5-%281668-1678%29%2C-act-of-oct.-4%2C-1675%2C-mass.-gen.-laws.pdf');
  add(ply,'1678-06-30',null,'english','Old Dartmouth after wartime destruction',dartmouthBounds,
    'The first recorded post-attack town meeting, June 20 Old Style, elected tax raters. The municipal outline does not locate Wampanoag survivors’ parcels or imply resettlement of every destroyed farm.', 'https://www.whalingmuseum.org/old-dartmouth-historical-society-sketches/old-dartmouth-historical-sketch-no-30/');
  add(ply,'1675','1676-08','indigenous','Weetamoo and the Pocasset Wampanoag',[5500,5100],
    'Weetamoo exercised authority at Pocasset and joined the resistance during the war. Local allegiance differed across the Bay. The limits of the wartime seat are uncertain.',localLeaders);
  add(ply,'1675','1676-06','indigenous','Awashonks and the Sakonnet Wampanoag',[5455,5460],
    'Awashonks headed the Sakonnet community east of the Sakonnet River. Her decisions during the war were distinct from those of Weetamoo and Metacom.',localLeaders);
  add(ply,'1676-06','1677','indigenous','Sakonnet under Awashonks in alliance with the English',[5455,5460],
    'In June Awashonks made peace on terms that promised continued landholding. Sakonnet warriors joined the English. The evidence concerns an alliance and a promise about land.', 'https://www.nps.gov/parkhistory/online_books/acad/wabanaki_peoples_vol1.pdf');
  add(ply,'1677','1681-07-16','contested','Sakonnet common and Awashonks’s river parcel',null,
    'The town proprietors laid out a civic common and house lots in 1677. A separate parcel of roughly three quarters of a square mile beside the Sakonnet River had been allocated to Awashonks in 1675. Separate bounds for these places have not been registered.',sakonnet);
  add(ply,'1681-07-16',null,'claim','Proprietors’ divisions at Sakonnet',null,
    'The July 6 Old Style drawing included land previously given to Awashonks and land at Sakonnet Point. A further division occurred in 1694. These recorded property allocations do not establish when residents left each tract.',sakonnet);
  add(ply,'1692-05-26',null,'english','Plymouth town in the Province of Massachusetts Bay',plymouthCore,
    'The provincial government took effect in Boston in May 1692 under the 1691 charter. Plymouth’s municipal core remained occupied under the new government.',province);
  add(ply,'1692-05-26',null,'english','Sherburne on Nantucket under Massachusetts Bay',[7280,5878],
    'The new province incorporated the islands. This change of colonial administration concerned the local English town government. Wampanoag communities continued alongside it.', 'https://avalon.law.yale.edu/17th_century/mass07.asp');
}

{
  const region = 'Connecticut and the Sound';
  const wethersfield = 'https://www.wethersfieldhistory.org/articles/wethersfield-a-history/';
  function village(from, until, name, ring, detail, url) {
    window.authorityRecords.push({region, from, until, name, ring, detail, url, status: 'english'});
  }

  // Zoom-5 artwork. The first Broad Street lots are contained in the later village.
  village('1634','1635','Wethersfield • first Broad Street homesteads',
    [[2841,4842],[2847,4841],[2849,4850],[2843,4851]],
    'At Pyquag the first English households built mainly along the east side of Broad Street beside the meadow. The small outline locates those homesteads on the west-bank terrace. Individual lot lines are unresolved. Wangunk people taught the settlers to cultivate crops here.',wethersfield);
  village('1635','1637-03-03','Wethersfield • Broad Street and Main Street settlement',
    [[2836,4822],[2842,4820],[2846,4832],[2847,4841],[2849,4850],
      [2843,4851],[2838,4841],[2837,4830]],
    'A second group arrived in 1635. House sites extended north from Broad Street along the route later called Main Street toward the cove. The drawing follows that west-bank village corridor. Neither the limits of the Wangunk homeland nor the much larger tract claimed by the settlers can be derived from these house sites.',wethersfield);

  village('1637',null,'Windsor • Palisado Green settlement',
    [[2909,4449],[2914,4448],[2916,4456],[2910,4458]],
    'During the Pequot War Windsor households concentrated around a palisade on the ridge north of the Farmington near the Connecticut River. The enclosing works were gone by 1640, but houses, the meetinghouse and civic life continued at the Green through 1700. The outline approximates that occupied core. The small tributary and individual fence corners are generalized on this sheet.',
    'https://npgallery.nps.gov/GetAsset/be8adf2f-ef0f-43f9-8a5a-49c7ebc9ecae');
  village('1640',null,'Hartford • home lots on the Little River',
    [[2865,4636],[2875,4637],[2877,4649],[2873,4661],[2865,4668],
      [2858,4664],[2859,4652]],
    'William S. Porter reconstructed the home lots of 1640 on both sides of the Little River, inland from the Connecticut River meadows. The outline approximates the cluster around the meetinghouse and roads using the west bank as its anchor. The Dutch post remained separate downstream. The town core continued through later changes in colonial government.',
    'https://www.foundersofhartford.org/1640-hartford-map/');
  village('1640',null,'Menunkatuck / Guilford • first town green',
    [[2853,5924],[2858,5923],[2859,5930],[2854,5931]],
    'The 1640 first division laid out the Green and oriented the streets and house lots around it. The English common is placed inland from the Menunkatuck shore, with approximate corners because the artwork omits the streets. The tract negotiated with Shaumpishuh in 1639 extended beyond this small civic site. The town took the name Guilford in 1643.',
    'https://media.circa.uconn.edu/docs/POCDs/NewHavenCounty/Guilford-PoCD-2015.pdf');
  village('1646',null,'Milford • palisaded town plot at Wepawaug',
    [[2135,6047],[2143,6033],[2153,6029],[2165,6037],[2167,6047],
      [2157,6056],[2140,6058]],
    'Figure 10 in the Milford Green historic inventory reconstructs the 1646 plot. Sixty-six home lots and Broad Street lay inside the palisade by the Wepawaug and the head of the harbor. The outline approximates the village enclosed at that date. The local Paugussett community and its lands beyond the village had a separate history.',
    'https://portal.ct.gov/-/media/csc/1_dockets-medialibrary/1_media_do500_600/do508/milfordsubmissions/do508-20220517_citysubmission-adminnoticeitems.pdf');
  village('1651',null,'Norwalk • Town Street home lots',
    [[1527,6306],[1533,6303],[1539,6311],[1540,6318],[1530,6319]],
    'The 1651 settlement laid out home lots on both sides of Town Street, now East Avenue, on the east side of the Norwalk River. Edwin Hall reconstructed the early layout from the land records. The outline approximates the cluster above the harbor and excludes the outlying planting fields and the separate purchases on the two riverbanks.',
    'https://www.norwalkct.gov/DocumentCenter/View/29303/Norwalk-Inventory-Report');
}

{
  const region = 'Plymouth and Wampanoag country';
  const ringOfTheGreen = [[5109,4614],[5113,4606],[5122,4601],[5131,4604],
    [5138,4611],[5140,4620],[5137,4629],[5127,4631],[5115,4625],[5109,4621]];
  window.authorityRecords.push(
    {
      region, from: '1643', until: '1676-04-07', status: 'english',
      name: 'Rehoboth • Ring of the Green', ring: ringOfTheGreen,
      detail: 'The planters drew for lots in 1643. The home lots faced the common on the plateau inside the bend of the Ten Mile River, east of Seekonk Cove. The outline approximates that common and its surrounding six-, eight- and twelve-acre lots. The original sale from Ousamequin and the later Plymouth township covered much more land.',
      url: 'https://ephist.org/historic-sites/ring-of-the-green/',
    },
    {
      region, from: '1676-04-07', until: '1678', status: 'english',
      name: 'Rehoboth • surviving garrison at the Ring', point: [5127,4621],
      detail: 'On March 28 Old Style attackers burned most houses and barns around the common. Contemporary reports differ on the number lost. Defended houses remained, so the broader village footprint gives way to an approximate garrison locality. No surviving enclosure has been registered.',
      url: 'https://ldsgenealogy.com/books/earlyrehobothdoc03bowe.pdf',
    },
    {
      region, from: '1678', until: null, status: 'english',
      name: 'Rehoboth • rebuilt civic core at the Ring',
      ring: [[5119,4613],[5125,4611],[5130,4616],[5127,4622],[5120,4621]],
      detail: 'Work on the second meetinghouse resumed in 1678 and the congregation occupied it by 1679. The site near the center of the old common served a rebuilding village. The smaller outline marks this civic core. The sources establish neither simultaneous return to all the former house lots nor a new outer town boundary.',
      url: 'https://congregationallibrary.quartexcollections.com/manuscript-collections/browse-the-first-church-records-in-rehoboth-massachusetts',
    },
  );
}

// Lower Connecticut, Thames, Mystic and Pawcatuck. Court distances are fitted
// to the estuaries on the artwork. Land-mask clipping supplies the coast.
{
  const region = 'Connecticut and the Sound';
  const court = 'https://www.cga.ct.gov/hco/books/The_Public_Records_of_the_Colony_of_Connecticut_1665.pdf';
  const newLondon = 'https://ldsgenealogy.com/CT/books/History-of-New-London-Connecticut-From-the-First-Survey-of-the-Coast-in-1612-to-1852-part-6.htm';
  const stonington = 'https://www.cga.ct.gov/hco/books/history_of_the_town_of_stonington_etc.pdf';
  function district(from, until, name, ring, detail, url, status = 'english') {
    window.authorityRecords.push({region, from, until, name, ring, detail, url, status});
  }

  const saybrookPoint = [[3355,5910],[3364,5908],[3378,5903],[3386,5909],
    [3390,5917],[3388,5927],[3372,5931],[3355,5930]];
  district('1636','1644-12','Saybrook • settlement inside the neck palisade',saybrookPoint,
    'Lion Gardiner arrived in 1636 to fortify the riverside settlement. The fort guarded the Connecticut River and a separate palisade crossed the narrow neck between North and South coves. Those coves bound this occupied point. The gate’s location and the perimeter of the fort itself are approximate.',
    'https://npgallery.nps.gov/pdfhost/docs/NRHP/Text/94000766.pdf');
  district('1644-12',null,'Saybrook Point • Connecticut river-mouth settlement',saybrookPoint,
    'The December 1644 transfer from George Fenwick brought the settlement under Connecticut. Houses and local institutions continued on the point when the first fort burned and a replacement was built. The outline retains the peninsula between the coves. Nehantic tenure and the subsequent division of the wider Saybrook township had different limits.',
    'https://www.cga.ct.gov/hco/books/History_of_Middlesex_County.pdf');

  // Approximately four miles each way from the Thames mouth. Follow the
  // shore closely enough to exclude Fishers Island, which lay outside the town.
  const thamesShore = [[3994,5852],[3920,5868],[3838,5894],[3740,5901],[3691,5904]];
  const sixMile = [[3668,5665],[3972,5637],...thamesShore];
  const eightMile = [[3661,5595],[3965,5567],...thamesShore];
  const brideBrook = [[3661,5595],[3965,5567],...thamesShore,
    [3618,5924],[3543,5935],[3547,5908],[3566,5876],[3639,5854],[3678,5793]];
  district('1649-05-27','1650-05','Pequot / Nameaug • first Thames town district',sixMile,
    'The General Court on May 17 Old Style set the plantation’s bounds four miles to either side of the river and six miles inland. It regulated town officers, trade and taxation. The river mouth and these distances anchor the sketch. The court explicitly left hunting and fishing open to Uncas and his people. The outline represents municipal authority alongside those rights.',
    court);
  district('1650-05','1651-05-25','Pequot / Nameaug • eight-mile Thames district',eightMile,
    'The May court added two miles inland to the six-mile district established in 1649. Both sides of the tidal Thames fall within the town’s reach. The northern line approximates the distance from the sea. It leaves the Mohegan settlement farther upriver outside this drawing.',
    newLondon);
  district('1651-05-25',null,'Pequot / New London • district extended to Bride Brook',brideBrook,
    'The May 15 Old Style act brought the west boundary to Bride Brook while protecting earlier grants, Saybrook’s bounds and the colony’s interest in surplus marsh. The additional shading follows the Niantic coastal lowlands to the brook. The inland turn and reserved meadow cannot be located parcel by parcel. Later surveys extended toward Trading Cove through land claimed by Uncas. This outline retains the earlier lower district.',
    newLondon);
  district('1663','1668','New London and Uncas • upper Thames boundary dispute',
    [[3549,5606],[3529,5503],[3508,5381],[3816,5352],[3849,5389],
      [3849,5451],[3834,5532],[3735,5577],[3661,5595]],
    'A survey commissioned in 1661 was described in 1663 as running inland from Niantic Bay and across toward Trading Cove. It included Mohegan land. Uncas disputed the payment for lands on both sides of the Thames. The schematic outline identifies the additional west-bank area at issue. His 1668 instrument is later evidence of settlement of the payment dispute; village occupancy throughout the tract cannot be reconstructed.',
    'https://www.seekingmyroots.com/members/files/H000543.pdf','territorial-claim');

  // Use the Mystic below Lantern Hill and the lower Pawcatuck. The latter bends
  // away east upriver; the eastern survey corner above the bend is unresolved.
  const mysticAndShore = [[4078,5607],[4065,5639],[4067,5677],[4056,5695],
    [4059,5711],[4049,5731],[4057,5754],[4049,5775],[4050,5790],[4034,5815],
    [4085,5835],[4160,5844],[4217,5864]];
  const pawcatuck = [[4239,5836],[4275,5820],[4298,5802],[4300,5781],
    [4288,5757],[4286,5740],[4294,5718],[4297,5695],[4280,5669],
    [4279,5651],[4287,5638],[4308,5627]];
  const eightMileSouthertown = [[4085,5518],...mysticAndShore,...pawcatuck,[4286,5491]];
  const tenMileStonington = [[4085,5518],...mysticAndShore,...pawcatuck,
    [4286,5491],[4280,5420],[4078,5447]];
  district('1658-10-29','1662-10','Southertown • Massachusetts town jurisdiction',eightMileSouthertown,
    'On October 19 Old Style Massachusetts confirmed the plantation, appointed magistrates and a constable, and allowed its bounds to run eight miles inland. The subsequent local survey followed Mystic River and Lantern Hill Pond. The outline shows the district west of the Pawcatuck. The surveyors’ larger claim beyond that river overlapped Narragansett land and later Misquamicut settlement.',
    stonington);
  district('1662-10','1664-10-24','Southertown • rival Massachusetts and Connecticut town commissions',eightMileSouthertown,
    'Connecticut’s October court demanded taxes, a constable and obedience to its magistrates. Southertown’s officers continued to petition Massachusetts for protection. The two English governments disputed jurisdiction over the same settlement. No additional acreage follows from Connecticut’s charter or these competing orders.',
    stonington);
  district('1664-10-24','1666-05-20','Mystic and Pawcatuck • Connecticut town jurisdiction',eightMileSouthertown,
    'On October 14 Old Style William Chesebrough presented the inhabitants’ submission and asked Connecticut to confirm their Massachusetts town bounds. Local representation is firmer evidence of the transfer than the 1662 patent. Connecticut named the town Mystic in 1665. Pequot communities continued within the wider river country.',
    stonington);
  district('1666-05-20',null,'Stonington • ten-mile Mystic–Pawcatuck district',tenMileStonington,
    'The May 10 Old Style General Court named Stonington and extended its jurisdiction ten miles inland, east to the Pawcatuck. The extra two-mile depth is approximate. Higher portions of the east boundary and disputed claims east of the lower river are omitted. Pequot authority at Lantern Hill continued; the Eastern Pequot land instrument of 1683 concerned a separate locality. Town meetings and officers operated through King Philip’s War.',
    stonington);
}

// Upper Connecticut Valley. Follow the drawn Connecticut River where it
// divides jurisdictions. Inland survey distances have approximate endpoints.
{
  const region = 'Connecticut and the Sound';
  const court = 'https://www.cga.ct.gov/hco/books/The_Public_Records_of_the_Colony_of_Connecticut_1665.pdf';
  const eastBankRecords = 'https://upload.wikimedia.org/wikipedia/commons/1/16/Glastenbury_for_two_hundred_years-_a_centennial_discourse%2C_May_18th%2C_A._D._1853_%28IA_cu31924028842354%29.pdf';
  const eastHartfordRecords = 'https://upload.wikimedia.org/wikipedia/commons/1/1c/East_Hartford-_%28IA_easthartford00good%29.pdf';
  function district(from, until, status, name, ring, detail, url) {
    window.authorityRecords.push({region, from, until, status, name, ring, detail, url});
  }

  const windsorHistory = 'https://ldsgenealogy.com/CT/books/The-history-and-genealogies-of-ancient-Windsor-Connecticut-including-East-Windsor-South-Windsor-Bloomfield-Windsor-Locks-and-Ellington-1635-1891-part-';
  const windsorSurvey = 'https://www.southwindsor-ct.gov/DocumentCenter/View/576/hrs_phase_i_pdf#page=15';
  window.authorityRecords.push({
    region, from:'1636-04-25', until:null, status:'claim', point:[2935,4465],
    name:'Nowashe • Scantic–Podunk purchase by Dorchester plantation',
    detail:'The April 15 Old Style record names Mohegan, Matianuck and Paquaanocke parties including Arramemet and Toquash. Dorchester’s planters promised twenty coats and fifteen fathoms of seawan, only part paid at signing. The tract ran from the Scantic opposite Stiles’s house to the Podunk near Hartford Meadow. The point marks the east bank. A day’s walk inland cannot fix an eastern line. Stiles, Ancient Windsor I, pp. 127–128.',
    url:windsorHistory+'16.htm',
  },{
    region, from:'1637-05-25', until:null, status:'claim', point:[2914,4440],
    name:'Plymouth Company • meadow and upland conveyance to Windsor',
    detail:'On May 15 Old Style Thomas Prince for Plymouth transferred interests derived from Sequassen and Nattawanute to Windsor’s inhabitants. The marked tree above Stiles’s house and the swamp toward Hartford bounded the river frontage. Plymouth retained meadow, forty acres of upland and a strip seventy rods wide. The point locates the Windsor reach. The inland limit and reserved parcels cannot be closed. Windsor Land Records I, fol. 227, in Stiles, Ancient Windsor I, pp. 34–35.',
    url:windsorHistory+'4.htm',
  });
  district('1637-05-25',null,'english','Windsor • Sandy Bank and Great Meadow',
    [[2903,4402],[2919,4402],[2924,4420],[2925,4456],[2916,4456],[2914,4448],
     [2909,4449],[2905,4425]],
    'By the May 1637 agreement the Dorchester settlers had occupied the bank north of the Farmington and used the roughly 600-acre Great Meadow. The ridge from the Palisado toward Francis Stiles’s house and the Connecticut River frame this approximate meadow district. Its northern end stops near Stiles’s holding. The larger Plymouth conveyance and exceptions have their own entry. Stiles, Ancient Windsor I, pp. 32–35.',windsorHistory+'4.htm');
  district('1639',null,'english','Windsor • Bowfield and the upland house lots',
    [[2899,4463],[2917,4460],[2921,4470],[2920,4484],[2904,4488],[2899,4474]],
    'After the 1639 flood families rebuilt uphill from Island Road. The house lots ran from Bowfield down toward the Farmington, south of the Palisado. The outline approximates the ridge and Broad Street green district. The Farmington bend is generalized and the separate Plymouth Meadow south of the lots is omitted.',
    'https://www.windsorhistoricalsociety.org/early-main-roads-in-windsor/');
  const windsorEastBank = [[2920,4402],[2924,4420],[2925,4456],[2928,4476],[2926,4501],[2928,4530]];
  district('1642','1679','english','Windsor Farms • east-bank planting lots',
    [...windsorEastBank,[2955,4530],[2952,4480],[2944,4446],[2945,4402]],
    'Windsor assigned east-bank planting lots to west-bank households. By 1642 the court authorized a ferry for the crossing. The river and approximate meadow terrace bound the cultivated reach between the Scantic and Podunk mouths. The ferry date marks documented use, and individual lots and Podunk interests remain unresolved. South Windsor Historical Overview, pp. 11–12.',windsorSurvey);
  district('1679',null,'english','Windsor Farms • three-mile lots along the highway',
    [...windsorEastBank,[3036,4530],[3028,4402]],
    'In 1679 Windsor laid out the six-rod road along the east-bank terrace through the long lots. The lots reached three miles inland from the Connecticut. This approximation runs from the Scantic opposite Stiles’s holding south to the Podunk at Hartford Meadow. The tributaries are generalized. Houses clustered along the road. The earlier purchase’s longer inland claim and continued Indigenous interests are distinct. South Windsor historic resources survey, phase III, settlement history.',
    'https://www.southwindsor-ct.gov/DocumentCenter/View/447/tosw_historicresoucesurvey_phase_iii#page=24');

  const wethersfieldRiver = [[2872,4767],[2863,4770],[2845,4788],[2843,4801],
    [2852,4818],[2869,4836],[2878,4854],[2874,4872],[2864,4887],[2868,4900],
    [2881,4913],[2900,4911],[2920,4923],[2915,4934],[2897,4943],[2891,4951],
    [2896,4962],[2925,4975],[2936,4991]];
  const originalEastBank = [...wethersfieldRiver,[2991,4991],[2980,4767]];
  const hartfordFieldPlan = 'https://ldsgenealogy.com/books2/historicalnotice01port.pdf';
  district('1640',null,'english','Hartford • northern meadow and Neck allotments',
    [[2901,4530],[2927,4530],[2929,4560],[2923,4584],[2920,4595],
     [2907,4612],[2894,4631],[2888,4639],[2876,4632],[2882,4611],[2894,4582]],
    'Porter’s reconstruction from Hartford’s early land books places the North Meadow between the Connecticut and the meadow creek up to Windsor. Proprietors held recorded upper and lower lots there and in the adjoining Neck. The river fixes the eastern edge. The upland margin and the missing creek are approximate. The southern edge stops north of the Little Meadow settlement and the separate Dutch land.',hartfordFieldPlan);
  district('1640',null,'english','Hartford • West Field and northern common pasture',
    [[2814,4606],[2847,4599],[2869,4608],[2876,4632],[2865,4636],
     [2859,4652],[2858,4662],[2846,4659],[2849,4636],[2815,4633]],
    'The recorded upland divisions put the West Field immediately behind the west-bank house lots. Across the highway to the commons lay the Cow Pasture, west of the road toward Windsor and east of the Little Ox Pasture. Porter and Love give different acreage estimates for the grazing area. This drawing follows the part nearest the West Field and leaves the western fringe open.',hartfordFieldPlan);
  district('1670-07-15',null,'deed-extent','Hartford • Massecup and fellow signatories confirm Sequassen’s grant',
    [[2704,4530],[2925,4530],[2926,4550],[2922,4570],[2917,4590],[2902,4610],
     [2894,4630],[2885,4650],[2879,4670],[2873,4690],[2875,4710],[2875,4730],
     [2868,4750],[2848,4767],[2627,4767]],
    'On July 5 Old Style Massecup, Seacutt, Keepequam and other successors to Sequassen confirmed the prior conveyance after the original writing went missing. The deed runs from the N.F. boundary tree at Wethersfield to Windsor, and from the Connecticut River six miles west toward Farmington. The outline follows the artwork’s riverbank. The north and south limits use the early town divisions on this map, and the inland corners estimate the stated six miles. The tree and western bounds have not been surveyed against the artwork. The deed also recites an earlier enlargement without a measured outer line. That enlargement is omitted. Goodwin, Genealogical Notes, appendix, Renewal Deed.',
    'https://www.cga.ct.gov/hco/books/Genealogical_Notes_1st_Settlers.pdf#page=444');
  district('1637-03-03',null,'english','Wethersfield • west-bank town district',
    [[2688,4767],...wethersfieldRiver,[2699,4991]],
    'On February 21, 1636/7 Old Style the General Court fixed the division with Hartford at the river and the six-mile reach downstream. The western edge is approximate. The 1645 Farmington order placed the river towns’ western bounds five miles from the river; George Hubbard recalled six miles west in 1665. This outline uses the lesser distance. The institution was a town government within Pyquag country. It did not farm every enclosed acre.',court);
  district('1637-03-03','1692-06','english','Wethersfield • east-bank Naubuc district',originalEastBank,
    'The same court order set Wethersfield’s east boundary three miles inland and six miles downriver. Wethersfield divided Naubuc land among its inhabitants in 1639. The early lot plan follows the river, with outlying land held in common. This outline follows the town jurisdiction across the valley. The bounds’ endpoints on the artwork are approximate.',eastBankRecords);
  const eastbury = [[2980,4767],[2991,4991],[3171,4991],[3160,4767]];
  district('1672','1673-10-20','territorial-claim','Wethersfield • leave to acquire the eastern five miles',eastbury,
    'In 1672 the General Court authorized Wethersfield to acquire a band five miles beyond the original three-mile eastern limit. The eventual deed describes the six-mile frontage. The permission preceded both conveyance and a separate town government.',eastBankRecords);
  district('1673-10-20','1693-05','deed-extent','Eastbury • Tarramuggus and fellow signatories’ deed',eastbury,
    'On October 10 Old Style Tarramuggus, Massecuppe, Wesumpshye, One Peny, Nesaheeg, Seockett and Pewampskin conveyed the five-by-six-mile tract to the Wethersfield town committee. The deed calls it thirty square miles. The scaled outline shows this description, with approximate corners. An agreement recorded in 1666 separately described the respective rights of Mohegan and river leaders in the country east of the Connecticut.',eastBankRecords);
  district('1673-10-20','1692-06','english','Wethersfield • eastern addition to the town bounds',eastbury,
    'The General Court had permitted Wethersfield to extend its bounds five miles east on acquiring this land. The town’s committee completed the purchase on October 10 Old Style. Together the court order and the town acquisition support civil jurisdiction over this thirty-square-mile addition. Farming remained concentrated in the older three-mile district. Much of Eastbury was still undivided town common in 1700.',
    'https://www.glastonburyct.gov/our-community/about-us');
  const glastonbury = [...wethersfieldRiver,[3171,4991],[3160,4767]];
  district('1692-06','1693-05','english','Glastonbury • east-bank district set apart from Wethersfield',glastonbury,
    'The Connecticut register dates the setting-off of Glastonbury to June 1692. The May 1690 court order had made release from Wethersfield’s public charges conditional on securing a minister. The east-bank inhabitants organized locally and called Timothy Stevens that July. The river divided the towns. The outer eastern bounds continued from the earlier addition.',
    'https://portal.ct.gov/SOTS/Register-Manual/Section-VII/Connecticut-Towns-in-the-Order-of-their-Establishment');
  district('1693-05',null,'english','Glastonbury • Naubuc and eastern town lands',glastonbury,
    'The Connecticut register dates full incorporation to May 1693. The court’s earlier conditional authorization and the setting-off in 1692 preceded this step. Naubuc’s river farms and the eastern common continued within the same bounds. Glastonbury’s own records name individual land grants beginning in 1692 and later enforcement of the common lands.',eastBankRecords);

  district('1666-06-22',null,'english','Hartford • eastern three-mile land division',
    [[2955,4530],[3064,4530],[3020,4767],[2911,4767],[2932,4710],[2944,4650]],
    'On June 12 Old Style Hartford’s surveyors completed the three-mile upland division east of the Great River. The reach ran from the Podunk River at Windsor to Pewter Pot Brook at Wethersfield. The western edge follows the approximate terrace road. This leaves the low-lying Podunk planting and meadow lands at the river outside the outline. The earlier vote to make the survey had remained unexecuted for twenty-five years.',eastHartfordRecords);
  district('1674-11',null,'english','Hartford • western common lands surveyed into farm lots',
    [[2697,4530],[2753,4530],[2737,4767],[2682,4767]],
    'In November 1674 Hartford laid out its West Division for 68 recorded proprietors, running from the Windsor line to the Wethersfield line. The lots’ mile-and-a-half east–west reach corresponds to the strip between the later Mountain Road and Quaker Lane. The outline follows that division at map scale. Individual homes and cultivated fields occupied only parts of the strip.',
    'https://upload.wikimedia.org/wikipedia/commons/d/dd/Two_discourses_delivered_March_8th_and_15th%2C_1863_-_on_the_completion_of_a_century_and_a_half_from_the_organization_of_the_Congregational_Church_in_West_Hartford%2C_Conn._%28IA_twodiscoursesdel00morriala%29.pdf');

  const fiveMiles = [[3064,4530],[3248,4530],[3204,4767],[3020,4767]];
  district('1666-08-13',null,'claim','Uncas and the river leaders • written agreement over lands and royalties',null,
    'The agreement recorded August 3 Old Style assigned royalties east of a line through Ashowat, Wonggunshoake and Washiack to Uncas for the Mohegan and Nehantic, and west to the river to Aramamat, Seacut and Nessaheagen for their communities. A further proviso limited Aramamat’s own claims south of the road to Mohegan. The first landmark and northern endpoint cannot be fixed well enough to draw. These rights continued to matter in later negotiations over the eastern commons.',eastBankRecords);
  district('1672','1682-05-23','territorial-claim','Hartford • proposed acquisition from Joshua',fiveMiles,
    'Major John Talcott bargained with Joshua, a son of Uncas, for the tract five miles beyond Hartford’s original eastern allotments. The nineteenth-century county history reports a town extension in 1672. Joshua’s estate still had to convey the land. The survey and first general division among proprietors took place in the eighteenth century.',
    'https://cdn.manchesterhistory.org/Reprints/bookhistoryofmanchesters%26b.1924.pdf');
  district('1682-05-23',null,'deed-extent','Hartford • Five Mile tract conveyed by Joshua’s estate',fiveMiles,
    'On May 13 Old Style James Fitch and Thomas Buckingham, acting for Joshua’s estate, conveyed the tract to three Hartford selectmen. It lay immediately east of the three-mile upland division. Sources describe common pasture and woodland; the town’s first general allotment here dates to 1731. The deed did not establish a belt of seventeenth-century farms.',
    'https://cdn.manchesterhistory.org/Reprints/bookhistoryofmanchesters%26b.1924.pdf');

  const middleRecords = 'https://cga.ct.gov/hco/books/History_of_Middlesex_County.pdf';
  const county = 'https://www.cga.ct.gov/hco/books/History_of_Middlesex_County.pdf';
  const haddam = county+'#page=421';
  const killingworth = county+'#page=470';
  const lyme = 'https://ldsgenealogy.com/CT/books/The-educational-history-of-Old-Lyme-Connecticut-1635-1935-part-3.htm';
  const kenilworthActs = 'https://ecode360.com/12730666';
  // The lower river is greatly simplified on this sheet. Follow its bends and
  // keep both banks off the Wangunk island site. One mile is about 36 pixels.
  const lowerWest = [[3034,5383],[3045,5407],[3093,5437],[3127,5464],
    [3175,5495],[3186,5541],[3220,5578]];
  const lowerEast = [[3034,5383],[3058,5400],[3107,5424],[3140,5451],
    [3186,5484],[3198,5540],[3220,5578]];
  const haddamWest = [[2818,5383],...lowerWest,[3004,5578]];
  const haddamEast = [...lowerEast,[3436,5578],[3436,5383]];
  function tractPoint(from,name,point,detail,url,until = null) {
    window.authorityRecords.push({region,from,until,status:'claim',name,point,detail,url});
  }
  tractPoint('1652','Twenty Mile / Lord’s Island • Cullick confirmation',[3227,5560],
    'About 1652 Connecticut confirmed Captain John Cullick’s interest in Twenty Mile Island and adjacent land on the east bank. The county account reports an earlier purchase and little evidence of cultivation. The point marks the reach above the later Saybrook line. Neither the island nor the mainland tract is separately delineated on this sheet. History of Middlesex County, Haddam, “First Settlement.”',haddam);
  tractPoint('1662-05-30','Thirty Mile Island plantation • Wangunk deed to Allyn and Wyllys',[3097,5443],
    'On May 20 Old Style Matthew Allyn and Samuel Wyllys obtained a deed for the Connecticut plantation from Turramuggus, Uncuas, Nabahuit, Chiamugg, Sepunnomoe and Towkishke for thirty coats. The description runs from Mattabesett Mill River to Pattaquonk Meadow, six miles inland on each bank. The signers reserved Thirty Mile Island, forty acres at Pattaquonk and hunting and fishing rights. The point marks the river reach. Unresolved reservations and overlapping Middletown, Saybrook and Lyme claims preclude a closed deed outline. History of Middlesex County, pp. 370–373, and Haddam Historical Society, Wangunks.',
    'https://www.haddamhistory.org/haddam-history/wangunks/');
  district('1666-11-18','1671-06-23','english','Thirty Mile Island plantation • west-bank home lots',
    [[3072,5434],[3093,5437],[3127,5464],[3175,5495],[3180,5516],
     [3166,5511],[3121,5475],[3090,5450],[3074,5446]],
    'The November 8 Old Style Ackley agreement required a settler to complete his share of the home-lot fence. The sketch joins the Town Plot and Lower Plantation on the west-bank terrace along the road and Mill Creek landing. The river island remained Wangunk land. The individual lots and creek are below map resolution. History of Middlesex County, pp. 370–371 and plantation plan.',haddam);
  district('1671-06-23',null,'english','Haddam • first general division west of the Connecticut',haddamWest,
    'On June 13 Old Style the town apportioned its western commons at twenty acres per £100 of estate. The court allowed up to six miles west subject to earlier grants. The committees ran the southern line near the foot of Twenty Mile Island in April 1671. The sketch joins those limits to Middletown, approximating the outer reach between river bends. It shows the town’s allocation district including common woodland. The Wangunk island, Pattaquonk reserve and hunting and fishing rights were distinct. History of Middlesex County, pp. 372–373.',haddam);
  district('1688',null,'english','Haddam • east-bank proprietors and meadow division',haddamEast,
    'Haddam agreed with Lyme on an eastward line in 1673. The May 1674 grant ran north from a corner six miles east of the river. Families crossed by 1685 and proprietors drew for eastern meadows in 1688. This district follows the river from Middletown to the vicinity of Twenty Mile Island. Chapman’s meadow and Leverett’s cove are unresolved, so the southern line is approximate. Uplands within the jurisdiction remained sparsely settled, especially at Haddam Neck. The deed protected Wangunk fishing, hunting and retained land. History of Middlesex County, p. 373, and Extracts from Records of East Haddam, 1688 draft.',
    'https://belnapfamily.org/NEHGR_013_1859.pdf#page=33');

  // Saybrook and Killingworth share the White–Hall line by the old ford.
  // Leave an opening at Pattaquonk, where the retained forty acres lacked
  // recoverable lot corners. The shore mask clips the marine closing edges.
  const ford = [[3150,5578],[3150,5961]];
  const saybrookWest = [...ford,[3290,5961],[3360,5957],[3393,5933],
    [3393,5916],[3386,5890],[3378,5870],[3386,5822],[3354,5780],
    [3344,5711],[3303,5688],[3223,5677],[3221,5625],[3241,5618],[3220,5578]];
  district('1671-04-15',null,'english','Saybrook • Oyster River and Potapaug quarters',saybrookWest,
    'Proprietors managed allotments and common grazing west of the Connecticut. They renegotiated their internal division in December 1670. On April 5 Old Style the towns ran the northern limit at Twenty Mile Island after the court reduced the twelve-mile claim to ten miles. The Sound, river and north–south line through the Menunketesuck crossing bound this district. The western line remained disputed until the 1684 release. An opening larger than forty acres leaves room for the Wangunk reservation near Pattaquonk, whose limits remained contested. History of Middlesex County, “Settlement of Potapaug,” “Chester” and pp. 372–373.',county);
  tractPoint('1645','Black Hall • Fenwick’s grant to Mathew Griswold',[3445,5890],
    'George Fenwick granted his agent Mathew Griswold land east of the Connecticut at the estate later called Black Hall. The point locates the Black Hall shore. The grant’s size and perimeter remain unresolved. Old Lyme Harbor Management Plan, historical background.',
    'https://www.oldlyme-ct.gov/DocumentCenter/View/355/Final-Harbor-Management-Plan-PDF#page=68');
  const blackHall = [[3403,5864],[3427,5857],[3460,5872],[3480,5891],
    [3483,5926],[3454,5934],[3427,5914],[3406,5886]];
  district('1664','1667-05-19','english','East Saybrook • Black Hall and Duck River lots',blackHall,
    'By 1664 families occupied surveyed home lots, marsh and upland around Black Hall and Duck River. The sketch follows the shore east of the Connecticut from the Lieutenant River vicinity. Small channels and the inland margin are approximate. The agreement separating the plantations preserved the earlier covenants with the Nehantic community. The Educational History of Old Lyme, pp. 20–23.',lyme);
  district('1667-05-19',null,'english','Lyme • coastal plantation from the Lieutenant River toward Bride Brook',
    [[3403,5864],[3427,5857],[3460,5872],[3510,5871],[3566,5876],
     [3547,5908],[3543,5935],[3454,5934],[3427,5914],[3406,5886]],
    'On May 9 Old Style the court named Lyme and assessed its land. The early survey connected the Lieutenant River meadows, Duck River, Black Hall and Thomas Lee’s holding near Bride Brook. The drawing stops at the approximate brook and follows the settled coastal reach. It leaves out the inland patent claims and the separate Nehantic grant north of Eightmile River. Connecticut Colonial Records II, pp. 60 and 295, and The Educational History of Old Lyme, pp. 22–23.',lyme);
  tractPoint('1685-05-24','Lyme • Governor Treat’s confirmation to the proprietors',[3425,5868],
    'The town history dates Robert Treat’s patent to May 14 Old Style and cites Connecticut Archives, Towns and Lands, series I, vol. 7, document 275. This point marks the plantation near the Lieutenant River. The patent included a wider district. Its full boundary recital and the retained Nehantic parcels need separate registration. The Educational History of Old Lyme, p. 22, note 51.',lyme);

  const homonoscit = [[3071,5922],[3096,5914],[3112,5918],[3111,5929],[3080,5935],[3071,5932]];
  const hammonasset = [[3072,5959],[3068,5935],[3048,5916],[3023,5895],
    [3007,5870],[2982,5789],[2960,5737],[2960,5706],[2938,5578]];
  const kenilworth = [...hammonasset,...ford];
  district('1663-10-18','1667-05-19','english','Homonoscitt / Hammonasset • first home lots',homonoscit,
    'The October 8 Old Style court authorized the plantation over Saybrook’s objection. The settlement committee required residence, reserved a minister’s lot and called for thirty families. The 1663 home lots lay along the street inland of the harbor, near Indian River. Only the approximate settled street is shown. Connecticut Colonial Records I, p. 414, and Killingworth Town Records I, p. 1, printed in History of Middlesex County, pp. 417–419.',killingworth);
  district('1667-05-19','1684-09-22','english','Kenilworth • renamed Hammonasset plantation',homonoscit,
    'The General Court named the settlement Kenilworth on May 9 Old Style. The town later recorded its own townsmen and constable. The sketch retains the first street during the boundary dispute with Saybrook. Connecticut Colonial Records II, pp. 58, 71, 97, 225 and 256.',kenilworthActs);
  tractPoint('1664-01-23','Uncas and Ahaddon • East River to Hammonasset upland rights',[2948,5860],
    'Uncas and Ahaddon, also called Joshua, sold William Leete and Samuel Kitchel their remaining interests above the Connecticut path for a coat and shirt cloth. They traced rights through Erhequanach’s daughter and retained conditional seasonal hunting. The point locates the uplands west of Hammonasset River. The call halfway to Notowepesack and the earlier Fenwick and Guilford holdings remain unresolved. January 13, 1663 interpreted in the English legal year. History of Middlesex County, p. 419.',killingworth);
  tractPoint('1669-12-06','Uncas and Joshua • Killingworth conveyance with Great Hammock reservations',[3098,5922],
    'On November 26 Old Style Uncas and Joshua conveyed their interests within Killingworth to the inhabitants except what they had sold to George Fenwick. They retained four acres near the middle of Great Hammock and two at its east end, with hunting, fishing, canoe timber and mat-making materials. The marker identifies the township. The reserved parcels, prior sale and disputed township line cannot be separated. History of Middlesex County, pp. 419–420.',killingworth);
  district('1684-09-22',null,'deed-extent','Saybrook • release to Killingworth with Wright exception',kenilworth,
    'Samuel Jones, John Chapman and John Whittlesey for Saybrook released claims to Edward Griswold, Samuel Buell and John Kelsey for Killingworth on September 12 Old Style for £30. The instrument names the White–Hall line, Hammonasset River, the sea and Haddam. It protected the Wrights’ earlier purchase. The perimeter is approximate and the protected parcel remains unlocated. Killingworth Town Records I, p. 192, printed in History of Middlesex County, p. 420.',killingworth);
  district('1684-09-22',null,'english','Killingworth • district between Hammonasset and the Saybrook line',kenilworth,
    'By the 1684 settlement the town exercised jurisdiction from the Sound to Haddam between the Hammonasset and the north line through the Menunketesuck ford. The town’s 1696–97 bridge petition documents continued management. The upper river and crossing are generalized. Most households remained near the shore. The six acres reserved at Great Hammock, resource rights and Wright holding survive as separate interests within this outline. Connecticut Colonial Records II, pp. 97, 225 and 256, IV, pp. 188 and 211.',kenilworthActs);
  tractPoint('1688-05-31','Killingworth • veterans’ lots on Indian River',[3090,5862],
    'The town voted six acres each to Nathaniel Haydon, John Griswold, John Hull, Daniel Kelsey, Joseph Hull, Samuel Stevens, John Shethar, Samuel Shethar, Daniel Clark, John Lee and John Menter for wartime service. Two fields beyond the two-mile bounds flanked Indian River. Prior grants, roads and access to both cedar swamps were protected. The point locates the river corridor. May 21 Old Style, History of Middlesex County, Killingworth town votes.',killingworth);

  const guilfordRecords = 'https://www.cga.ct.gov/hco/books/The_History_of_Guilford.pdf';
  const branfordRecords = 'https://blockbefore.com/ct/history-new-haven-county-1892-020-the-town-of-branford-new-haven-ct.html';
  const neckRecords = 'https://upload.wikimedia.org/wikipedia/commons/c/c4/A_history_of_the_First_Church_and_Society_of_Branford%2C_Connecticut%2C_1644-1919_%28IA_historyoffirstch00simo%29.pdf#page=77';
  // Guilford and Branford share the Stony Creek to Pistapaug reach. The
  // ten-mile inland distance is the patent call. The individual cairns are lost.
  const stonyCreek = [2722,5970], pistapaug = [2728,5578];
  const guilfordBounds = [stonyCreek,pistapaug,...hammonasset.slice().reverse(),
    [3020,5993],[2896,5974],[2792,6000]];
  const branfordBounds = [[2484,5986],[2501,5912],[2493,5892],[2518,5842],
    [2518,5578],pistapaug,stonyCreek,[2650,5967],[2629,5937],[2583,5938],[2568,5996]];
  district('1685-12-17',null,'deed-extent','Guilford patent to the town proprietors',guilfordBounds,
    'Connecticut confirmed Andrew Leete, Josiah Rossiter, William Seward and nine other trustees on December 7 Old Style. The patent follows the Sound, the Branford line from Lawrence’s Meadow to Pistapaug Pond ten miles inland, then east to the western branch of Hammonasset River and downstream. The sketch uses the Stony Creek shore, pond vicinity and generalized river course. The 1687 purchase from Nausup followed this patent. The History of Guilford, pp. 76–79.',guilfordRecords+'#page=78');
  district('1685-12-17',null,'english','Guilford • proprietors’ district west of Hammonasset',guilfordBounds,
    'Guilford distributed town lands among its planters in 1672 and nominated trustees in November 1685. The December confirmation supplies the bounds of their allocation district. The spelling Pesuckapaug refers to Pistapaug Pond. The map approximates the line from Stony Creek and the upper Hammonasset branch. Most settlers lived near the coast. The Nausup agreement preserved regulated hunting, fishing and fowling. The History of Guilford, town limits, land divisions and patent.',guilfordRecords);
  tractPoint('1641-09-30','Weekwosh • the Neck to Henry Whitfield',[2951,5945],
    'Weekwosh of Pasquishunk traced his right through the Quinnipiac sachem. He conveyed the shore from East River to Tuckshishoagg, identified with Tuxis Pond, on September 20 Old Style. Uncas disputed his right that December. The point marks the shore east of Ruttawoo. No northern limit is established. The History of Guilford, pp. 10 and 69–70.',guilfordRecords+'#page=70');
  tractPoint('1641-12-27','Uncas • competing East River and Messanaumuck deed',[2951,5945],
    'On December 17 Old Style Uncas claimed the land for his child and conveyed rights between the East River and Tuckshishoagg, including Messanaumuck or Falcon Island, to Whitfield, Kitchel, Chittenden, Leete, Bishop, Caffinch, Jordan and fellow planters. The agreement restricts deer traps and fish weirs. Weekwosh and others asserted competing rights. The northern bounds awaited marking. The point locates the mainland shore. The History of Guilford, pp. 66–68.',guilfordRecords+'#page=67');
  tractPoint('1645-11-01','Fenwick • conditional gift east of Tuxis Pond',[3030,5944],
    'George Fenwick’s October 22 Old Style letter granted Guilford the tract from Tuxis Pond to Hammonasset River, subject to satisfying Henry Whitfield with land. Whitfield held the interest pending performance. The point locates the shore because Fenwick’s earlier purchase from Uncas has no securely matched inland line here. The History of Guilford, pp. 10–11.',guilfordRecords+'#page=11');
  tractPoint('1650-08-30','Whitfield • release of the Fenwick tract to Guilford',[3030,5944],
    'On August 20 Old Style Henry Whitfield conveyed his interest in the Tuxis–Hammonasset tract to Guilford after receiving allotments and £20 in wheat. The point marks the same shore as the 1645 conditional grant. A separate release concerned the Neck. The History of Guilford, pp. 10–11.',guilfordRecords+'#page=11');
  tractPoint('1650-09-30','Whitfield • release of the Neck to Guilford',[2951,5945],
    'On September 20 Old Style Henry Whitfield assigned Guilford his interest derived from Weekwosh after the town reimbursed him. The point marks the East River–Tuxis shore. The assignment did not resolve the conflicting earlier title accounts. The History of Guilford, pp. 69–70.',guilfordRecords+'#page=70');
  tractPoint('1687-02-12','Nausup / Quatabacot • confirmation and additional Guilford lands',[2795,5720],
    'Nausup confirmed his mother Shaumpishuh’s sale and granted the remainder to Andrew Leete, Thomas Meacock, Stephen Bradley and Josiah Rossiter for the planters for £16 12s. The agreement reserved regulated hunting, fishing and fowling. Witnesses denied Shambisqua’s right. The point locates the uplands toward Pistapaug. The old purchase line and the hill east of the pond are uncertain. February 2, 1686/87 Old Style, second regnal year of James II. The History of Guilford, pp. 74–76.',guilfordRecords+'#page=75');

  district('1686-02-26',null,'deed-extent','Branford town confirmation patent',branfordBounds,
    'Governor Robert Treat confirmed William Roswell, Edward Barker, Thomas Harrison, William Maltby, William Hoadley, Elizur Stint, Samuel Pond, John Frizby and John Tayntor. Lambert prints February 16, 1685 Old Style, after the 1685 authorization. The approximate township follows the Sound, Farm River and Great Pond on the west, a ten-mile inland line and the Guilford division at Pistapaug. An opening on the coast omits Indian Neck, where rights persisted. Lambert, p. 174, and North Branford historical survey.',
    'https://www.cga.ct.gov/hco/books/History_of_the_Colony_of_New_Haven.pdf#page=174');
  district('1686-02-26',null,'english','Branford / Totoket • town lands between Great Pond and Guilford',branfordBounds,
    'By the confirmation the town had made outlying grants at Stony Creek and managed meadow, woodland and home-lot divisions. The outline approximates the district from the Farm River and Lake Saltonstall north to the ten-mile line and east to the Stony Creek–Pistapaug division. It excludes a wider area than the undetermined reservation on Indian Neck. Eighteenth-century settlement in the northern uplands is outside this period. North Branford historical survey, p. 4.',
    'https://nbranfordlibraries.org/archives/files/original/49b978b80690f79d324399c424576b33.pdf#page=4');
  const indianNeck = [2604,5952], stonyShore = [2684,5941];
  tractPoint('1675-08-19','Branford • John Potter’s Indian Neck parcel',indianNeck,
    'The town purchased two and a half acres at Indian Neck from John Potter, a New Haven blacksmith, on August 9 Old Style. The point identifies the neck and leaves the parcel limits unresolved. A History of the First Church and Society of Branford, Indian Neck acquisitions.',neckRecords);
  tractPoint('1687-03-25','Branford • Wampum and fellow signatories retain Indian Neck upland',indianNeck,
    'Wampum, Nawallokis, Libbon Johnson, Geoffery and Manopollot conveyed interests to Branford’s inhabitants and proprietors for £10 while retaining upland at the west end and allowing a cart road to the meadow. The point identifies the neck. The church history prints March 15, 1686, here read in the English legal year. Compare Connecticut Historical Society MS 101753. The reserved acreage is unspecified.',neckRecords);
  tractPoint('1672-03-23','Stony Creek • Francis Norton’s seaside lot',stonyShore,
    'Branford allocated Francis Norton a lot by the sea at Stony Creek. The published account gives March 13, 1671, interpreted in the English legal year. The point locates the inlet. The lot’s area and corners remain unresolved. History of New Haven County, Branford, Stony Creek section.',branfordRecords);
  tractPoint('1673','Stony Creek • conditional lease to William Leete',stonyShore,
    'Branford granted William Leete a twenty-one-year lease east of the creek, conditional on building a house. The inlet marks the approximate locality. The projected 1694 end assumes the full term. The exact commencement and fulfillment are unknown. History of New Haven County, Branford, Stony Creek section.',branfordRecords,'1694');
  tractPoint('1680-10-30','Stony Creek • Richard Butler’s farm',stonyShore,
    'Richard Butler obtained a farm at Stony Creek on October 20 Old Style. The marker locates the inlet. No size or perimeter is reported for this original farm. History of New Haven County, Branford, Stony Creek section.',branfordRecords);
  tractPoint('1686','Stony Creek • Butler’s conditional six-acre addition',stonyShore,
    'Branford allowed Richard Butler six more acres on condition that he build a house within three years. The marker locates Stony Creek. The additional acreage cannot be separated on the ground and compliance remains unresolved. History of New Haven County, Branford, Stony Creek section.',branfordRecords);

  district('1651-09-21',null,'english','Mattabesett • Lower Houses along the west-bank terrace',
    [[2853,5221],[2869,5220],[2866,5232],[2867,5247],[2857,5251],[2848,5246]],
    'Connecticut recognized the river plantation as a town on September 11 Old Style. The homes on the rising ground south of the Little River clustered around the later meetinghouse and burying ground. This outline approximates the lower street of house lots against the great bend of the Connecticut. The tax roll later counted both the upper and lower settlements.',
    'https://www.middletownct.gov/DocumentCenter/View/5493/250th-Anniversary--1650-1900-Mattabeseck-Middletown-1900-PDF');
  district('1651-09-21',null,'english','Mattabesett • Upper Houses north of the Little River',
    [[2897,5133],[2912,5133],[2918,5146],[2910,5158],[2896,5161],[2890,5155]],
    'The upper settlement stood about two miles upstream from the lower meetinghouse, across a marsh and the Little River. Its early dwellings and house lots followed the river terrace near the later Pleasant Street. Both settlements belonged to Mattabesett, renamed Middletown in 1653. Their mapped edges are approximate.',
    'https://upload.wikimedia.org/wikipedia/commons/3/33/Books_from_the_Library_of_Congress_%28IA_middletownupperh00adamo%29.pdf');
  district('1671-04-01',null,'english','Middletown • western uplands subject to town rates',
    [[2699,4991],[2936,4991],[2927,5008],[2904,5020],[2911,5054],[2901,5086],
     [2899,5108],[2911,5129],[2887,5131],[2880,5164],[2808,5187],[2801,5266],
     [2843,5282],[2910,5282],[2940,5270],[3005,5283],[3033,5295],
     [3036,5320],[3025,5357],[3034,5383],[2682,5383]],
    'On March 22, 1670/1 Old Style the town accepted the rules for dividing its remaining land and taxing improvements. Nine square miles were to remain common. The court’s five-mile western and four-mile southern distances were reckoned from the meetinghouse. The river and Wethersfield bound the other sides. The outline leaves space near the Little River, Newfield and Indian Hill where Wangunk families retained land. That opening is wider than the known parcels because their lot corners cannot be registered on this artwork.',middleRecords);
  district('1673-02-03',null,'deed-extent','Middletown • Sowheag’s heirs reserve land on both banks',null,
    'A January 24, 1672/3 Old Style confirmatory instrument retained 300 acres east of the river for Sowheag’s heirs and the Mattabesett people, and a separate western parcel for Sawsean’s heirs. The recorded terms distinguish retained Wangunk land from the surrounding township. Both parcels continued past 1700.',
    'https://ldsgenealogy.com/CT/books/Centennial-address-and-Historical-sketches-part-9.htm');
  district('1686-03-21',null,'english','Middletown • eastern township uplands confirmed by patent',
    [[2991,4991],[3153,4991],[3249,5383],[3034,5383],[3030,5350],[3047,5310],
     [3021,5272],[2996,5254],[2996,5185],[2974,5147],[2936,5121],[2925,5054]],
    'The patent of March 11, 1685/6 Old Style confirmed proprietors’ town lands on the east side between Wethersfield and Haddam, six miles at the bounds. Town divisions and farming had already begun. The line uses the patent’s end distances, leaving the interior of the great river bend open around the Wangunk meadow and upland reservations. The straight reaches approximate the limits of jurisdiction. The eastern district remained sparsely inhabited.',middleRecords);
}

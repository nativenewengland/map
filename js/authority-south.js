// Master-artwork pixels at zoom 5. Shoreline envelopes are clipped by the land mask.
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
  function add(region, from, until, status, name, geometry, detail, url) {
    const record = {region, from, until, status, name, detail, url};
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
  add(ct,'1635','1644-12','english','Saybrook patentees at the river mouth',[3374,5947],
    'English fort and settlement defended the Connecticut River entrance. Its reach was sharply limited during the 1636–37 siege.',war);
  add(ct,'1644-12',null,'english','Saybrook under Connecticut',[3374,5947],
    'The December 1644 agreement transferred Saybrook to Connecticut. The point represents the settlement on the west side of the river mouth. Specific inland claims require separate evidence.',ctcourt);
  add(ct,'1638-04','1641','english','New Haven plantation at Quinnipiac',[2390,5860],
    'The English plantation occupied the head of New Haven Harbor in April 1638. It subsequently governed a confederation of towns. Connecticut’s 1662 patent did not immediately replace its institutions.',towns);
  add(ct,'1641','1665-01-15','english','New Haven jurisdiction: the nine-square town plot',nineSquares,
    'The 1641 reconstruction locates named household lots around the marketplace. This half-mile core stood northwest of the harbor between what became York, Grove, State and George streets. The artwork lacks the filled-in creeks. Position is approximate. Connecticut’s 1662 patent preceded local submission.', 'https://www.newhavenmuseum.org/library/research-guides/brockett-map-of-1641/');
  add(ct,'1665-01-15',null,'english','New Haven town under Connecticut',nineSquares,
    'The New Haven committee submitted on January 5 Old Style (January 15 Gregorian). The union proceeded to a joint General Court in May. The nine-square core persisted under the new government. Quinnipiac reserved land and use rights had separate terms.', 'https://archontology.org/nations/us/new_haven/01_polity.php');
  add(ct,'1638-12-04',null,'indigenous','Quinnipiac retained land and use rights',[2437,5890],
    'Momauguin and his council negotiated with Eaton and Davenport on November 24 Old Style. They retained a planting place and conditional hunting and fishing rights. The point marks the east side of the harbor. The historical shoreline and reserved parcel are incompletely registered.',quinnipiac);
  for (const [name,from,point] of [['Milford at Wepawaug','1639',[2070,5925]],['Stratford at Cupheag','1639',[1943,5950]],['Branford at Totoket','1644',[2572,5876]]]) {
    add(ct,from,null,'english',name + ' town settlement',point,
      'The Connecticut town register records this English settlement. The map marks its locality. Town boundaries and Indigenous reserved land changed through separate local grants and agreements.',towns);
  }
  // Retain the beach-road alignment and locate the core west of Ash Creek.
  // The artwork omits the five original streets, so the corners are approximate.
  add(ct,'1639',null,'english','Fairfield • four-square town core',
    [[1827,6190],[1837,6185],[1843,6196],[1833,6202]],
    'The 1639 English settlement at Unquowa laid out four connected blocks of approximately 25 to 30 acres each around the old Meeting House Green and what became Old Post and Beach roads. The geometry approximates this documented core west of Ash Creek. The larger Paugussett purchases and later town patent covered a different area.',
    'https://ldsgenealogy.com/CT/books/Fairfield-Connecticut-tercentenary-1639-1939-part-5.htm');
  add(ct,'1685-06-05',null,'claim','Fairfield town confirmation patent',[1835,6193],
    'The May 26 Old Style patent confirmed Fairfield proprietors within a tract about five miles wide and twelve miles inland, with a qualified strip by the Saugatuck. An earlier town deed used a different width for the prior coastal purchases. The point locates the town center. A registered perimeter for the patent is unresolved.',
    'https://upload.wikimedia.org/wikipedia/commons/c/cd/A_general_history_of_the_Burr_family_%28IA_generalhistoryof00todd%29.pdf');
  add(ct,'1646','1647','english','Massachusetts-backed settlement at Nameaug',[3829,5813],
    'John Winthrop Jr. founded the settlement on the west side of the Pequot (Thames) River under Massachusetts auspices. Connecticut obtained jurisdiction in 1647.', 'https://www.cga.ct.gov/hco/books/History_of_Middlesex_County.pdf');
  add(ct,'1647',null,'english','Nameaug / New London under Connecticut',[3829,5813],
    'Connecticut obtained the English plantation at Pequot Harbor. The emerging town was later named New London. The transfer concerned settlers’ government at the harbor.', 'https://www.cga.ct.gov/hco/books/History_of_Middlesex_County.pdf');
  add(ct,'1659',null,'indigenous','Paugussett / Pequanock at Golden Hill',[1778,5980],
    'A reservation recorded in 1659 lay in the Fairfield–Stratford area. The historical tract differed from later Paugussett parcels. The symbol gives the Golden Hill locality.', 'https://www.bia.gov/sites/default/files/dup/assets/as-ia/ofa/petition/081_gldhlp_CT/081_pf.pdf');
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
  add(ply,'1659','1673','english','English proprietors at Capaum, Nantucket',[7310,5867],
    'The colonists acquired rights from Mayhew and negotiated separately with island sachems. The early settlement stood near Capaum. Its footprint and the succession of deed parcels are unresolved.',nantucket);
  add(ply,'1673','1692-05-26','english','Sherburne, Nantucket, under New York',[7395,5883],
    'Sherburne had local justices and paid taxes to New York. The point identifies the settlement near the harbor. Wampanoag residents also exercised authority through their own leaders and transactions.', 'https://nha.org/wp-content/uploads/PUB-Other-Islanders-1aWamp2o2.pdf');
  add(ply,'1642','1671','english','Mayhew settlement on eastern Noepe',[6614,5648],
    'The Mayhews established their settlement near the harbor opposite Chappaquiddick. The grant authorized settlement and purchases. The sachems retained substantial local powers.',islandCourt);
  add(ply,'1671','1692-05-26','english','Mayhew government on Martha’s Vineyard under New York',[6614,5648],
    'The New York appointment conferred new government powers. Thomas Mayhew asserted these powers to the sachems in 1671. The island’s Indigenous communities persisted.',islandCourt);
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
    'The Council for New England granted land and trading rights east of Narragansett Bay and south of a line from the Pawtucket River to the mouth of the Cohasset River. The patent records an English claim. Town governments and continuing Indigenous authority have their own records. January 13, 1629/30 Old Style corresponds to January 23, 1630 Gregorian.',
    'https://publications.newberry.org/ahcb/documents/RI_Consolidated_Chronology.htm');
  add(ply,'1636',null,'english','Scituate town on the North River',[6167,3821],
    'Settlement spread north from Plymouth Bay. The historical survey dates Scituate as a town to 1636. The point marks the town vicinity.',southeastSurvey);
  add(ply,'1637',null,'english','Duxbury town on Plymouth Bay',[6381,4219],
    'Plymouth families established farms around Duxbury Bay before Duxbury became a town in 1637.',southeastSurvey);
  add(ply,'1640',null,'english','Marshfield town at Green Harbor',[6258,4028],
    'Farms around Green Harbor formed part of the northern expansion from Plymouth. The regional survey dates the founding of Marshfield to 1640.',southeastSurvey);
  const satucketDeed = 'https://www.pilgrimhall.org/in-their-own-right/';
  // Use the registered East Bridgewater locality for the Satucket transaction.
  const satucket = [5837,4161];
  add(ply,'1645','1649','claim','Plymouth authorizes Duxbury to purchase land',satucket,
    'The General Court authorized Duxbury inhabitants to purchase land from Indigenous owners. The marker identifies the area of the later Satucket purchase. The authorization preceded a negotiated deed.',satucketDeed);
  add(ply,'1649','1656','claim','Bridgewater purchase from Ousamequin',satucket,
    'Ousamequin conveyed the Satucket tract to Myles Standish, Samuel Nash and Constant Southworth for Duxbury. The surviving deed gives seven-mile calls north, west and south from the Satucket weir. Damage to the deed interrupts the remaining boundary description. The marker locates the East Bridgewater vicinity.',satucketDeed);
  add(ply,'1640-11-12',null,'english','Plymouth township bounds set by the court',
    [[6060,4230],[6292,4196],[6450,4196],[6585,4447],[6675,4673],[6555,4702],[6340,4654],[6200,4535],[6080,4395]],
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
  const capeSettlement = 'https://stellwagen.noaa.gov/library/pdfs/sbnms_mhe_report.pdf';
  // Master-artwork points use the existing town layer's registered localities.
  const shawmeCore = [[6775,4833],[6785,4831],[6797,4840],[6798,4854],
    [6786,4857],[6775,4848]];
  const sandwichHistory = 'https://sandwichhistory.org/about-history/history/';
  add(ply,'1637','1639-06-14','english','Sandwich plantation • Shawme settlement core',shawmeCore,
    'Plymouth authorized settlement in April 1637. The early village formed near the Shawme mill stream and the later town-house site. The outline fits the approximate village core inland of the bay throughout the plantation phase. It leaves the outlying farms and the larger conditional grant unresolved.',sandwichHistory);
  add(ply,'1639-06-14',null,'english','Sandwich township • Shawme civic core',shawmeCore,
    'Sandwich sent deputies to the Plymouth General Court session of June 4 Old Style. The town house and grist mill anchored the early civic and agricultural center. The polygon retains the local core at Shawme without assigning the limits of the wider township.',
    'https://archive.org/details/recordsofcolonyo0102newp/page/126/mode/2up');
  add(ply,'1639',null,'english','Barnstable township',[7061,5032],
    'Plymouth Colony established Barnstable as the English settlement expanded east toward Barnstable Harbor. This entry marks the town locality.',capeSettlement);
  add(ply,'1639',null,'english','Yarmouth township',[7317,5001],
    'Yarmouth was established near the eastern side of Barnstable Harbor. This entry marks the town locality.',capeSettlement);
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
  add(ply,'1694',null,'english','Tiverton township in the Province of Massachusetts Bay',[5383,5159],
    'The town emerged from land that Plymouth had conveyed in the Pocasset Purchase. Tiverton’s municipal history dates incorporation under the province to 1694. This point locates the town.',
    'https://www.tiverton.ri.gov/242/History');
  add(ply,'1670-06-17',null,'english','Plymouth and Sandwich boundary agreement',[6781,4823],
    'The town chronology records that the bounds with Sandwich were established on June 7 Old Style. This marker locates Sandwich. The actual boundary requires the surviving court entry or survey.',
    'https://plymouthcolony.net/magenweb/plymouthcounty/cdates.html');
  const nemasketTown = 'https://ldsgenealogy.com/MA/books/Celebration-of-the-two-hundredth-anniversary-of-the-incorporation-of-Middleborough-Massachusetts-October-3-1869-part-4.htm';
  add(ply,'1669-06-11',null,'english','Middleborough township at Namassakett',[5968,4531],
    'The court bounded the new township by Plymouth, Taunton and Bridgewater. The southern call runs six miles from the Nemasket River wading place near later Star Mills. The shared town lines must be registered to close the polygon.',
    nemasketTown);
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
  add(ply,'1686',null,'english','Rochester township at Sippican',[6035,4804],
    'The General Court established a town at Sippican in 1686. Its later divisions include the creation of parts of Wareham. The point marks the Rochester locality.',plymouthTownDates);
  add(ply,'1686',null,'english','Falmouth township',[6530,5193],
    'English settlement developed on the southern side of Cape Cod before Falmouth became a town in 1686. The point marks the town locality.',plymouthTownDates);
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
  add(ply,'1685',null,'indigenous','Mashpee lands confirmed by Plymouth court',[6667,5043],
    'Plymouth confirmed the earlier deed in 1685. The land remained in Wampanoag hands under local governance.',mashpee);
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
  for (const [name,point] of [['Sherburne on Nantucket',[7395,5883]],['Edgartown on Noepe',[6614,5648]]]) {
    add(ply,'1692-05-26',null,'english',name + ' under Massachusetts Bay',point,
      'The new province incorporated the islands. This change of colonial administration concerned the local English town government. Wampanoag communities continued alongside it.', 'https://avalon.law.yale.edu/17th_century/mass07.asp');
  }
}

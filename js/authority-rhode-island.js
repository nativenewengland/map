// Broad jurisdictional outlines are reconstructed in zoom-5 artwork pixels.
{
  const region = 'Rhode Island and Narragansett Bay';
  const records = window.authorityRecords;
  const charter = 'https://avalon.law.yale.edu/17th_century/ri04.asp';
  const chronology = 'https://publications.newberry.org/ahcb/documents/RI_Consolidated_Chronology.htm';
  const commission = 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Publications_of_the_Rhode_Island_historical_society_%28IA_publicationsofrh04rhod%29.pdf';
  const potter = 'https://tile.loc.gov/storage-services/public/gdcmassbookdig/earlyhistoryofna00pott/earlyhistoryofna00pott_bw.pdf';
  function add(from, until, status, name, ring, detail, url) {
    records.push({region, from, until, status, name, ring, detail, url});
  }

  add('1638-05-23','1640-03-22','english','Pocasset / Portsmouth • Founders Brook home lots',
    [[5311,5107],[5317,5103],[5321,5105],[5320,5113],[5315,5116],[5310,5114]],
    'At their May 13 Old Style meeting the settlers chose the spring near Town Pond for their town and apportioned land. The outline approximates the home lots beside Founders Brook on northern Aquidneck. The April deed involved Narragansett and resident island leadership. The later island government absorbed this local district.',
    'https://old.portsmouthhistorical.org/wp-content/uploads/2016/11/John_Tripp_1611-1678_V11-10-16.pdf');
  add('1639-05-26','1640-03-22','english','Newport • Town Spring and harbor lots',
    [[5191,5391],[5198,5390],[5202,5394],[5199,5403],[5191,5406],[5189,5401]],
    'The May 16 Old Style order named the already begun settlement Newport and directed building on either side of the spring and south along the harbor. The waterfront and spring district anchor this approximate home-lot outline. Portsmouth remained a separate settlement until the common island election.',
    'https://upload.wikimedia.org/wikipedia/commons/1/18/State_of_Rhode_Island_and_Providence_Plantations_at_the_end_of_the_century_-_a_history_%28IA_stateofrhodeisla01fiel%29.pdf');

  const pawtuxetFalls = [[5064,4801],[5065,4795],[5070,4793],[5073,4798],
    [5070,4803],[5067,4808],[5063,4808]];
  add('1638','1642-09-18','english','Pawtuxet • village at the falls and cove',pawtuxetFalls,
    'By 1638 settlers from Providence had formed a hamlet at the little falls and sheltered cove. The short reach near the river mouth locates the occupied district and excludes inland proprietor tracts. The individual houses are below the resolution of the artwork.',
    'https://www.cranstonri.gov/residents/historic-district-commission/historic-locations/pawtuxet-village-historic-district/');
  add('1642-09-18','1658-06-05','english','Pawtuxet • Massachusetts protection of local settlers',pawtuxetFalls,
    'On September 8 Old Style the Massachusetts General Court received the submission of Pawtuxet settlers including William Arnold, William Carpenter, Robert Cole and Benedict Arnold. Their lands and households were at issue. The retained village footprint leaves their separate tracts and the claims of other residents unresolved.',
    'https://www.cranstonri.gov/_resources/common/userfiles/file/1952.01%20Laid%20in%20the%20Alien%20Field-Potters%20Field%20Report.pdf');
  add('1658-06-05','1676-02-06','english','Pawtuxet • return to Rhode Island jurisdiction',pawtuxetFalls,
    'The May 26 Old Style transfer ended the settlers’ allegiance to Massachusetts. The occupied village remained at the falls. The dates of particular wartime losses differ: the January 27, 1675/76 Old Style attack disrupted the settlement, while Hubbard reported further house burnings in early March.',
    chronology);
  add('1676-02-06','1677-11','contested','Pawtuxet • flight and wartime destruction',null,
    'The January attack destroyed houses and displaced families. Harris described losses and removal to Aquidneck. Accounts differ about the sequence of burning across the village. A household garrison survived for at least part of the war, but its perimeter is unresolved.',
    'https://upload.wikimedia.org/wikipedia/commons/d/dd/Harris_papers_%28IA_harrispapers00rho%29.pdf');
  add('1677-11',null,'english','Pawtuxet • postwar settlement and land hearings',pawtuxetFalls,
    'Residents returned after the war and rebuilt around the falls. The November 1677 adjudication of Pawtuxet proprietary bounds provides a dated postwar administrative reference. The map restores the village core at that reference. The first return of each household and the disputed inland line remain unresolved.',
    'https://upload.wikimedia.org/wikipedia/commons/8/82/Harris_papers_%28IA_harrispapers00rhod%29.pdf');

  add('1644-03-24','1663-07-18','claim','Providence Plantations • Parliamentary patent',
    null,
    'The March 14, 1643/44 Old Style patent authorized Providence, Portsmouth and Newport to form a civil government. Its geographic description refers to Massachusetts, Plymouth, the ocean and Narragansett country, with an approximate reach toward Pequot country. The description does not close a perimeter. The 1663 charter states different and more explicit boundary calls.',
    'https://docs.sos.ri.gov/documents/civicsandeducation/teacherresources/Parliamentary-Patent.pdf');

  // Shared southwest side follows the illustrated Pawcatuck channel.
  const pawcatuck = [[4291,5617],[4280,5650],[4297,5712],[4292,5736],
    [4290,5762],[4300,5791],[4282,5816],[4241,5834],[4215,5865]];
  const charterMainlandAndBay = [
    [4291,4185],[4887,4185],[5117,4250],[5117,4604],[5134,4648],
    [5180,4727],[5346,4859],[5481,4978],[5505,5133],[5492,5355],
    [5460,5577],[5290,5620],[5030,5805],[4700,5970],[4215,5950],
    ...pawcatuck.slice().reverse(),
  ];
  add('1663-07-18',null,'territorial-claim','Rhode Island • Royal Charter claim around Narragansett Bay',
    charterMainlandAndBay,
    'Charles II’s July 8 Old Style charter claimed land from the Pawcatuck up to Massachusetts, then east to the Seekonk and Pawtucket Falls, with a three-mile reach beyond the east side of the bay. The drawing approximates the disputed head of the Pawcatuck, Massachusetts line and Plymouth-facing reach. Connecticut claimed Narragansett Country and Plymouth disputed the eastern strip. The Dominion interrupted charter government in 1686–1689. This outline tracks the charter’s geographic claim throughout those changes, alongside Indigenous authority and locally administered towns.',
    charter);
  const blockIsland = records.find(record => record.name === 'Rhode Island charter and Block Island settlers').ring;
  add('1663-07-18',null,'territorial-claim','Rhode Island • Royal Charter claim to Block Island',
    blockIsland,
    'The 1663 Royal Charter explicitly named Block Island and excepted Fishers Island. The shoreline locates the island. Rhode Island’s charter claim, the settlers’ separate deeds, New Shoreham’s town government and continued Manissean residence represent different authorities and interests.',
    charter);

  const narragansettCountry = [[4291,5035],[4440,5025],[4670,5000],[4850,4957],
    [5024,4996],[5024,5248],[5040,5490],[4992,5725],[4680,5935],[4215,5950],
    ...pawcatuck.slice().reverse()];
  add('1662-05-03','1665-03-30','territorial-claim','Connecticut • overlapping Narragansett Country claim',
    narragansettCountry,
    'Connecticut’s April 23 Old Style charter placed its eastern limit at Narragansett River, which Connecticut read as reaching the bay. This approximation shows the overlap east of the Pawcatuck and south of Warwick, not Connecticut’s entire charter. Rhode Island and the Narragansett challenged jurisdiction. The Crown’s 1665 commission changed who could act in the district. Connecticut’s boundary claim continued afterward.',
    'https://avalon.law.yale.edu/17th_century/ct03.asp');
  add('1665-03-30','1686-06-07','royal-district','King’s Province • disputed Narragansett Country',
    narragansettCountry,
    'The March 20, 1664/65 Old Style royal order called Narragansett Country the King’s Province and appointed magistrates drawn from Rhode Island. Rival claims persisted. The outline shows the approximate district between the bay and the Pawcatuck, south of Warwick. The records do not establish uniform English occupation or an agreed inland survey.',
    commission);
  add('1686-06-07','1689-05-11','royal-district','King’s Province • Dominion administration',
    narragansettCountry,
    'The provisional government proclaimed May 28 Old Style barred Connecticut and Rhode Island officials from exercising separate authority in the province. The map retains the approximate country south of Warwick. Rhode Island re-established its government in May 1689.',
    chronology);
  add('1689-05-11',null,'royal-district','Rhode Island • renewed administration of Narragansett Country',
    narragansettCountry,
    'Rhode Island reinstated its charter government and extended administration over the former King’s Province on May 1 Old Style. Connecticut renewed its challenge. The 1703 boundary settlement falls after this timeline. The outline summarizes the disputed district, while English town footprints identify more localized authority.',
    chronology);

  add('1659-06-21','1665-03-30','deed-extent','Coquinaquand • Atherton north purchase at Quidnessett',
    [[4902,5050],[4947,5034],[5009,5048],[5031,5185],[4962,5225],
      [4915,5215],[4895,5180],[4908,5122]],
    'The June 11 Old Style deed describes Mascacowage and Cocumscussoc brooks, Narragansett Bay and a common path. The mapped area is an approximation of the coastal tract north of Wickford. Smith’s previous land was excepted, and the inland path and exceptions remain unregistered. Royal commissioners challenged the purchase in March 1665.',
    potter);
  add('1659-07-14','1665-03-30','deed-extent','Coquinaquand • Atherton south purchase at Boston Neck',
    [[4909,5256],[4951,5234],[5022,5240],[5045,5352],[5040,5490],
      [5001,5556],[4967,5517],[4972,5460],[4954,5384],[4941,5312]],
    'The July 4 Old Style deed names Boston Neck and runs its north boundary from Cocumscussoc Brook by Annaquatucket toward Pausacaco Pond. The outline approximates the coast and the neck along the Pettaquamscutt River. Earlier Smith and Holden property was excepted. Exact inland lines and the excluded parcels are unresolved.',
    potter);

  // Shore envelopes isolate each island on the original artwork. The west
  // indentation off Prudence excludes Patience, and the southwest excludes Hope.
  const prudence = [[5145,5017],[5163,5018],[5178,5072],[5204,5092],
    [5231,5117],[5232,5173],[5210,5223],[5180,5238],[5158,5212],
    [5159,5172],[5173,5146],[5178,5131],[5177,5123],[5167,5116],
    [5129,5106],[5132,5061],[5140,5051],[5135,5042]];
  const patience = [[5107,5030],[5122,5028],[5137,5036],
    [5136,5048],[5128,5064],[5115,5059]];
  const portsmouthSurvey = 'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/survey_pdfs/portsmouth.pdf';
  const islandHistory = 'https://nbnerr.org/wp-content/uploads/2016/12/Ecol-Profile-CH03-Land-Use-History.pdf';
  add('1637','1669','deed-extent','Canonicus and Miantonomi • Prudence Island conveyance',
    prudence,
    'The Narragansett sachems conveyed Chibachuwett to Roger Williams and John Winthrop. The named island supplies its geographic extent. Williams held the north portion and Winthrop the south. The residents’ stock farms and later Portsmouth town jurisdiction have separate evidence.',
    islandHistory);
  add('1647',null,'english','Portsmouth • Prudence Island town jurisdiction',prudence,
    'The state historic survey dates the island’s attachment to Portsmouth to 1647. The island shore defines the town jurisdiction. Tenant farms are documented around Potters Cove and the neck by about 1665. Metacom disputed the Narragansett conveyance, and Rhode Island prosecuted John Paine over a New York patent in 1672. Some families left during King Philip’s War; the survey records continuing town affiliation.',
    portsmouthSurvey);
  add('1664',null,'english','Portsmouth • Patience Island town jurisdiction',patience,
    'The Portsmouth historic survey places Patience Island’s attachment to the town in 1664. The Farnham Farm National Register account groups Patience with Prudence in 1647. This outline uses the later, island-specific date. It identifies the reach of Portsmouth town government; the seventeenth-century distribution of farms on Patience remains uncertain.',
    portsmouthSurvey);
  add('1669','1672-08-04','deed-extent','Metacom • rival title to Chibachuwett',prudence,
    'Metacom conveyed Prudence Island to John Paine in 1669. Wampanoag leaders challenged the original Narragansett disposal in 1670. Both instruments concerned the island as a whole. The competing title ran alongside Portsmouth’s authority over local settlers and preceded the New York patent.',
    islandHistory);
  add('1672-08-04','1672-11-09','territorial-claim','New York • Sophy Manor on Prudence Island',prudence,
    'Governor Lovelace issued Paine a confirmation on July 25 Old Style. Paine sought to bring the island under New York. Rhode Island arrested and tried him. His defense on October 29 Old Style is a dated witness to the conflict; the day he finally relinquished his claim is uncertain. Local Portsmouth government is carried through the dispute.',
    'https://www.newyorkfamilyhistory.org/knowledgebase/manors-new-york-part-two');

  const millCove = [[4952,5212],[4959,5206],[4965,5205],[4970,5210],
    [4967,5219],[4960,5225],[4951,5224]];
  const kingsTownActs = 'https://tile.loc.gov/storage-services/public/gdcmassbookdig/washingtoncounty00arno/washingtoncounty00arno.pdf';
  const kingstownSurvey = 'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/survey_pdfs/north_kingstown.pdf';
  add('1663-07-20','1665-03-30','english','Wickford • Connecticut town officers at Cocumscussoc',millCove,
    'On July 10 Old Style Connecticut appointed selectmen and a constable to act at Richard Smith’s trading house. The records make this an administered locality. The drawing covers the house and farm vicinity on Mill Cove, north of the later village of Wickford. The Quidnessett residents’ submission and the Atherton land claims extended farther.',
    kingsTownActs);
  add('1665-03-30','1674-11-07','english','Wickford • Mill Cove settlement in the King’s Province',millCove,
    'The royal commissioners authorized magistrates drawn from Rhode Island in Narragansett Country. English settlement persisted at Mill Cove under disputed colonial loyalties. The outline retains the administrative and trading locality. The wider King’s Province included Narragansett communities and had separate boundaries.',
    commission);
  add('1674-11-07','1676','english','Kings Towne • Mill Cove settlement',millCove,
    'On October 28 Old Style Rhode Island’s Assembly approved the council’s establishment of Kings Towne and resisted Connecticut’s jurisdiction. The outline retains the occupied cove. Colonial troops used the Smith property in December 1675. The site museum and state survey date its destruction to 1676; its replacement stood by 1678.',
    kingsTownActs);
  add('1678',null,'english','Kings Towne • rebuilt Cocumscussoc settlement',millCove,
    'The rebuilt Smith house faced Mill Cove on the site of the former trading and military station. The surviving structure and documentary evidence anchor renewed settlement in 1678. This footprint covers its immediate farm setting. The much larger Updike plantation acreage belongs to a later period.',
    kingstownSurvey);

  const warwickBook = 'https://warwickhistory.com/pdfs/The_history_of_Warwick_Rhode_Island_from.pdf';
  const fourMileHistory = 'https://warwickhistory.com/index.php?Itemid=96&catid=43&id=99%3Athe-four-mile-common&option=com_content&view=article';
  const apponaug = [4937,4943], shanticut = [4903,4894];
  const fourMile = [apponaug,shanticut,[4935,4882],[4961,4873],[5001,4841],
    [5006,4831],[5068,4833],[5060,4917],[5034,4928],[5037,4946],
    [5015,4971],[4972,4974]];
  add('1663-06-06','1676-03-26','english','Warwick • Four Mile Common to Apponaug',fourMile,
    'On May 27 Old Style Warwick ordered twenty men to restore fencing at Apponaug. The common extended from Greenwich Bay toward the northern line of the purchase, between the original village and Apponaug. The drawing follows the coves and stops at the Pawtuxet where claims overlapped. It marks common management. Pomham and his people maintained their own interests, and permanent settlement at Apponaug came later. Warwick Town Records, p. 134, no. 197.',fourMileHistory);
  add('1677-06-14',null,'english','Warwick • postwar use of the Four Mile Common',fourMile,
    'The common returns with Warwick’s resumed town government. Families spread toward Apponaug Cove after the war. By 1696 the town could grant rights to graze cattle, collect fuel and dry cloth on the common. The northern margin and the line toward Shanticut Brook are approximate. Inland farms have separate dates.',fourMileHistory);
  const westFarmCorner = [4843,4954];
  const coweset = [[4706,4959],westFarmCorner,[4846,4982],[4936,4971],
    [4941,5000],[4901,5006],[4706,5011]];
  add('1685',null,'english','Warwick • John Smith’s Seventeen Farms at Coweset',coweset,
    'John Smith laid out the Coweset farms for the Warwick proprietors in 1685. The sketch follows the Apponaug–Centreville road corridor, the bay and the East Greenwich line. The western end is estimated from the plat’s farm tiers and the larger lots of about 240 acres. The northeastern opening allows for Stephen Arnold’s separate 1,500 acres. This is a division of farms, some still wooded. Fuller, History of Warwick, pp. 84–87, Smith plan copied by Warner in 1716.',warwickBook+'#page=99');
  const fiveFarms = [apponaug,shanticut,[4893,4897],[4881,4900],[4872,4914],
    [4859,4911],[4840,4908],[4840,4925],westFarmCorner];
  add('1692-05-24',null,'english','Warwick • Wecochaconet five-farm survey',fiveFarms,
    'Joseph Carder’s May 14 Old Style plan assigned five farms to Samuel Gorton, John Potter, John Smith, Stukely Westcott and Randall Holden. It followed the Pawtuxet to the forks, then the south branch partway. The survey left about 100 acres outside the 2,100-acre grant. Apponaug, the direction of Shanticut Brook and the road above Coweset locate the other sides. Precise road corners and the undivided strip near the forks are uncertain. Fuller, pp. 88–89.',warwickBook+'#page=102');
  add('1673-04-04',null,'deed-extent','Warwick • Natick lands north of the Pawtuxet',
    [shanticut,[4902,4827],[4843,4825],[4840,4908],[4859,4911],[4872,4914],[4881,4900],[4893,4897]],
    'On March 25 Old Style the proprietors set apart 2,100 acres for John Greene Sr., Richard Carder, John Warner, Benjamin Barton and John Wickes Jr. acting for Henry Townsend. The tract ran west from Moshanticut Brook between the Pawtuxet and the north line of the Warwick purchase. The western stop is estimated from acreage. Providence later received jurisdiction north of the river despite Warwick’s objection. Fuller, p. 89.',warwickBook+'#page=103');
  for (const [from,name,point,detail] of [
    ['1672-12-07','Coweset • Warwick purchasers order seventeen shares',[4920,4987],
      'Fourteen purchasers signed the November 27 Old Style order for seventeen shares beginning at the Apponaug Brook foot crossing and running to the purchase’s south line. The point locates the frontage. The proposed western reach exceeded the later farm plat. Fuller, p. 87.'],
    ['1673-04-04','Warwick • Wecochaconet share grant',[4873,4925],
      'Warwick purchasers allocated 2,100 acres to Samuel Gorton, Randall Holden, Stukely Westcott, John Potter and Elyza Collins for one share, between Coweset and the Pawtuxet. The point marks the district. The 1692 survey changed the western line and the recorded assignees differ. March 25 Old Style. Fuller, pp. 87–89.'],
    ['1673-04-04','Warwick • Seven Men’s Farms',[4670,4918],
      'A separate March 25 Old Style division assigned land to seven proprietors farther west toward Coventry. The point gives only the general area west of the other farm divisions. Survey differences went to arbitration after 1700. The passage does not identify a closed circuit. Fuller, pp. 89–90.'],
    ['1677-12-20','Coweset • authority to mortgage the northeast tract',[4896,4967],
      'The Warwick purchasers authorized Randall Holden and John Greene to mortgage 1,500 acres beginning at Apponaug to Stephen Arnold for £100 on December 10 Old Style. Arnold held it at Smith’s 1685 survey. The point locates the northern part of Coweset. The principal and acreage are known, the corner calls are incomplete. Fuller, pp. 86–87.'],
    ['1678-01-28','Coweset • conditional sawmill grant on the south branch',[4836,4967],
      'Warwick proprietors offered Henry Wood, John Smith, John Greene and John Warner an acre for a mill, two adjoining acres apiece and 100 acres west of the river for the company, chargeable against later shares. The point identifies the south branch of the Pawtuxet. The mill site and timber limits remain uncertain. January 18, 1677 read in the English legal year. Fuller, pp. 93–94.'],
    ['1696-06-16','Apponaug • John Micarter’s fulling mill',[4935,4940],
      'Warwick granted John Micarter one and a half acres between two crossings, water privileges and use of common pasture and fuel. The mill had to serve the town by May 1, 1697 Old Style. The point marks the Apponaug stream near the cove. The two crossings cannot be distinguished. June 6 Old Style. Fuller, pp. 95–96.'],
  ]) records.push({region,from,until:null,status:'claim',name,point,detail,url:warwickBook+'#page=99'});

  // First inland range reconstructed from the land-evidence books and the
  // 1716 Hall plat. The existing cove district supplies the separate house lots.
  const hall = 'https://ldsgenealogy.com/RI/Notes-and-queries-concerning-the-early-bounds-and-divisions-of-the-township-of-East-Greenwich-as-set-forth-in-William-Halls-plat-1716.htm';
  add('1678-04',null,'english','East Greenwich • first inland farm division',
    [[4706,5011],[4901,5006],[4904,5048],[4708,5059]],
    'In April 1678 the Assembly settled priority between East Greenwich and the Fones purchasers in favor of laying out the town first. Farm and house lots were subsequently allotted. Of the original 5,000 acres, 4,500 were intended for farms. The first inland division ran west from the shore district along the Warwick boundary. Deeds checked against William Hall’s later plat place its southern edge roughly half a mile north of Frenchtown Road. The lost original survey leaves the corners approximate.',hall);
  add('1686-10-22','1700-02-24','claim','Frenchtown • agreement with the Huguenot refugee families',null,
    'On October 12 Old Style the Narragansett proprietors agreed on land for the French Protestant settlement. Families built houses and a church on land also claimed by East Greenwich. The French language of the congregation did not place it under the French Crown. Some individual farm titles overlapped, and the dates of particular evictions differ.',
    'https://upload.wikimedia.org/wikipedia/commons/1/1f/Memoir_concerning_the_French_settlements_and_French_settlers_in_the_colony_of_Rhode_Island_%28IA_cu31924008082335%29.pdf');
  add('1700-02-24',null,'english','East Greenwich • southern farm district and Frenchtown',
    [[4708,5059],[4904,5048],[4913,5055],[4909,5082],[4912,5100],
     [4889,5104],[4866,5120],[4831,5124],[4798,5126],[4712,5133]],
    'On February 14, 1699/1700 Old Style, according to Pierre Ayrault’s protest, the Assembly accepted a replacement for the missing East Greenwich plat. Private farm layouts farther south appear by 1682, followed by competing Huguenot settlement in 1686. By 1700 the town exercised jurisdiction south through Frenchtown toward the Ten Rod Road. The inner and outer limits are generalized from land evidence and Hall’s later survey. The confirmation did not resolve every farm title.',hall);

  const gouldIsland = [[5145,5318],[5155,5318],[5158,5344],[5145,5346]];
  add('1657-04-07',null,'deed-extent','Koshtosh • Aquopimokuk (Gould Island) to Thomas Gould',
    gouldIsland,
    'The March 28 Old Style conveyance to Thomas Gould concerns the small island east of Conanicut. Its identifiable shore supports an island extent. Later shares passed by private transfer. The separate Jamestown incorporation describes Conanicut itself.',
    'https://ldsgenealogy.com/RI/books/History-of-Newport-County-Rhode-Island-From-the-year-1638-to-the-year-1887-including-the-settlement-of-its-towns-and-their-subsequent-progress-part-68.htm');
  const dutchIsland = [[5038,5394],[5064,5394],[5063,5418],[5036,5423]];
  add('1658-06-01',null,'deed-extent','Cachanaquoant • Acquedneessuck (Dutch Island) conveyance',
    dutchIsland,
    'The separate May 22 Old Style instrument identifies Acquedneessuck west of Conanicut and payment to Cachanaquoant. English proprietors transferred fractional shares that July. This record supplies an island-specific date even though later summaries group the transaction with the 1657 purchase of Conanicut. The bounds are those of the island.',
    'https://ldsgenealogy.com/RI/books/Rhode-Island-land-evidences-vol-I-1648-1696-abstracts-part-5.htm');

  add('1661-02-03',null,'english','Acquedneessuck / Dutch Island • common pasture',dutchIsland,
    'The Conanicut proprietors kept Dutch Island undivided for common pasture. The outline approximates the small island west of Conanicut. Towasibbam’s January 24, 1660/61 Old Style confirmation of possession gives a conservative starting date for this management. The first season of grazing is unknown. Individual shares and Narragansett deeds remain separate. Rhode Island Land Evidences I, manuscript p. 88, and the state historical survey of Jamestown.',
    'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/survey_pdfs/jamestown.pdf#page=19');

  const newportLandEvidence = 'https://upload.wikimedia.org/wikipedia/commons/6/64/Rhode_Island_land_evidences%2C_vol._I%2C_1648-1696%2C_abstracts_%28IA_rhodeislandlande00wort%29.pdf';
  add('1673-05-30',null,'deed-extent','Acqueebenawquck • Gould Island transfer to John Cranston',gouldIsland,
    'On May 20 Old Style Thomas Gould of Aquidnessett sold the island to Newport physician John Cranston for £20. The outline follows the same small island as the earlier grant. This transfer supplies no evidence of a resident household. Rhode Island Land Evidences I, manuscript p. 34.',newportLandEvidence+'#page=39');

  const narragansettSurvey = 'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/survey_pdfs/narragansett.pdf#page=16';
  const pointJudith = [[4881,5581],[4935,5581],[4930,5680],[4903,5741],
    [4875,5716],[4881,5685],[4892,5652],[4896,5622],[4891,5597]];
  add('1667','1675-12','english','Point Judith Neck • Pettaquamscutt proprietors’ pasture',pointJudith,
    'Proprietors designated common pasture in 1663. By about 1667 horses grazed on the neck and John Hull proposed an enclosing wall. The sketch follows the peninsula between Point Judith Pond and the ocean. Its northern cutoff at the pond head is approximate. Narragansett leaders challenged the title. The wartime break follows the disruption of settlement in December 1675. State survey of Narragansett, pp. 7–8.',narragansettSurvey);
  add('1692',null,'deed-extent','Pettaquamscutt • seven divisions on Point Judith and Little Neck',pointJudith,
    'The proprietors divided the land into seven strips from Point Judith Pond to the sea. Samuel Sewall acquired the southern third and the northernmost holding included Thomas Mumford’s homestead. The outer shore is identifiable. Individual internal lines and the split at Little Neck remain unresolved. State survey of Narragansett, pp. 7–8.',narragansettSurvey);
  add('1692','1699-06-11','english','Point Judith Neck • tenant farm and proprietors’ lots',pointJudith,
    'The seven-lot division documents renewed management of the pasture district. The state survey reports a tenant farm in the south and Thomas Mumford’s homestead in the north. The intervening lots had no recorded households at this date. The 1699 Kingstown bounds include the peninsula. Competing claims to Point Judith continued.',narragansettSurvey);

  const namcook = [[4974,5486],[5005,5486],[5010,5523],[4990,5555],
    [4978,5550],[4973,5533],[4966,5526],[4973,5503]];
  add('1673-08-02',null,'deed-extent','Namcook • Jonathan Atherton’s share to Richard Smith',namcook,
    'Jonathan Atherton, Humphrey’s heir, conveyed approximately 700 acres at the south end of Boston Neck adjoining Pettaquamscutt Harbor on July 23 Old Style. The survey describes cross-neck lots between the river and bay. The northern edge is an acreage-based approximation. The conveyance followed the royal challenge to the original purchase. Rhode Island Land Evidences I, manuscript p. 37.',newportLandEvidence+'#page=39');
  add('1673-08-02','1675-12','english','Boston Neck • George Croft’s tenant farm at the harbor',namcook,
    'Atherton’s transfer names George Croft as tenant in possession of the southernmost share on Boston Neck. Houses, barns, orchard and fences appear in the instrument. The envelope approximates the managed tract between the Pettaquamscutt and the bay. The wartime interruption is regional. Croft’s departure date and the occupied extent after the war are unresolved.',newportLandEvidence+'#page=39');

  // Potter, pp. 108–109, records the Assembly’s amendment to the committee
  // line. Share the channel vertices and follow the drawn lower Pawcatuck.
  const townLine = [[4685,5745],[4713,5555],[4708,5532],[4694,5529],
    [4682,5532],[4674,5544],[4663,5548],[4652,5540],[4660,5527],
    [4655,5519],[4660,5511],[4651,5497],[4658,5480],[4658,5135]];
  const westerly = [[4217,5864],[4239,5836],[4275,5820],[4298,5802],
    [4300,5781],[4288,5757],[4286,5740],[4294,5718],[4297,5695],
    [4280,5669],[4279,5651],[4287,5638],[4308,5627],[4286,5491],
    [4280,5420],[4280,5135],...townLine.slice().reverse(),[4444,5848],[4239,5892]];
  const kingstown = [...townLine,[4712,5133],[4798,5126],[4831,5124],
    [4866,5120],[4889,5104],[4912,5100],[4960,5090],[5016,5068],[5042,5115],
    [5037,5304],[5031,5429],[5014,5560],[4945,5703],[4908,5748]];
  add('1699-06-11',null,'english','Westerly • 1699 town jurisdiction in Narragansett Country',westerly,
    'On June 1 Old Style the Assembly settled the division between two existing town governments. Westerly reached from the Pawcatuck to the Pettaquamscutt line, Worden Pond outlet and Usquepaug River. The northern reach is generalized using the state historical atlas. The township encompassed Narragansett and Niantic land and communities around the salt ponds. Their authority and tenure continued. Rhode Island and Connecticut still disputed the western line. Potter, pp. 108–109, citing Land Evidence II, p. 329.',potter+'#page=134');
  add('1699-06-11',null,'english','Kingstown • 1699 town jurisdiction from Worden Pond to the bay',kingstown,
    'The Assembly amended the June 1 Old Style committee report. The boundary follows the western Pettaquamscutt purchase line toward Worden Pond, the outlet to the Usquepaug, and about two miles upstream to Cart Bridge, then north to East Greenwich. The bridge, southern purchase corner and Sweet’s mill reach are approximate. The bay and sea close the town. Settlement clustered on farms and on the coast. Narragansett claims continued. Potter, pp. 108–109 and Rhode Island Boundaries, p. 105.',
    'https://www.rihs.org/assetts/files/publications/1998_Nov.pdf#page=17');
  for (const [from,name,point,detail,url] of [
    ['1661-07-05','Wawaloam • confirmation at Misquamicut',[4301,5762],
      'Wawaloam, widow of Miantonomi, confirmed Sosoa’s deed to the Newport company on June 25 Old Style. The purchasers later sought the Assembly’s help to gain possession. The point marks the lower Pawcatuck. The separate Sosoa outline depicts the claimed reach and preserves Ninigret’s objection.',
      'https://genealogytrails.com/ri/washington/towns.html'],
    ['1682-12-24','Samuel Wilson • one forty-second share at Pettaquamscutt',[4946,5528],
      'Wilson sold Thomas Ward of Newport an undivided share described as 700 acres for £20. The purchase’s outer calls included a six-and-a-half-mile west course from the cove above Point Judith Neck. The company reserved 800 acres for heirs of Benedict Arnold and Samuel Wilbore. The marker locates the purchase. Wilson’s share has no independent perimeter. December 14 Old Style. Rhode Island Land Evidences I, manuscript p. 250.',
      'https://upload.wikimedia.org/wikipedia/commons/d/dc/Rhode_Island_land_evidences%2C_vol._I%2C_1648-1696%2C_abstracts_%28IA_rhodeislandlande00rhod%29.pdf#page=176'],
    ...['John Holmes','Benedict Arnold'].map(buyer => ['1699-10','Ninicraft • Point Judith confirmation for '+buyer,[4900,5650],
      'Ninicraft confirmed an earlier purchase from his father and Maussup involving '+buyer+'. Potter groups two confirmations on September 25 and 29 Old Style. Both fall in October on the map calendar. The individual day and tract boundaries require comparison with Land Evidence I, pp. 106–107. The point marks the neck.',potter+'#page=134']),
    ['1700','Rowland Robinson • part of the Winthrop tract on Boston Neck',[4986,5431],
      'Robinson purchased 300 acres from the former John Winthrop Jr. holding. The point locates Boston Neck. The survey does not identify the exact portion within the older share or name the immediate seller. State survey of Narragansett, p. 8.',narragansettSurvey],
  ]) records.push({region,from,until:null,status:'claim',name,point,detail,url});
  const newportIslets = [
    ['Nomtussmuck (Goat Island)',[[5177,5431],[5183,5432],[5189,5440],
      [5189,5454],[5180,5455],[5177,5445]]],
    ['Weenachassett (Coasters Harbor Island)',[[5173,5380],[5180,5379],
      [5188,5382],[5186,5392],[5183,5398],[5185,5406],[5177,5406],[5173,5396]]]
  ];
  for (const [islet, ring] of newportIslets) {
    add('1673-05-11',null,'english','Newport • town common on ' + islet,ring,
      'On May 1 Old Style Newport acquired the islands off its harbor from Benedict Arnold after appointing a committee to negotiate. The conveyance expressly preserved use by the town’s freemen. Arnold traced his private interest to Cachanaquant. Municipal management of the commons is documented here. Each outline follows its own offshore island, and the later forts and hospital are outside this period.',newportLandEvidence);
  }
}

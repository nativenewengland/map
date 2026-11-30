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

  add('1657-04-07',null,'deed-extent','Koshtosh • Aquopimokuk (Gould Island) to Thomas Gould',
    [[5145,5318],[5155,5318],[5158,5344],[5145,5346]],
    'The March 28 Old Style conveyance to Thomas Gould concerns the small island east of Conanicut. Its identifiable shore supports an island extent. Later shares passed by private transfer. The separate Jamestown incorporation describes Conanicut itself.',
    'https://ldsgenealogy.com/RI/books/History-of-Newport-County-Rhode-Island-From-the-year-1638-to-the-year-1887-including-the-settlement-of-its-towns-and-their-subsequent-progress-part-68.htm');
  add('1658-06-01',null,'deed-extent','Cachanaquoant • Acquedneessuck (Dutch Island) conveyance',
    [[5038,5394],[5064,5394],[5063,5418],[5036,5423]],
    'The separate May 22 Old Style instrument identifies Acquedneessuck west of Conanicut and payment to Cachanaquoant. English proprietors transferred fractional shares that July. This record supplies an island-specific date even though later summaries group the transaction with the 1657 purchase of Conanicut. The bounds are those of the island.',
    'https://ldsgenealogy.com/RI/books/Rhode-Island-land-evidences-vol-I-1648-1696-abstracts-part-5.htm');

  const newportLandEvidence = 'https://upload.wikimedia.org/wikipedia/commons/6/64/Rhode_Island_land_evidences%2C_vol._I%2C_1648-1696%2C_abstracts_%28IA_rhodeislandlande00wort%29.pdf';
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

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
}

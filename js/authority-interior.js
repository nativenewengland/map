// Massachusetts inland grants, including New Roxbury in present Connecticut.
// Local artwork coordinates, zoom 5. A house lot locator is not a parcel survey.
{
  const bay = 'Massachusetts Bay and interior';
  const ct = 'Connecticut and the Sound';
  const court = page => 'https://archive.org/details/recordsofgoverno05mass/page/' + page + '/mode/2up';
  const daniels = page => 'https://archive.org/details/huguenotsinnipmu00dani/page/' + page + '/mode/2up';
  const oxfordMap = 'https://npgallery.nps.gov/GetAsset/dc1611fc-f940-43ac-8fb7-cca5270ae77b/#page=17';
  function add(region, from, until, name, status, shape, detail, url) {
    const location = !shape ? {} : Array.isArray(shape[0]) ? {ring: shape} : {point: shape};
    window.authorityRecords.push({region, from, until, name, status, ...location, detail, url, timelineEvent: true});
  }

  add(bay,'1682-02-20',null,'Nipmug country • Waban and associates',
    'claim',null,'Massachusetts Bay Records V pp. 361–365. Waban and other Natick and Hassanamesit signatories to William Stoughton and Joseph Dudley for £30. Beyond Kuttatuck with marked trees and an imaginary line four miles north of the Springfield road. Conflicting direction and colony line prevent closure. The commissioners reported the Wachusett country unpurchased.',court(361));
  add(bay,'1682-02-20',null,'Southern Nipmug country • Black James and associates',
    'claim',null,'Massachusetts Bay Records V pp. 365–369. Black James (Walamachin), Benjamin, James, Symon Wolomp and fellow grantors to Stoughton and Dudley for £20. Kuttutuk, patent line and marked trees, retaining the area of five miles square in one or two parcels. The southeast course and western point are difficult to reconcile. No blanket territorial fill.',court(365));
  add(bay,'1682-02-28',null,'Natick and Hassanamesit • intervening land retained',
    'indigenous',null,'Stoughton and Dudley report dated 18 February 1681/82 O.S., Massachusetts Bay V pp. 341–343. Remaining ungranted land between the two communities adjoining Medfield, Sherborn, Mendon, Marlborough and Sudbury to be added to their lands. The intervening private grants cannot yet be cut out.',court(342));
  add(bay,'1682-03-27',null,'Nipmug country • court approval and reservations',
    'claim',null,'Massachusetts Bay Records V pp. 342–343, 17 March session. Court orders assignment to the colony and confirms retained lands. Complaints about towns or farms without purchases still required investigation. The two deeds did not clear all claims.',court(342));
  for (const holder of ['William Stoughton','Joseph Dudley']) {
    add(bay,'1682-03-27','1685-06-14','Nipmug country • '+holder+' farm allowance',
      'claim',null,'Massachusetts Bay Records V p. 343. Court grants '+holder+' 1,000 acres, to be located jointly without prejudice to townships and subject to completing the commission. Later laid out together at Manchaug.',court(343));
  }
  add(bay,'1682-05-28',null,'Nipmug • agents assign both purchases to Massachusetts',
    'claim',null,'Massachusetts Bay Records V pp. 369–371. William Stoughton and Joseph Dudley to Governor Simon Bradstreet and Company for £50 reimbursement, reserving their two farm allowances. Instrument dated 18 May O.S. Earlier deed reservations continue.',court(369));
  add(ct,'1685-06-14',null,'Mayanexet • protected Nipmuc tract',
    'indigenous',[4114,4226],'Massachusetts Bay Records V p. 488. Court confirms Gore’s survey for Black James and company, heirs and assigns. Maanexit and Quanesusset together comprise the area of five miles square. Village locator, no subdivision of the acreage assumed. The return cites 1683 whereas the recorded reservation appears in the 1681/82 deed.',court(488));
  add(ct,'1685-06-14',null,'Quanesusset • protected Nipmuc tract',
    'indigenous',[4292,4366],'Massachusetts Bay Records V p. 488. Companion Gore plat confirmed for Black James and company at Quinnatisset. Their reserved area is shared with Maanexit. Village locator only, not an English allotment or a reconstructed survey line.',court(488));

  // Daniels pp. 43–47. Tie to the registered Worcester southwest corner and
  // Manchaug Pond, not to the contemporary municipal limits. Western divisions
  // have no surviving interior monuments in this account.
  const worcesterSW = [4279,3756];
  const manchaugSW = [4326,4000];
  const oxfordEast = [worcesterSW,[4306,3926],manchaugSW];
  const oxford = [...oxfordEast,[4091,4063],[3958,4068],[3921,3844]];
  const village = [...oxfordEast,[4194,4035],[4194,3777]];
  const manchaugFarm = [manchaugSW,[4306,3926],[4353,3913],[4373,3987]];
  add(bay,'1683-05-26',null,'Oxford • Thompson, Stoughton and Dudley township grant',
    'deed-extent',oxford,
    'Massachusetts Bay V p. 408. Eight miles square for Robert Thompson, William Stoughton, Joseph Dudley and associates, 30 families and a minister within four years. Daniels pp. 43–45 attributes the 41,250-acre irregular plan to John Gore. Approximate from Worcester’s southwest corner by Manchaug and Peter Pond toward the Quinebaug. Western corners uncertain. The plan’s approval date is less certain than the grant.',daniels(43));
  add(bay,'1685-06-14',null,'Manchaug • combined Stoughton and Dudley return',
    'deed-extent',manchaugFarm,
    'Massachusetts Bay V p. 488. John Gore returned 1,800 acres with 200 adjoining allowed for Stoughton and Dudley. Daniels pp. 34–35 gives 674 by 434 rods on the early plan. Approximate position 1½ miles west of Manchaug Pond, using the adjoining Oxford course. No internal division assumed.',daniels(34));
  add(bay,'1686','1688-07-13','New Oxford • Huguenot settlement on the plain',
    'english',[[4203,3884],[4235,3880],[4261,3938],[4248,3982],[4208,3988],[4199,3931]],
    'French Protestant settlers within the English Massachusetts grant. Daniels pp. 68–76 places the start in 1686, noting a spring 1687 alternative. Only the approximate plain between the common way, houses and mills is shown using the historic plan reproduced by the National Register, sheet 17. No English occupation inferred across the western grant.',oxfordMap);
  add(bay,'1688-06-03',null,'New Oxford • southeast grant to Barton and Bernon',
    'deed-extent',[manchaugSW,[4288,4010],[4260,3883],[4300,3873],[4306,3926]],
    'Daniels pp. 75, 148–150. Dudley and proprietors set off 2,872 acres from Manchaug corner, west 15° south 352 perches then parallel to the eastern line. Approximate gross perimeter. Isaac Barton (Du Tuffeau) and Gabriel Bernon shared 750 acres, Bernon another 1,750, Bondet 200, grantors reserved 172 meadow acres and access. Annual 40 shillings with reversion terms, no automatic lapse assumed.',daniels(148));
  add(bay,'1688-06-03',null,'Oxford • Daniel Bondet farm provision',
    'claim',[4284,3967],'Daniels p. 149. Two hundred acres for Daniel Bondet inside the southeast allocation. No independent corners. Tract locator only.',daniels(149));
  add(bay,'1688-06-03',null,'Oxford • meadow withheld by proprietors',
    'claim',[4300,3981],'Daniels p. 149. Proprietors retained 172 acres in one parcel next to Manchaug, at their choice. Approximate district, exact choice unverified.',daniels(149));
  add(bay,'1688-07-13','1696-09-04','New Oxford • village division east of the common way',
    'english',village,
    'Daniels pp. 45–49, 75. The deed of division separates an 11,250-acre plantation for the settlers from five western proprietary shares. Approximate eastern village to the north–south common way near Blackwell’s Pond, widened in the south to meet the Manchaug course. English colonial administration of a French-speaking settlement. Individual interests and reserved meadow continue.',daniels(46));
  for (const [holder, position, note] of [
    ['Robert Thompson',[4070,3829],'Northernmost share.'],
    ['Daniel Cox',[4074,3874],'Plan subdivides this share between Blackwell, Freak and Cox.'],
    ['William Stoughton',[4078,3920],'Middle share.'],
    ['John Blackwell',[4082,3963],'Blackwell’s Pond at the northeast angle. Later plans name Papillon.'],
    ['Joseph Dudley',[4086,4022],'Southernmost share.']
  ]) add(bay,'1688-07-13',null,'Oxford • western share of '+holder,
    'claim',position,'Daniels pp. 46–48. Proprietors divided 30,000 acres west of the common way into five equal parts. '+holder+' received one 6,000-acre share. '+note+' Locator follows order on plan. Marked trees and stone heaps are unresolved.',daniels(46));
  add(bay,'1696-09-04','1699-10-11','New Oxford • interruption after the Johnson attack',
    'contested',village,'Daniels pp. 83–88. The attack of 25 August O.S. precipitated dispersal. The old village outline locates the interruption. Some families may have returned before the surviving 1699 petition.',daniels(83));
  add(bay,'1699-10-11',null,'New Oxford • inhabitants petition through Laborie',
    'english',[[4203,3884],[4235,3880],[4261,3938],[4248,3982],[4208,3988],[4199,3931]],
    'Daniels pp. 88–90. James Laborie’s 1 October O.S. petition for the inhabitants establishes a return by this date. Approximate settled plain only. No inference that all households returned or that they occupied the five proprietary shares.',daniels(88));

  const woodGrant = 'https://ldsgenealogy.com/MA/books/Historical-collections-containing-I-The-Reformation-in-France-the-rise-progress-and-destruction-of-the-Huguenot-Church-Vol-I-part-22.htm';
  const bowen = page => 'https://archive.org/details/woodstockhistori01bowe/page/' + page + '/mode/2up';
  const larned3 = 'https://ldsgenealogy.com/CT/books/History-of-Windham-County-Connecticut-Volume-I-1600-1760-part-3.htm';
  const larned4 = 'https://ldsgenealogy.com/CT/books/History-of-Windham-County-Connecticut-Volume-I-1600-1760-part-4.htm';
  const hinman = 'https://archive.org/details/catalogueofnames00hinm/page/572/mode/2up';
  // Great Pond on Muddy Brook is now called Roseland Lake. Place the hall
  // on the ridge to its west and the east vale near the outlet. The colony
  // line is inferred from the 1½-mile measured offset, not a modern boundary.
  const hall = [4000,4420];
  const eastVale = [4015,4458];
  const westHill = [3964,4422];
  const southHalf = [[3772,4366],[4060,4366],[4060,4474],[3772,4474]];
  const northHalf = [[3772,4253],[4060,4253],[4060,4366],[3772,4366]];
  const markedReach = [[3934,4366],[4060,4366],[4060,4474],[3934,4474]];
  add(ct,'1683-11-17','1684-11-06','Quateseck • original Roxbury village allowance',
    'claim',[4292,4366],
    'Massachusetts Bay Records V p. 426, November 7 session. Seven miles square to Roxbury on its selectmen’s petition, subject to prior choice for Thompson, Stoughton, Dudley and company. Thirty families and minister required. Initial Quinnatisset vicinity only. This location was changed, not an English takeover of the Nipmuc reservation.',court(426));
  add(ct,'1684-11-06','1686-06-22','New Roxbury • Seneksuk and Wapagusset choice',
    'claim',hall,'Bowen, Woodstock, pp. 21–22. Roxbury’s committee reported on 27 October O.S. that Quinnatisset was partly granted and proposed Seneksuk and Wapagusset instead. General hill locator, site before survey.',bowen(22));
  add(ct,'1685-02-10','1688-02-10','New Roxbury • settlement time extended',
    'claim',hall,'Massachusetts Bay Records V p. 468. Edward Morris for Roxbury obtains three years and freedom from rates, reckoned from January 31, 1684/85 O.S. Deadline only, not a termination of town title.',court(468));
  add(ct,'1686-04-15',null,'Wabaquasset • first New Roxbury party',
    'claim',hall,'Bowen pp. 22–23, proprietors’ first volume, inside cover. Thirteen delegates sent to take possession on April 5 O.S. The first common house stood on Plaine Hill. A planting party did not establish the full grant lines.',bowen(22));
  add(ct,'1686-06-22','1686-10-07','New Roxbury • committee layout at the colony line',
    'deed-extent',[[3772,4253],[4060,4253],[4060,4474],[3772,4474]],
    'Historical Collections I pp. 264–265. Report to Roxbury June 12 O.S. A white oak 1½ miles south of the house and about 3½ miles of marked trees anchor the south line. Approximate eight-mile westward option, depth adjusted for 49 square miles. East station estimated east of Great Pond. The alternative running to Quinebaug was not adopted.',woodGrant);
  add(ct,'1686-09-04','1686-10-07','New Roxbury • planters select the south half',
    'claim',hall,'Larned, Windham County I pp. 23–24. At Wapaquasset Hall on August 25 O.S. planters selected the south half. Agreement later repeated in September. Plaine Hill locator.',larned3);
  for (const [district, ring, range] of [
    ['Plaine Hill',[[3990,4408],[4004,4408],[4011,4426],[3994,4431]],'1–9, 27–28 and 37 along the great highway and east road'],
    ['eastward vale',[[4004,4435],[4023,4435],[4028,4468],[4008,4468]],'10–26 on both sides of the road toward Sawmill Brook'],
    ['westward hill',[[3954,4412],[3972,4411],[3977,4433],[3959,4435]],'29–36 on Marcy’s Hill']
  ]) add(ct,'1686-09-07','1686-10-07','New Roxbury • '+district+' house lots',
    'english',ring,'Larned I pp. 24–26. Proprietors drew lots '+range+'. Approximate cluster registered west and southwest of Great Pond. The streets and abutters establish the grouping, not individual fences. Absorbed into the committee district.',larned3);
  add(ct,'1686-10-07',null,'New Roxbury • planters’ southern share',
    'deed-extent',southHalf,
    'Historical Collections I pp. 264–266. The settlers confirmed the east–west division, taking the southern half. Approximate eight-mile length and three-mile breadth in the return. Petitioners later called it 16,000 acres. Neither measure closes exactly on half of the original grant. Western end is projected only.',woodGrant);
  add(ct,'1686-10-07','1686-10-15','New Roxbury • stayers’ northern share',
    'deed-extent',northHalf,'Historical Collections I pp. 265–266. Roxbury retained the northern share for residents who stayed and financed the settlement. First distribution formula based on the previous assessment. Approximate residual of committee plan.',woodGrant);
  add(ct,'1686-10-15',null,'New Roxbury • revised division for Roxbury residents',
    'deed-extent',northHalf,'Historical Collections I p. 266. New inventory of heads and estates replaces the September resolution, with £20 levied toward the £100 settlement subsidy. Approximate northern balance. No proof of wholesale division or occupation by 1700.',woodGrant);
  add(ct,'1686-10-07','1690-03-28','New Roxbury • governed southern district',
    'english',markedReach,
    'Roxbury and settler votes, September 27 O.S., Historical Collections I pp. 264–266. Southern three miles of the projected layout. Only the approximate 3½-mile marked reach around Plaine Hill and its two adjoining settlements is used. The corner east of Great Pond is approximate. The full western claim stays separate.',woodGrant);
  add(ct,'1688-04',null,'New Roxbury • petition to Andros for confirmation',
    'claim',hall,'Larned I p. 28. John Chandler, Samuel Scarborough and Nathaniel Johnson for the planters sought confirmation of their 16,000 acres. No response or grant of a new patent recorded. Settlement locator.',larned4);
  add(ct,'1690-03-28','1694-04-21','Woodstock • confirmed New Roxbury government',
    'english',markedReach,'Bowen pp. 28–29 and Larned I pp. 30–31. Massachusetts General Court confirmed the grant and named Woodstock on 18 March O.S. Approximate marked reach in the southern half. Residents and Wabbaquasset families continued to share this district. No automatic expansion to the stayers’ tract.',bowen(29));
  add(ct,'1694-04-21',null,'Woodstock • four-mile proprietary division',
    'english',[[3916,4366],[4060,4366],[4060,4474],[3916,4474]],
    'Hinman, Catalogue, Woodstock division note, April 11 O.S. Proprietors ordered surveyor John Butcher and committee to divide four miles westward from the line east of the pond. The approximate eastern reach is fitted to Great Pond and the earlier southern allotment. The line’s distance from shore and individual lots are unknown.',hinman);

  // Larned, History of Windham County I, pp. 24–29. Array position = lot number.
  const woodLots = [
    ['Thomas and Joseph Bacon',30],['James Corbin',20],['Minister’s reserve',20],
    ['Benjamin Sabin',20],['Henry Bowen',15],['Thomas Lyon',16],['Ebenezer Morris',18],
    ['Matthew Davis',16],['William Lyon Sr. and Ebenezer Cass'],['John Chandler Sr.',30],
    ['Peter Aspinwall',20],['John Frizzel',20],['Joseph Frizzel',20],['Jonathan Smithers',30],
    ['John Butcher',16],['Jonathan Davis',18],['Jonathan Peake',20],['Nathaniel Garey',15],
    ['John Bowen',15],['Nathaniel Johnson',16],['John Hubbard',10],['George Griggs',15],
    ['Benjamin Griggs',15],['William Lyon Jr.',15],['John Leavens'],['Nathaniel Sanger',20],
    ['Samuel Scarborough'],['Samuel Craft'],['Samuel May',15],['Joseph Bugbee',15],
    ['Samuel Peacock',10],['Arthur Humphrey',12],['John Bugbee',15],['John Ruggles',20],
    ['Andrew Watkins',20],['John Marcy',15],['Edward Morris'],['Joseph Peake'],['John Holmes'],['John Chandler Jr.']
  ];
  const woodNotes = {
    3:'For the future minister with town rights.',10:'Straddled the highway near the brook. Additional land allowed for quality.',
    14:'Unimproved, later reassigned to Joseph Deming and Samuel Lyon.',
    27:'Taken for his son.',28:'Taken for his son.',
    32:'Number follows sequence. The transcription repeats 22.',
    34:'Ruggles did not take possession. Passed to John Bugbee Sr.',
    38:'North of Sawmill Brook.',39:'South of Sawmill Brook.',40:'Beside his father’s lot.'
  };
  woodLots.forEach(([holder, acres], i) => {
    const lot = i+1;
    const [district, point] = lot <= 9 || [27,28,37].includes(lot) ? ['Plaine Hill',hall]
      : lot >= 29 && lot <= 36 ? ['West Hill',westHill] : ['East Vale',eastVale];
    add(ct,lot <= 37 ? '1686-09-07' : '1686-11-13',null,'New Roxbury • home lot '+lot+' • '+holder,
      'claim',point,'Larned I pp. 24–26. New Roxbury proprietors, '+holder+(acres ? ', '+acres+' acres' : '')+' at '+district+'. '+(woodNotes[lot] || 'Later shares and charges followed home-lot acreage.')+' District locator only. The allotment does not prove occupancy.',larned3);
  });
  const woodDraught = ['Samuel Perin','John Scarborough','Minister’s land','James Frissel','Joseph Peak',
    'John Bowen','William Bartholomew Jr.','Lieutenant Bartholomew’s mill','John Holmes','Joseph Bugbe Sr.',
    'Arthur Humphrey','Joseph Bugbe Jr.','Robert Corbit','Benjamin Grigs','Edward Morris','Samuel Lyon',
    'Joseph Bacon','Isaac Bartholomew','John Bugbe','Nathaniel Johnson Sr.','John Chandler Sr.','John Hubbard',
    'William Bartholomew Sr.','Joseph Frissell',
    'John Johnson','Nathaniel Gaeger','Mathew Davis','Nathaniel Johnson Jr.','Samuel Rice','Watkins heirs',
    'Henry Bowen','John Leavens','Joseph Deming','Peter Aspinwall','Smith Johnson','Nathaniel Gary',
    'Clement Corbin','Jonathan Packe','Jabez Corbin','Thomas Bacon, formerly Samuel May',
    'John Chandler Jr.','Thomas Bugbee','Nathaniel Aspinwall','Thomas Lyon','John Butcher','James Corbin',
    'Ebenezer Morris','Benjamin Sabin','John Marcy','John Carpenter','Jonathan Davis','Benjamin Sabin’s second lot'];
  woodDraught.forEach((holder, i) => {
    add(ct,'1694-04-21',null,'Woodstock • four-mile division '+(i+1)+' • '+holder,
      'claim',hall,'Hinman, Catalogue, pp. 572–573, Woodstock distribution no. '+(i+1)+'. Proprietors’ division for '+holder+' in the four-mile run west from the pond. Vote date, not a separate survey date. General locality only. Individual parcel lines and acreage unavailable.'+(i >= 47 ? ' Printed order retained. The note joins Sabin’s two lots, placing Carpenter, Davis and Marcy at 49–51.' : ''),i < 24 ? hinman : hinman.replace('/572/','/573/'));
  });
  add(ct,'1690-10-27',null,'Woodstock • Josiah Dwight accepts the ministry terms',
    'claim',hall,'Larned I pp. 31–32. Twenty-acre house lot with rights and divisions for Josiah Dwight, conditional on service or death after possession. Plaine Hill ministry district, not counted as another township addition.',larned4);
  add(ct,'1691-03-06',null,'Woodstock • meadow allotment to 45 proprietors',
    'claim',hall,'Larned I pp. 32–33. Town divided good and poor meadow among 45 proprietors. John Butcher to survey with William Bartholomew and Benjamin Sabin. Year follows the narrative. Scattered sites, town locator only.',larned4);
  add(ct,'1691',null,'Woodstock • Bartholomew on Long Hill',
    'claim',[3990,4470],'Larned I p. 33. Town granted miller William Bartholomew 100 acres by South Meadow toward the Mashamoquet line. Southern district only.',larned4);
  add(ct,'1691',null,'Woodstock • Jones conditional home lot',
    'claim',hall,'Larned I p. 33. John Jones received ten acres subject to settlement, improvement and seven years’ residence or reversion. No outer bounds. Town locator.',larned4);
  add(ct,'1692-01-18',null,'Woodstock • review of disputed allotments',
    'claim',hall,'Larned I p. 34. Town appointed Nathaniel Johnson, William Bartholomew and Edward Morris to review surveys before recording, with appeals to the General Court committee. Settlement locator, no new land.',larned4);
  add(ct,'1692',null,'Woodstock • town clerk’s service grant',
    'claim',hall,'Larned I pp. 34–35. John Chandler Jr. received 20 acres for recording meetings and ear marks. No parcel description, Woodstock locator.',larned4);

  const shattuck = page => 'https://archive.org/details/historyoftownofc00shat_0/page/' + page + '/mode/2up';
  const walcott = page => 'https://archive.org/details/concordincolonia00wal/page/' + page + '/mode/2up';
  const court42 = page => 'https://archive.org/details/recordsofgoverno42mass/page/' + page + '/mode/2up';
  // Beers and Noyes. Begin at the existing Concord corner and return by
  // the already mapped Chelmsford and Billerica edges. Leave Nashoba outside.
  const oldCorner = [4911,3185];
  const bareHill = [4843,3107];
  const nashoba = [4915,3062];
  const nagog = [4966,3044];
  const villageLine = [bareHill,nashoba,[4958,3082],[4979,3044],[4997,2982],[5101,2984],[5091,2993],
    [5060,3029.266666666667],[5049,3020]];
  const newGrant = [oldCorner,...villageLine];
  add(bay,'1642-06-30',null,'Concord River • Nattahattawants and four farms',
    'claim',[5160,3098],
    'Suffolk Deeds I f. 34, copied in Walcott pp. 61–62. Nattahattawants to Simon Willard for Winthrop (1,260 acres), Dudley (1,500), Nowell and Allen (500 each). Both banks for six fathoms and clothing, with liability for cattle harmed by traps. Locality on the Allen and Nowell side, not a single contiguous parcel.',walcott(61));
  add(bay,'1657-05-16',null,'Simon Willard • service allowance',
    'claim',null,'Shattuck p. 39. Court granted Simon Willard 500 acres for service wherever legally available. No particular selection in the vote. Distinct from his earlier Concord farms.',shattuck(39));
  add(bay,'1658-05-31',null,'Nashua River • Willard debt award',
    'claim',[4661,3031],'Shattuck p. 39. General Court allowed Simon Willard 500 acres on the south side between Lancaster and Groton in satisfaction of £44 owed by John, sagamore of Patucket, on surrender of the execution. Corridor only. Thomas Noyes laid it out in May 1659.',shattuck(39));
  add(bay,'1660-05-31',null,'Concord • Willard’s thousand-acre farm',
    'claim',[5037,3005],
    'Walcott pp. 65–66, Massachusetts Archives 39 p. 861. Town committee with Major Willard, 170 rods south, 360 west, 390 north and 640 along Chelmsford. Later Elizabeth Blood’s dowry. The description does not securely close against this artwork. Point near the line disputed with Billerica from 1683 until 1701.',walcott(66));
  add(bay,'1660-12-30',null,'Nashoba • agreement concerning Concord’s enlargement',
    'claim',[4962,3059],
    'Shattuck pp. 39–40 and Walcott p. 52. Concord agreed on £15 with Nashoba planters including Nassquaw, Thomas Waban, John Thomas and John Tahattawan for their interest in the addition. Nagog vicinity only. The bordering plantation is distinct.',shattuck(39));
  add(bay,'1660','1678','Nagog • Joseph Wheeler compensation',
    'deed-extent',[nagog,[4997,2982],[4957,2964]],
    'Shattuck p. 40 n. and Walcott p. 55. Concord compensated Joseph Wheeler for the payment with a triangular 610-acre tract extending to Chelmsford, Nashoba and Nagog Pond. Approximate wedge using the illustrated pond and Chelmsford line, not a survey of either community. Sold to Shepard in 1678.',walcott(55));
  add(bay,'1678',null,'Nagog • Wheeler sells to Ralph Shepard',
    'deed-extent',[nagog,[4997,2982],[4957,2964]],
    'Middlesex Deeds 7 f. 204 cited by Walcott p. 55. Joseph Wheeler’s 610-acre triangle to Ralph Shepard. Approximate continuation of the same claim, no township enlargement.',walcott(55));
  add(bay,'1662',null,'Nashoba • Wheeler’s request refused',
    'claim',[4929,3056],'Shattuck pp. 43–44. The General Court refused Joseph Wheeler’s request for 200 acres at the south end as payment for a debt. Nashoba locality. No land granted.',shattuck(43));
  add(bay,'1665-10-21',null,'Concord • additional 3,000 acres',
    'claim',[4932,3130],
    'Shattuck p. 40 and Walcott p. 53. Massachusetts granted the balance of Thomas Noyes’s estimated 5,000 acres after retaining 2,000 for later disposal, subject to earlier rights. Undivided locator. Combined survey follows.',walcott(53));
  add(bay,'1665-10-21',null,'Concord • 2,000 acres withheld',
    'claim',null,'Walcott p. 53. General Court retained 2,000 acres for later allotment to Indigenous or English recipients. No separately mapped parcel established. Do not identify this reserve with Willard’s older farms.',walcott(53));
  add(bay,'1666-05-15','1667-05-25','Concord Village • Beers and Noyes layout',
    'deed-extent',newGrant,
    'Walcott p. 54. Survey of 5 May 1666 O.S., from Concord’s southwest angle northwest four degrees northerly 2 miles 280 rods, then northeast four degrees easterly 2½ miles 50 rods to Nashoba. Bend at the bare hill estimated. The measured legs miss the drawing’s Nagog and Nashoba sites. The return is set back locally to keep the fort and community outside.',walcott(54));
  add(bay,'1667-05-25','1668-02-06','Concord Village • approved enlargement',
    'deed-extent',newGrant,
    'Massachusetts Bay IV.2 pp. 337–338, May 15 session. Court accepts combined layout of 9,800 acres including 1,800 already granted to Willard and 8,000 for Concord. The measured legs do not meet every pre-existing boundary on this sheet. Joined to the existing neighboring lines, internal farms unpartitioned.',court42(337));
  add(bay,'1668-02-06',null,'Concord Village • regulated common and farms',
    'english',newGrant,
    'Walcott pp. 54–56, town vote 27 January, year as narrated. The enlargement became regulated pasture with town farms excepted. Includes Willard’s private holdings for district display. The line bends south near Nagog to exclude the mapped Nashoba sites because measured courses do not close on the artwork. Willard’s Billerica boundary remained contested.',walcott(55));
  add(bay,'1669-01-22','1690-01-22','Concord Village • Thomas Wheeler herd lease',
    'claim',[4921,3114],
    'Walcott pp. 55–56. Town to Captain Thomas Wheeler for 21 years, 200 upland and 60 meadow acres west of Nashoba Brook with herd, building and rent obligations. Dates follow Walcott’s chronology and term. Shattuck p. 43 instead gives 1668 and twenty years. General brook locality.',walcott(55));
  add(bay,'1684-05-15',null,'Concord Village • southern confirmation near Naauuhpavil',
    'deed-extent',[oldCorner,bareHill,[4880,3085]],
    'Walcott pp. 56–58. Mary Neepanaum, John and Sarah Speen, Dorothy Winnetow, Peter Muckquamuck, James and Elizabeth Speen to Timothy Wheeler, Henry Woodis, James Blood and John Flint for the proprietors. Estimated 1,000 acres at Sudbury and Stow. Approximate 1¼-mile run to the hill, closing near the old corner as a proxy for the unlocated North River crossing. Internal division uncertain.',walcott(57));
  add(bay,'1684-06-02',null,'Concord • half interest in the Iron-work Farm',
    'claim',[4923,3146],
    'Shattuck p. 43. Nathaniel Oliver, John Eyre and Joseph Parsons to Peter Bulkeley and James Russell, half the works and property including 1,668 acres, £300. Former Willard land extended beyond Concord Village toward Sudbury. Southern locality only.',shattuck(43));
  add(bay,'1684-08-24',null,'Concord Village • northern confirmation',
    'deed-extent',[[4880,3085],...villageLine.slice(1),oldCorner],
    'Walcott pp. 58–61. John Thomas, Naanonsquaw, Tasunsquaw, Thomas Wabon, Solomon Thomas, John Nasquaw, James Casumpat Sr., Sarah his wife and Sarah, Peter Conaway’s widow, to the same four Concord agents for £21. Estimated 8,000 acres. Gross reach only. Willard’s farm and the hill–river split remain approximate. Walcott’s transcription gives August 14 O.S., Shattuck prints 13.',walcott(59));

  const pompositticut = [4844,3224];
  const stowInfo = 'https://www.stow-ma.gov/DocumentCenter/View/226/Cover-Through-Section-4-PDF#page=21';
  const stowTract = [[4815,3108],bareHill,oldCorner,[4908,3184],[4908,3330],[4761,3300],[4671,3342],[4689,3246]];
  add(bay,'1666-09-21',null,'Nashobah • Gookin farm selection',
    'claim',[4891,3067],'Massachusetts Bay IV.2 pp. 315–316. Fiske or Andrews and Wheeler directed to locate Daniel Gookin’s October 1665 award of 500 acres together on available land adjoining Nashobah between Concord and Lancaster. Approximate vicinity, no encroachment on Nashoba inferred.',court42(315));
  add(bay,'1669-10-22','1670-06-10','Pompasitticutt • committee to view the plantation',
    'claim',pompositticut,'Stow town history and Shattuck pp. 43–44. Wheeler and other Concord petitioners seek a village. A committee was to inspect the tract between neighboring towns. Assabet locality.',stowInfo);
  add(bay,'1670-06-10',null,'Pompositticut • conditional plantation grant',
    'deed-extent',stowTract,
    'Massachusetts Bay IV.2 pp. 460–461, May 31 session. George and John Heyward, Joseph Wheeler, Sydrack Habgood and associates required ten families within three years and a minister. About 10,000 acres plus 4,000 in prior farms. Partial reach only between Lancaster, Concord enlargement, Sudbury and Marlborough. Northern limits near Groton and Nashoba unresolved. No continuous settlement assumed.',court42(460));
  add(bay,'1681','1683-05-26','Pompositticut • twelve foundation lots',
    'english',[[4803,3209],[4828,3208],[4866,3227],[4860,3248],[4822,3230],[4800,3224]],
    'Stow Open Space and Recreation Plan p. 19, Shattuck p. 44. A 1681 list documents twelve proprietary shares of 50 upland and 15 meadow acres each. Approximate house-lot corridor on both sides of the Lancaster–Sudbury road toward the Assabet crossing. Meadow parcels are scattered.',stowInfo);
  add(bay,'1683-05-26',null,'Stow • Assabet district under elected officers',
    'english',[[4783,3146],[4877,3146],[4908,3184],[4908,3300],[4761,3300],[4717,3216]],
    'Massachusetts Bay V pp. 408–409. Court recognizes selectmen and constable on petition of Bosworth, Stevens, Brown and others. Inner district of the 1670 grant between Lancaster, Concord Village, Sudbury and Marlborough. Approximate, omitting the disputed north by Nashoba and the southern strip toward Alcock’s farm. No claim to every intervening parcel.',court(409));

  const foundations = ['Minister’s reserve','Boaz Brown','Gershom Heald','John Buttrick',
    'Ephraim Hildreth','Thomas Stevens','Stephen Hall','Samuel Buttrick','Joseph Freeman',
    'Joseph Darby','Thomas Gates','Shadrach Hapgood'];
  foundations.forEach((holder,i) => {
    add(bay,'1681',null,'Pompositticut • foundation share '+(i+1)+' • '+holder,
      'claim',pompositticut,'Shattuck p. 44 n. 1, with Stow’s 1681 list. '+holder+', 50 acres of upland and 15 of meadow in the first twelve proprietary shares. Listed by 1681, not a known execution date or evidence the named holder was alive or resident then. Road district only.',shattuck(44));
  });
  // Shattuck presents the supplement in two newspaper-style columns.
  // Carry each ditto down its own column, not across to the facing date.
  for (const [from, holders] of [
    ['1679-12-28',['John Wetherby','Richard Whitney Jr.']],
    ['1680-06-13',['Richard Whitney Sr.','Jabez Rutter']],
    ['1681-04-18',['James Wheeler','Moses Whitney']],
    ['1682-01-23',['Henry Rand','Isaac Heald']],
    ['1682-03-23',['Israel Heald']],['1682-08-17',['Benjamin Bosworth']],
    ['1682-11-03',['Thomas Ward']],['1684-06-27',['Thomas Steevens Jr.','Boaz Brown Jr.','Samuel Hall','Thomas Darby']],
    ['1685-01-11',['Mark Perkins']],['1686-03-11',['Richard Burke Sr.','Roger Willis']]
  ]) for (const holder of holders) {
    add(bay,from,null,'Stow • additional grant to '+holder,
      'claim',pompositticut,'Shattuck p. 44 n. 1. Additional Pompositticut allotment to '+holder+'. List years treated as chronological with Old Style days converted. Acreage and individual abutters not stated. Plantation locator only.',shattuck(44));
  }

  // Larned dates this group only to New Roxbury's first four years.
  for (const [index, holder] of ['William Bartholomew','Isaac Bartholomew','Clement Corbin',
    'Samuel Rice','William Bartholomew Jr.','Joseph Bugbee Jr.','Nathaniel Johnson Jr.','Jabez Corbin'].entries()) {
    add(ct,'1690',null,'New Roxbury • home lot '+(41+index)+' • '+holder,
      'claim',holder === 'Samuel Rice' ? westHill : hall,
      'Larned I pp. 28–29, subsequent home lots. '+holder+' received a share during the first four years, shown by 1690. Day and acreage unknown. '+(holder === 'Samuel Rice' ? 'Near Marcy on West Hill.' : holder === 'Jabez Corbin' ? 'Beside James Corbin on Plaine Hill.' : 'Settlement locator only.'),larned4);
  }
  add(ct,'1690',null,'New Roxbury • Smithers lot reassigned',
    'claim',eastVale,'Larned I pp. 28–29. Unimproved lot 14 made over to Joseph Deming and Samuel Lyon. Reported among first four years’ changes and shown by 1690. East Vale district only.',larned4);
  add(ct,'1690',null,'New Roxbury • Ruggles lot reassigned',
    'claim',westHill,'Larned I pp. 28–29. After John Ruggles failed to take possession, lot 34 passed to John Bugbee Sr. Shown by 1690 from the first four years’ account. West Hill district only.',larned4);
  add(ct,'1690',null,'New Roxbury • John Holmes sawmill land',
    'claim',eastVale,'Larned I p. 28. John Holmes was allowed 304 acres with brook to east and north for running the sawmill. Access for bringing timber required. Shown by the close of the first four years, approximate Sawmill Brook locality.',larned4);
  add(ct,'1691',null,'Woodstock • Holmes after-division allowance',
    'claim',eastVale,'Larned I pp. 32–33. By 1691 the town had allowed John Holmes the corner south of Sawmill Brook to Muddy Brook and the road between the ponds for service at the mill. General locality only, potentially overlapping the earlier mill grant.',larned4);
}

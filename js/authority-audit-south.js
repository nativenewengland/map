// Dated southern tracts are registered to the zoom-5 artwork.
{
  const sound = 'Connecticut and the Sound';
  const bay = 'Rhode Island and Narragansett Bay';
  const warwick = 'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/national_pdfs/warwick/warw_historic-resources-of-warwick-text.pdf';
  const norwichMap = 'https://iconicnorwich.org/administrative-events/';
  const providenceBounds = 'https://tile.loc.gov/storage-services/public/gdcmassbookdig/seventeenthcentu01brig/seventeenthcentu01brig.pdf';

  function add(region, from, until, name, status, geometry, detail, url, options) {
    window.authorityRecords.push({
      region, from, until, name, status, detail, url,
      ...options,
      [Array.isArray(geometry[0]) ? 'ring' : 'point']: geometry,
    });
  }

  const plymouth = 'Plymouth and Wampanoag country';
  const massachusetts = 'Massachusetts Bay and interior';
  const roxburyOrders = 'https://law.justia.com/cases/massachusetts/supreme-court/volumes/75/75mass451.html';
  const bostonRecon = 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/bos.pdf';
  const muddyRiverBook = 'https://brooklinehistoricalsociety.org/history/publications/1923/number5.html';
  // South Bay to Stony Brook, then the northwest line to the Charles.
  const dorchesterLine = [[5635,3480],[5595,3500],[5568,3517],[5554,3543],[5539,3556],[5508,3623],[5508,3675]];
  const muddyRiverLine = [[5527,3447],[5519,3463],[5510,3481],[5492,3496],[5483,3514],[5410,3566]];
  add(massachusetts, '1635-04-17', null, 'Muddy River • Jennison’s return by Nowell’s bridge',
    'claim', [5516,3460],
    'On April 7 Old Style Jennison reported a marked tree near Nowell’s bridge and a southwest line between Roxbury and Newtowne. The point indicates the river reach. Boston’s intervening allotments and later agreements changed the adjoining jurisdictions. Massachusetts Bay Records I, p. 144, transcribed in Commonwealth v. Roxbury, 75 Mass. 451, note to p. 461.',
    roxburyOrders);
  add(massachusetts, '1636-04-23', '1638-05-26', 'Rocksbury • General Court grant between Boston and Dorchester',
    'claim', [5530,3508],
    'The April 13 Old Style order recorded May 25 gave Roxbury the remaining ground east of the Charles between Boston and Dorchester, up to eight miles from its meetinghouse, excepting previously purchased property. The point locates the village. No title to the Back Bay flats is assumed. Commonwealth v. Roxbury, 75 Mass. 451, court record notes.',
    roxburyOrders);
  add(massachusetts, '1638-05-26', null, 'Roxbury • Boston Neck to the Charles River',
    'english', [...muddyRiverLine,[5423,3589],[5446,3599],[5456,3616],...dorchesterLine.slice().reverse(),[5624,3457],[5569,3465]],
    'The May 16 Old Style return set a northwest line to the Charles and allowed Roxbury an additional marsh meadow. This approximate jurisdiction follows the river, Muddy River, the Dorchester Brook corridor and the Dedham side. The meadow, later disputed trees and individual exceptions cannot be resolved. Boston Neck and tidal flats are excluded. Massachusetts Bay Records I, pp. 230–231, 341–342, and MHC Boston, Roxbury, Political Boundaries.',
    roxburyOrders);
  add(massachusetts, '1638-05-26', null, 'Dorchester • mainland between Roxbury Brook and the Neponset',
    'english', [...dorchesterLine,[5522,3664],[5539,3654],[5552,3634],[5573,3633],[5583,3615],[5593,3615],[5633,3624],[5665,3614],[5650,3576],[5658,3530],[5639,3505]],
    'The 1636–38 division followed Roxbury Brook through the later Franklin Park district to Stony Brook. The May 16 Old Style return settled the Dedham side. This approximates the northern mainland district to the Neponset. The Neck, islands, Unquety and outlying divisions have separate dates. MHC Boston, Dorchester, Political Boundaries, and Massachusetts Bay Records I, pp. 167, 231.',
    bostonRecon + '#page=59');
  add(massachusetts, '1640', null, 'Muddy River • Boston and Roxbury confirm the partition',
    'claim', [5483,3514],
    'The towns accepted Jennison’s marked trees and the continuation to the Dedham corner in January 1639/40 Old Style. The point is on the approximate dividing line. The day of the month differs in available transcriptions. Massachusetts Bay Records I, pp. 341–342, and Massachusetts Archives 112, fol. 4.',
    'https://archive.org/details/recordsofgoverno01mass/page/342/mode/2up');
  add(massachusetts, '1674', null, 'Roxbury and Dedham • later division upheld',
    'claim', [5457,3616],
    'The court accepted the line run in 1651 and 1654 while preserving individual Roxbury properties beyond it and Dedham’s purchased land. The point identifies the disputed district rather than moving the line to unidentified monuments. Massachusetts Bay Records V, pp. 25, 37–38.',
    roxburyOrders);
  add(massachusetts, '1637-03-19', null, 'Noddle’s Island • public jurisdiction assigned to Boston',
    'claim', [5684,3365],
    'The court attached Noddle’s Island to Boston on March 9, 1636/37 Old Style. The point marks the jurisdictional change on Maverick’s earlier grant. Massachusetts Bay Records I, p. 189.',
    roxburyOrders);
  add(massachusetts, '1640-05-23', null, 'Noddle’s Island • flats to ordinary low water',
    'claim', [5687,3398],
    'On May 13 Old Style the court declared the surrounding flats to ordinary low water part of Noddle’s Island. The point is on the southern shore. There is no registered seventeenth-century low-water line. Massachusetts Bay Records I, p. 291.',
    roxburyOrders);
  add(massachusetts, '1635-12-24', null, 'Muddy River • John Cotton’s farm between the brooks',
    'claim', [5460,3467],
    'Boston ordered five men to lay out a farm for Cotton on December 14 Old Style. The later allotment describes 250 acres adjoining Coleborne between two brooks. Jones disputes the earlier reconstruction of the northwest line. This is a district locator. Jones, Land Ownership in Brookline, Map 1.',
    muddyRiverBook);
  add(massachusetts, '1638-01-18', null, 'Muddy River • Boston’s Great Allotment',
    'claim', [5485,3476],
    'Boston’s January 8, 1637/38 Old Style division accounts for many of the farms reconstructed by Theodore F. Jones from the town records. Other lots were granted separately before and after the vote. This point marks the district. Land Ownership in Brookline, Map 1.',
    muddyRiverBook);
  const muddyFarms = [[5462,3431],[5527,3447],...muddyRiverLine.slice(1),[5397,3551],[5409,3511],[5412,3469],[5450,3442]];
  add(massachusetts, '1640-10-12', '1641-06-10', 'Muddy River • Boston and Cambridge settle the western line',
    'deed-extent', muddyFarms,
    'On October 2 Old Style Boston and Cambridge agreed on a line from the Charles along a small brook to a reedy meadow, red oak and Dedham line. This shows the approximate district between that line and the Roxbury agreement, following the two rivers. The trees and interior bends are generalized. Massachusetts Bay Records I, p. 342.',
    'https://archive.org/details/recordsofgoverno01mass/page/342/mode/2up');
  add(massachusetts, '1641-06-10', '1686', 'Muddy River • Boston’s allotted farming district',
    'english', muddyFarms,
    'By the May 31 Old Style grant to Robert Turner most of the district had been assigned to Boston proprietors. Approximate jurisdiction between the Charles, Muddy River and the two partition agreements. This combines the allotments without asserting occupancy of every farm or mapping the tidal marshes. Jones, Land Ownership in Brookline, Map 1, and Massachusetts Bay Records I, pp. 341–342.',
    muddyRiverBook);
  add(massachusetts, '1686', null, 'Muddy River • hamlet managing its own rates and highways',
    'english', muddyFarms,
    'The president and council exempted the hamlet from Boston rates subject to maintaining roads, supporting the poor and electing three managers annually. The same approximate district continues under local administration. Separate incorporation followed in 1705. Commonwealth v. Roxbury, 75 Mass. 451, discussion of Boston bounds.',
    roxburyOrders);
  for (const [owner, acres, point, position, until] of [
    ['William Tyng',600,[5423,3530],'Southwestern farm. The heirs sold to Thomas Hammond and Vincent Druce in 1656.', '1656'],
    ['William Hibbins',300,[5445,3456],'Northwestern allotment. The later Stamford Farm sale describes 350 acres. Jackson, History of Newton, p. 13, reports 495 acres against Dedham. Whether those figures refer to the same ground is unresolved.', '1657'],
    ['Griffith Bowen',150,[5443,3504],'Along the later Newton Street.'],
    ['Thomas Oliver',160,[5474,3477],'One of two holdings tapering toward the village.'],
    ['Thomas Leverett',175,[5484,3469],'The other holding tapering toward the village. Leverett left the house and land to Ann in 1650, Suffolk Probate 2–25.'],
    ['William Coleborne',150,[5472,3457],'Next to Cotton’s farm.'],
  ]) {
    add(massachusetts, '1641', until || null, 'Muddy River • ' + owner + ' allotment',
      'claim', point,
      'Boston allotted ' + acres + ' acres to ' + owner + ' by the close of the 1635–41 series. ' + position + ' The year is the end of the documented series. The point identifies the general vicinity only. Jones, Land Ownership in Brookline, Maps 1–2.',
      muddyRiverBook);
  }
  add(massachusetts, '1641-06-10', null, 'Muddy River • Robert Turner’s addition at the Cambridge line',
    'claim', [5416,3476],
    'On May 31 Old Style Boston added the ground between Turner’s existing lot and the new Cambridge line for the length of the lot. The point locates the shared boundary only. Jones, Land Ownership in Brookline, Map 1.',
    muddyRiverBook);
  add(massachusetts, '1656', null, 'Muddy River • Hammond and Druce acquire the Tyng farm',
    'claim', [5423,3530],
    'William Tyng’s heirs sold the 600 acres to Thomas Hammond and Vincent Druce. Jones reconstructed the partners’ division from wills and did not locate a recorded division. The point indicates the southwest district. Land Ownership in Brookline, Map 2.',
    muddyRiverBook);
  add(massachusetts, '1657', null, 'Stamford Farm • executor’s conveyance to Isaac Stedman',
    'claim', [5445,3456],
    'Ann Hibbins’s executor sold the 350-acre Muddy River estate to Stedman. The increase over the original 300-acre allotment is unresolved. The point identifies the northwest district. Jones, Land Ownership in Brookline, Map 2.',
    muddyRiverBook);
  add(massachusetts, '1657', null, 'Ronton Farm • executor’s conveyance to John Winchester',
    'claim', [5468,3493],
    'Ann Hibbins’s executor sold the combined Underhill and Mears allotments to Winchester. Jones places their 120 acres near Cottage Street. The point identifies the district only. Land Ownership in Brookline, Map 2.',
    muddyRiverBook);
  const jacksonNewton = page => 'https://archive.org/details/cu31924025963376/page/' + page + '/mode/2up';
  const historicNewton = 'https://www.newtonma.gov/home/showpublisheddocument/121247/638568036650370000#page=1';
  add(massachusetts, '1634-09', '1636', 'Muddy River • conditional enlargement of Newtowne',
    'claim', [5485,3476],
    'The General Court assigned Boston’s Muddy River ground to Newtowne, reserving the timber to Boston and providing for reversion if Hooker’s congregation departed. That removal occurred in 1636. The location is approximate, before the later partition. Francis Jackson, History of Newton, pp. 14–16.',
    jacksonNewton(14));
  add(massachusetts, '1639', null, 'Charles River • Miles Ives sells to John Jackson',
    'claim', [5363,3421],
    'The proprietors recorded an eighteen-acre house lot with twenty-four rods of frontage and 120 rods of depth south of the Charles. Samuel Holly’s lot adjoined. The point indicates the reach near the later village division. Jackson, History of Newton, pp. 8–9.',
    jacksonNewton(8));
  add(massachusetts, '1648', null, 'Cambridge south side • Edward Jackson’s assembled holdings',
    'claim', [5372,3422],
    'By 1648 Edward Jackson had acquired the early house lots described by Francis Jackson, including the properties of Holly, Bush, Redson, Clements and Mayhew. This is a latest evidence year and a district point. The lots cannot be separated here. History of Newton, pp. 8–9.',
    jacksonNewton(9));
  add(massachusetts, '1670', null, 'Cambridge Village • meetinghouse and burial ground',
    'claim', [5342,3459],
    'Historic Newton locates the meetinghouse and burial ground at Centre and Cotton streets by 1670. The point marks the approximate village center. Silverstein and Dady, A Short History of Newton, p. 1.',
    historicNewton);
  add(massachusetts, '1673', '1679-09-06', 'Cambridge Village • limited powers offered by the court',
    'claim', [5342,3459],
    'The offer allowed a constable and three selectmen, retaining common charges for bridge, school and deputies. Jackson reports that the village did not act under this offer. History of Newton, pp. 49–50.',
    jacksonNewton(50));
  add(massachusetts, '1677-08-06', null, 'Cambridge Village • referees award the orchard line',
    'claim', [5363,3421],
    'The July 27 Old Style award ran by the widow Jackson’s orchard, a chestnut in Edward Jackson’s pasture and the river, then south by a stone heap to Boston bounds. The point marks the river reach. The tree and stone heap are unresolved. Jackson, History of Newton, p. 50.',
    jacksonNewton(50));
  const villageSouthOfCharles = [[5363,3412],[5365,3442],[5360,3469],[5409,3511],[5397,3551],[5410,3566],[5387,3543],[5372,3516],[5354,3501],[5325,3500],[5311,3492],[5294,3473],[5281,3457],[5300,3421],[5300,3386],[5327,3401]];
  add(massachusetts, '1679-09-06', '1688', 'Cambridge Village • first elected selectmen south of the Charles',
    'english', villageSouthOfCharles,
    'The first town book records elections on August 27 Old Style. The approximate district follows the Charles around to Dedham, the Muddy River line and the 1677 arbitration. The eastern line is generalized between the Jackson river lots and Boston bounds. This depicts local administration only. Shared Cambridge charges and Indigenous interests at Nonantum are not resolved by the election. Jackson, History of Newton, pp. 50, 60–61.',
    jacksonNewton(60));
  add(massachusetts, '1688', null, 'New Cambridge • township later named Newton',
    'english', villageSouthOfCharles,
    'The state and Historic Newton use 1688 for the independent township. Jackson dates local government from the 1679 elections. The same approximate village district continues, with the uncertain eastern division retained. The name New Town followed in 1691. Historic Newton, A Short History of Newton, p. 1.',
    historicNewton);
  add(massachusetts, '1688', null, 'Cambridge • farms south of the Great Bridge',
    'english', [[5363,3412],[5388,3413],[5416,3390],[5435,3385],[5458,3419],[5462,3431],[5450,3442],[5412,3469],[5409,3511],[5360,3469],[5365,3442]],
    'By 1688 there were 28 families in Cambridge’s remaining south-side farming district. The Charles, the village award and Smelt Brook locate the approximate district. The internal division was adjusted later. The survey also reports an Indigenous praying village near Oak Square in the 1650s. The farm district does not establish private title throughout. MHC Boston, Brighton, pp. 1–3, and Jackson, History of Newton, p. 50.',
    bostonRecon + '#page=34');
  add(massachusetts, '1688-09-27', null, 'Cambridge Village • public charges and right of way to the falls',
    'claim', [5342,3459],
    'The September 17 Old Style agreement addressed arrears for the school, bridge and other charges. Cambridge retained free passage from the village meetinghouse to the falls. The point marks the meetinghouse vicinity. The road has not been surveyed here. Jackson, History of Newton, articles of agreement, 1688.',
    jacksonNewton(62));
  add(massachusetts, '1691-12', null, 'Cambridge Village • New Town naming order',
    'claim', [5342,3459],
    'The naming order concerned a township already governed locally. Jackson prints December 8 and Historic Newton gives December 15. Month precision preserves that difference. Jackson, History of Newton, naming order, and Historic Newton, p. 1.',
    historicNewton);
  const dedhamMinutes = 'https://web.cortland.edu/wheeler/Genealogy/Appendices/appendix%2000%20V%202.pdf';
  const dedhamGrantMap = 'https://upload.wikimedia.org/wikipedia/commons/9/98/A_New_England_Town_The_First_Hundred_Years_%28IA_in.ernet.dli.2015.213614%29.pdf#page=10';
  const needhamCommons = 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/nee.pdf#page=2';
  add(massachusetts, '1636-09-18', null, 'Contentment • Dedham grant above the falls of the Charles',
    'claim', [5449,3674],
    'The General Court named the plantation Dedham and granted land east and south of the Charles subject to earlier grants, plus five miles square across the river. The court date is September 8 Old Style. The town copy gives September 10. The village point avoids projecting the later Medfield, Natick and Dorchester lines back onto the grant. Massachusetts Bay Records I, pp. 179–180, and Dedham anniversary proceedings, 1886.',
    'https://upload.wikimedia.org/wikipedia/commons/f/f1/Proceedings_at_the_celebration_of_the_two_hundrend_and_fiftieth_anniversary_of_the_incorportated_of_the_town_of_Dedham_%28IA_proceedingsatcel02dedh%29.pdf#page=51');
  const medfieldEast = [[5158,3733],[5300,3733],[5293,3768],[5296,3814],[5275,3850],[5257,3887],[5213,3893],[5165,3893],[5169,3884],[5183,3849],[5173,3819],[5156,3806],[5150,3788],[5147,3781],[5138,3759],[5154,3749]];
  add(massachusetts, '1649-11', '1651-01-11', 'Dedham Village • eastern grant next to Bogastow',
    'deed-extent', medfieldEast,
    'Dedham voted land three miles east–west by four north–south for the village. The surveyors could vary its form. Tilden gives November 14 and the 250th anniversary account gives November 4. The Charles, Stop River district and Jauss reconstruction locate the approximate tract. The separate General Court enlargement lay across the river. Tilden, History of Medfield, pp. 34–35.',
    'https://archive.org/details/historyoftownofm00tild/page/34/mode/2up');
  add(massachusetts, '1650-01-11', null, 'Dedham Village • Lusher and companions ordered to lay out the grant',
    'claim', [5211,3810],
    'On January 1, 1649/50 Old Style Dedham appointed Eleazer Lusher, Lieutenant Fisher, Ensign Phillips, John Dwight and Daniel Fisher to lay out the town grant by mid-April. The point locates the village. A separate order called for a plan of Dedham. Early Records of Dedham, town meetings, p. 126.',
    dedhamMinutes);
  add(massachusetts, '1651-01-11', null, 'Medfield • east-bank district under village government',
    'english', medfieldEast,
    'Dedham transferred government to the inhabitants on January 1, 1650/51 Old Style. The outline extends beyond the central lots to the 1649 town grant east of the Charles. Northern and eastern lines follow the approximate division on the A. M. Jauss map in Lockridge, checked against Tilden, History of Medfield, pp. 34–35, 46. It does not include the later western New Grant.',
    dedhamGrantMap);
  // River bend above the Medfield grant, shared with the Great Plain.
  const dedhamCharles = [[5228,3604],[5224,3621],[5232,3636],[5255,3636],[5271,3639],[5283,3653],[5315,3649],[5335,3643],[5357,3629],[5380,3614],[5415,3618],[5421,3606],[5441,3616],[5456,3616],[5446,3599],[5423,3589],[5410,3566]];
  add(massachusetts, '1657-02-02', null, 'Dedham • proprietors regulate grazing and future divisions',
    'english', [...dedhamCharles.slice(0,14),[5508,3675],[5492,3704],[5468,3750],[5420,3817],[5382,3857],[5350,3873],[5257,3887],[5275,3850],[5296,3814],[5293,3768],[5300,3733],[5158,3733],[5167,3714],[5171,3671],[5190,3630],[5206,3624],[5212,3609]],
    'On January 23, 1656/57 Old Style Dedham settled common rights on present townsmen and their heirs. Red shows administration within the central part of the grant, including the Charles and Neponset uplands. The river, Medfield division and Dorchester side follow the Jauss historical map approximately. The southern edge limits this depiction to the central district. Wollomonopoag and the disputed Natick lands are omitted. Early Records of Dedham, general meeting of that date, and Lockridge, Dedham Grant map.',
    dedhamGrantMap);
  add(massachusetts, '1659-01-13', null, 'Natick • Dedham votes to locate the two thousand acres',
    'indigenous', [5131,3602],
    'On January 3, 1658/59 Old Style Dedham directed Lusher and the Fishers to locate the 2,000 acres granted to the Natick community at the western bounds north of the Charles. The town also empowered them to negotiate the dispute. This marks the community, without assuming a final settlement or a surveyed perimeter. Dedham Town Records, p. 148.',
    dedhamMinutes + '#page=164', {timelineEvent: true});
  add(massachusetts, '1680-04', null, 'Great Plain • Dedham commons inside the Charles bend',
    'english', [...dedhamCharles,[5387,3543],[5372,3516],[5354,3501],[5325,3500],[5311,3492],[5281,3504],[5262,3530],[5246,3560]],
    'Dedham used the future Needham district as common land. The April Nahaton family transaction already listed at Dedham Island identifies the Charles, Great Falls, Rosemary Meadow Brook and Maugus Hill. This is a conservative view of the administered river loop by the time of that deed. The uncertain herd-yard and sawmill-brook side and the Natick tract are omitted. MHC Needham survey, p. 1, and Dedham Museum, Deed 1680.',
    'https://www.dedhammuseum.org/lesson-plan/deed-1680-indigenous-peoples/');
  add(massachusetts, '1695', null, 'Great Plain • Dedham School Farm',
    'claim', [5324,3562],
    'Part of the Great Plain supported the Dedham school by 1695. The point identifies the plain inside the Charles loop. The school tract cannot be separated from the wider commons at this scale. MHC Needham survey, p. 1.',
    needhamCommons);
  const backRiverBounds = 'https://archive.org/details/recordsofgoverno01mass/page/161/mode/2up';
  const oldColonyAgreement = 'https://www.colonialsociety.org/publications/3705/anno-domini-1639-anno-domini-1640';
  add(massachusetts, '1636', null, 'Bare Cove and Wessagusset • return of the Back River line',
    'claim', [5870,3662],
    'Newberry and Phelps returned the boundary between Hingham and Weymouth up the river to an eastern creek, a marked oak and then inland parallel to the Boston line. The point locates the river. The editor places the undated return in 1636. Massachusetts Bay Records I, p. 161, no. 258.',
    backRiverBounds);
  add(massachusetts, '1636', '1676', 'Lovells Cove • Weymouth timber rights on the Hingham side',
    'claim', [5874,3666],
    'The same return permits timber cutting for forty years on a strip half a mile broad and three quarters of a mile upstream from Lovells Cove. Improvement of the ground was prohibited. The dates follow the estimated year of the return and its stated term. The point indicates the Back River vicinity only. Massachusetts Bay Records I, p. 161.',
    backRiverBounds);
  add(massachusetts, '1640-05-23', null, 'Conihasset • General Court allotment to Hingham inhabitants',
    'claim', [6085,3678],
    'On May 13 Old Style the General Court assigned Cohasset land and meadow for distribution by commissioners, taking account of family size, estates and prior allotments. The point locates the area of the commons. Individual lots remain unresolved. Massachusetts Bay Records I, p. 290. See also Bates v. Town of Cohasset, pp. 146–147.',
    'https://archive.org/details/recordsofgoverno01mass/page/290/mode/2up');
  // Shared from the Back River estuary inland to the 1640 intercolonial line.
  const backRiver = [[5863,3635],[5854,3657],[5869,3676],[5877,3699],[5891,3703],[5874,3881]];
  add(massachusetts, '1640-06-19', null, 'Weymouth • Fore River to Back River and the Old Colony line',
    'english', [[5824,3627],[5820,3598],[5863,3600],...backRiver,[5768,3931],[5783,3859],[5784,3760],[5798,3704],[5791,3681],[5808,3666],[5809,3648]],
    'The June 9 Old Style intercolonial agreement supplies the southern limit of the 1635 town. Approximate jurisdiction between the Mount Wollaston and Hingham lines, following the two estuaries and the line west from Accord Pond. The eastern creek and lost oak are generalized. Massachusetts Bay Records I, p. 161, Bradford, 1640 agreement, and MHC Weymouth survey, p. 1.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/wey.pdf#page=2');
  add(massachusetts, '1640-06-19', null, 'Hingham • Back River to Conihasset and Bound Brook',
    'english', [...backRiver.slice().reverse(),[5880,3596],[5902,3618],[5948,3645],[5946,3605],[5976,3611],[6010,3609],[6073,3625],[6127,3641],[6156,3645],[6131,3650],[6116,3684],[6118,3702],[5940,3850]],
    'On June 9 Old Style the two colonies fixed the line from Bound Brook at the Cohasset marshes to Accord Pond. Earlier recorded divisions crossing the line survived except for specified marshes. The township includes Conihasset. The Back River creek, inland oak line and neck near Nantasket are approximate. Bradford, 1640 commissioners’ agreement, Massachusetts Bay Records I, pp. 161, 290, and MHC Hingham survey, p. 1.',
    oldColonyAgreement);
  add(massachusetts, '1665-07-14', null, 'Hingham and Cohasset • Wampatuck, Ahahden and Squmuck deed',
    'claim', [5917,3648],
    'On July 4 Old Style the sons of Chickatabot conveyed lands to Joshua Hubbard and John Thaxter for the inhabitants. The earlier permission to settle does not establish an outright sale. The point locates Hingham, without assuming that the deed covered every township lot. History of Norfolk County, Massachusetts, 1622–1918, I, account of Indigenous conveyances.',
    'https://ldsgenealogy.com/MA/books/History-of-Norfolk-County-Massachusetts-1622-1918-vol-1-part-4.htm');
  const mendonSurvey = 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/men.pdf';
  const milfordBook = 'https://ldsgenealogy.com/MA/books/History-of-the-town-of-Milford-Worcester-county-Massachusetts-from-its-first-settlement-to-1881-part-';
  const mendonBounds = 'https://upload.wikimedia.org/wikipedia/commons/6/6c/History_of_Worcester_County%2C_Massachusetts%2C_embracing_a_comprehensive_history_of_the_county_from_its_first_settlement_to_the_present_time_%28IA_historyofworcest02marvi%29.pdf#page=61';
  add(massachusetts, '1660-10-26', null, 'Netmooke • conditional plantation for the Braintree petitioners',
    'claim', [4751,3996],
    'On October 16 Old Style the General Court allowed an eight-mile-square plantation. Final bounds depended on securing enough participants and a minister. The point locates the later Mendon center. Ballou, History of Milford, ch. I, General Court response.',
    milfordBook + '2.htm');
  add(massachusetts, '1662-05-02', null, 'Quinshepaug • eight-mile purchase for Payne and Brackett',
    'claim', [4751,3996],
    'Annawassamauke, Quashaamit, Great John Namsconont and Upanbohqueen are named in the April 22 Old Style deed to Moses Payne and Peter Brackett for £24. It describes a square three miles south and five north of the path to Nipmug Great Pond, extending west from a mile east of a small river. The grantors and heirs retained fishing, fowling and hunting subject to colonial law. The path and river are uncertain, so the deed is located at the settlement only. Ballou, pp. 7–9.',
    milfordBook + '2.htm');
  add(massachusetts, '1662-09-18', null, 'Quinshepaug • Great John delivers the deed',
    'claim', [4751,3996],
    'The endorsement dates Great John’s execution and delivery to September 8 Old Style. This is a further step in the April deed, which Payne and Brackett assigned to the Mendon selectmen for the town. The point marks the settlement. Ballou, History of Milford, p. 9.',
    milfordBook + '3.htm');
  add(massachusetts, '1662', '1667-05-25', 'Quinshepaug • first thirty-acre home lots',
    'english', [[4741,3966],[4754,3966],[4761,3986],[4758,4005],[4748,4013],[4741,3993]],
    'The first division laid out thirty-acre lots on the north–south route through the plantation. The outline locates the central run near the later Mendon meetinghouse. The individual lots and outlying meadow rights are not surveyed here. Massachusetts Historical Commission, Mendon survey, Plantation period.',
    mendonSurvey);
  // The county account describes a one-mile reach of the upper Charles
  // between the eastern legs. The other calls alone make a closed square.
  // Do not force the extra mile to close by inventing a survey correction.
  // Show the common interior of those alternatives at ~37 px/mile.
  const quinshepaugInterior = [[4601,3798],[4860,3798],[4860,4094],[4601,4094]];
  add(massachusetts, '1667-05-25', '1676-04-01', 'Mendon • interior of the Quinshepaug township',
    'english', quinshepaugInterior,
    'The General Court incorporated Mendon on May 15 Old Style. The county history runs one mile down the Charles, then north four miles less forty rods, west eight, south eight, east eight and north four miles plus forty rods. Those distances leave the river leg unclosed. Using the upper Charles near the old Milford–Bellingham reach and the Nipmuc Pond district, the map shows only the approximate common interior, omitting a mile of uncertain width. The edges are estimates. History of Worcester County II, pp. 42–43.',
    mendonBounds);
  add(massachusetts, '1676-04-01', '1680', 'Mendon • evacuation and interruption of township government',
    'contested', quinshepaugInterior,
    'After attacks in 1675 the settlement was abandoned. The map uses the existing settlement marker’s April 1676 withdrawal estimate. The exact last departure is unknown. The original deed and continued rights existed independently of residence. Ballou, History of Milford, ch. I.',
    milfordBook + '3.htm');
  add(massachusetts, '1680', null, 'Mendon • reestablished township after the war',
    'english', quinshepaugInterior,
    'The state survey counts twenty families back by 1680. Ballou also reports the resumption of corporate privileges. The outline resumes the conservative interior of the eight-mile grant. Its one-mile Charles River return remains uncertain. The North Purchase was separate. Massachusetts Historical Commission, Mendon survey, Colonial period.',
    mendonSurvey);
  add(massachusetts, '1692-02-29', null, 'Mendon • North Purchase at Maspenock Pond',
    'claim', [4760,3745],
    'John and Amos Awasamog and Peter Ephraim conveyed about three square miles for £3 to the Mendon committee and confirmed earlier rights. The February 19, 1691/92 Old Style deed names Mendon, Sherburne, Maspenock Pond and Mill River. The point locates the pond district. The line of marked trees and Sherburne corner remain unverified. Ballou, History of Milford, North Purchase transcription.',
    milfordBook + '3.htm');
  const wrenthamHistory = 'https://archives.lib.state.ma.us/bitstream/handle/2452/119148/ocm11310148.pdf?isAllowed=y&sequence=1';
  const wrenthamBook = 'https://lanopalera.org/Genealogy/Metcalf%20Vol%20II.pdf#page=59';
  // Stop River on the east. Follow the upper Charles west from Medfield.
  // The pond pair is near [5140,4096]. The west limit is about five
  // local miles away. The 1753 gore southeast of the old line is omitted.
  const wollomonopoag = [[4953,3932],[4980,3932],[4990,3931],[5001,3929],
    [5008,3931],[5019,3937],[5028,3944],[5041,3941],[5054,3935],[5061,3930],
    [5071,3928],[5075,3939],[5087,3943],[5092,3940],[5100,3944],[5115,3945],
    [5119,3932],[5130,3929],[5134,3918],[5144,3910],[5154,3906],[5165,3893],
    [5213,3893],[5212,3924],[5223,3935],[5214,3956],[5233,3971],
    [5224,3991],[5225,4065],[5029,4185],[4955,4185]];
  add(massachusetts, '1661-10-31', '1673-10-27', 'Wollomonopoag • Dedham sets plantation bounds',
    'deed-extent', wollomonopoag,
    'On October 21 Old Style Dedham voted the limits of the proposed plantation. The Charles and Medfield bounded it north, Stop River and a line south from above the falls bounded it east, and Dorchester lay south. The western parallel was about five miles west of an unspecified pond, limited by Dedham’s own rights. The pond selection, falls and old Dorchester range are approximate. Dedham Town Records IV, manuscript p. 38.',
    'https://ldsgenealogy.com/MA/books/The-early-records-of-the-town-of-Dedham-Massachusetts-1659-1673-Volume-4-part-5.htm');
  add(massachusetts, '1662', null, 'Wollomonopoag • reported release from Metacom',
    'claim', [5140,4082],
    'Timothy Dwight and Richard Ellis reported obtaining a release through Captain Willett, who paid on Dedham’s behalf. The reported six-mile square cannot be equated to the plantation limits. The point locates the pond district. History and Directory of Wrentham and Norfolk, early plantation records.',
    wrenthamHistory + '#page=9');
  add(massachusetts, '1669-11-25', null, 'Wollomonopoag • further payment assessed for Metacom’s rights',
    'claim', [5140,4082],
    'Metacom asserted additional rights within what Dedham considered the prior grant. A November 8 Old Style committee was followed by the November 15 assessment to pay for further rights. The latter dates the entry. The account does not fix the day of agreement or the exact tract. The point locates the plantation only.',
    wrenthamHistory + '#page=15');
  add(massachusetts, '1673-10-27', '1676-04-09', 'Wrentham • town government at Wollomonopoag',
    'english', wollomonopoag,
    'The General Court established Wrentham on October 17 Old Style after the inhabitants petitioned for power to raise rates. The town met in December. The outline uses Dedham’s plantation bounds, with the western parallel and the Dorchester line approximate. The separate transactions with Metacom did not fix those same lines. History and Directory of Wrentham and Norfolk, petition and incorporation.',
    wrenthamHistory);
  add(massachusetts, '1676-04-09', '1680-08-31', 'Wrentham • residents withdraw to Dedham',
    'contested', wollomonopoag,
    'The town book records withdrawal on March 30 Old Style. The inhabitants continued to organize outside Wrentham. The territory loses its red fill until the recorded group return. The outline identifies the district affected by the interruption.',
    wrenthamBook);
  add(massachusetts, '1680-08-31', null, 'Wrentham • group return with Samuel Man',
    'english', wollomonopoag,
    'The town book records the return of Samuel Man and other inhabitants on August 21 Old Style. The map resumes the earlier approximate district between the Charles, Stop River and Dorchester. The date records a group return. The rebuilding of individual farms took longer.',
    wrenthamBook);
  const squantumStudy = 'https://www.nickersonpost.com/app/download/17094914/Squantum%2BHistory%2BProject.pdf#page=14';
  const bayRecordI = 'https://archive.org/details/recordsofgoverno01mass';
  add(massachusetts, '1632-11-17', '1636', 'Musquantum • Roger Ludlow’s hundred acres',
    'english', [[5683,3548],[5701,3545],[5710,3553],[5704,3563],[5693,3569],[5686,3561]],
    'On November 7 Old Style the General Court allotted Roger Ludlow 100 acres between Musquantum Chapel and the Neponset mouth. Later deeds locate Ludlow’s Neck (New Squantum) between the tidal creeks and Squantum proper. The outline locates the western promontory without reconstructing the full acreage. Massachusetts Bay Records I, manuscript p. 95, order 51. Squantum History Project, maps IX–X.',
    squantumStudy);
  add(massachusetts, '1633', null, 'Lower Mills • Israel Stoughton’s Neponset grant',
    'claim', [5593,3615],
    'The grant at Milton Hill and the head of navigation included the privilege of building a mill. The point locates the falls. The inland parcel is unresolved. Squantum History Project, note 49.',
    squantumStudy);
  add(massachusetts, '1634', null, 'Dorchester • Stoughton’s working mill at the falls',
    'english', [[5587,3609],[5597,3608],[5601,3614],[5597,3619],[5588,3619]],
    'By autumn 1634 the mill was grinding corn above the Neponset crossing. The small outline indicates the working site on the Dorchester bank. Milton received the right to tax the mill in 1662. The Milton Catechism, citing Teele, History of Milton, p. 368.',
    'https://upload.wikimedia.org/wikipedia/commons/f/f8/The_Milton_catechism%3B_an_outline_of_the_history_of_Milton%2C_Massachusetts%2C_illustrated_%28IA_miltoncatechismo01milt%29.pdf');
  add(massachusetts, '1635', '1636', 'Dorchester • Thomas Newberry’s confirmed farm',
    'english', [[5686,3561],[5693,3569],[5704,3563],[5706,3578],
      [5690,3579],[5676,3598],[5665,3594],[5682,3579]],
    'Dorchester votes of 1634 and 1635 confirmed Newberry’s holding from Billings Creek toward Wilson’s farm. This approximate mainland section omits the uncertain Massachusetts Rock exception from any assertion of title. The former causeway and marsh edges have changed. Dorchester Town Records, pp. 7 and 15. Squantum History Project, maps IX–X.',
    squantumStudy);
  add(massachusetts, '1636', null, 'Dorchester • Squantum farms and lower Neponset marshes',
    'english', [[5665,3594],[5682,3579],[5678,3542],[5704,3543],[5713,3553],
      [5720,3534],[5730,3536],[5736,3559],[5727,3571],[5708,3579],
      [5690,3579],[5665,3614],[5633,3624],[5593,3615],[5622,3613],[5643,3599]],
    'The Feake–Talcott return left the marshes from Newberry’s house to Stoughton’s mill in Dorchester and traced the boundary from Rossiter’s farm toward the Blue Hills. This coastal portion follows the three farm districts and marshes, including the earlier Ludlow and Newberry holdings. The Rossiter perimeter and old marsh edge are approximate. Massachusetts Bay Records I, p. 162, order 260.',
    bayRecordI + '/page/162/mode/2up');
  const unquety = [[5500,3745],[5519,3731],[5596,3725],[5637,3654],
    [5665,3614],[5633,3624],[5593,3615],[5583,3615],[5573,3633],
    [5552,3634],[5539,3654],[5522,3664],[5527,3706],[5508,3716]];
  add(massachusetts, '1636', '1660', 'Unquety • Dorchester’s grant south of the Neponset',
    'deed-extent', unquety,
    'The General Court granted land between the Neponset and Blue Hills to Dorchester. The town history also reports a deed from Kitchmakin. The outline locates the later Milton component of the grant. It follows the river, the Braintree side and the Great Blue Hill range. The first deed’s precise limits remain uncertain. History of Dorchester, ch. III.',
    'https://ldsgenealogy.com/MA/books/History-of-the-town-of-Dorchester-Massachusetts-part-3.htm');
  add(massachusetts, '1660', '1662-05-17', 'Dorchester • Sixth Division and earlier Unquety lots',
    'english', unquety,
    'The 1660 allotment plan shows a double range of lots and earlier holdings between the Neponset and the Blue Hills, including church lands. The outline combines both parts. The upland limit is approximate and excludes later Braintree Iron Works additions. Teele’s plan reproduced in the Atlas of the Historical Geography of the United States, plate 43B.',
    'https://dsl.richmond.edu/historicalatlas/53/d/');
  add(massachusetts, '1662-05-17', null, 'Milton • Unquatiquisset becomes a separate township',
    'english', unquety,
    'On May 7 Old Style the General Court established Milton according to Dorchester’s recorded grant. The Neponset, the Braintree range and the 1660 Blue Hill line locate the original district. The hilltop and tributary bends are approximate. Squantum remains separate. Massachusetts Archives, vol. 112, p. 140, and Massachusetts Historical Commission, Milton survey, p. 2.',
    'https://www.sec.state.ma.us/ArchivesSearch/RevolutionaryDetail.aspx?rec=rLlS5IW4wb1dK4IVkpP%2FXAD%2BvCdldLK4%2BpyLR5pF834%3D');
  // Boston's Mount Wollaston grants and the subsequent Braintree township.
  // South: the Massachusetts / Plymouth range from Accord Pond toward
  // the Charles, tied to the adjoining township sketches. West: the line
  // below Squantum and the eastern side of the Blue Hills allotments.
  const pattee = 'https://upload.wikimedia.org/wikipedia/commons/2/2b/A_history_of_old_Braintree_and_Quincy_-_with_a_sketch_of_Randolph_and_Holbrook_-_by_William_S._Pattee_%28IA_historyofoldbrai38patt%29.pdf';
  const braintreeBook = 'https://archive.org/details/recordsoftownofb00brai/page/14/mode/2up';
  const wollastonFarms = [[5694,3598],[5726,3596],[5756,3604],[5770,3621],
    [5764,3630],[5730,3623],[5708,3634],[5689,3619]];
  const houghNeck = [[5764,3630],[5789,3624],[5819,3590],[5837,3595],
    [5824,3627],[5809,3648],[5787,3641],[5756,3644]];
  const oldBraintree = [[5690,3579],[5738,3587],[5764,3616],[5789,3624],
    [5819,3590],[5837,3595],[5824,3627],[5809,3648],[5808,3666],
    [5791,3681],[5798,3704],[5784,3760],[5783,3859],[5768,3931],
    [5585,4022],[5594,3862],[5612,3798],[5596,3725],[5637,3654]];
  for (const [date, name, where, detail] of [
    ['1635-04-23','John Wilson’s conditional use',[5694,3595],
      'Boston allowed Wilson to improve ground here while retaining his Mystic grant pending further agreement. April 13 Old Style.'],
    ['1635-12-14','Wilson’s purchases acknowledged',[5694,3595],
      'On December 4 Old Style Boston acknowledged that much of the intended grant belonged to Native owners and others and confirmed Wilson’s acquired interest.'],
    ['1635-12-24','Coddington and Quincy survey commission',[5735,3613],
      'On December 14 Old Style Boston appointed five men to bound William Coddington’s and Edmund Quincy’s farms. The return followed in March.'],
    ['1636-01-14','William Hutchinson’s farm authorized',[5674,3639],
      'The January 4 Old Style order called for a farm inland from Coddington and Wilson adjoining Dorchester.'],
    ['1636-01-14','Atherton Hough’s original six hundred acres',[5770,3720],
      'The January 4 Old Style grant ran from the Monatiquot toward Weymouth, with additional meadow if needed. The later neck grant is distinct.'],
    ['1636-09-26','Wilson’s 565-acre allotment',[5694,3595],
      'The September 16 Old Style vote included purchases from Pynchon, Wolcott, Smith and Native holders. Land claimed by Dorchester was conditional and adjudged to Dorchester. The lost map prevents a parcel outline.'],
    ['1637-01-19','Hutchinson’s five hundred acres returned',[5674,3639],
      'The January 9 Old Style return places William Hutchinson between Dorchester and Mount Wollaston River, inland of Wilson and Coddington. Survey later placed part in Dorchester.'],
  ]) add(massachusetts, date, null, 'Mount Wollaston • ' + name, 'claim', where,
    detail + ' The point gives the vicinity only. Pattee, History of Old Braintree and Quincy, pp. 21–25, quoting Boston town votes.', pattee + '#page=44');
  add(massachusetts, '1636-03-24', '1647-10-30', 'Mount Wollaston • Coddington and Quincy farms',
    'english', wollastonFarms,
    'Boston’s committee returned the combined farm bounds on March 14 Old Style. Wilson’s lot lay north and the sea east. The outline follows the shore toward Nut Island and turns inland before the excluded three-hummock marsh. The marked trees and Dead Swamp are approximate. The internal division is unknown. Pattee, pp. 22–23.',
    pattee + '#page=44');
  add(massachusetts, '1637-12-14', '1647-10-30', 'Mount Wollaston • Atherton Hough’s neck',
    'english', houghNeck,
    'On December 4 Old Style Boston assigned the remaining neck next to Coddington to Hough, with additional land to make up 700 acres including meadow. The outline shows Hough’s Neck only. Its inland junction is approximate. Neither the additional mainland lots nor the detached meadow are plotted. Pattee, pp. 24–25.',
    pattee + '#page=45');
  add(massachusetts, '1640-05-23', '1647-10-30', 'Braintree • Mount Wollaston incorporation and commons',
    'english', [[5667,3647],[5689,3619],[5708,3634],[5730,3623],[5764,3630],
      [5756,3644],[5772,3668],[5753,3690],[5719,3695],[5692,3674]],
    'The Massachusetts General Court granted town status on May 13 Old Style under a payment agreement with Boston. It reserved rocky commons near Hough’s farm and Knight’s Neck, subject to prior lots. This approximate northern settlement district connects the farms and the township center. Boston still controlled unallotted land. Massachusetts Bay Records I, p. 291, in Pattee, pp. 11–13.',
    pattee + '#page=33');
  add(massachusetts, '1647-10-30', null, 'Braintree • Boston agreement between Dorchester and Weymouth',
    'english', oldBraintree,
    'On October 20 Old Style Boston and Braintree agreed to include the Mount Wollaston lands in Braintree. Improved land bore town charges except Wilson’s farm. Boston retained disposal of unallotted land. The £50 terms also covered a 1,500-acre common. The shore, Weymouth line, Old Colony range and Dorchester grant constrain this approximate jurisdiction. The inland corners are uncertain. Braintree Records, pp. 14–15, manuscript pp. 21–22. The later copy is dated August 27, 1673.',
    braintreeBook);
  add(massachusetts, '1665-08-15', null, 'Braintree • Wampatuck’s deed to the inhabitants',
    'claim', [5726,3645],
    'Josiah Wampatuck, with the consent of his council, conveyed rights to Samuel Bass and seven others for the inhabitants for £21 10s. The Wilson, Coddington and Quincy farms and Hough’s Neck were excepted as earlier purchases. The marker locates the town because the exceptions have no complete survey. The town tercentenary history dates the original August 5 Old Style. A later Boston University account gives August 10.',
    'https://ldsgenealogy.com/books/briefhistoryofto00unse.pdf#page=27');
  add(massachusetts, '1682', null, 'Braintree • Richard Thayer’s disputed town-wide claim',
    'contested', oldBraintree,
    'Richard Thayer claimed the town lands under a disputed deed and petitioned the Crown. The inhabitants defended their holdings. Pattee reports no final adjudication. The outline locates the dispute against the earlier township. The claim did not replace town administration. Pattee, History of Old Braintree and Quincy, account of Thayer’s petition and town response.',
    pattee);
  const naushonHistory = 'https://ldsgenealogy.com/MA/books/Early-History-of-Naushon-Island-part-';
  add(plymouth, '1684', null, 'Naushon • tenant farm at Tarpaulin Cove',
    'english', [[6169,5454],[6174,5445],[6182,5441],[6186,5445],[6178,5454],[6176,5463],[6170,5462]],
    'Anthony Blaney was farming at Tarpaulin Cove by 1684. Later tenants included Caleb Ray and Joseph Fuller. The small outline locates the farm on the inner shore of the cove. The exact site and extent of Blaney’s holding are uncertain. Wampanoag families also lived in the Elizabeth Islands. Emerson, Early History of Naushon Island, pp. 424–425.',
    naushonHistory + '30.htm');
  add(plymouth, '1699', null, 'Naushon • John Weeks at the Farm',
    'english', [6239,5400],
    'John Weeks came to Naushon in 1699 as a tenant farmer and missionary. The point locates the eastern part of Naushon only. No surveyed limit for his tenancy has been identified. Emerson, Early History of Naushon Island, pp. 424–425.',
    naushonHistory + '30.htm', {timelineEvent: true});
  // The lease is dated March 20, 1699/1700 OS. The stated term starts
  // March 25, 1700 OS, after the Julian/Gregorian difference rose to 11 days.
  add(plymouth, '1700-04-05', null, 'Naushon • Winthrop estate west of Tarpaulin Cove',
    'english', [[6094,5500],[6100,5476],[6110,5469],[6120,5467],[6130,5450],
      [6150,5448],[6165,5423],[6174,5439],[6179,5453],[6178,5462],[6191,5474],
      [6180,5493],[6167,5492],[6167,5499],[6152,5500],[6121,5528],[6105,5527],[6096,5518]],
    'Wait Winthrop leased the western farm and livestock to Caleb Ray and Joseph Fuller for 21 years from March 25, 1700 Old Style. The estate includes 100 acres reserved to Winthrop at the west end, whose precise location he could choose. Game rights also stayed with him. The Olivers disputed the western quarter. The coast fixes the outside limit. The diagonal from the cove through a cedar-swamp pond to a rock near the cross-island path is approximate. Emerson, Early History of Naushon Island, pp. 111–113.',
    naushonHistory + '9.htm');
  const tuckernuckIsland = window.authorityRecords.find(record =>
    record.name === 'Wanackmamack’s undivided Tuckernuck interest').ring;
  add(plymouth, '1678-12-13', null, 'Tuckernuck • Tristram Coffin’s planting grants to his grandchildren',
    'claim', [7024,5840],
    'The December 3 Old Style instrument allowed each present and future grandchild ten acres for planting and lifetime grazing of four sheep per acre sown to English hay. These were conditional rights on an island with disputed title. The point locates the island because the instrument fixes no individual lot. Amory, Life of Admiral Sir Isaac Coffin, pp. 133–134.',
    'https://upload.wikimedia.org/wikipedia/commons/4/4d/The_life_of_Admiral_Sir_Isaac_Coffin%2C_baronet%2C_his_English_and_American_ancestors%3B_%28IA_lifeadmiralsiris00amor%29.pdf#page=142');
  add(plymouth, '1682-03-16', null, 'Tuckernuck • Coffin family land management after the release',
    'english', tuckernuckIsland,
    'The Coffins had allocated planting and grazing rights in 1678. The release of the other asserted half to James, Peter, John and Stephen Coffin supplies the date for showing their proprietary authority across the island. Ackeamong and Jacob retained whale recovery rights. The 1672 award and 1682 release remain separate entries. The shoreline describes the holding, without implying permanent settlement or annexation to Nantucket. Nantucket Town Records, p. 211, transcribed in Douglas-Lithgow, The Nantucket Indians, p. 21.',
    'https://www.gutenberg.org/files/70447/70447-h/70447-h.htm');
  const middleboroughSurvey = 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/mid.pdf';
  const barnstableHistory = 'https://blockbefore.com/history-barnstable-county-1890-043-town-of-barnstable-barnstable-ma.html';
  for (const [date, tract, site, account] of [
    ['1644-09-05','Serunk’s First Purchase',[6833,4905],
      'Serunk conveyed land extending east from the Sandwich line to Barnstable for four coats and three axes on August 26 Old Style. The point locates the West Barnstable marsh district. The eastern terminus is uncertain.'],
    ['1647','Nepoyetum’s conveyance',[6920,4944],
      'Thomas Dimock and Isaac Robinson acted for Barnstable. The agreement called for sixty rods of fence, two coats and plowing. The marker locates northern Barnstable generally, north of the later South Sea purchases.'],
    ['1648','Paupmunnuck’s South Sea tract',[6836,5064],
      'Miles Standish acted for the settlers. The purchase ran from Mashpee toward Oyster River, Iyanough’s land and the earlier Nepoyetum tract. The point indicates the Oyster River vicinity. The inland junctions remain unidentified.'],
    ['1664','Iyanough lands at the South Sea',[6983,5045],
      'Thomas Hinckley, Nathaniel Bacon and Tristram Hull acted for Barnstable. The land reached toward Yarmouth and the Nepoyetum and Paupmunnuck purchases. The Hyannis-area point leaves out any proposed survey of the Nicholas Davis exception and John Yanno’s retained tract.'],
    ['1668','Mashpee boundary agreement at Santuit',[6740,5025],
      'The settlement of the western line left the land around Satuit (Santuit) Pond to Mashpee. The marker indicates the vicinity of the pond. The line and the subsequent changes at Cotuit are not surveyed here.'],
    ['1680','John Yanno’s retained tract',[6899,5050],
      'Thomas Hinckley bought the land for the town. The marker locates the Centreville district retained from the earlier South Sea purchase. The source gives no closed boundary.'],
  ]) add(plymouth, date, null, 'Barnstable • ' + tract, 'claim', site,
    account + ' Deyo, History of Barnstable County, ch. XVI, Purchase from Indians.', barnstableHistory);
  add(plymouth, '1651', '1680', 'Barnstable • northern plantation and marsh farms',
    'english', [[6780,4898],[6806,4869],[6862,4882],[6921,4900],[6982,4894],
      [7043,4907],[7041,4917],[7037,4933],[6934,4939],[6831,4930],[6768,4912]],
    'By 1651 Barnstable had ordered the registration of land bounds and appointed gatekeepers. This approximate north-shore settlement belt joins West Barnstable’s First Purchase farms to Pond Village and Cobb’s Hill along the marshes. Its inland depth is indicative. It excludes the uncertain southern purchases and the outer beach. Deyo, ch. XVI, and Town of Barnstable Preservation Plan, West Barnstable.',
    barnstableHistory);
  add(plymouth, '1672-11-08', '1680', 'Barnstable • Scawton Neck decision and sandy beach',
    'english', [[6842,4800],[6950,4810],[7016,4822],[7024,4869],
      [6950,4869],[6877,4850],[6827,4841],[6806,4869]],
    'On October 29 Old Style the court heard Secunke, his sons and Quachattsett and assigned the Barnstable end of Scawton (Scorton) Neck to the town. The call from a brushy swamp to the sea divides this side from the land toward Sandwich. The drawing follows the sandy beach east from the approximate range, using the 1692 reconstruction for the shore. The swamp and Fuller lot corners remain uncertain. Plymouth Court Orders V, manuscript fol. 74.',
    'https://upload.wikimedia.org/wikipedia/commons/0/0b/Records_of_the_colony_of_New_Plymouth%2C_in_New_England_-_printed_by_order_of_the_legislature_of_the_Commonwealth_of_Massachusetts_%28IA_cu31924070695113%29.pdf#page=121');
  add(plymouth, '1680', '1692', 'Barnstable • township after the Centreville transaction',
    'english', window.authorityRecords.find(record =>
      record.name === 'Barnstable • township documented on the 1692 map').ring,
    'By the purchase of John Yanno’s tract in 1680, the town administered districts on both shores. The outline carries the 1692 reconstruction back to this milestone using the Sandwich and Stony Cove bounds and the 1668 Mashpee agreement. It excludes the Cotuit–Santuit area. The precise western line, small retained interests and individual lots remain unresolved. The year describes the combined district, not the date of a single town grant. Deyo, History of Barnstable County, ch. XVI.',
    barnstableHistory);
  const pametSurvey = 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/tru.pdf#page=8';
  const pametHistory = 'https://blockbefore.com/history-barnstable-county-1890-063-town-of-truro-barnstable-ma.html';
  const capeReserveHistory = 'https://www.provincetown-ma.gov/DocumentCenter/View/13689/National-Register-of-Historic-Places---Provincetown-Historic-District#page=7';
  // The little pond two to three miles west of Eastern Harbor is not
  // individually identifiable. Keep the doubtful eastern neck unfilled.
  const capeFishingReserve = [[7059,4089],[7073,4058],[7093,4043],[7156,4033],
    [7197,4038],[7206,4095],[7176,4121],[7186,4184],[7110,4181],[7092,4123]];
  add(plymouth, '1654', '1680-02-15', 'Cape Cod fishing reserve • Sampson’s bargain with Thomas Prence',
    'deed-extent', capeFishingReserve,
    'Plymouth sought land for its fishery at the tip of the Cape. The historic district nomination dates Sampson’s bargain to 1654. The later deed leaves the precise year uncertain and records other claims. The outline uses the western hook within the later bounds. The pond toward Eastern Harbor remains unidentified.',
    capeReserveHistory);
  add(plymouth, '1668', '1692-05-26', 'Cape Cod fishing reserve • Eastham constablewick',
    'english', capeFishingReserve,
    'By 1668 the outer Cape fishing grounds on land were under Eastham’s constable. The red area follows the tip west of the uncertain pond bound, excluding Pamet and the connecting neck. Fishing was seasonal. The colony’s administration coexisted with Native residence and gathering rights. Provincetown Historic District nomination, section 8.',
    capeReserveHistory);
  add(plymouth, '1680-02-15', null, 'Cape Cod • Sampson, Peter and Joshua confirm fishing lands',
    'deed-extent', capeFishingReserve,
    'John Freeman acted for Plymouth. Peter and Joshua of Pamet asserted competing rights and received £5 10s. They retained rights to erect wigwams, gather firewood, beach grass and berries and take stranded blackfish and porpoises. The sea-to-sea description includes Lovells Creek and a little pond west of Eastern Harbor. The pond and marked trees are uncertain. Sturgis Library, SSDeeds.3.1.1679, February 5, 1679 interpreted in the English old-year convention.',
    'https://www.sturgislibrary.org/deeds/ssdeeds-3-1-1679/');
  add(plymouth, '1692-05-26', null, 'Province Lands • fishing reserve at the tip of Cape Cod',
    'english', capeFishingReserve,
    'The Province of Massachusetts Bay succeeded Plymouth in administering the Cape fishing lands. The map carries forward the approximate western hook at the charter transition, preserving the rights specified in the earlier deed. A separate precinct and the town of Provincetown came later. Provincetown Historic District nomination, section 8.',
    capeReserveHistory);
  add(plymouth, '1684', null, 'Pamet • purchases by Nauset proprietors',
    'claim', [7397,4235],
    'The state survey dates a substantial purchase from Pamet people to 1684. Deyo describes individual transactions before 1689. This marker locates the Pamet River district. It does not assign the later bounds to any one deed. Massachusetts Historical Commission, Truro survey, pp. 7–8.',
    pametSurvey);
  add(plymouth, '1696', null, 'Pamet • ten lots south of Eastern Harbor',
    'claim', [7317,4124],
    'The recorded division ran south from Jonathan Bangs’s lot by Eastern Harbor to Caleb Hopkins’s tenth lot. The plots extended east from Cape Cod Bay. The proprietors also restricted removal of timber from their commons. The point locates the start of the sequence. Lot widths and depth are missing. Deyo, History of Barnstable County, Truro, pp. 924–925.',
    pametHistory);
  const pametDistrict = [[7277,4110],[7293,4092],[7303,4080],[7358,4111],
    [7417,4156],[7469,4244],[7499,4305],[7419,4314],[7384,4309],
    [7352,4317],[7339,4260],[7339,4180],[7311,4146]];
  add(plymouth, '1697-08-03', null, 'Pamet • Eastham proprietors set bounds from Bound Brook to Eastern Harbor',
    'english', pametDistrict,
    'On July 24 Old Style the proprietors, still based at Eastham, fixed the limits of their purchases. The district covers the Pamet River between Bound Brook and Eastern Harbor (Pilgrim Lake). The cross-Cape lines are generalized. Cape Cod’s outer hook is excluded. A separate agreement with Native people gave the proprietors one eighth of drift whales on each shore. Red shows management of lots and commons. Independent municipal privileges came only in 1705. Deyo, History of Barnstable County, Truro, pp. 924–925.',
    pametHistory);
  add(plymouth, '1700-06-15', null, 'Pamet • proprietors plan removal from Eastham',
    'english', [7317,4124],
    'On June 4 Old Style the proprietors resolved to go to Pamet in October for further division. They arranged compensation for residents erecting sand fences at Eastern Harbor. The marker locates the harbor district. The vote does not date the first occupation. Massachusetts Historical Commission, Truro survey, p. 8.',
    pametSurvey, {timelineEvent: true});
  const agawamHistory = 'https://bmno.mcio.org/files/Manuscripts/documents/History%20of%20the%20Town%20of%20Plymouth.pdf#page=184';
  // Everett's retrospective description: from the Red Brook outlet of
  // White Island Pond, 420 rods N32E, 250 N78W, 965 nearly west, 780 S25W.
  // Use the recorded Agawam / Wankinco junction and the two Narrows for
  // the coast rather than extending the straight runs across the tidal arms.
  const agawamPurchase = [[6438,4813],[6424,4794],[6407,4776],[6395,4742],
    [6397,4704],[6422,4664],[6395,4659],[6289,4653],[6254,4729],
    [6272,4756],[6279,4789],[6263,4798],[6257,4815],[6270,4835],
    [6265,4871],[6287,4899],[6346,4894],[6384,4842],[6413,4832]];
  add(plymouth, '1666-12', '1682', 'Agawam • Weeyancett Neck and adjoining land at Buzzards Bay',
    'deed-extent', agawamPurchase,
    'Nanumett, Weeankett, Acanootus, Attaywanpeek, Awanoo, Awampoke and Assaankett (Peter) conveyed two parcels for £24 10s to Southworth, Warren, Clark and Cole on behalf of Plymouth. The day is blank. The later reconstruction by N. W. Everett follows Red Brook, White Island Pond, the Tihonet corner, Agawam and Wankinco rivers and Buzzards Bay. The deed itself does not specify those courses. The inland turns and brook are approximate. History of the Town of Plymouth, appendix XI, pp. 158–160.',
    agawamHistory);
  add(plymouth, '1678', null, 'Agawam • Plymouth leases the purchase for seven years',
    'claim', [6334,4770],
    'Plymouth leased the purchase before selling it to private proprietors. The accounts disagree on whether the lease continued after the 1682 sale. The point locates the Agawam district. History of Richard Bourne, Wareham section.',
    'https://www.seekingmyroots.com/members/files/G000726.pdf#page=46');
  add(plymouth, '1682', null, 'Agawam • Plymouth sale to John Chubbuck and associates',
    'deed-extent', agawamPurchase,
    'Plymouth sold the purchase to Chubbuck, Bates, Fearing, Pope, Bartlett, Lane and others for £280 toward a meetinghouse. Published lists of shareholders differ. The roughly 8,000-acre figure is a later estimate. The outline repeats Everett’s reconstruction of the purchase. Plymouth retained town jurisdiction. History of the Town of Plymouth, appendix XI, pp. 159–160.',
    agawamHistory);
  add(plymouth, '1685-06-27', null, 'Agawam • proprietors divide the plantation at Wareham',
    'english', agawamPurchase,
    'At the first meeting on June 17 Old Style the proprietors began assigning sixty-acre home lots. Their arrangements included meadow, roads, a mill site, a pound and a burying ground. The outline follows the purchase they administered between the Wankinco and Red Brook. It includes undivided land. The northern stones and the approach to Tihonet are approximate. See also The Enduring Commons, pp. 136–137.',
    'https://www.seekingmyroots.com/members/files/G000726.pdf#page=46');
  const nemasketInstruments = 'https://www.casinofacts.org/casinodocs/MashpeeLITReport.pdf';
  add(plymouth, '1661', '1675-08-01', 'Nemasket • settlement at Burying Hill',
    'english', [[5908,4460],[5912,4459],[5918,4462],[5920,4466],[5918,4469],[5912,4467]],
    'By about 1661 settlers occupied the hill east of the Nemasket River in present Middleborough. The state survey identifies this as one of several separate neighborhoods and dates the proprietors’ cemetery reservation to 1662. The outline locates the hilltop community. Individual house lots remain unidentified. Native settlements and planting grounds continued along the river. In 1675 English residents withdrew to Plymouth and their houses were destroyed. MHC Middleborough survey, pp. 5–7.', middleboroughSurvey + '#page=6');
  add(plymouth, '1662', null, 'Nemasket • proprietors reserve Old Burial Hill',
    'english', [5915,4464], 'The proprietors of the Twenty-six Men’s Purchase set aside a burial place on the high bank east of the Nemasket. Its original acreage and corners remain unverified. The present cemetery contains later additions. The association’s linked document of May 24, 1669 Old Style is a power of attorney concerning lands bought by Southworth and Winslow, Plymouth Deeds III:1:169[c]. It does not convey this burial parcel.', 'https://nemaskethillcemetery.com/about-us-history/', {timelineEvent: true});
  add(plymouth, '1662-03-17', null, 'Namassakett • Twenty-six Men’s Purchase',
    'claim', [5927,4485], 'Josias Wampatucke conveyed the tract to Thomas Southworth for the Plymouth purchasers. The March 7, 1661/62 Old Style deed ran north of the Plymouth path, east of the Nemasket, west of Tepikamicut Brook and south of Wimabusksett Brook and the river toward Taunton. The point locates the ford on the old path. Remaining calls are unregistered. Bangs, Land Transactions in Plymouth Colony, pp. 308–310, extract reproduced on p. 56.', nemasketInstruments + '#page=56');
  add(plymouth, '1662-07-19', null, 'Pachade • Wampatuck’s purchase-neck conveyance',
    'claim', [5856,4404], 'Josias Wampetuck conveyed Pachaeg, also called Pachade or Purchade, to the Plymouth purchasers following the June 4, 1661 Old Style court authorization. The July 9, 1662 Old Style instrument described a neck between the Nemasket and a brook draining to the Titicut River. The locality is approximate. Subsequent lot divisions were separate. Bangs, pp. 314–315, extract reproduced on p. 57.', nemasketInstruments + '#page=57');
  add(plymouth, '1663-07-23', null, 'Namassakett • Five Men’s Purchase',
    'claim', [5933,4491], 'Tuspaquin, sachem of Namassakett, conveyed the tract to the five purchasers by deed of July 13 Old Style. The instrument describes the east side of the Nemasket between the cart path to Tippecanicutt and another path called the new path. The point marks the river vicinity. The courses of the paths remain unresolved. Bangs, p. 321, extract reproduced on p. 59.', nemasketInstruments + '#page=59');
  add(plymouth, '1664-08-26', null, 'Namassakett • Little Lotmen’s Purchase',
    'claim', [5923,4487], 'Josiah Wampatuck and Watchtameske, woman sachem of Namasket, conveyed west-bank land to the Little Lotmen on August 16 Old Style. The deed ran from Pochauge Neck to Mashucket Brook and west toward the meadow. The Native burial place at Muttock was reserved (Weston, History of Middleboro, Muttock chapter). The marker locates the broader west-bank district. Bangs, p. 332, extract reproduced on pp. 57–58.', nemasketInstruments + '#page=58');
  add(plymouth, '1666-07-01', null, 'Sammauchamoi • Wampatuck’s land by Assawompsett Pond',
    'claim', [5889,4586], 'The June 21 Old Style deed from Josias Wampatuck (Chikatabuke) described a tract between the former purchase and Assawompsett Pond, with a brook southwest of Rootey Brook. It reserved 100 upland acres for John Winslow Jr. from the river toward a pond by Taunton Path and a quarter of the Rootey Brook meadow. The point identifies the pond outlet. The reserved tracts and outer bounds remain unregistered. Bangs, p. 359, extract reproduced on p. 58.', nemasketInstruments + '#page=58');
  add(plymouth, '1669-07-17', null, 'Assawompsett • Tispiquin and William’s west-side deed',
    'claim', [5862,4590], 'Tispiquin, sachem of Namassakett, and his son William conveyed land west of a tract that John Alden and partners had acquired from Josias Wampetucke near the Assawompsett ponds. The recital identifies Alden as the adjoining purchaser. The grantees of this July 7 Old Style deed and the outer bounds are absent from the published extract consulted. The point marks the regional locality. Weston, History of Middleboro, p. 609, extract on p. 58.', nemasketInstruments + '#page=58');
  add(plymouth, '1679', null, 'Middleborough • rebuilt village at the Green',
    'english', [[5944,4455],[5947,4453],[5951,4452],[5955,4454],[5954,4457],[5948,4458]],
    'After the 1677 vote to rebuild, a settlement grew at the Green east of the old Nemasket Hill neighborhood. By about 1679 the first meetinghouse stood on the north side of Plymouth Street opposite the Sturtevant house. The outline approximates the civic frontage near the junction with Plympton Street. The surviving first-parish cemetery belongs to a later period. Native households persisted at Assawompsett and Titicut. MHC Middleborough survey, pp. 7–8.', middleboroughSurvey + '#page=8');
  add(massachusetts, '1641-02', null, 'Charlestown Village • Woburn meetinghouse and house lots',
    'english', [[5472,3132],[5477,3129],[5481,3128],[5482,3131],[5479,3135],[5476,3137],[5473,3136]],
    'In February 1640/41 the Charlestown committee transferred the intended house lots and meetinghouse from the east end of the plantation to its present center north of Horn Pond. The house lots along Hilly Way, the training field and the junction with Up Street locate the village. The outline approximates the central frontage. Construction of the meetinghouse is usually placed in 1641–42 and is documented in town accounts by 1646. The name Woburn followed in October 1642. The wider Waterfield allotments and four-mile grant appear separately. Sewall, History of Woburn, pp. 77–78, citing Woburn Town Records I, p. 9, and Edward Johnson’s description.',
    'https://www.pelhamnhhistory.org/library/pdffiles/neighbors/histories/woburn_johnson.pdf#page=86');
  const millBrookDeed = 'https://brewsterconservationtrust.org/wp-content/uploads/2021/07/BCT-Spring-2021-Newsletter.pdf#page=1';
  add(plymouth, '1661-06', '1663', 'Sauquatucket • Prence authorized to buy land for a mill',
    'claim', [7308,4813], 'The June 1661 Plymouth court session allowed Thomas Prence of Eastham to negotiate with the Native owners for land for his mill. The marker locates the outlet of Lower Mill Pond. The court gave permission to purchase. Sachemas retained the land until the subsequent conveyance. Brewster Conservation Trust, Spring 2021, p. 1, citing Josiah Paine’s History of Harwich.', millBrookDeed);
  add(plymouth, '1663', '1694-09-24', 'Sauquatucket • Sachemas–Prence mill tract',
    'english', [[7307,4806],[7306,4801],[7310,4801],[7314,4804],[7319,4807],[7319,4810],[7311,4815],[7308,4814]],
    'In 1663 Sachemas conveyed about 50 acres to Thomas Prence on Stony Brook in present West Brewster, where Prence operated a gristmill. The brook bounded the west and Lower Mill Pond the south. A fence led toward Poquagoo (Smith Pond), and a wet valley returned to Stony Brook. The pond outlets fix the general position. The fence and seasonal channel are approximate. Native and English households used the mill. From 1694 the map shows the encompassing Harwich township. Brewster Conservation Trust, Spring 2021, pp. 1–2, reproducing the bounds from Paine’s History of Harwich.', millBrookDeed);
  add(massachusetts, '1645', '1646', 'Cochichewick • first meetinghouse vicinity',
    'english', [[5532,2640],[5536,2639],[5540,2643],[5537,2646],[5533,2645]],
    'The North Andover Historical Society dates the first meetinghouse to 1645 and places it by the old burying ground near Academy Road. The small outline marks its approximate civic site southwest of Lake Cochichewick. The church organization is dated more precisely than construction, and the site’s individual corners are unknown. The broader house-lot layout follows in about 1646.',
    'https://www.northandoverhistoricalsociety.org/timeline');
  add(massachusetts, '1646', null, 'Andover • Cochichewick village home lots',
    'english', [[5528,2638],[5533,2636],[5547,2645],[5549,2650],[5544,2652],[5530,2644]],
    'The General Court mentioned a village at Cochitawit in 1642. By about 1646, two streets of house lots and the first meetinghouse occupied the Old Center southwest of Great Pond (Lake Cochichewick), in present North Andover. The Massachusetts Historical Commission identifies the old burying ground opposite the Bradstreet house as the meetinghouse vicinity. The outline approximates the central frontage from that site toward the green. The separate Shawsheen planting field, other scattered farms and the land covered by the 1646 purchase from Cutshamache are outside this reconstruction. MHC North Andover survey, pp. 7–9.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/nad.pdf#page=9');
  // Mill River enters the Taunton above Three Mile River. Church Green lies
  // northwest of that confluence, on the north side of the Mill River bend.
  add(plymouth, '1638', '1640-06-29', 'Cohannet • first houses near Dean Street',
    'english', [[5584,4474],[5589,4471],[5603,4469],[5604,4474],[5591,4478],[5585,4478]],
    'Plymouth swore in a constable for Cohannet in December 1638 (Court Orders I, p. 105). The Church Green nomination, section 8, locates the earliest houses along the Indigenous trail later called Dean Street, near the common and the river. The small outline approximates this inhabited frontage before the township survey. The meetinghouse was built later, about 1647. Pokanoket people continued to fish the spring runs here.',
    'https://nara-media.s3.amazonaws.com/electronic-records/rg-079/NPS_MA/77000168.pdf#page=11');
  // Clark's North Purchase plan identifies the sides meeting at Cobbler's
  // Corner. The South Purchase fixes the adjoining line at Three Mile River.
  add(plymouth, '1640-06-29', null, 'Taunton • Standish and Browne township survey',
    'english', [[5326,4206],[5627,4276],[5698,4613],[5558,4589],[5418,4565],[5368,4440]],
    'Standish and Browne returned the township bounds on June 19 Old Style. The east-by-south and west-by-north calls ran four miles each from trees near Assonet and Three Mile River. A north-by-west side ran eight miles. The drawing joins the old town corner on Clark’s North Purchase plan to the registered southern line near the mouth of Three Mile River. The marked trees and eastern corners are approximate. The order barred interference within two miles of Teightaquid (Titicut). Its conditional allowance of Schadingmore meadows and 1,000 adjoining upland acres has no registered outer limit here. This is the surveyed jurisdiction. Houses occupied a smaller area. Plymouth Colony Records II, pp. 99–100.',
    'https://ldsgenealogy.com/MA/books/Our-country-and-its-people-a-descriptive-and-biographical-record-of-Bristol-County-Massachusetts-part-23.htm');

  add(plymouth, '1651', '1686-03-12', 'Bridgewater • Nuckatest home lots on Town River',
    'english', [[5701,4205],[5706,4199],[5714,4194],[5719,4191],[5724,4193],
      [5719,4198],[5712,4202],[5706,4208]],
    'By 1651 Duxbury families had taken up six-acre house lots on the Town River in present West Bridgewater. The MHC survey places the first dwellings near Howard Bridge and downstream of Main and East Center streets. This footprint follows the river frontage near the later War Memorial Park, downstream of Lake Nippenicket. It represents the central group of house lots. Titicut and the larger Satucket purchase had separate histories. The town held the settlement through the 1675–76 war. The map switches to the agreed township perimeter in 1686.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/wbr.pdf#page=5');

  // On the artwork Crows Pond is the round water body north of Ryder's Cove;
  // Frost Fish Creek runs south from the cove. The first house was west of
  // the cove head. Only its excavated floor has measured corners.
  add(plymouth, '1664', '1690', 'Monomoit • William and Anne Nickerson’s house at Ryder’s Cove',
    'english', [[7528.1,4884.0],[7528.45,4884.0],[7528.45,4884.12],[7528.1,4884.12]],
    'Chartier’s excavation located the house west of the head of Ryder’s Cove, over an earlier Native shell midden. The final field report gives a footprint about 50 by 18 feet. The tiny outline represents the building at approximate artwork scale. The house was in use by about 1664 and probably ceased to be occupied about 1690. The court separately disputed William’s much larger land purchase and in 1665 allowed 100 acres near the house. The surveyed corners of that allowance are unknown.',
    'https://www.academia.edu/43605954/Report_on_the_2019_Excavations_at_the_William_Nickerson_Site_Chatham_MA');
  const alewifeLots = [[7539,4881],[7544,4883],[7556,4883],[7557,4886],
    [7548,4888],[7541,4888],[7537,4885]];
  const monomoitDeeds = 'https://ldsgenealogy.com/MA/books/History-of-Chatham-Massachusetts-formerly-the-Constablewick-or-Village-of-Monomoit-with-maps-and-illustrations-and-numerous-genealogical-notes-part-7.htm';
  const chathamPart = number => monomoitDeeds.replace('part-7', 'part-' + number);
  // Smith's first and second purchases share one deed. Trace the outer
  // shore around Great Neck, without inferring title to Tom's Neck or
  // the outer barrier islands. Taylor's Pond separates the third purchase.
  const nickersonTracts = [[7484,4908],[7492,4894],[7506,4884],[7524,4865],
    [7546,4872],[7547,4890],[7533,4892],[7535,4905],[7544,4925],
    [7557,4944],[7584,4950],[7581,4970],[7569,4985],[7540,4985],
    [7524,5001],[7513,4976],[7475,4975],[7476,4952]];
  const mashpokset = [[7453,4907],[7484,4908],[7476,4952],[7475,4975],
    [7444,4983],[7448,4955]];
  add(plymouth, '1672-06-29', null, 'Monomoit • Mattaquason and John Quason convey land and Saquanset',
    'deed-extent', nickersonTracts,
    'The June 19 Old Style deed to William Nickerson covered the Muddy Cove–Taylor’s Pond tract toward Oyster Pond and Frostfish Creek, plus Saquanset (Great Neck) between Oyster Pond, Stage Harbor and Mill Pond. Grazing on neighboring unfenced land was limited to avoid damage to Native corn. It is excluded from the outline. The Stepstone meadow crossing and division near Mill Pond are approximate. Plymouth Colony Deeds III, p. 251, and Smith’s purchase map.',
    monomoitDeeds);
  add(plymouth, '1672-07-13', null, 'Monomoit • Plymouth grantees release their interest to Nickerson',
    'claim', [7515,4930],
    'On July 3 Old Style Josiah Winslow, John Freeman and Nathaniel Bacon acted for the Plymouth grantees. The £90 transaction covered the lands described in the June deed and permission to buy adjacent land up to 1,000 acres. The point identifies the central purchase. No additional acreage is assumed. Plymouth Colony Deeds III, p. 252.',
    monomoitDeeds);
  add(plymouth, '1679-04-08', null, 'Monomoit • Mashpokset west to Red River',
    'deed-extent', mashpokset,
    'John Quason conveyed Mashpokset to William Nickerson for £20 in goods on March 29 Old Style. The grant extended from the former purchase to Maspatuxet (Reed or Red River) and the sea. The return via swamp, pond, highway and Popamosset Cowet’s bounds to Muddy Cove is approximate. Plymouth Colony Deeds V, p. 463, in Smith, note 58.',
    monomoitDeeds);
  add(plymouth, '1680', null, 'Monomoit • assessed district between Red River and Stage Harbor',
    'english', [...nickersonTracts.slice(0,-1),[7444,4983],[7448,4955],[7453,4907]],
    'Monomoit elected Joseph Nickerson grand juryman and owed £2 toward Plymouth’s 1680 levy. The outline follows the three purchases documented by Smith and the western limits at Muddy Creek and Red River. It represents the administered district around the farms, with approximate interior calls. It excludes Tom’s Neck, Old Harbor, Strong Island and the offshore beaches. Monomoyick families remained, with fourteen Native houses reported in 1698. Smith, History of Chatham, ch. VI, and MHC Chatham survey, pp. 2, 8–9.',
    chathamPart(9));
  add(plymouth, '1682-08-26', null, 'Monomoit • Pamuet and Tom’s Neck meadow rights',
    'claim', [7583,4957],
    'John Quason conveyed meadow to William Nickerson for £12 11s on August 16 Old Style. The deed preserved the distinction between meadow with access to remove hay and the upland given to Mattaquason’s daughter. The point locates the Tom’s Neck component. Smith, History of Chatham, note 59.',
    chathamPart(8));
  const tomsNeck = [[7584,4950],[7607,4940],[7615,4959],[7600,4983],
    [7587,4994],[7576,4987],[7581,4970]];
  add(plymouth, '1691-01-14', null, 'Monomoit • John Cousins and his mother convey Tom’s Neck',
    'deed-extent', tomsNeck,
    'Samuel Smith of Eastham acquired the family’s holding east of Mill Pond on January 4, 1690/91 Old Style. The peninsula was a gift from Mattaquason to his daughter. The outer shore and an approximate northern crossing from the related Covell deed locate the tract. Old Barnstable Deeds I, fol. 66, recorded May 6, 1691, in Smith, note 52.',
    chathamPart(9));
  add(plymouth, '1691-03-20', null, 'Monomoit • Sarah Covell releases Tom’s Neck rights',
    'claim', [7592,4958],
    'Covell released her inherited rights to Samuel Smith on March 10, 1690/91 Old Style. The cross-neck line began near the meadow mouth on Tom’s Cove and ran to a rock in the bay. The point identifies the same neck as the Cousins deed. Old Barnstable Deeds I, fol. 65, recorded May 6, 1691.',
    chathamPart(10));
  add(plymouth, '1695-08', null, 'Monomoit • Smith holding on Tom’s Neck',
    'english', tomsNeck,
    'By August 1695 Samuel Smith was chosen to carry the village rates and accounts. Smith’s history infers occupation or supervision of dwellings here by this time. His son and son-in-law succeeded him in 1697. The shoreline east of Mill Pond is identifiable. The rock and exact line across the neck are uncertain. The earlier meadow rights remain distinct. Smith, History of Chatham, pp. 98–99.',
    chathamPart(9));
  add(plymouth, '1674-02-22', '1679-06-13', 'Monomoit • Covell and Nickerson home lots on the Alewife River',
    'english', alewifeLots,
    'William’s deeds of February 11 and 12, 1673/74 Old Style recorded Sarah Covell’s and Samuel Nickerson’s holdings. Their neighboring home lots lay on the narrow upland between Crows Pond and Ryder’s Cove (Alewife River). A highway followed the cove and a marked tree divided the lots. The outline follows the residential strip. The lost division and detached meadow and woodland shares are omitted. Plymouth Colony Deeds IV, fol. 264 and former Barnstable Registry II, fol. 228.',
    monomoitDeeds);
  add(plymouth, '1679-06-13', null, 'Monomoit • constablewick at the Ryder’s Cove settlement',
    'english', alewifeLots,
    'On June 3 Old Style the Plymouth court allowed the inhabitants to choose a constable and grand juryman. The map retains the documented residential strip between Crows Pond and Ryder’s Cove. Monomoit had previously belonged to Yarmouth and then Eastham for local government. The court order supplies no full boundary for the new district. Monomoyick households continued separately in the surrounding country.',
    'https://static1.squarespace.com/static/536cf42ee4b0465238027de5/t/60edc0589942ff19c76470f6/1626194056859/01001406%2Br.pdf#page=51');

  // Later local monuments place the four corners approximately. The bend in
  // the southern line distinguishes Trading Cove from the New London line.
  const norwichDeed = [[3735,5015],[4075,5090],[3935,5460],[3851,5450],
    [3851,5437],[3825,5439],[3610,5355]];
  add(sound, '1659-06-16', '1685-05-31', 'Uncas, Owaneco and Attawanhood • Norwich purchase',
    'deed-extent', norwichDeed,
    'On June 6 Old Style, three Mohegan signatories granted the incoming Norwich inhabitants a tract described as nine miles square. Trading Cove Brook, the Thames and the New London bounds define the southern calls. The outline uses a later reconstruction of the original four corners registered against the Thames, Gardner Lake and the Pawcatuck. The corner monuments do not always occupy the original spots. The deed’s bounds are approximate and distinct from settled lots and continuing Mohegan authority.',
    norwichMap);
  add(sound, '1685-05-31', null, 'Norwich proprietors • Connecticut confirmation',
    'deed-extent', norwichDeed,
    'The Connecticut patent of May 21 Old Style confirmed Norwich proprietors in the previously described tract. It used Trading Cove Brook, New London’s bounds, the river and marked trees. The artwork uses the same approximate outer footprint as the 1659 deed pending identification of the individual trees and the detailed southern course.',
    'https://upload.wikimedia.org/wikipedia/commons/e/e5/History_of_Norwich%2C_Connecticut%3B_from_its_possession_by_the_Indians%2C_to_the_year_1866._An_appendix_containing_notes_and_sketches%2C_continuing_the_history_to_the_close_of_the_year_1873_%28IA_cu31924028843055%29.pdf');
  add(sound, '1660', null, 'Norwich • first home lots along the Yantic',
    'english', [[3790,5290],[3804,5289],[3822,5300],[3831,5310],
      [3824,5321],[3812,5316],[3798,5305]],
    'The 1660 town plot set out house lots near Meetinghouse Plain at Norwichtown on the Yantic. The map approximates the registered first settlement and skips the larger purchase and unlocated lot lines. The source gives only the year.',
    'https://npgallery.nps.gov/GetAsset/f3fb3e93-361e-40a2-945d-4a7f4d4a71b3');

  // The deed provides the two shoreline calls and a 20-mile western reach.
  // The coastal bends are drawn in water where needed for the existing mask.
  add(bay, '1643-01-22', null, 'Miantonomi • Shawomet deed',
    'deed-extent', [[4408,4810],[5071,4833],[5083,4842],[5107,4905],
      [5106,4973],[5102,5030],[5087,5035],[4424,5012]],
    'Miantonomi’s deed of January 12, 1642/43 Old Style names Occupasstuxet Cove and Warwick Neck as shoreline limits and runs twenty miles west along two straight lines. The artwork approximates that reach and clips the bay waters. Pomham and Socononoco challenged the purchase, Massachusetts intervened, and Warwick settlement occupied only a local part of the tract.',
    'https://commons.wikimedia.org/wiki/File:Indian_deed_of_Warwick,_Rhode_Island_%28IA_indiandeedofwarw00mian%29.pdf');

  const warwickCove = [[5034,4928],[5061,4917],[5074,4923],[5070,4934],
    [5052,4948],[5037,4946]];
  add(bay, '1647', '1676-03-26', 'Warwick • town lots at the head of Warwick Cove',
    'english', warwickCove,
    'The Gortonists established a new village at the head of Warwick Cove in 1647 and obtained a town charter in 1648. The outline approximates the West Shore Road corridor, where the historical survey records six-acre lots between present Economy Avenue and Second Point Road. The larger Shawomet deed and the common lands had different limits.',
    warwick);
  add(bay, '1677-06-14', null, 'Warwick • rebuilt town government around Warwick Cove',
    'english', warwickCove,
    'The town site suffered several attacks. Hubbard dates the main burning to March 16, 1675/76 Old Style. Most inhabitants withdrew to Portsmouth, while the Stone Castle garrison remained. Some residents returned the following spring and a Warwick town council election took place on June 4, 1677 Old Style. The outline shows the former village corridor and does not date individual rebuilding.',
    'https://www.gutenberg.org/files/52573/52573-h/52573-h.htm');

  // Foxes Hill and the two rivers anchor the proprietary tract. The inland
  // calls follow the historic distances, with no claim to individual lot lines.
  const providenceNorth = [[5052,4695],[5085,4658],[5093,4615],[5087,4562],
    [5065,4517],[5078,4475],[5028,4443],[4922,4421],[4837,4386]];
  const providenceSouth = [[4837,4898],[4910,4911],[4960,4873],[5018,4835],
    [5060,4810],[5054,4767],[5038,4722]];
  const firstDivision = [...providenceNorth,...providenceSouth];
  const providenceSurvey = 'https://preservation.ri.gov/sites/g/files/xkgbur406/files/2021-06/prov_citywide.pdf#page=52';
  const harrisPapers = 'https://upload.wikimedia.org/wikipedia/commons/d/dd/Harris_papers_%28IA_harrispapers00rho%29.pdf';
  const southNeck = [[5031,4639],[5044,4637],[5059,4658],[5076,4669],
    [5052,4695],[5040,4683],[5034,4664]];
  const weybosset = [[5000,4659],[5018,4656],[5031,4660],[5038,4675],
    [5038,4689],[5024,4687],[5011,4675]];
  const providenceNeck = [[5031,4640],[5030,4605],[5046,4589],[5045,4570],
    [5087,4562],[5093,4615],[5085,4658],[5052,4695],[5040,4683],[5034,4664]];
  add(bay, '1646', '1676-04-08', 'Providence • John Smith’s Moshassuck mill grant',
    'english', [[5026,4631],[5032,4628],[5036,4633],[5033,4640],[5026,4640]],
    'The town granted John Smith land for a gristmill at the falls near Charles and Mill streets. The outline locates the working site beside the Moshassuck, whose precise lot lines are unknown. The first mill period ends with the wartime destruction of Providence. Rhode Island historical survey of Providence, fig. 92 and accompanying text.',
    providenceSurvey);
  add(bay, '1650', '1666-12-12', 'Providence • southern Neck outlots to Foxes Hill',
    'english', southNeck,
    'The 1650 tax list and settlement plan locate households beyond Towne Street on Foxes Hill. The outline follows the outlots southeast toward Fox Point between the Providence and Seekonk rivers. It does not trace individual fences. Rhode Island historical survey of Providence, fig. 92 and accompanying text.',
    providenceSurvey);
  add(bay, '1650', '1676-04-08', 'Providence • Weybosset common and west-bank households',
    'english', weybosset,
    'The 1650 list counts two houses on the Weybosset side. This approximate common near the river crossing supported livestock and planting. Its inland edge is uncertain. The whole Providence Woods purchase is outside this reconstruction. Rhode Island historical survey of Providence, fig. 92 and accompanying text.',
    providenceSurvey);
  add(bay, '1666-12-12', '1676-04-08', 'Providence • Neck lands under town regulation',
    'english', providenceNeck,
    'On December 2 Old Style the town directed four neighbors to consult opponents of fencing the Neck. The 1662 order and continued debate document common management. No completed enclosure is presumed. The Moshassuck and Seekonk rivers locate the district. Its northern extent is approximate. Providence Records III, pp. 13, 89 and 249, discussed in the Harris Papers.',
    harrisPapers + '#page=80');
  const pawtuxetDivision = [[5043,4735],[4984,4739],[4837,4703],...providenceSouth.slice(0,-1)];
  add(bay, '1683-05-07', null, 'Pawtuxet • Providence approves the dividing line',
    'deed-extent', pawtuxetDivision,
    'On April 27 Old Style Providence accepted the January agreement with Pawtuxet. The boundary ran via Mashapaug toward a midpoint on the seven-mile line. The map shows the portion north of the Pawtuxet River. The northern course and western tie are approximate. The joint survey was still unfinished in 1700. Providence Records IV, p. 73, VIII, p. 130 and XV, pp. 236–237.',
    providenceBounds + '#page=17');
  add(bay, '1689-05-14', '1697-04-02', 'Pawtuxet • proprietors divide their holdings',
    'english', pawtuxetDivision,
    'On May 4 Old Style the proprietors divided lands under their 1682 agreement. The common management area uses the approximate 1683 compromise toward Providence, stopping at the river. It leaves disputed rights, individual divisions and the unsurveyed western limit open. Providence Records IV, p. 147, summarized in the Harris Papers, p. 44.',
    harrisPapers + '#page=50');
  add(bay, '1697-04-02', null, 'Providence • first division under town jurisdiction',
    'english', firstDivision,
    'On March 23 Old Style the Rhode Island Assembly fixed Providence’s southern jurisdiction on the north side of the Pawtuxet as far as its southern branch. Warwick protested. The outline combines this limit with the earlier division between the Pawtucket and Pawtuxet, stopping at the approximate seven-mile line. The Assembly did not decide ownership. The larger twenty-mile claim remains separate. Rhode Island Colonial Records III, p. 323, summarized in the Harris Papers, p. 44.',
    harrisPapers + '#page=50');
  add(bay, '1698-08-06', null, 'Providence • renewed order to run the Pawtuxet line',
    'claim', [4984,4739],
    'On July 27 Old Style the town renewed its order for the division and southern extension of the seven-mile line. The point marks Mashapaug generally. The joint survey and final placement postdate 1700. Providence Records XI, p. 43, in the Harris Papers, p. 44.',
    harrisPapers + '#page=50');
  const fullPurchase = [...providenceNorth,[4740,4328],[4610,4291],[4408,4255],
    [4407,4905],[4530,4919],[4662,4957],...providenceSouth];
  const tauntonNorth = window.authorityRecords.find(record =>
    record.name === 'Taunton North Purchase').ring;
  add(plymouth, '1696-05-22', null, 'Taunton North Purchase • proprietors administer the first general division',
    'english', tauntonNorth,
    'On May 12 Old Style the proprietors distributed 54 numbered shares, recognizing existing settlers’ lots. They also regulated timber on undivided land from 1683 and collected payment in 1699. The outline shows that system of land management, including commons. Only three lots had precise surveys by the drawing. The 1668 purchase remains separately visible, with its disputed northern line, Punkapoag claim and unlocated Bundy and Briggs exceptions. This was not yet an independent township. Chaffin, History of Easton, pp. 32–35, First Book of Lands, p. 1.',
    'https://www.eastonmahistoricalsociety.org/uploads/1/3/2/9/132901775/chaffin_history_of_easton_searchable.pdf#page=22');
  const rehobothNorth = window.authorityRecords.find(record =>
    record.name === 'Plymouth confirmation of the Rehoboth North Purchase').ring;
  add(plymouth, '1671-07-15', '1694-10-29', 'Rehoboth • North Purchase annexed for town government',
    'english', rehobothNorth,
    'On July 5 Old Style Plymouth placed the North Purchase under Rehoboth until it became a town in its own right. The order assigned the purchase one seventh of Rehoboth’s public charges. The 1694 act continued Rehoboth’s officers temporarily while Attleborough organized. The outline uses the earlier purchase boundaries, including the Gore. It represents town administration across a sparsely settled purchase. The northern line was disputed. Daggett, Sketch of the History of Attleborough, July 1671 order and 1694 incorporation.',
    'https://tile.loc.gov/storage-services/public/gdcmassbookdig/sketchofhistoryo01john/sketchofhistoryo01john_bw.pdf#page=76');
  add(plymouth, '1685-07-17', null, 'Rehoboth • confirmed township between the Pawtucket and Taunton',
    'english', [[5022,4471],[5171,4451],[5307,4435],[5342,4443],[5368,4440],
      [5418,4565],[5396,4647],[5258,4658],[5090,4761],[5052,4695],
      [5085,4658],[5093,4615],[5087,4562],[5065,4517],[5078,4475]],
    'Plymouth’s Court of Assistants confirmed the bounds presented by town agent Daniel Smith on July 7 Old Style, preserving the rights of individual proprietors. The western side follows the Pawtucket and Seekonk. The North Purchase, Taunton and Swansea outlines locate the inland edges approximately. The marked trees, trenches and stone heaps remain unlocated. The separately administered North Purchase appears under its own 1671 order. Plymouth Colony Deeds V, p. 341, transcribed by Bliss, History of Rehoboth, pp. 122–124.',
    'https://ldsgenealogy.com/MA/books/The-History-of-Rehoboth-Bristol-County-Massachusetts-1836-part-12.htm');
  const beyondFirstDivision = [providenceNorth.at(-1),[4740,4328],[4610,4291],[4408,4255],
    [4407,4905],[4530,4919],[4662,4957],providenceSouth[0]];
  add(bay, '1659-06-08', '1660-05-24', 'Cawjaniquante • Providence twenty-mile deed',
    'deed-extent', fullPurchase,
    'The May 29 Old Style deed described the Providence proprietary tract between the Pawtucket and Pawtuxet rivers as extending twenty miles west of Foxes Hill. The river courses and inland distance approximate the claimed tract. Town residents disputed whether the deed added property or confirmed earlier rights.',
    'https://www.rihs.org/assetts/files/publications/1998_Nov.pdf');
  add(bay, '1660-05-24', null, 'Providence • seven-mile first division of proprietary land',
    'deed-extent', firstDivision,
    'The May 14 Old Style town record placed the first division’s west line seven miles from Foxes Hill and ran it north to the Pawtucket and south to the Pawtuxet. The line separates the first division from the larger twenty-mile proprietary tract. The town ordered its survey in 1663. This account does not establish uniform occupation of the division.',
    providenceBounds);
  add(bay, '1660-05-24', null, 'Providence • proprietary land beyond the first division',
    'deed-extent', beyondFirstDivision,
    'The larger twenty-mile proprietary tract continued beyond the first division’s seven-mile line. The outline shows the additional inland area described in the earlier deed and leaves the course and status of specific later allotments open.',
    providenceBounds);

  add(bay, '1658-01-30', null, 'Narragansett sachems • Pettaquamscutt Hill purchase',
    'deed-extent', [[4913,5441],[4962,5444],[4964,5480],[4964,5501],
      [4959,5527],[4941,5533],[4919,5517]],
    'Quassuchquansh, Kachanaquant and Quequaquenuet’s January 20, 1657/58 Old Style deed bounds the hill tract by the river on the east, Ninigret’s lands near the rock on the south and southwest, and two miles north of the rock. The outline fits the tower-hill side of the Pettaquamscutt River. The western brook has no secure identification and the west edge is approximate. The separate Coojoot mining right is outside this footprint.',
    'https://plymouthcolony.net/rigenweb/washingtoncounty/SK/kingstown4.html');
  add(bay, '1658-03-30', null, 'Ninigret’s claimed coastal conveyance at Pettaquamscutt',
    'claim', [4946,5528],
    'The March 20, 1657/58 Old Style instrument was cited for seven miles square and land toward the sea. Narragansett sachems disputed the sellers’ application of it to Point Judith. No uncontested closure can be registered from the instrument.',
    'https://rihs.org/mssinv/Mss629-3.htm');
  add(bay, '1660-07-04', null, 'Kachanaquant • Monassachuet addition at Pettaquamscutt',
    'claim', [4946,5528],
    'The June 24 Old Style instrument confirmed the original purchase and added a tract from the north of the hill toward the head of the river and Monassachuet. It uses ten- and twelve-mile calls but the later composite purchase maps do not securely isolate this addition’s courses on the artwork.',
    'https://plymouthcolony.net/rigenweb/washingtoncounty/SK/kingstown4.html');
}

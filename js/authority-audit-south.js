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
  const middleboroughSurvey = 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/mid.pdf';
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
  const fullPurchase = [...providenceNorth,[4740,4328],[4610,4291],[4408,4255],
    [4407,4905],[4530,4919],[4662,4957],...providenceSouth];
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

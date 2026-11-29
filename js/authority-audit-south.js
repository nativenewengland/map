// Dated southern tracts are registered to the zoom-5 artwork.
{
  const sound = 'Connecticut and the Sound';
  const bay = 'Rhode Island and Narragansett Bay';
  const warwick = 'https://preservation.ri.gov/sites/g/files/xkgbur406/files/pdfs_zips_downloads/national_pdfs/warwick/warw_historic-resources-of-warwick-text.pdf';
  const norwichMap = 'https://iconicnorwich.org/administrative-events/';
  const providenceBounds = 'https://tile.loc.gov/storage-services/public/gdcmassbookdig/seventeenthcentu01brig/seventeenthcentu01brig.pdf';

  function add(region, from, until, name, status, geometry, detail, url) {
    window.authorityRecords.push({
      region, from, until, name, status, detail, url,
      [Array.isArray(geometry[0]) ? 'ring' : 'point']: geometry,
    });
  }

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

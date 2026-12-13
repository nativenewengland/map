// Schematic deed extents use zoom-5 artwork coordinates.
{
  const valley = 'Massachusetts Bay and interior';
  const sound = 'Connecticut and the Sound';
  const bay = 'Rhode Island and Narragansett Bay';
  const fishersShore = [[3930,6001], [3934,5995], [3938,5994], [3938,5992], [3944,5988], [3944,5984], [3950,5975], [3952,5984], [3955,5984], [3960,5979], [3961,5961], [3955,5957], [3955,5953], [3959,5947], [3962,5947], [3971,5953], [3984,5955], [3985,5960], [3978,5971], [3978,5975], [3981,5976], [3985,5985], [3992,5985], [3990,5979], [3993,5976], [3993,5971], [4004,5965], [4010,5953], [4011,5940], [4015,5936], [4028,5936], [4032,5939], [4037,5939], [4041,5937], [4049,5937], [4054,5931], [4071,5932], [4075,5927], [4080,5928], [4085,5932], [4088,5932], [4089,5930], [4101,5931], [4102,5925], [4097,5920], [4101,5910], [4106,5910], [4112,5915], [4123,5915], [4124,5913], [4129,5913], [4125,5919], [4124,5925], [4118,5929], [4114,5936], [4106,5938], [4096,5936], [4093,5941], [4085,5938], [4085,5940], [4079,5945], [4079,5950], [4077,5951], [4060,5946], [4051,5954], [4047,5961], [4028,5965], [4018,5978], [4010,5984], [4005,5993], [3998,5998], [3988,5998], [3983,6000], [3974,5993], [3965,5992], [3955,6002], [3946,6006], [3931,6008]];
  const springfieldDeed = 'https://www.massmoments.org/teacher-resources/grades-5-8/e-ms-unit-1-two-cultures-collide/lesson-a/activity-3.html';
  const deeds = [
    [sound, '1640-10-17', 'Fishers Island • Massachusetts conditional grant', fishersShore,
      'The Massachusetts General Court granted Fishers Island to John Winthrop Jr. on October 7 Old Style, subject to rights asserted by Connecticut and Saybrook. The outline follows the island shore.',
      'https://www.seekingmyroots.com/members/files/H000565.pdf', '1641-04-19'],
    [sound, '1641-04-19', 'Fishers Island • Connecticut confirmation', fishersShore,
      'Connecticut allowed Winthrop’s grant on April 9 Old Style, reserving its jurisdiction. Massachusetts had made a conditional grant the year before. The later Pequot conveyance was a separate transaction.',
      'https://blockbefore.com/ct/history-new-london-county-1906-001-text-new-london-ct.html', '1644'],
    [sound, '1644', 'Munnatawket • reported Pequot conveyance', fishersShore,
      'A later patent recites a purchase of Fishers Island from Pequot landholders. The original deed is missing and its terms and individual signatories remain unresolved. The shoreline locates the island described in the later record.',
      'https://fergusonmuseum.org/wp-content/uploads/2013/02/archeological-exp00ferg.pdf', '1668-04-07'],
    [sound, '1668-04-07', 'Fishers Island • Winthrop manor patent', fishersShore,
      'Governor Richard Nicolls issued the April 7 Gregorian patent constituting the island as a township and manor. It followed the earlier grants and reported Pequot conveyance. The outline shows the extent asserted by the patent.',
      'https://www.newyorkfamilyhistory.org/knowledgebase/manors-new-york-part-one'],
    ['Hudson Valley and Manhattan', '1637-06-16', 'Cacapeteyno and Pewihas • Pagganck conveyance',
      pagganckShore,
      'The Dutch land papers name Cacapeteyno and Pewihas and record consent of the Keshaechquereren community for the conveyance to Wouter van Twiller. The shoreline bounds this property transaction. The deed has a different date and purpose from the 1624 company settlement.',
      'https://nc-chap.org/resources/CTGehring_Land_Papers.pdf'],
    [valley, '1636-07-25', 'Commucke and Matanchan • Agawam west-bank deed',
      [[2735,3910],[2927,3942],[2920,4008],[2907,4050],[2883,4092],[2746,4085],[2708,3983]],
      'Commucke and Matanchan acted for Agawam rights holders including Cuttonis, Kewanusk and Niarum. The deed names meadows around Agawam and Quana. This sketch shows their vicinity west of the Connecticut. The deed excepts already planted ground and preserves fishing, hunting and gathering, with payment for crops damaged by English cattle.',
      springfieldDeed],
    [valley, '1636-07-25', 'Menis and other rights holders • Springfield east-bank deed',
      [[2927,3917],[2988,3903],[3040,3935],[3035,4021],[3010,4128],[2924,4121],[2907,4050],[2920,4008],[2927,3942]],
      'The deed describes an east-bank reach of four to five miles from the north end of Masaksicke toward the Chicopee River, and separately names Masaksicke meadow. Menis, Wrutherna and Napompam consented to the first tract. Machethood, Wenepawin and Mohemoos consented to the meadow. The inland edge is schematic. The deed retains planted ground and subsistence rights.',
      springfieldDeed],
    [valley, '1643', 'Sholan • Nashaway agreement near Lancaster',
      [[4474,3030],[4762,3030],[4762,3390],[4474,3390]],
      'The Massachusetts Historical Commission describes Sholan’s agreement as ten miles north to south and eight east to west. With its separate original corners unresolved, the map uses the comparable later court grant around the Nashua ford to indicate its scale and location. Sholan’s Waushacum seat and the later town survey are distinct records.',
      'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/lan.pdf'],
    [valley, '1665-11-20', 'Shattockquis • Quaboag deed near Brookfield',
      [[3508,3670],[3655,3627],[3770,3643],[3817,3722],[3804,3782],[3738,3860],[3620,3838],[3528,3777]],
      'The November 10 Old Style deed names Shattockquis, associated with Mettawampe in local accounts, and conveys land to Thomas Cooper for the Quaboag planters. It uses Quaboag and Wickaboag ponds, the Lashaway river, streams and hills. The pond corridor anchors this schematic outline. Exact locations of several named streams and hills remain unresolved.',
      'https://quaboag-research.org/wp-content/uploads/2022/05/Wheelers-Surprise-and-the-Siege-of-Brookfield-compressed.pdf'],
    [valley, '1674-04-20', 'Mashalisk • east-bank deed above Hadley',
      [[3021,3058],[3237,3058],[3221,3177],[2999,3190],[2999,3148],[3018,3110]],
      'On April 10 Old Style Mashalisk acknowledged a deed to Robert Boltwood, Joseph Kellogg, John Hubbard, Thomas Dickinson and associates. The instrument (Wright, Indian Deeds of Hampden County, pp. 84–85) describes an east-bank tract between Neposoaneag and Sawwatapskechuwas extending six miles inland. A debt owed by her son was part of the consideration. The Connecticut River and the reported distance anchor the sketch. The historic brook mouths and inland corners remain approximate.',
      'https://deerfieldraid1704.org/popups/footnotes/Mashalisk.html'],
    [sound, '1638-12-04', 'Momauguin and council • Quinnipiac deed',
      [[2280,5781],[2359,5738],[2448,5745],[2496,5813],[2490,5940],[2463,5962],[2463,5887],[2425,5870],[2416,5938],[2355,5961],[2285,5934]],
      'The November 24 Old Style agreement names Momauguin and his council and records retained planting, hunting and fishing. The sketch approximates the harbor district around the New Haven plantation. The cutout leaves room for the planting reservation east of the river. Its exact limits and the deed’s outer bounds are unresolved.',
      'https://cslib.contentdm.oclc.org/digital/api/collection/p128501coll2/id/270902/download'],
    [sound, '1639-10-09', 'Shaumpishuh and Quassaquanch • Menunkatuck deed',
      [[2722,5908],[2748,5833],[2810,5809],[2871,5835],[2910,5877],[2931,5940],[2906,5998],[2811,5994],[2747,5968]],
      'Shaumpishuh and Quassaquanch drew the waterways used in negotiations. The September 29 Old Style agreement references Kuttawoo (the East River) and a western creek identified in different accounts as Stony Creek or Hoadley’s Creek. The sketch approximates the coastal reach. Its inland edge and the land retained east of Kuttawoo require separate evidence.',
      'https://web.sas.upenn.edu/earlyamericanstudies/2022/03/13/quassaquanchs-and-shaumpishuhs-1639-map-of-the-connecticut-coast/'],
    [bay, '1638', 'Canonicus and Miantonomi • Providence deed',
      [[4800,4618],[4897,4544],[5038,4597],[5082,4661],[5054,4732],[5056,4812],[4987,4861],[4884,4818],[4822,4758]],
      'The deed and later sharing agreement identify the Moshassuck and Woonasquatucket and describe meadows toward the Pawtuxet. The outline is a generalized river-to-river deed extent. Its inland line remains approximate. The surveyed house-lot strip is shown separately in red.',
      'https://www.rihs.org/collection_item/photograph-deed-for-providence-from-conanicus-and-miantonomu-24-march-1638/'],
    ['Long Island', '1659-07-24', 'Wyandanch and family • disputed Gardiner deed',
      [[1468,6802],[1553,6758],[1718,6757],[1840,6780],[1858,6870],[1839,7028],[1717,7069],[1541,7048],[1489,6943]],
      'Wyandanch, his wife and their son described a tract between Huntington and Setauket, from Cow Harbor toward Arhata-a-munt and south to a great hollow. The schematic outline uses the north-shore corridor and the deed’s stated inland reach. The eastern landmark and hollow remain uncertain. Nissequogue and Huntington claims were disputed, and later Smithtown jurisdiction was a separate development.',
      'https://lihj.cc.stonybrook.edu/2022/articles/wyandanch-and-the-dispossession-of-indian-land-on-long-island-new-yorkgrand-sachem-puppet-or-culture-broker/'],
  ];
  for (const [region, from, name, ring, detail, url, until] of deeds) {
    window.authorityRecords.push({region, from, until, name, ring, detail, url, status: 'deed-extent'});
  }
  window.authorityRecords.push({
    region: sound, from: '1668-04-07', until: null, status: 'english', ring: fishersShore,
    name: 'Fishers Island • Winthrop livestock estate',
    detail: 'The Winthrops operated Fishers Island as a livestock plantation from the 1640s. By the time Nicolls constituted the manor in 1668, the family managed the island as one estate and often leased it as a unit. The drawing follows the shore of the principal island and excludes neighboring hummocks. It shows management of the farm through the competing provincial claims. The reported Pequot conveyance and the manor patent are dated separately. Henry L. Ferguson Museum, 2014 newsletter, p. 12.',
    url: 'https://fergusonmuseum.org/wp-content/uploads/2020/05/newsletter2014.pdf#page=12',
  });
}

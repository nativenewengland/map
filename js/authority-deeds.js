// Schematic deed extents use zoom-5 artwork coordinates.
{
  const valley = 'Massachusetts Bay and interior';
  const sound = 'Connecticut and the Sound';
  const bay = 'Rhode Island and Narragansett Bay';
  const springfieldDeed = 'https://www.massmoments.org/teacher-resources/grades-5-8/e-ms-unit-1-two-cultures-collide/lesson-a/activity-3.html';
  const deeds = [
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
    [valley, '1674-04-10', 'Mashalisk • east-bank deed above Hadley',
      [[3021,3058],[3237,3058],[3221,3177],[2999,3190],[2999,3148],[3018,3110]],
      'Mashalisk’s deed describes an east-bank tract between Neposoaneag and Sawwatapskechuwas extending six miles inland. A debt owed by her son was part of the consideration. The Connecticut River and the reported distance anchor the sketch. The historic brook mouths and inland corners remain approximate.',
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
  for (const [region, from, name, ring, detail, url] of deeds) {
    window.authorityRecords.push({region, from, name, ring, detail, url, status: 'deed-extent'});
  }
}

// Connecticut River valley. Points and vertices use the zoom-5 artwork.
// Keep deeds and administrative periods distinct even when they share an outline.
{
  const bay = 'Massachusetts Bay and interior';
  const ct = 'Connecticut and the Sound';
  function add(region, from, until, name, status, shape, detail, url, options = {}) {
    const location = !shape ? {} : Array.isArray(shape[0]) ? {ring: shape} : {point: shape};
    window.authorityRecords.push({region, from, until, name, status, ...location, detail, url,
      timelineEvent: true, ...options});
  }

  const wright = page => 'https://archive.org/details/indiandeedsofham00wrig/page/' + page + '/mode/2up';
  const springfieldBook = page => 'https://archive.org/details/afj7729.0002.001.umich.edu/page/' + page + '/mode/2up';
  const springfieldHistory = 'https://ldsgenealogy.com/MA/books/Springfield-1636-1886-history-of-town-and-city-including-an-account-of-the-quarter-millennial-celebration-at-Springfield-Mass-May-25-and-26-1886-part-17.htm';
  const riverBrooks = 'https://ldsgenealogy.com/MA/books/The-story-of-western-Massachusetts-Volume-I-part-22.htm';
  const bliss = 'https://archive.org/details/addressdelivered00blis/page/10/mode/2up';
  const sheldon = 'https://www.genealogycenter.info/pdf/austin/austinephemera/ae-History_of_Suffield_CT.pdf';
  const stonyRiver = 'https://blockbefore.com/ct/town-suffield-town-hartford-ct.html';
  const enfield = 'https://enfieldhistoricalsociety.org/old-town-hall/the-settling-of-enfield/';

  // River centerlines close the bank polygons under the water mask. The drawing
  // compresses the river downstream. Use the earlier Windsor registration as a tie.
  const fallsToLongmeadow = [[2978,3754],[2983,3766],[2976,3778],[2963,3790],[2941,3802],
    [2920,3814],[2915,3826],[2914,3862],[2917,3886],[2922,3898],[2930,3910],[2931,3922],
    [2929,3934],[2924,3946],[2924,3958],[2926,3970],[2931,3982],[2946,3994],[2963,4006],
    [2971,4018],[2980,4030],[2986,4043],[2989,4054],[2984,4066],[2978,4078],[2972,4090],
    [2964,4102],[2955,4114],[2949,4126],[2947,4150],[2948,4174],[2949,4198],[2950,4210]];
  const enfieldFalls = [[2950,4210],[2951,4234],[2951,4246],[2954,4258],[2958,4270],
    [2957,4282],[2955,4294],[2952,4306],[2950,4318],[2946,4330],[2949,4342],[2948,4354],
    [2944,4366],[2937,4378],[2926,4390],[2920,4402]];
  const enfieldLine = [[2950,4210],[2986,4210],[2986,4205],[3310,4205]];
  const enfieldDistrict = [...enfieldLine,[3280,4402],...enfieldFalls.slice(1).reverse()];
  const suffieldEast = [...enfieldFalls,[2730,4402],[2758,4210]];
  const suffieldClaim = [...enfieldFalls,[2650,4402],[2758,4210]];

  add(bay,'1639-01-13',null,'Agawam • Springfield commissions a survey on both banks',
    'claim',[2963,3995],
    'The plantation appointed six men on January 3, 1638/39 Old Style. Their return described a brook about a quarter mile above the Chicopee mouth and brooks at and below the foot of Long Meadow. No measured inland distance appears. The point locates the town. Bliss, Springfield address, pp. 10–11.',bliss);
  add(bay,'1647-03',null,'Springfield • temporary extension to the warehouse',
    'claim',[2934,4407],
    'In March 1647 Massachusetts provisionally attached the east bank downstream to twenty poles below the warehouse near John Bissell’s ferry. The point indicates the lower reach near Windsor. The eastern depth and intercolonial boundary were unresolved. Bliss, Springfield address, p. 11.',bliss);
  add(bay,'1647-11-06','1670-04-24','Woronoco • assessed with Springfield pending a new plantation',
    'claim',[2586,3928],
    'The October 27 Old Style order made Woronoco liable for Springfield charges pending another plantation. The point indicates the Westfield valley. The end marks the separately mapped Westfield boundary return, without assuming an identical extent. Bliss, Springfield address, p. 11.',bliss);
  add(bay,'1670-10-22',null,'Long Meadow • Samuel Ely’s six acres below the brook',
    'claim',[2963,4213],
    'Springfield granted Ely six acres of high land near the Connecticut on October 12 Old Style. The Story of Western Massachusetts, I, Longmeadow brooks, identifies the lower outlet as Raspberry Brook from the abandoned channel on the 1831 manuscript map. The point locates that reach.',riverBrooks);
  add(bay,'1673-02-14',null,'Manchconis • claims to cedar, meadows and upland',
    'claim',[3137,3920],
    'On February 4, 1672/73 Old Style Springfield appointed negotiators after Wecombo asserted rights at the cedar swamps, Mill River and north to the Chicopee. Wequagan claimed land south to Freshwater. Approximate eastern uplands only. Wright, Indian Deeds of Hampden County, p. 93.',wright(93));
  add(bay,'1674',null,'Freshwater and the Chicopee • unsigned Springfield purchase account',
    'claim',[3141,4002],
    'John Pynchon recalled negotiations around 1674 with Wequaugan, Wawapaw and Wequompo for Holyoke, Colton, Cooley, Marshfield and Dorchester acting for Springfield. The text reports 120 and 60 fathoms of wampum and preserves hunting and fishing rights. The three never signed together before wartime expulsion. The point locates the broad district, with no conclusion about title. Wright, pp. 89–93, A–B fol. 22.',wright(89));
  add(bay,'1679-02-14',null,'Springfield • Pynchon attests to the unsigned Freshwater instrument',
    'claim',[2967,4281],
    'On February 4, 1678/79 Old Style Pynchon stated that the individuals had acknowledged the sale separately. Recorded July 12, 1679 Old Style. The text follows Freshwater meadows to the Scantic crossing, mountains and Chicopee, excepting an earlier purchase described by Five Mile Pond. The point marks the Freshwater vicinity. The interior division and prior tract remain uncertain. Wright, pp. 89–93.',wright(92));
  add(bay,'1684-05',null,'Springfield • additional lands for inhabitants and proprietors',
    'claim',[3270,3932],
    'The May General Court enlargement followed a petition to meet Hadley and Northampton and extend east to Stony Brook at the mountains. The town distinguished the present proprietors and heirs from later arrivals. The point marks the eastern side pending the returns. Burt, First Century of Springfield II, town records, 1684–85.',springfieldBook(170));
  add(bay,'1685-04-02',null,'Springfield • eastern line at the fork of Stony Brook',
    'claim',[3313,3950],
    'On March 23, 1684/85 Old Style the committee chose a pine forty or fifty rods east of the fork and ran north across the Bay Path to the Chicopee. The point indicates the estimated Stony Brook meridian. The tree is unlocated. Burt II, pp. 175–176.',springfieldBook(175));
  add(bay,'1685-04-16',null,'Springfield and Enfield • Long Meadow step',
    'claim',[2986,4205],
    'The committees ran east from near the river on April 6 Old Style. After one mile the line stepped forty rods north before continuing east. The point locates the approximate turn inland from the former lower outlet. The eastern end was completed in November. Burt II, pp. 176–180.',springfieldBook(177));
  add(bay,'1685-04-27',null,'Springfield and Hadley • Markham’s Buttery line',
    'claim',[3003,3790],
    'On April 17 Old Style the surveyors agreed on an oak below Markham’s Buttery and marked four miles east from the road. The point indicates the vicinity of Buttery Brook near South Hadley Falls. The party from the Chicopee stopped after three and a half miles short of completing the connection. Burt II, pp. 181–182. See also In Old South Hadley, p. 9.',springfieldBook(181));
  add(bay,'1685-05-08',null,'Accord Tree • Springfield and Northampton agree at the falls',
    'claim',[2962,3754],
    'On April 28 Old Style the parties chose a pine about forty rods from the river at the upper falls. Northampton retained cart access to the landing and shared fishing at the lower falls. The initial two and a half miles west and half mile south were subject to a check from the Westfield monument. The point locates the falls. Burt II, pp. 182–184 and Trumbull I pp. 384–385.',springfieldBook(183));
  add(bay,'1685-11-12',null,'Springfield • eastern district from Long Meadow to the Chicopee',
    'english',[...fallsToLongmeadow.slice(7),...enfieldLine.slice(1),[3314,4205],[3314,3887],
      [3275,3880],[3235,3876],[3203,3877],[3161,3868],[3147,3869],[3106,3869],[3067,3861],[3021,3874],[2994,3874],[2960,3884]],
    'On November 2 Old Style the committee joined Enfield’s ten-mile line to the Stony Brook line about thirty to forty rods farther east. The river, Long Meadow step and Chicopee anchor the approximation. The eastern meridian uses about 36 artwork units per mile. This jurisdiction does not resolve the unsigned purchase, planting lands or fishing rights. Burt II, pp. 175–182.',springfieldBook(180));
  add(bay,'1685-11-12',null,'Springfield • Chicopee to the marked Hadley line',
    'english',[...fallsToLongmeadow.slice(3,8),[2960,3884],[2994,3874],[3021,3874],[3067,3861],[3106,3869],[3147,3869],[3147,3790]],
    'By completion of the southeastern survey the committee had also marked four miles east from the Hadley road, about three quarters of a mile from the river. The northern strip stops at that measured distance. The east edge is a display cutoff. The unjoined swamp traverse farther east is omitted. Burt II, pp. 181–182.',springfieldBook(181));
  add(bay,'1685-11-21',null,'Springfield • west bank from the upper falls toward Suffield',
    'english',[...fallsToLongmeadow,[2758,4210],[2758,3860],[2770,3772],[2870,3772],[2870,3754]],
    'On November 11 Old Style the Westfield check extended the westward run to about three miles before the half-mile offset. Recorded November 28. This depicts the inner river district toward Rising Notch, keeping the western side inside the ridge because the exact Westfield pine is lost. Northampton shared lower-falls fishing and access. The alignment of the two historical mountain surveys is unresolved. Burt II, pp. 182–186.',springfieldBook(184));
  add(bay,'1694-04-21',null,'Pecousic • sawmill, ponding ground and bridge duty',
    'claim',[3001,4065],
    'Springfield granted the request of Increase Sikes, Samuel Bliss III, Samuel Ely and Daniel Beamon on April 11 Old Style. They undertook responsibility for the bridge. The point locates the brook near its mouth. No pond perimeter is assumed. The Story of Western Massachusetts, I, Longmeadow brooks.',riverBrooks);
  add(bay,'1700-12-20',null,'Raspberry Brook • Isaac Colton’s twenty acres',
    'claim',[2966,4203],
    'Springfield granted Colton twenty acres at Rasbury Brook on December 10 Old Style. The former junction with Longmeadow Brook explains the earlier name used in the Enfield bounds. The point marks the vicinity. The Story of Western Massachusetts, I, Longmeadow brooks.',riverBrooks);

  // Stony River was a Massachusetts plantation during these transactions.
  // Group it and Enfield with the existing Connecticut valley inventory by location.
  const highStreet = [[2828,4329],[2836,4299],[2844,4273],[2862,4273],[2890,4280],
    [2911,4281],[2921,4286],[2912,4317],[2893,4324],[2870,4334],[2854,4332]];
  add(ct,'1660','1670-10-22','Stony River • earlier conditional plantation',
    'claim',[2864,4336],
    'Massachusetts allowed a plantation seven miles square astride the Connecticut road. Sheldon considered the earlier undertaking void. This entry ends at the new grant, as the precise lapse is unknown. The point marks the Stony Brook vicinity. History of Suffield, introductory history and p. 46.',sheldon+'#page=10');
  add(ct,'1670-10-22','1671-03-31','Stoney Brooke • six-mile plantation committee',
    'claim',[2861,4311],
    'Both branches of the Massachusetts General Court approved settlement on October 12 Old Style after the deputies opposed the May petition. Pynchon, Holyoke, Cooper, Colton, Cooley and Thomas were to lay out the equivalent of six miles square. The point locates the later town plot. Sheldon, History of Suffield, pp. 47–49.',stonyRiver);
  add(ct,'1671-03-31',null,'Suffield • Stony River plantation return toward Windsor',
    'deed-extent',suffieldClaim,
    'On March 21 Old Style the committee described a northern line of four and a half miles toward Rising Notch, six miles along the Connecticut and seven and a half miles west below King’s Island. The drawing ties the north to the later check at the notch and the south to the falls reach. The western closure is schematic. Windsor and Simsbury disputed the south and southwest. Wright, Indian Deeds, pp. 100–101, and Sheldon, boundaries.',wright(101));
  add(ct,'1671-05-26','1675','Suffield • High Street and Feather Street divisions',
    'english',highStreet,
    'On May 16 Old Style the committee laid out paired ranges from Muddy Brook across High Street and toward Feather Street. The lots facing each other at the rear extended about 240 rods apiece. Commons lay toward the Connecticut. This is an approximate town plot north of Stony Brook, without individual lots. Sheldon, Suffield committee record for that day.',stonyRiver);
  add(ct,'1673-03-29',null,'Stony River • Pynchon’s plantation account',
    'claim',[2855,4322],
    'Pynchon charged the plantation £40 for purchases at the March 19, 1672/73 Old Style meeting. His later conveyance names Pampunckshat on the Springfield side. The point locates the district. This account does not date the individual Indigenous transactions. Wright, pp. 99–101.',wright(101));
  add(ct,'1674',null,'Suffield • Massachusetts line below the Great Island',
    'claim',[2910,4397],
    'The Massachusetts act placed the line about half a mile below the island. The 1672 proposal had used forty rods. Windsor claimed as far as Stony River. The point marks the disputed reach. The southwestern division with Simsbury was unresolved through 1700. Sheldon, History of Suffield, colonial boundaries.',sheldon+'#page=14');
  add(ct,'1675','1677','Suffield • grants suspended and town plot abandoned',
    'contested',highStreet,
    'The settlement broke up during King Philip’s War. The sawmill was destroyed. The year of departure is known, but the precise date was not recorded. Kent Memorial Library reports activity in 1676. The return of most grantees follows the committee history in spring 1677. Sheldon, pp. 14–15.',sheldon+'#page=17');
  add(ct,'1677','1682-03-19','Suffield • settlers return to the Stony Brook ranges',
    'english',highStreet,
    'The committee allowed forty days to declare an intention to return and eighteen months to settle. Most returned in spring 1677. The High Street range gained narrow lots for people moving from the Northampton Road. The earlier district is retained without reconstructing each subdivision. Sheldon, p. 15 and committee account.',stonyRiver);
  add(ct,'1681-10-22','1682-03-19','Suffield • court authorizes local elections',
    'claim',[2861,4311],
    'The Massachusetts General Court authorized the organizing meeting on October 12 Old Style. The committee had previously managed grants and public business. The point locates High Street. Suffield bicentennial proceedings, account of the first general town meeting.',
    'https://tile.loc.gov/storage-services/public/gdcmassbookdig/celebrationofbic00suff/celebrationofbic00suff.pdf#page=27');
  add(ct,'1682-03-19',null,'Suffield • town government east of the mountain',
    'english',suffieldEast,
    'Local voters organized town government on March 9, 1681/82 Old Style. The outline runs from the Springfield side toward Rising Notch, then along the approximate ridge to the falls district. The western extension beyond the ridge and disputed Simsbury corner are omitted. The south line with Windsor remained contested. Suffield bicentennial proceedings, and Sheldon, History of Suffield, boundaries.',
    'https://tile.loc.gov/storage-services/public/gdcmassbookdig/celebrationofbic00suff/celebrationofbic00suff.pdf#page=27');
  add(ct,'1685-05-10',null,'Suffield • Pynchon transfers interests to the proprietors',
    'claim',[2858,4309],
    'On April 30 Old Style John Pynchon conveyed his purchases to the inhabitants according to their grants. His recitals name the northern tract, Pipe Stave Swamp and territory below Stony Brook. The instrument was acknowledged September 29 and entered October 19 Old Style. The point marks the plantation. Suffield Records, p. 260, transcribed by Wright, pp. 99–101.',wright(99));

  const mainStreetLots = [[2966,4281],[2974,4280],[2981,4285],[2989,4286],[2995,4308],
    [2995,4339],[2976,4341],[2970,4357],[2965,4376],[2950,4373],[2960,4356],[2967,4337],
    [2969,4312],[2971,4301]];
  add(ct,'1674','1675','Freshwater • Pynchon’s mill at Asnuntuck',
    'claim',[2967,4281],
    'A Springfield committee oversaw allotments near Freshwater Brook. John Pynchon’s sawmill was destroyed in 1675. The point locates the brook mouth district only. Enfield Historical Society, The Settling of Enfield.',enfield);
  add(ct,'1680-03-26',null,'Freshwater • Tawtaps’s deed from Asnuntuck to Poggotossuc',
    'deed-extent',[...enfieldFalls.slice(5,15),[3214,4390],[3245,4282]],
    'On March 16, 1679/80 Old Style Tawtaps (Notattuck) conveyed land for £25 to Pynchon for Thomas Stebbings, Jonathan Burt, Benjamin Parsons, John Pease, William Downten and Thomas Gold. He reserved hunting on common land and shared fishing. The deed runs three or four miles downriver to Saltonstall Brook, then eight miles east to the mountains. The outlets and mountain side are approximate. Entered April 1, 1681 Old Style. Wright, pp. 94–96, A–B fol. 39.',wright(94));
  add(ct,'1680','1683-05-26','Freshwater • Enfield Street planting district',
    'english',mainStreetLots,
    'John Pease Jr. laid out the settlement in 1680. The historical society’s 1680–1700 plat locates grants on both sides of the street south of Freshwater Brook. This shows the approximate central corridor, without applying the later individual lot divisions to 1680. Pynchon’s island and the southern farms are excluded. Enfield Historical Society, town plat and settlement history.',enfield);
  add(ct,'1683-05-26','1692','Enfield • Freshwater plantation under the Springfield committee',
    'english',enfieldDistrict,
    'Massachusetts established Enfield on May 16 Old Style. The grant measured six miles along the river from Long Meadow Brook and ten east. The 1685 joint return supplies the forty-rod step. The south is fitted to the falls reach above Windsor and the eastern edge is estimated. Proprietary rights, including the earlier hunting and fishing reservation, remained separate. Enfield Historical Society and The Story of Western Massachusetts I, Longmeadow brooks.',enfield);
  add(ct,'1684-10',null,'Asnuntuck • Isaac Meacham’s fulling-mill privilege',
    'claim',[2965,4284],
    'Pynchon authorized a fulling mill near the mouth of Freshwater Brook in October. Meacham was to finish twenty-five yards of cloth annually as part of the consideration. The point locates the reach. Springfield, 1636–1886, p. 196.',springfieldHistory);
  add(ct,'1688','1692','Enfield • town meeting during the Andros government',
    'claim',[2981,4320],
    'Andros refused to ratify the 1684 delegation of selectmen’s powers to Pease, Meacham and Morgan. The inhabitants held a town meeting in 1688. The provisional committee resumed after Andros fell. The date of that local transition is uncertain. The point marks the village. Springfield, 1636–1886, pp. 195–196.',springfieldHistory);
  add(ct,'1692',null,'Enfield • committee delivers the town records',
    'english',enfieldDistrict,
    'The two surviving committee members, John Pynchon and Jonathan Burt, delivered the books to the town. The approximate 1683 river and mountain district continues. Massachusetts and Connecticut disputed the colonial line. The boundary shown is a local jurisdiction, without settling that dispute. Springfield, 1636–1886, p. 196.',springfieldHistory);

  // The proprietor table identifies the house-lot range, not all land making
  // up an individual's acreage. Never turn an acreage total into a lot shape.
  const suffieldRanges = {
    High: [[2861,4311],'High Street'],
    Northampton: [[2824,4312],'Northampton Road'],
    both: [[2844,4309],'High Street and Northampton Road'],
    Feather: [[2912,4304],'Feather Street'],
    ferry: [[2937,4299],'the ferry'],
    north: [[2933,4271],'north of the ferry'],
    south: [[2860,4354],'south of Stony Brook'],
    upper: [[2859,4270],'above High Street'],
    Springfield: [[2872,4244],'Springfield Road'],
    extra: [[2861,4311],'High Street, additional house lot'],
    unknown: [null,'No house-lot range is identified.'],
    absent: [null,'The register reports no settlement under this grant.'],
    committee: [null,'The grant recognizes committee service. No house-lot range is specified.'],
    addition: [null,'This is an additional grant. Its location is unresolved.'],
  };
  const barberAccount = 'https://static1.squarespace.com/static/63eab25391837435ee662a06/t/65578c6cf36b202f82bde3a6/1700236397365/2008_07.pdf#page=1';
  const suffieldNotes = {
    'Thomas Barber': 'The Suffield Historical Society dates the adjacent Barber grants to 1674. Sheldon prints 1684 for Thomas.',
    'John Barber Jr.': 'His and Thomas’s lots were adjacent north of the road to the bridge.',
    'Joseph and Benjamin Barber': 'The twins shared this award. Their father Thomas was responsible for charges until they came of age.',
    'John Younglove': 'Thirty acres were on High Street and the inhabitants voted a house for the minister on November 17 Old Style. See also p. 29.',
  };
  for (const [year, owner, acres, range, page] of [
    ['1670','Samuel Harmon',50,'Northampton',26],
    ['1670','Joseph Harmon',50,'both',26],
    ['1670','Nathaniel Harmon',40,'both',26],
    ['1670','Zerubbabel Filer',60,'High',26],
    ['1670','Robert Old',50,'both',26],
    ['1671','Jonathan Winchell',60,'High',26],
    ['1671','David Winchell',60,'High',26],
    ['1671','George Jeffries',50,'High',26],
    ['1672','Robert Watson',50,'south',26],
    ['1671','John Watson',50,'south',26],
    ['1672','John Millington',40,'High',26],
    ['1672','Steven Taylor',60,'unknown',26],
    ['1672','John Taylor',50,'High',26],
    ['1672','Nathaniel Cook',40,'High',26],
    ['1673','Timothy Hale',60,'High',26],
    ['1674','Joshua Wells',50,'absent',26],
    ['1674','John Filley',40,'High',26],
    ['1674','Hugh Roe',60,'High',26],
    ['1674','Thomas Spencer',60,'High',26],
    ['1674','Judah Trumble',50,'Feather',26],
    ['1674','Joseph Trumble',50,'Feather',26],
    ['1674','Edward Smith',50,'Feather',26],
    ['1674','Anthony Austin',50,'Feather',26],
    ['1674','Timothy Palmer',60,'Feather',26],
    ['1674','Walter Holliday',40,'Feather',26],
    ['1674','Samuel Roe',50,'High',26],
    ['1674','John Burbank',50,'Feather',26],
    ['1674','John Barber Jr.',50,'Feather',26],
    ['1674','Thomas Barber',50,'Feather',26],
    ['1674','George Norton',60,'High',26],
    ['1674','Thomas Remington',60,'Feather',26],
    ['1674','Launcelot Granger',60,'High',26],
    ['1674','Thomas Granger',40,'High',26],
    ['1674','George Granger',40,'High',26],
    ['1674','John Hodge',60,'High',26],
    ['1676','Samuel Kent, Sr.',60,'High',26],
    ['1676','Thomas Parsons',50,'Feather',26],
    ['1676','James Barker',50,'Feather',26],
    ['1676','Benjamin Dibble',40,'High',26],
    ['1676','Thomas Remington, Jr.',50,'High',26],
    ['1677','Isaac Cakebread',50,'ferry',26],
    ['1677','Timothy Eastman',50,'Feather',26],
    ['1677','Joseph Eastman',50,'ferry',26],
    ['1677','John Lawton',60,'High',26],
    ['1677','Thomas Copley',60,'High',26],
    ['1677','Thomas Taylor',50,'High',27],
    ['1678','Thomas Huxley',60,'High',27],
    ['1678','Edd Burlison',40,'High',27],
    ['1678','Peter Roe',40,'High',27],
    ['1678','John Severance',50,'High',27],
    ['1678','John Pengilley',60,'north',27],
    ['1678','Edward Allyn, Sr.',60,'north',27],
    ['1678','Ewd Allyn, Jr.',40,'north',27],
    ['1678','John Allyn',40,'north',27],
    ['1678','William Allyn',40,'north',27],
    ['1678','John Scott',60,'upper',27],
    ['1678','James King',60,'High',27],
    ['1678','Samuel Bush',60,'High',27],
    ['1679','Joseph Segar',40,'High',27],
    ['1679','John Remington',40,'High',27],
    ['1679','Jonathan Remington',40,'Feather',27],
    ['1679','Richard Austin',40,'south',27],
    ['1679','Anthony Austin Jr.',40,'south',27],
    ['1679','Samuel Kent, Jr.',40,'High',27],
    ['1679','Thomas Hanchett',60,'High',27],
    ['1679','Thomas Hanchett Jr.',40,'unknown',27],
    ['1679','John Hanchett',40,'High',27],
    ['1679','David Free',40,'upper',27],
    ['1679','Obadiah Miller',50,'upper',27],
    ['1679','Daniel Canada',50,'north',27],
    ['1679','Simon Gowin',60,'north',27],
    ['1679','John Younglove',80,'High',27],
    ['1679','William Pritchard',50,'Feather',27],
    ['1679','Michael Towsley',50,'High',27],
    ['1679','John Rising',40,'High',27],
    ['1680','Edmund Marshall',80,'south',27],
    ['1680','Richard Wooley',60,'south',27],
    ['1680','John Higgins',50,'south',27],
    ['1680','James Barlow',50,'High',27],
    ['1680','James Taylor',50,'Springfield',27],
    ['1680','Luke Hitchcock',50,'Springfield',27],
    ['1680','John Barber Sr.',60,'Springfield',27],
    ['1680','Samuel Taylor',50,'Springfield',27],
    ['1680','Jonathan Taylor',50,'Springfield',27],
    ['1680','Thomas Cooper',50,'Springfield',27],
    ['1680','Victory Sikes',50,'Springfield',27],
    ['1680','William Brooks',50,'Springfield',27],
    ['1680','Ebenezer Brooks',40,'Springfield',27],
    ['1680','Nathaniel Cheney',60,'absent',27],
    ['1680','Gregory Gibbs',40,'High',27],
    ['1680','Samuel Lane',40,'High',27],
    ['1681','John Mighel',60,'absent',27],
    ['1681','John Mighel, Jr.',40,'south',28],
    ['1681','Thomas Mighel',40,'south',28],
    ['1681','Thomas Stevens',50,'south',28],
    ['1681','John Ingersoll',50,'absent',28],
    ['1681','John Ingersoll, Jr.',50,'absent',28],
    ['1682','James Smith',50,'absent',28],
    ['1682','Joseph Pynchon',80,'unknown',28],
    ['1682','John Pynchon',80,'committee',28],
    ['1682','Benjamin Cooley',50,'committee',28],
    ['1682','George Colton',50,'committee',28],
    ['1682','Rowland Thomas',50,'committee',28],
    ['1682','William Trowbridge',50,'unknown',28],
    ['1682','Thomas Trowbridge',40,'absent',28],
    ['1682','Lieut. Cooper',35,'committee',28],
    ['1682','Holyoke',35,'committee',28],
    ['1682','Timothy Palmer',10,'addition',28],
    ['1682','Joseph Trumble',10,'addition',28],
    ['1682','Judah Trumble',10,'addition',28],
    ['1682','Samuel Kent Sr.',6,'addition',28],
    ['1682','Timothy Hale',2,'extra',28],
    ['1682','Joseph Leonard',40,'unknown',28],
    ['1682','Joseph and Benjamin Barber',40,'unknown',28],
    ['1682','Samuel Filer',40,'unknown',28],
  ]) {
    const [point, location] = suffieldRanges[range];
    const extent = point ? 'House-lot vicinity at ' + location + '. The total could include separate pieces elsewhere.' : location;
    add(ct, year, null, 'Suffield • ' + owner + ' • ' + acres + ' acres',
      'claim', point,
      [extent, suffieldNotes[owner], 'Sheldon, History of Suffield, proprietor table, p. ' + page + '. Year of grant as reported, separate from residence.'].filter(Boolean).join(' '),
      owner.includes('Barber') ? barberAccount : sheldon + '#page=' + (page + 3),
      {authority: 'Suffield plantation committee', grantee: owner, acreage: acres});
  }
  add(ct,'1679',null,'Suffield • James Rising’s High Street grant',
    'claim',[2861,4323],
    'The Suffield Historical Society dates a forty-acre grant to eleven years after Rising’s 1668 admission at Windsor. Sheldon, p. 26, gives fifty acres without a date. The point locates High Street near the brook. The acreage difference remains open.',
    'https://static1.squarespace.com/static/63eab25391837435ee662a06/t/65578c296ceeb94dffd28e41/1700236330073/2009_09.pdf#page=1');
  for (const [year, name, point, description] of [
    ['1670','General Court reserve',[2863,4339],'One hundred acres for public use west of upper South or Christian Street. The committee did not lay out home lots on this street.'],
    ['1670','meetinghouse and training ground',[2861,4311],'Twenty acres were set aside on High Street for the meetinghouse and training ground.'],
    ['1670','Pynchon sawmill privilege',[2932,4338],'Sixty acres lay on both sides of Stony Brook at its mouth, conditional on a sawmill.'],
    ['1670','Pynchon gristmill grant',[2875,4316],'Sixty acres on the east side of High Street north of Mill Lane ran three quarters of a mile back. This grant contributed toward building the gristmill.'],
    ['1670','Pynchon’s petitioner allotment',[2906,4305],'Eighty acres west of Feather Street. A dwelling was built in 1675.'],
    ['1682','ministry house lot',[2866,4311],'Twenty acres on High Street. The county history dates the original setting aside to 1671.'],
    ['1682','ministry land',[2866,4311],'Sixty acres on High Street, distinct from the twenty-acre allotment. The county history gives 1671 for the earlier reservation.'],
    ['1682','inalienable school lot',[2866,4311],'Forty acres on High Street were to support the school. The county history dates the initial layout to 1681.'],
  ]) {
    add(ct,year,null,'Suffield • ' + name,'claim',point,
      description + ' District locator only. Dates follow Sheldon, History of Suffield, pp. 28–29, including Special Grants.',
      sheldon + '#page=31');
  }

  const judd = page => 'https://archive.org/details/historyofhadleyi00judd/page/' + page + '/mode/2up';
  // Common shoreline from the northern brook through the Hadley bends.
  const hadleyBank = [[2997,3190],[2997,3212],[3004,3248],[3004,3260],[3013,3284],[3017,3296],
    [3015,3308],[2991,3320],[2995,3332],[2986,3356],[2984,3368],[2990,3380],[2992,3404],
    [2992,3416],[2980,3425],[2942,3426],[2916,3423],[2906,3431],[2912,3440],[2929,3452],
    [2942,3464],[2958,3470],[2987,3476],[2989,3488],[2977,3512],[2970,3524],[2961,3536],
    [2948,3550],[2920,3547],[2906,3553],[2903,3560],[2915,3571],[2943,3567],[2957,3575],
    [2970,3596],[2973,3608],[2971,3620],[2963,3632],[2951,3644]];
  const southHadleyBank = [[2951,3644],[2940,3656],[2933,3668],[2927,3682],[2924,3694],
    [2926,3706],[2940,3718],[2946,3730],[2959,3742],...fallsToLongmeadow.slice(0,4)];
  const southernAddition = [...southHadleyBank,[3147,3790],[3120,3644]];
  add(bay,'1659-10-10','1663-10-31','Hadley • committee’s proposed two-bank limits',
    'claim',[2956,3443],
    'Judd, History of Hadley, pp. 13–14. The committee proposed nine miles east from the river between the falls and Nepasoneage and two miles west between Mill River and Sugarloaf. The magistrates did not concur. Meetinghouse vicinity only.',judd(13));
  add(bay,'1662-07-19','1683-04-08','Peta • Hockanum security recorded',
    'claim',[2965,3494],
    'Wright, Indian Deeds, pp. 48–49. Recording date, 9 July O.S. Weackwockwen, his wife and Squomp mortgaged meadow and adjoining upland to Joseph Parsons for 80 beaver skins. Wright and Judd p. 110 differ on the May execution day. The stakes are lost. The later town release ends this display.',wright(48));
  add(bay,'1662-08-18',null,'Petowamuchu and Suchow • southern Hadley deed',
    'deed-extent',[...hadleyBank.slice(22),[3311,3644],[3347,3476]],
    'Judd pp. 109–110. Wequagon, Awonunks and Squomp to John Pynchon for Hadley, Fort River (Towunuckset) to Stony Brook (Chusick or Cowase), about ten miles east toward three ponds. Depth shown schematically. The 50–60 acre Hockanum mortgage is excepted but cannot be outlined. Hunting, fishing, camping and wood use continue.',judd(109));
  add(bay,'1663-10-31','1673-05-17','Hadley • General Court east-bank township',
    'english',[...hadleyBank,[3161,3644],[3161,3190]],
    'Judd p. 185 and Historical Data Relating to Counties, Cities and Towns, Hadley, date the bounds to October 1663. Reconstructed from the bill recited in Massachusetts Bay IV.2 pp. 96–97, five miles up and down from the meetinghouse, four miles east of the outer bend. The concluding order explicitly confirms Denison. Approximate jurisdiction between the old brooks, subject to continuing Indigenous uses.',judd(185));
  add(bay,'1663-11-07',null,'Hadley • Pynchon assigns the east-bank purchase',
    'claim',[3028,3326],
    'Judd pp. 106–107. John Pynchon, acting as agent, assigns the Nolwotogg purchase to the inhabitants of Hadley. The earlier deed and reserved cornfield remain distinct. Locality inside the tract.',judd(107));
  add(bay,'1663-11-07',null,'Hadley • Pynchon assigns the west-bank purchase',
    'claim',[2949,3280],
    'Judd pp. 107–108. Pynchon assigns Umpanchala’s 1660 conveyance to Hadley’s inhabitants. Approximate west-bank locator. Planting grounds were subject to separate terms.',judd(108));
  add(bay,'1672-02-16',null,'Hadley • assignment of the southern purchase',
    'claim',[3075,3551],
    'Wright, Indian Deeds, assignment following the 1662 Suchow deed. John Pynchon transfers the writing to Hadley’s inhabitants and successors. Reading 6 February 1671 as Old Style, entered 16 December 1678. Locality only, no extension.',wright(53));
  add(bay,'1673-05-17',null,'Hadley • eastern bounds measured from the meetinghouse',
    'english',[...hadleyBank,[3172,3644],[3172,3190]],
    'Judd pp. 185–187, court order of 7 May O.S. Massachusetts confirms five miles each way along the river and measures six miles east from the West Street meetinghouse. Approximate back line, retaining the old brook limits. Later measurement and the Sunderland dispute caution against a precise north line.',judd(185));
  add(bay,'1683-04-08',null,'Hockanum • Parsons quitclaim to Hadley',
    'claim',[2965,3494],
    'Judd p. 110. Joseph Parsons released the Peta exception to Hadley’s inhabitants after an earlier payment. Estimated 60–70 acres at release. The neck is identifiable but the stakes are lost.',judd(110));
  add(bay,'1683-05-26','1685-04-27','Hadley • southern four-mile grant',
    'deed-extent',southernAddition,
    'Judd p. 186. Massachusetts granted Hadley four miles square (10,240 acres), larger than the petition. John Pynchon retained 500 acres in the township. Approximate footprint from Chandler’s later 1715 survey below Stony Brook to Springfield. The land was still undivided.',judd(186));
  add(bay,'1683-05-26',null,'Hadley • Pynchon’s 500 acres retained',
    'claim',[2984,3772],
    'Judd p. 186. The order reserves part of Major John Pynchon’s earlier grant within Hadley. Chandler in 1715 located it beside the Great Falls on the Springfield line, 460 rods north edge, 240 east and 180 south. Southwest locality only, as the individual courses postdate this map.',judd(186));
  add(bay,'1685-04-27',null,'Hadley • jurisdiction south to the Springfield line',
    'english',southernAddition,
    'Burt, First Century of Springfield II, pp. 181–182, joint boundary return. Hadley and Springfield marked the division below Buttery Brook. Approximate link to the 1683 grant below Stony Brook using Chandler’s later 1,500 and 1,420 rod ends (Judd p. 186). Town jurisdiction only. Pynchon’s 500 acres remained within Hadley, with no inference of general settlement.',springfieldBook(181));

  const trumbull = page => 'https://archive.org/details/historyofnortham00trum/page/' + page + '/mode/2up';
  const temple = page => 'https://whatelyhistorical.org/wp-content/uploads/2019/05/Temple_history.pdf#page=' + (page + 7);
  const lineReview = 'https://archive.org/details/actsresolvespass2025mass/page/32/mode/2up';
  const capawonk = [2967,3399];
  add(bay,'1653-05-28','1654-05-19','Nonotuck • two-plantation order',
    'claim',[2921,3475],
    'Massachusetts General Court IV.1 p. 136, in Trumbull I p. 7. Pynchon, Holyoke and Chapin to divide Nonotuck and allow petitioners one plantation. Each settler limited to 100 acres including at most 20 of meadow until twenty inhabitants settled. Northampton locality.',trumbull(7));
  add(bay,'1654-05-19','1685-06-06','Northampton • commissioners’ west-bank layout',
    'deed-extent',[[2986,3356],...hadleyBank.slice(9),...southHadleyBank.slice(1,10),[2654,3754],[2662,3356]],
    'Trumbull I pp. 8, 384–385. The Massachusetts committee gave the planters a description from upper Capawonke to the Great Falls, nine miles west, conditional on respecting Indigenous rights. The November return omitted the depth and was ambiguous on the meadow. Approximate original claim only. Later meadow transfers and the 1663 town line qualify it.',trumbull(8));
  add(bay,'1657-07-30','1658-10-08','Pewongenuch • Lampancho’s meadow conveyance',
    'claim',capawonk,
    'Lampancho (Umpanchela) to Northampton, meadow and trees at Capawonke south of the brook. John Webb paid the 30-shilling balance. The total was contested. Wright pp. 31–32 and Trumbull I pp. 55–56. Meadow vicinity only.',wright(31));
  add(bay,'1658-10-08','1663-02-01','Capawonke • Umpanchela’s court release',
    'claim',capawonk,
    'Wright pp. 31–32. After Umpanchela challenged payment, Northampton added 14 shillings to 36. Release covers the meadow and woods south of the brook separating Wequittayaug. Same vicinity, no additional acreage.',wright(31));
  add(bay,'1659-03-21','1663-02-01','Capawonk • agreement with the Hartford purchasers',
    'claim',capawonk,
    'Judd pp. 105–106. Fitch, Webb and Parsons for Northampton agreed with Westwood, Smith and Warner for the new plantation on £30 in wheat and peas. Reading Judd’s March year as modern, consistent with delivery by June 1659. First instrument in the Springfield deed book. Meadow only.',judd(105));
  add(bay,'1662-01-27',null,'Wequetayyag • Umpanchala’s five acres',
    'indigenous',[2971,3308],
    'Wright p. 44, fol. 12. With Etoomp’s consent Umpanchala conveys the reserved land to Bacon, Lewis, Werner and Smith for Hadley, retaining five acres which the purchasers must break and fence. Indian Hollow vicinity only. Judd p. 108 mentions a later sale without a firm date.',wright(44));
  add(bay,'1663-02-01',null,'Capawonk • Northampton deed to Hadley',
    'claim',capawonk,
    'Judd p. 106. Northampton agents to Hadley agents, meadow between the rivulet, Connecticut River and upland bank. January 22, 1662/63 on the town-line evidence. Point because the historic upland edge is unresolved.',judd(106));
  add(bay,'1663-02-01',null,'Nampause • Northampton and Hadley division',
    'claim',[2950,3420],
    'Province Laws 1720–21, pp. 32–33, review of the agreement of 22 January 1662/63. From Nampause southwest corner north 60 rods, east 18, north one mile and 100 poles, west nine miles. Approximate start near Halfway Brook. The later review upheld the three turns against a competing straight line.',lineReview);
  add(bay,'1670-01-01',null,'Hadley and Hatfield • western meadow agreement',
    'claim',[2977,3360],
    'Judd pp. 82–83, 22 December 1669 O.S. East and west committees use the Widow Fellows road, fence, Mill River and lots to allocate land and charges. Hadley kept fenced lands subject to exceptions including another 124 acres for west-side inhabitants, and access for fencing and barn timber. Fence vicinity only.',judd(82));

  // Register the documented offsets once, then reverse the shared dividing line.
  const nampause = [[2950,3420],[2950,3413],[2952,3413],[2952,3366]];
  const hatfieldNorth = [[3006,3150],[3001,3157],[2999,3168],[2998,3179]];
  const hatfieldBank = [...hatfieldNorth,...hadleyBank.slice(0,15)];
  add(bay,'1670-06-10',null,'Hatfield • six-mile township west of the river',
    'english',[...hatfieldBank,...nampause,[2790,3366],[2790,3150]],
    'Judd pp. 82–84, Massachusetts grant of 31 May O.S. Six miles up and six miles west from Northampton’s north bounds, except prior grants and Hadley’s retained meadows. The highway and fences are generalized to the English town division. Temple p. 56 reports a 1¾-mile conflict with the Dedham tract, later compensated farther north. This is jurisdiction, not exclusive possession.',judd(83));
  add(bay,'1672-10-29',null,'Weekwannuck • northern Hatfield purchase',
    'deed-extent',[[2997,3190],...hatfieldNorth.slice().reverse(),[3015,3135],[3022,3110],[2806,3110],[2781,3190]],
    'Wright pp. 76–77. Sarah, widow of Quanquan, Pocunohouse, Mattabauge, Majessett and Momecouse to Hatfield for 50 fathoms. From the Umpanchala purchase to Sugarloaf Brook at the Pocumtuck path, six miles west. Approximate gross reach. Bradstreet, Denison and Benjamin Waite parcels excepted, with the Waite parcel unlocated.',wright(76));
  add(bay,'1695-12-06',null,'Hatfield • Three Miles Addition',
    'deed-extent',[[2790,3150],[2790,3366],[2682,3366],[2682,3150]],
    'General Court, 26 November O.S., confirmed in Province Laws 1720–21 pp. 32–33. Western extension toward later Williamsburg. Approximate projection from the old back line along Northampton’s northern course. Temple, History of Whately, notes that division waited until 1740.',lineReview);
  add(bay,'1685-06-06','1685-11-21','Northampton • nine-mile depth restored',
    'claim',[2763,3542],
    'Massachusetts General Court, 27 May O.S., Trumbull I pp. 384–385 and 448. The amended record supplies the missing nine miles west. Interior locator pending the autumn check and offset on the Springfield line.',trumbull(448));
  add(bay,'1685-11-21',null,'Northampton • west-bank township after the falls survey',
    'english',[[2628,3366],...nampause.slice().reverse(),[2942,3426],...hadleyBank.slice(16),
      ...southHadleyBank.slice(1,10),[2870,3754],[2870,3772],[2675,3772],[2674,3749],[2654,3749]],
    'Trumbull I pp. 384–385, 448–452 and Burt II pp. 182–186. Nine miles west, using the walked Nampause offsets, river, and Springfield’s three-mile run and half-mile step. Approximate back edge with the unresolved Westfield corner left out. Town administration includes undivided commons and the north line later disputed by Hatfield.',springfieldBook(184));
  add(bay,'1688',null,'Northampton • Joseph Hawley at Wilton’s Meadow',
    'claim',[2834,3640],
    'Trumbull I p. 385. Northampton rewarded Joseph Hawley’s work on the boundary with 40 acres on the south side of Manhan River in Lieutenant Wilton’s Meadow. Year inferred from three years after 1685. Meadow district only.',trumbull(385));

  // Replacement farms. The first votes allowed selection, not occupation.
  const colony42 = page => 'https://archive.org/details/recordsofgoverno42mass/page/' + page + '/mode/2up';
  for (const [grantee, acres, change] of [
    ['Simon Bradstreet',700,'Earlier award, now placeable east of the Connecticut.'],
    ['Daniel Denison',500,'To be taken near Bradstreet.'],
    ['Samuel Symonds',300,'To be taken near Bradstreet.']
  ]) {
    add(bay,'1657-05','1659-06-06','Nonotuck • '+grantee+' selection',
      'claim',null,'Judd p. 18. Massachusetts General Court, May session. '+grantee+', '+acres+' acres near Northampton. '+change+' Superseded by relocation for Hadley. No selection lines established.',judd(18));
  }
  add(bay,'1658-06-05','1659-06-06','Nonotuck • Humphrey Atherton selection',
    'claim',null,'Judd p. 18. General Court grant of 500 acres at Nonotuck above Springfield. Location unselected. Subsequently moved to Woronoco.',judd(18));
  add(bay,'1659-06-06',null,'Norwottuck • four magistrates asked to move their selections',
    'claim',[2957,3449],
    'Judd pp. 18–19. Massachusetts requested Bradstreet, Symonds, Denison and Atherton to make way for the plantation and offered extra acreage for poorer land. Hadley vicinity, no transfer of Indigenous title.',judd(19));
  add(bay,'1659-11',null,'Waranoke • Atherton replacement grant',
    'claim',[2585,3864],
    'Judd p. 19. Massachusetts added 200 acres to Humphrey Atherton’s 500. He took 700 at Waranoke (Woronoco). Westfield vicinity, no corners identified.',judd(19));
  for (const [grantee, acres, extra, note] of [
    ['Simon Bradstreet',1000,300,'First choice. He selected 500 acres at the Higher Meadow.'],
    ['Daniel Denison',800,300,'He subsequently selected 500 acres on the river.'],
    ['Samuel Symonds',400,100,'Judd says he took his land elsewhere.']
  ]) {
    add(bay,'1660-06-10',null,'Nonotuck • '+grantee+' replacement allowance',
      'claim',null,'Judd p. 19. Massachusetts increased '+grantee+'’s allowance by '+extra+' to '+acres+' acres. Selection west of the river at least six miles from Northampton meetinghouse or elsewhere on unappropriated land. '+note+' No fixed allotment in this order.',judd(19));
  }
  add(bay,'1662-10','1664-05-28','Hatfield • Bradstreet’s Higher Meadow',
    'claim',[2980,3287],
    'Judd pp. 19–22. October court session approved Simon Bradstreet’s 500-acre North or Great Meadow selection between the Connecticut, brook and long ponds inside the six-mile limit. Hadley contested it. Meadow vicinity only. The replacement vote begins the exchange, paid over 1664–65.',judd(19));
  add(bay,'1663-10-31',null,'Whately • Denison’s 500 acres',
    'deed-extent',[[3004,3260],[3004,3248],[2999,3224],[2971,3218],[2976,3254]],
    'Massachusetts Bay Records IV.2 pp. 96–97. Court confirms Daniel Denison’s farm, directs Holyoke and Wilton to lay it out. North by east a mile along the river from the six-mile station, square ends west by north. The missing swamp oak is estimated from Northampton, the river bends govern the waterfront and Temple p. 56 gives 250 rods inland.',colony42(96));
  add(bay,'1664-05-28',null,'Whately • Hadley’s thousand acres for the Bradstreet exchange',
    'deed-extent',[[2999,3224],[2997,3212],[2997,3190],[2999,3168],[2963,3161],[2963,3217]],
    'Massachusetts to Hadley next to Denison, conditional on settling the contested 500 acres. Simon Bradstreet took these 1,000 acres and £200 in exchange. Temple pp. 56–57 gives a mile and a half of river and a mile inland, Judd pp. 21–22 dates payment to 1664–65. Approximate, contingent on the lost Denison station.',temple(56));
  const mattampash = [[3021,3058],[3049,3048],[3049,3036],[3039,3024],[3034,3010],[3033,2994],
    [3037,2980],[3045,2960],[3051,2936],[3051,2916],[3048,2906],[3031,2893],[3015,2890],
    [3231,2890],[3237,3058]];
  add(bay,'1674-04-20',null,'Mattampash • Mattawompe’s deed above Mashalisk’s tract',
    'deed-extent',mattampash,
    'Wright pp. 86–87. Mattawompe (Nattawassawet) for himself, Wadanummin, Squiskheag and Sunkkmachue to Robert Boltwood, John Hubbard, Joseph Kellogg, Thomas Dickinson and company for 80 fathoms. Sawwatapskechuwas to Papacontuckquash opposite the Deerfield River, six miles east. Shared Saw Mill Brook tie and back line approximate.',wright(86));
  add(bay,'1674-04-27',null,'Mattampash • Squiskheag’s acknowledgment',
    'claim',[3055,2976],
    'Wright p. 87. Squiskheag acknowledges Mattawompe’s sale to Boltwood, Hubbard, Kellogg, Dickinson and company, receiving 30 fathoms in part payment. Locality on the east bank. Same transaction, no additional area.',wright(87));

  add(bay,'1672-10-21',null,'Hatfield • Sugarloaf Brook settlement',
    'english',[[3006,3150],[3015,3135],[3022,3110],[2950,3110],[2950,3150]],
    'Massachusetts Bay Records IV.2 pp. 540–541. Court accepts the Tilton, Clarke and Smith division after the 1¾-mile conflict with Pocumtuck. From the crossing between two oaks east to the Connecticut, then two miles west from the river. Only the returned riverward strip shown. Approximate brook crossing. Prior private farms stand.',colony42(541));
  add(bay,'1672-10-21',null,'Pocumtuck • Green River compensation',
    'deed-extent',[[2937,2907],[3009,2907],[3009,2880],[2937,2880]],
    'Massachusetts Bay Records IV.2 p. 541. To the Pocumtuck proprietors in compensation for the Hatfield adjustment, one mile each way from Green River mouth and three quarters north. Rectangular survey calls centered on the approximate confluence. Later river changes make the station uncertain.',colony42(541));
  add(bay,'1672-10-21',null,'Pocumtuck • balance to the Connecticut',
    'claim',[2990,2931],
    'Massachusetts Bay Records IV.2 p. 541, same return. Remainder for Pocumtuck proprietors from the end of their existing lands on the Deerfield River east to the Connecticut, then two miles south. The proprietary start is unidentified. Confluence district only.',colony42(541));
  const northfield = page => 'https://archive.org/details/historyoftownofn00temp/page/' + page + '/mode/2up';
  const colony5 = page => 'https://archive.org/details/recordsofgoverno05mass/page/' + page + '/mode/2up';
  const northfieldStreet = [3236,2604];
  add(bay,'1669-06-06','1672-10-21','Suckquakege • site reserved for a plantation',
    'claim',northfieldStreet,
    'Massachusetts Bay Records IV.2 pp. 436–437. Gookin, Prentice, Henchman and Beers sought to reserve Squakheag from individual grants. Court reserved land for town development. General locality only.',colony42(436));
  add(bay,'1669-06-06',null,'Pamaquesicke • plantation reservation',
    'claim',null,
    'Massachusetts Bay Records IV.2 pp. 436–437. Companion reservation for public town use at the head of Checkaby (Chicopee) River. No particular grants requested. The intended headwater site is uncertain.',colony42(436));
  add(bay,'1671','1686-06-03','Squakheag • Massemet and associates to Joseph Parsons',
    'deed-extent',[[3009,2573],[3441,2573],[3412,2650],[3196,2650],[3210,2606],[2994,2606]],
    'Temple and Sheldon pp. 51–53. Spring purchase by Joseph Parsons Sr. from Massemet, Panoot, Pammook, Nenepownam, Wompely and Nessacoscom. Reported 10,560 acres. Coassock to Quanatock east and Masapetot’s land west, six miles inland each side. Brook and Bennett’s Meadow ties approximate. Mortgage secured unpaid balance. Confirmation follows in 1686.',northfield(51));
  add(bay,'1672-05-25','1672-10-21','Squakeage • conditional village permission',
    'claim',northfieldStreet,
    'Massachusetts Bay Records IV.2 pp. 528–529. Northampton petitioners to provide 20 households within 18 months of grant, maintain preaching and reserve a 300-acre country farm. Purchased lands to fall to the colony if terms failed. Locality only.',colony42(528));
  // The visible artwork ends inside the grant. Broad and Ash-swamp brooks are off-map.
  const natanis = [3193,2630];
  const threeMeadows = [3195,2666];
  const northfieldWest = [[3192,2492],[3166,2634],natanis,[3200,2620],[3207,2610],[3214,2600],
    [3222,2590],[3227,2580],[3227,2570],[3221,2560],[3221,2540],[3213,2520],[3206,2500],[3204,2492]];
  const northfieldEast = [...northfieldWest.slice(2).reverse(),[3195,2640],[3197,2650],
    threeMeadows,[3325,2648],[3321,2492]];
  const fourMile = [3170,2756];
  const northfieldWood = [threeMeadows,[3198,2680],[3204,2692],[3204,2710],[3205,2720],
    [3199,2730],[3193,2740],fourMile,[3327,2738],[3325,2648]];
  const northfieldBounds = [[3192,2492],[3166,2634],natanis,...northfieldEast.slice(-5)];
  add(bay,'1672-10-21',null,'Squakehege • General Court grant and committee bounds',
    'deed-extent',northfieldBounds,
    'Temple and Sheldon pp. 2–3, 62–64. Massachusetts granted the Northampton subscribers and associates the area of six miles square with at most eight miles of river. Committee laid out ¾ mile west from Natanis and 3¾ east from Three Little Meadows. Approximate lower offsets and bearing. Cropped at the artwork edge before Broad and Ash-swamp brooks. No separate purchase south of Squenatock found.',northfield(63));
  add(bay,'1672-10-21',null,'Squakheag • country farm reservation',
    'claim',null,'Temple and Sheldon pp. 62–63. Court directs the plantation committee to locate 300 acres of upland and meadow near the town for Massachusetts. No specific station established.',northfield(63));
  for (const [from, until, phase] of [
    ['1673','1675-09-16','first settlement'],
    ['1685-04-18','1688-08-26','resettlement']
  ]) {
    const period = from === '1673'
      ? 'Great Meadow and Pauchaug divided, common pasturage regulated. Ends with the withdrawal of 6 September 1675 O.S.'
      : 'Committee ordered remeasurement on 8 April 1685 O.S. The August 1688 attack interrupts evidence of wider administration, although some families remained.';
    for (const [side,ring,limit] of [
      ['west',northfieldWest,'Natanis (Bennett’s Brook), then ¾ mile west.'],
      ['east',northfieldEast,'Three Little Meadows below Town Street, then 3¾ miles east.']
    ]) add(bay,from,until,'Squakheag • '+side+' bank during '+phase,
      'english',ring,'Temple and Sheldon pp. 2–3, 63–65, 97–101, 118–124. '+period+' '+limit+' Approximate plantation administration, including undivided land. River bends govern the shoreline. The northern cut is the artwork edge. No assumption of exclusive title or removal of Squakheag people.',northfield(from === '1673' ? 64 : 97));
  }
  add(bay,'1673-09-19',null,'Nallahamcomgon • Bennett’s Meadow purchase',
    'deed-extent',[[3210,2606],[3200,2620],natanis,[2977,2630],[2994,2606]],
    'Temple and Sheldon pp. 51–52. Asogoa, Mashepetot, Kisquando and Pampatekemo to Joseph Parsons Sr. and William Clarke for 200 fathoms. Natanas, roughly 3,000 acres, from Bennett’s Brook north to Massemet’s land and west six miles to hills. Approximate meadow and ridge ends.',northfield(51));
  add(bay,'1675-06-25',null,'Natanas • Clarke assigns the meadow purchase',
    'claim',[3183,2618],'Temple and Sheldon p. 52. William Clarke assigns the west-bank purchase to the inhabitants of Squakheag. Bennett’s Meadow vicinity, same land as in 1673.',northfield(52));
  add(bay,'1685-06-06',null,'Squakeage • Four Mile Brook addition',
    'deed-extent',northfieldWood,
    'Massachusetts Bay Records V p. 482, May session. William Clarke for the settlers sought woodland downriver to Little Stony or Four Mile Brook, about 2½ miles. Court allowed extension. Approximate reach using the later survey direction. Temple and Sheldon pp. 2–3, 98, 154–155 note missing purchase evidence south of Squenatock and the later area discrepancy.',colony5(482));
  add(bay,'1685-06-06','1688-08-26','Squakheag • eastern woodland under committee regulation',
    'english',northfieldWood,
    'Temple and Sheldon pp. 98–99. Committee timber rules applied to the commons of the renewed plantation. The court extended the town to Four Mile Brook in this session. Approximate jurisdiction, including the disputed southern reach, with no assumption of a deed or of farms throughout.',northfield(98));
  add(bay,'1685-06-06',null,'Millers River • conditional mining grant',
    'claim',[3168,2820],
    'Massachusetts Bay Records V p. 482. John Pynchon, William Avery and Hezekiah Usher, 1,000 acres east of the Connecticut within two miles of their hill near Millers River. Required settlement for the proposed use within twelve years. Confluence vicinity only. Compliance unknown.',colony5(482));
  add(bay,'1685-06-06',null,'Above Squakeag • Pynchon’s conditional plantation',
    'claim',null,'Massachusetts Bay Records V p. 486. John Pynchon and associates, eight miles square within the patent. Possession in one year, ten families in three and thirty in six, with minister. No precise site or compliance verified above the mapped reach.',colony5(486));
  add(bay,'1686-06-03',null,'Squakheag • additional payment and confirmation',
    'deed-extent',[[3009,2573],[3441,2573],[3412,2650],[2980,2650]],
    'Temple and Sheldon pp. 52–53. Mequenichon, Mannusquis, Masemet, Quankquelup, Couwah, Pompmohock and Colecoph to Micah Mudge, Cornelius Merry and John Lyman for Northfield. £12 further payment after the 1671 dispute. Six miles either way, Squenatock to the fort south of Cowas. Gross reading overlaps Bennett’s Meadow, not a new purchase of that meadow.',northfield(52));
  add(bay,'1687-08-23',null,'Nawelet’s country • Cowas to Wanascatok',
    'deed-extent',[[2988,2492],[3420,2492],[3441,2573],[3009,2573]],
    'Temple and Sheldon pp. 53–54. Nawelet, Gongequa, Aspiambemett, Haddarawanset and Meganichcha to William Clarke Sr. and John King Sr. for Northfield, £45 in goods. About 65,000 acres reported. From Mill Brook six miles either bank, cropped before Broad Brook. Approximate deed, wider than the township. Native use continued.',northfield(54));

  // Temple & Sheldon p. 104 is a diagram of lot order. Use its sequence to
  // place street frontages. Do not turn the printed rectangles into cadastral lines.
  function townStreet(side, row) {
    return [Math.round(3245 - 0.8 * row) + (side === 'east' ? 6 : 0), Math.round(2566 + 2.25 * row)];
  }
  for (const [holder, row, east = false] of [
    ['Thomas Webster',6],['Samuel Wright',7],['George Alexander',8],['John Alexander',9],
    ['Micah Mudge',10],['Joseph Dickinson',12],['John Hilyard',14],['Cornelius Merry',16],
    ['Robert Lyman',18],['William Janes',20],['Ralph Hutchinson',21],
    ['William Clarke',12,true],['William Miller',15,true]
  ]) {
    const side = east ? 'east' : 'west';
    add(bay,'1673',null,'Squakheag • first home lot of '+holder,
      'claim',townStreet(side,row),
      'Temple and Sheldon pp. 64–65. Committee allotment to '+holder+' on the '+side+' side of Town Street. Intended width 20 rods and area 7½ acres. Year of first settlement. Relative street position estimated from later lot order on p. 104. '+
      (holder === 'William Clarke' ? 'Clarke did not take possession.' : 'An allotment does not locate a dwelling. Most settlers clustered together.'),northfield(64));
  }
  add(bay,'1672',null,'Squakheag • first ministry reservation',
    'claim',northfieldStreet,'Temple and Sheldon pp. 63–64, committee rule 5. Home lot and meadow required for the minister in the first plantation. Street vicinity, no first-period position specified.',northfield(63));
  add(bay,'1671','1686-06-03','Squakheag • mortgage back to the sellers',
    'claim',northfieldStreet,'Temple and Sheldon pp. 51–53. The 1686 confirmation recalls security given for the unpaid part of the 1671 purchase from Massemet and associates. Locality of the underlying transaction. Display ends at the new deed, no separate discharge date established.',northfield(51));
  // Acres of interval land, excluding house lots. The allotments could be scattered
  // in many meadows, so anchor each share to the plantation, never to a single field.
  const intervalShares = [
    ['Ensign John Lyman',45,'Also promised 15 acres or equivalent.'],
    ['Joseph Parsons Sr.',90],['William Janes',60,'Samuel Janes took one right.'],
    ['George Alexander',60],['Samuel Wright’s heirs',60],['John Alexander',35],
    ['Robert Lyman',40],['William Miller',55],['Joseph Dickinson’s heirs',50,'Represented by Samuel Dickinson.'],
    ['Ralph Hutchinson',40],['Micah Mudge',30],['Cornelius Merry',30],['John Hilyard',30],
    ['Thomas Webster',35],['William Clarke',40],['Samuel Davis',30],['Nathaniel Alexander',40],
    ['John Clary Jr.',50,'Includes 20 acres conditional on building the gristmill.'],
    ['Samuel Boltwood',30,'First choice forfeited and regranted to John Holmes.'],
    ['John Taylor',30,'Forfeited and regranted to Samuel Boltwood.'],
    ['John Woodward',35],['Benjamin Palmer',30],['Richard Francis',36,'His house lot went to John Clary Jr. in 1686.'],
    ['Isaac Warner',30],['Richard Lyman',35,'First allotment passed to Jacob Root.'],
    ['Joseph Pumery',36,'Later reassigned to Joseph Warriner.'],
    ['Eleazar Warner',20,'Forfeited and regranted to William Weeks.'],
    ['John Hutchinson',25],['Thomas Hunt',20,'Forfeited and regranted to John Lyman, son of Robert.'],
    ['Daniel Warner',20],['William Gurley',25,'Reassigned to Joseph Root.'],
    ['Zachery Lawrence',25],['John Marsh',35,'Reassigned to Richard Lyman.'],
    ['Benjamin Wright',30],['Ebenezer Wright',30,'Did not remain.']
  ];
  for (const [holder, acres, note] of intervalShares) {
    add(bay,'1683',null,'Northfield • '+holder+' interval allotment',
      'claim',northfieldStreet,
      'Temple and Sheldon pp. 95–96, 99–101. Spring committee and proprietor grant to '+holder+', '+acres+' acres of floodplain in addition to home lots. Two inhabitants required per 60 acres, families due by May 1686. Town locator for scattered shares, not possession. '+(note || 'Later measurement could change the amount.'),northfield(95));
  }
  add(bay,'1684',null,'Northfield • Ensign Lyman’s swamp allowance',
    'claim',[3217,2610],
    'Temple and Sheldon p. 95. Committee granted Ensign John Lyman 60 acres of swamp at lower Great Meadow toward the extra 15-acre entitlement. February in the narrative, day unspecified. Approximate meadow end.',northfield(95));
  const moosePlain = [3197,2541];
  add(bay,'1684-02-23',null,'Northfield • Mudge on Moose Plain',
    'claim',moosePlain,'Temple and Sheldon pp. 95–97. Committee granted Micah Mudge six acres on the west-bank terrace. February placed in the narrative’s 1684. Plain vicinity only.',northfield(96));
  add(bay,'1684-06-07',null,'Northfield • Town Street and crossroad',
    'claim',townStreet('west',10),'Temple and Sheldon pp. 96–97. Micah Mudge, John Broughton and Benjamin Wright returned a ten-rod main highway and a crossroad of equal width between Mudge and John Alexander. Approximate intersection from the plan on p. 104.',northfield(96));
  add(bay,'1685-05-28',null,'Northfield • Saw Mill Brook water and pasture grant',
    'claim',[3215,2646],
    'Temple and Sheldon pp. 97–98. Committee granted Woodward, Clarke Jr., Richard Lyman and associates a stream, pondage, log space, timber access and 20 acres of pasture near the mill, later Janes site. South brook vicinity only.',northfield(97));
  add(bay,'1685',null,'Northfield • new minister’s share',
    'claim',townStreet('east',9),'Temple and Sheldon pp. 101, 104. Committee reserved 7½ acres for a house lot immediately north of the crossroad and 46 acres of interval. Allocation period 1685–86. Approximate frontage, separate meadows.',northfield(101));
  add(bay,'1685',null,'Northfield • smith’s meadow',
    'claim',northfieldStreet,'Temple and Sheldon p. 101. Committee set aside meadow for the smith during the 1685–86 divisions. No acreage or individual meadow in the account. Settlement locator only.',northfield(101));
  add(bay,'1685',null,'Northfield • burying ground and access',
    'claim',townStreet('west',12),'Temple and Sheldon pp. 101, 104. Committee reserved meadow hill for burial and a way through Samuel Dickinson’s lot. Two extra rods allowed on its north side. Approximate access only, 1685–86 allocation.',northfield(101));
  add(bay,'1686',null,'Northfield • John Clary Jr. exchange at Mill Brook',
    'claim',townStreet('west',4),'Temple and Sheldon pp. 96, 104. Richard Francis’s house lot added to Clary’s to Mill Brook for two acres of interval and the island above Ashuelot. Approximate street end. Clary’s mill condition belongs to his earlier allotment.',northfield(96));
  add(bay,'1686-03-28',null,'Northfield • Joseph Janes and Janes’s Island',
    'claim',null,'Temple and Sheldon p. 96. Committee granted Joseph Janes a home lot and the island above Pauchaug. He did not take up the home lot. No unambiguous island outline on this reach.',northfield(96));
  add(bay,'1686-03-28',null,'Northfield • Judah Hutchinson additional grant',
    'claim',northfieldStreet,'Temple and Sheldon p. 96. Committee granted Judah Hutchinson a home lot and 20 acres of interval. He took up his lot, omitted from the later diagram. Settlement locality only.',northfield(96));
  for (const [holder, acres] of [
    ['Samuel King',25],['Thomas Root',20],['Samuel Hutchinson',15],['Samuel Lyman',15],
    ['William Clarke Jr.',10],['Robert Poag',10],['Steven Jennings',10],['Samuel Taylor',10]
  ]) {
    const place = acres === 10 ? 'Four Mile Brook' : 'Three Little Meadows';
    add(bay,'1686',null,'Northfield • '+holder+' at '+place,
      'claim',acres === 10 ? [3209,2740] : [3208,2658],
      'Temple and Sheldon p. 96. Committee grant to '+holder+', '+acres+' acres '+(acres === 10 ? 'north of Four Mile Brook.' : 'below the town plot, no home lot.')+' Grouped with 1686 allocations. Locality only, no lot corners.',northfield(96));
  }
  add(bay,'1686',null,'Northfield • Moose Plain ferry reservation',
    'claim',moosePlain,'Temple and Sheldon p. 102. A 26-rod lot was set aside for road and ferry on the west side, later Prindle ferry. Approximate plain only.',northfield(102));
  add(bay,'1687-04',null,'Northfield • Moses Lyman’s house and upland',
    'claim',northfieldStreet,'Temple and Sheldon p. 96. April grant, day unspecified, of a home lot and 20 upland acres. Lyman was present by 1688 but the plan omits his lot. Town locator.',northfield(96));
  add(bay,'1689-11-19','1690-07-05','Northfield • order concerning deserted grants',
    'claim',northfieldStreet,'Temple and Sheldon p. 124. Massachusetts representatives allowed four months to return or send substitutes before committee redistribution of conditional grants. Fourteen families reportedly remained. Settlement point only. No general cancellation inferred.',northfield(124));
  add(bay,'1690-07-05',null,'Northfield • county orders provisions removed',
    'contested',northfieldStreet,'Temple and Sheldon p. 124. County order of 25 June O.S. set a six-to-eight-day period to bring provisions away. The second settlement had failed. Neither the last departure day nor surrender of individual claims follows from the order.',northfield(124));
}

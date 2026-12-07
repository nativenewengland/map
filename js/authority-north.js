/* Historical records for the northern part of the illustrated sheet.
   Locations are master-artwork pixels. A missing location is intentional:
   the northeastern coastline runs underneath the artwork's inset and blank sea. */
{
  const bay = 'Massachusetts Bay and interior';
  const nh = 'New Hampshire';
  const me = 'Maine';
  const edge = 'Northern edge';
  const source = {
    mass: 'https://massachusetttribe.org/chronological-listing-of-massachusett-sachems',
    ponkapoag: 'https://massachusetttribe.org/life-of-the-indigenous-massachusett-at-ponkapoag-plantation',
    nipmuc: 'https://nipmucnation.org/history',
    natick: 'https://www.natickhistoricalsociety.org/naticks-beginnings',
    hassan: 'https://s3.amazonaws.com/NARAprodstorage/opastorage/live/44/7975/63797544/content/electronic-records/rg-079/NPS_MA/11000615.pdf',
    ipswich: 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/ips.pdf',
    deed: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/The_ancient_records_of_the_town_of_Ipswich-_vol._1-_from_1634_to_1650_%28IA_ancientrecordsof00ipsw%29.pdf',
    boston: 'https://content.boston.gov/departments/archaeology/boston-common-archaeology',
    plans: 'https://www.gutenberg.org/ebooks/71790',
    salem: 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/64000277_text',
    archives: 'https://www.sec.state.ma.us/divisions/archives/collections/mass-archives-collection.htm',
    deerfield: 'https://www.historic-deerfield.org/wp-content/uploads/2025/03/HD-Magazine-350-issue.pdf',
    reoccupation: 'https://deerfieldraid1704.org/scenes/nsscenes/founding/foundDeerfield.html',
    falls: 'https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/23/69/24/69/2023692469/2023692469.pdf',
    nhHistory: 'https://sos.nh.gov/media/xisfh04s/a-history-of-new-hampshire-with-towns-cities.pdf',
    dover: 'https://www.dover.nh.gov/indigenous/',
    doverTown: 'https://www.dover.nh.gov/government/city-operations/library/research-learn/history/dover-historical-dates/',
    hampton: 'https://history.lanememoriallibrary.org/hampton/documents/foundingdocumenttranscriptions',
    exeter: 'https://www.exeternh.gov/community/about-exeter',
    maineRecords: 'https://loyalist.lib.unb.ca/sites/default/files/Finding-Aid_Colonial-Records-Maine_America-Public-Records.pdf',
    maineGov: 'https://lldc.mainelegislature.org/Open/Rpts/js451_m25c68_1982.pdf',
    york: 'https://www.yorkmaine.org/DocumentCenter/View/10984/Chronology-of-Maine-History',
    saco: 'https://www.mainememory.net/record/33847',
    sacoWar: 'https://www.nae.usace.army.mil/Portals/74/docs/Topics/CampEllis/AppendixHDRAFT.pdf',
    treaty: 'https://data2.archives.ca/rcap/pdf/rcap-182.pdf',
    wabanaki: 'https://oshermaps.org/exhibitions/maine-bicentennial/section-1/',
    upland: 'https://www.nhdfl.dncr.nh.gov/sites/g/files/ehbemt866/files/documents/nash-stream-management-plan-2017.pdf',
    north: 'https://outside.vermont.gov/agency/ACCD/ACCD_Web_Docs/HP/Resources_Rules/Digging_Into_Archaeology/Seasons_of_Prehistory_4000_Years_at_the_Winooski_Site.pdf',
    missisquoi: 'https://abenakination.com/missisquoi-history'
  };
  const records = [];
  function add(region, from, until, name, status, detail, url, position, territoryLabel) {
    const record = { region, from, until, name, status, detail, url };
    if (position) {
      if (Array.isArray(position[0])) record.ring = position;
      else record.point = position;
    }
    if (territoryLabel) record.territoryLabel = territoryLabel;
    records.push(record);
    return record;
  }
  const ipswich = [6158,2666];
  const wamesit = [5268,2789];
  const pocumtuck = [2966,2972];
  const deerfieldVillage = [[2972,2972],[2985,2968],[2995,2979],[2993,2996],[2982,3005],[2973,2999]];
  const natick = [5131,3602];
  const hassan = [4600,3850];
  const ponkapoag = [5565,3810];
  const neponset = [5689,3655];
  const salem = [5939,2979];
  const boston = [5640,3420];
  // Four geographical anchors in the MHC contact/plantation survey. The southern
  // end is the North River, the northern edge the Merrimack, the west Cochichawick.
  const agawam = [[5962,3010],[6121,3010],[6258,2914],[6463,2848],[6485,2630],[6235,2510],
    [6076,2379],[5689,2337],[5598,2446],[5550,2724],[5666,2848]];
  // Base-map coast at Shawmut: Charles estuary, Mill Cove, Town Cove, Neck.
  // The bounding path passes through water only where the land mask supplies the shore.
  const shawmut = [[5626,3401],[5636,3397],[5643,3407],[5648,3396],[5662,3397],
    [5663,3407],[5653,3413],[5653,3419],[5664,3421],[5659,3431],[5643,3439],
    [5639,3448],[5634,3448],[5631,3436],[5626,3424]];

  add(bay,'1500','1600','Massachusett coast and Nipmuc interior','unresolved','The coastal and inland communities had distinct territories. The available tribal histories locate ancestral populations, but do not identify the political allegiance of every shore, pond or field for individual years in the sixteenth century.',source.nipmuc);
  add(bay,'1600','1675','Nipmuc communities of the central uplands','indigenous','Nashaway, Quaboag and other local communities occupied the river and lake country. The tribal history maps several communities. The extent of any one leader’s authority between their villages remains unresolved.',source.nipmuc);
  add(bay,'1600','1619','Pawtucket network of Nanapashamet','indigenous','The Massachusett history associates the corridor between the Charles and Piscataqua with Nanapashamet. His wider leadership overlapped local sachems. Winnisimmet is a locality in this network.',source.mass,[5665,3344]);
  add(bay,'1619','1634','Squaw Sachem and Nanapashamet’s family','indigenous','The family continued to govern northern Massachusett communities after Nanapashamet’s death. Squaw Sachem and her sons exercised authority at different places. The source does not delimit their respective lands.',source.mass,[5665,3344]);
  add(bay,'1600','1638-07-08','Agawam sachemship on Ipswich Bay','indigenous','Approximate reach in the early seventeenth century. The Massachusetts Historical Commission identifies the Merrimack, the North River at Salem, Cochichawick and the Atlantic as outer landmarks. The connecting segments are estimates. Masconomet is documented during the English settlement period.',source.ipswich,agawam);
  add(bay,'1633','1634','English settlement at Agawam','english','Winthrop’s party settled beside the river landing. The symbol locates that settlement within the Agawam sachemship.',source.ipswich,ipswich);
  add(bay,'1634',null,'Town of Ipswich','english','The General Court incorporated Ipswich in 1634. The settlement beside the landing anchors the town. Grants, subdivisions and town boundaries changed separately.',source.ipswich,ipswich);
  add(bay,'1638-07-08','1659','Masconomet of Agawam','indigenous','The deed dated 28 June 1638 in the English calendar describes his rights in the Bay of Agawam, including Chebacco. It records a transaction by the sachem. The surviving description does not delimit later Agawam governing authority.',source.deed,ipswich);
  add(bay,'1620','1633','Chickataubut of the Massachusett','indigenous','The tribal account identifies Chickataubut as principal sachem during early English settlement, with a seat near the Massachusett Fields in the Quincy area. The marker identifies the locality.',source.mass,neponset);
  add(bay,'1633','1657','Neponset Massachusett under Kutshamakin and Wampatuck','indigenous','Kutshamakin succeeded his brother during Wampatuck’s minority. The chronology does not give the day of Wampatuck’s accession or a fixed boundary after settlement expanded.',source.mass,neponset);
  add(bay,'1657','1669','Ponkapoag under Wampatuck and local sachems','indigenous','Dorchester assigned six thousand acres for the plantation in 1657. Ahauton and Wampatuck continued to act as sachems. Wampatuck sought a deed in 1667. The marker is near Ponkapoag Pond, within the locality of the plantation.',source.ponkapoag,ponkapoag);
  add(bay,'1669','1695','Massachusett succession at Ponkapoag','indigenous','Daniel Chickataubut succeeded his brother. The Massachusett account records an agreement with Metacom over their boundary in 1670. Its route is unresolved here. Charles later succeeded Daniel.',source.mass,ponkapoag);
  add(bay,'1675','1676','Ponkapoag • forced removal during King Philip’s War','contested',
    'Massachusetts Bay authorities forcibly removed Massachusett residents from Ponkapoag and confined them on Deer Island in Boston Harbor during the winter of 1675–76. The removal is dated here to the year.',
    source.ponkapoag,ponkapoag).timelineEvent = true;
  add(bay,'1676',null,'Ponkapoag • survivors return','indigenous',
    'Survivors of the wartime confinement were moved first to Milton and returned to Ponkapoag in 1676. Neponset Massachusett families continued to live in and around Ponkapoag.',
    'https://friendsofthepublicgarden.org/wp-content/uploads/2024/09/Native-Crown-Settler_-The-story-of-the-founding-of-Boston-1.pdf#page=12',ponkapoag).timelineEvent = true;
  add(bay,'1695',null,'Ponkapoag under Charles Chickataubut','indigenous','Charles signed a deed concerning Boston and the harbor islands in 1695, evidence of an ongoing hereditary sachemship alongside English town government. The deed supplies no closed territorial survey here.',source.mass,ponkapoag);
  add(bay,'1626','1635','English settlement at Naumkeag','english','Conant’s party from Cape Ann settled at the Danvers River mouth. Endicott arrived in 1628. Naumkeag remained the Indigenous place-name.',source.salem,salem);
  add(bay,'1635',null,'Salem court and town','english','Salem was a regional court seat by 1635 and an Essex shire town from 1643. Its local seat can be placed. The court district had a wider reach than the settlement.',source.salem,salem);
  add(bay,'1630','1645','Boston at Shawmut','english','The town took shape on Shawmut in 1630. Common pasture dates from 1634. The surviving property reconstructions show expansion across the peninsula over the following fifteen years.',source.boston,boston);
  add(bay,'1645',null,'Town of Boston on Shawmut','english','Reconstructed allotments and streets by 1645 establish a town on the old peninsula. The shaded core follows the artwork’s pre-fill coast to the narrow Neck. Town holdings elsewhere and changes to individual lots are outside this footprint.',source.plans,shawmut);
  add(bay,'1651','1675-10','Christian Indian town of Natick','indigenous','Residents governed a mission town on the Charles under colonial supervision and held land collectively. The village location is supported, while the perimeter changed.',source.natick,natick);
  add(bay,'1675-10','1676','Natick under colonial removal orders','contested','The General Court ordered residents confined on Deer Island. Wartime forced absence interrupted local government and use of fields.',source.natick,natick);
  add(bay,'1676',null,'Natick survivors and common lands','indigenous','Survivors returned to a damaged town. Indigenous families held common lands and exercised local leadership into the eighteenth century.',source.natick,natick);
  add(bay,'1654','1675','Hassanamesit Nipmuc mission community','indigenous','A mission settlement was established in 1654. A church is recorded in 1671 in eastern Grafton. The tribal plantation and the later reservation had different extents.',source.hassan,hassan);
  add(bay,'1675','1698','Hassanamesit displacement','contested','War displaced the community. The Nipmuc account places the return of surviving families in the 1690s. The exact year and distribution of occupied lands during that decade remain unresolved.',source.nipmuc,hassan);
  add(bay,'1698',null,'Hassanamesit Nipmuc families','indigenous','The archaeological site history documents families returning by 1698, including James the Printer?s family. The extent of their holdings within the plantation is unresolved.', 'https://www.fiskecenter.umb.edu/Hassamenesit%20Web/Site%20History%20for%20Webpage.pdf',hassan);
  add(bay,'1675',null,'Nipmuc communities after the outbreak of war','indigenous','The sachem Muttawmp led resistance at Quaboag. Other Nipmuc people pursued neutrality or served as intermediaries. Displacement and return affected individual communities differently.',source.nipmuc);
  add(bay,'1600','1665-02','Pocumtuck at the Deerfield River','indigenous','Pocumtuck settlements, planting grounds and a fortified place are documented along the river. The symbol denotes the artwork’s Pocumtuck locality. No surveyed outer edge or exact fort site is established.',source.deerfield,pocumtuck);
  add(bay,'1665-02','1667','Pocumtuck after the attack on their fort','contested','Historic Deerfield?s narrative dates the attack to early February 1665. Its timeline labels the attack 1664. Survivors moved among neighboring communities and continued using the valley.',source.deerfield,pocumtuck);
  add(bay,'1667','1675','Pocumtuck retained use at Deerfield','indigenous','The first land agreement expressly retained hunting, fishing and gathering rights. English surveys and town incorporation followed. The retained rights had no surveyed boundary in the evidence used here.',source.deerfield,pocumtuck);
  add(bay,'1671','1673','Deerfield • village street and home lots','english','English settlement began in 1669. In 1671 the proprietors laid out the mile-long street through the village. The outline approximates the village core around that street. The limits of individual lots are unresolved. Pocumtuck retained hunting, fishing and gathering rights under the earlier agreement.','https://www.historic-deerfield.org/about-us/',deerfieldVillage);
  add(bay,'1673','1675-09','Town of Deerfield','english','The 1673 charter established town government over the existing settlement. The outline carries forward the village core around the street laid out in 1671.',source.deerfield,deerfieldVillage);
  add(bay,'1675-09','1682','Pocumtuck reoccupation at Deerfield','contested','Allied Native forces drove the English from the town in September 1675. Pocumtuck people planted the fields again in 1676. Wartime violence and dispersal leave the distribution of authority unresolved.',source.reoccupation,pocumtuck);
  add(bay,'1682',null,'Resettled town of Deerfield','english','English settlers reoccupied the town site in 1682. The outline approximates the reoccupied village. The source describes continuing Indigenous ties and conflict in the wider valley.',source.reoccupation,deerfieldVillage);
  add(bay,'1686','1689-04-28','Dominion government in Boston','english','The Crown replaced the charter government with royal officials. The seat of the administration was Boston. Local territorial changes need town-level evidence.',source.archives,boston);
  add(bay,'1689-04-28','1692-05-26','Provisional Massachusetts government','english','The overthrow of Andros in Boston restored a provisional government. It operated until the new charter arrived.',source.archives,boston);
  add(bay,'1692-05-26',null,'Province of Massachusetts Bay','english','William Phips took the oath and the charter was read publicly in Boston on May 16 Old Style, May 26 Gregorian.', 'https://www.colonialsociety.org/node/350',boston);

  add(nh,'1500','1600','Merrimack and upper Connecticut valley communities','unresolved','Late Woodland settlement evidence identifies river villages, agricultural land and seasonal travel. It does not identify an exclusive named polity for each valley in 1500.',source.upland);
  add(nh,'1600','1675','Pennacook and other Abenaki river communities','indigenous','Pennacook, Winnipesaukee, Pigwacket, Sokoki, Cowasuck and Ossipee are associated with distinct river and lake communities. Seasonal mobility and kinship linked them. Their political divisions at any given date remain uncertain.',source.dover);
  add(nh,'1600','1675','Pennacook communities at Pawtucket and Wamesit','indigenous','The lower Merrimack falls and the Concord River confluence linked two Pennacook settlements with seasonal fishing grounds. In the mission period, English observers distinguished Christian Wamesit residents from other Pennacook people.',source.falls,wamesit);
  add(nh,'1675',null,'Pennacook diaspora in the Merrimack valley','contested','Wartime expulsions broke up the lower river settlements. Some residents traveled upriver or joined allied communities. A single replacement boundary would obscure these movements.',source.falls,wamesit);
  add(nh,'1623','1641','Dover and lower Piscataqua settlements','english','Dover’s chronology places the founding in 1623. The upper and lower plantations developed their own governments. The coastline at these locations is missing from the illustrated sheet.',source.doverTown);
  add(nh,'1638','1643','Exeter at Squamscott','english','Wheelwright’s settlers organized at the falls on the Squamscott and governed by a local agreement before entering Massachusetts jurisdiction.',source.exeter);
  add(nh,'1638','1641','Winnacunnet and Hampton','english','Massachusetts granted the plantation in 1638. Its 1639 order authorized residents to elect officers and send a deputy. This jurisdiction applied to the town.',source.hampton);
  add(nh,'1641','1680','Piscataqua towns under Massachusetts Bay','english','Dover and Strawberry Banke accepted Massachusetts jurisdiction in 1641. Hampton already answered to Massachusetts. Exeter joined in 1643. The 1679 royal commission preceded the new council’s work in 1680.',source.nhHistory);
  add(nh,'1679','1680','Commission for a separate New Hampshire government','claim','The Crown authorized a separate provincial government in 1679. President John Cutt began governing from Portsmouth in 1680.',source.nhHistory);
  add(nh,'1680','1686','First Province of New Hampshire','english','The president and council governed the settled seacoast towns from Portsmouth. The provincial commission does not document effective administration up the Merrimack.',source.nhHistory);
  add(nh,'1686','1689','New Hampshire under the Dominion','english','The royal government incorporated the New Hampshire towns into the Dominion of New England.',source.nhHistory);
  add(nh,'1689','1690','New Hampshire town governments','english','After the Dominion fell, the towns administered their affairs without a provincial executive. At Cochecho the destruction of garrisons in 1689 disrupted the English settlement.',source.doverTown);
  add(nh,'1690','1692','New Hampshire towns under Massachusetts','english','The towns temporarily returned to government under Massachusetts. The state manual distinguishes this interval from the preceding town governments.',source.nhHistory);
  add(nh,'1692',null,'Restored Province of New Hampshire','english','Royal provincial administration resumed. Its governing institutions operated in seacoast settlements. Interior Abenaki authority continued.',source.nhHistory);
  add(nh,'1693',null,'New Castle on Great Island','english','The 1693 charter separated Great Island and adjacent mainland lands from Portsmouth. Neither the island shore nor the charter’s creek and mainland bounds can be located securely on this sheet.', 'https://upload.wikimedia.org/wikipedia/commons/2/28/Bi-centennial_souvenir_%28IA_bicentennialsouv00curt%29.pdf');

  const maineGrantChronology = 'https://www.yorkmaine.org/DocumentCenter/View/10984/Chronology-of-Maine-History';
  const maineGrantReport = 'https://lldc.mainelegislature.org/Open/Rpts/PubDocs/PubDocs1909v2/PD1909v2_17.pdf';
  const nhGrantChronology = 'https://publications.newberry.org/ahcb/documents/NH_Consolidated_Chronology.htm';
  // These instruments establish claims. The inland survey lines are unresolved on the artwork.
  add(nh,'1622-08-20','1629-11-17','Gorges and Mason grant','claim','The Council for New England granted Ferdinando Gorges and John Mason the Province of Maine between the Merrimack and Sagadahoc. The instrument carried the claim to the river heads and sixty miles from the entrances. Later grants changed the proprietors’ claims. No acreage is stated. Indenture of 10 August 1622 Old Style, territorial clause.','https://avalon.law.yale.edu/17th_century/me01.asp');
  add(nh,'1629-11-17',null,'Mason’s New Hampshire patent','claim','After division of the joint Gorges–Mason grant, the Council for New England granted John Mason the tract between the Merrimack and Piscataqua, extending up to sixty miles inland. Indenture of 7 November 1629 Old Style. Mason’s proprietary claim continued to be asserted under later governments.',nhGrantChronology);
  add(nh,'1629-11-27',null,'Laconia patent','claim','The Council for New England granted Gorges and Mason a claim around the Iroquois lakes and rivers, with a ten-mile reach on the south or east sides. They could select 1,000 acres at a port on previously ungranted land for transport inland. The speculative lake geography cannot be traced here. Indenture of 17 November 1629 Old Style, territorial and port clauses.','https://avalon.law.yale.edu/17th_century/charter_003.asp');
  add(me,'1630-01-23',null,'Plymouth’s Kennebec patent','claim','The Council for New England granted William Bradford and associates both the Plymouth territory and a separate trading tract between Cobbiseconte (Comasee-Conte) and the falls at Mequamkike, fifteen miles on either side of the Kennebec. The instrument excepted Admiralty jurisdiction. The Cushnoc post predated the grant. Source: Bradford patent, Kennebec clause, 13 January 1629/30 Old Style.','https://avalon.law.yale.edu/17th_century/mass02.asp');
  add(me,'1630',null,'Oldham and Vines grant at Saco','claim','The instrument described a tract four miles along the coast and eight miles inland. Its survey corners remain unregistered.',maineGrantChronology);
  add(me,'1630',null,'Lygonia or Plough patent','claim','The Company of Husbandmen received a patent later used to assert proprietary jurisdiction on the Maine coast.',maineGrantChronology);
  add(me,'1630',null,'Beauchamp and Leverett’s Muscongus patent','claim','The Muscongus tract became known as the Waldo Patent. The patent identifies a proprietary tract in Wabanaki country.',maineGrantReport);
  add(me,'1631-11-11',null,'Cammock’s Black Point patent','claim','The Council for New England granted Thomas Cammock and associates 1,500 acres on the east side of Black Point River, now in Scarborough. Alienation required consent. The inland bounds are unregistered. The indenture is dated 1 November 1631 Old Style. Council minutes record sealing on 4 November. Baxter, Trelawny Papers, pp. 10–13.','https://upload.wikimedia.org/wikipedia/commons/f/f7/...Trelawny_papers_%28IA_trelawnypapers01baxt%29.pdf');
  add(me,'1631-12-17',null,'Trelawney and Goodyear patent','claim','The Council granted a tract at Cape Elizabeth to Robert Trelawney and Moses Goodyear. John Winter managed the fishing enterprise at Richmond Island. Baxter, Trelawny Papers, pp. 1–9, indenture of 7 December 1631 Old Style.','https://upload.wikimedia.org/wikipedia/commons/f/f7/...Trelawny_papers_%28IA_trelawnypapers01baxt%29.pdf');
  add(me,'1631',null,'Agamenticus grant to Gorges and Norton','claim','Ferdinando Gorges the younger, Walter Norton and associates received a grant at the Agamenticus River, now the York River.',maineGrantReport);
  add(me,'1631-11',null,'Bradshaw grant at Pejepscot','claim','The Council for New England recorded the sealing of a 1,500-acre patent to Richard Bradshaw above the head of Pashippscot on the north side, excluding previous grants. It required consent to alienation and reserved mineral shares. The sealing minute of 4 November 1631 Old Style does not give the date on the engrossed grant. Records of the Council for New England, pp. 49–51.','https://upload.wikimedia.org/wikipedia/commons/e/ea/Records_of_the_Council_for_New_England_%28IA_recordsofcouncil00coun%29.pdf');
  add(me,'1631',null,'Stratton’s Cape Porpoise grant','claim','John Stratton received two thousand acres at Cape Porpoise. The source gives the locality and acreage.',maineGrantReport);
  add(me,'1632',null,'Aldsworth and Elbridge’s Pemaquid patent','claim','The patent for 12,000 acres names Muscongus and Damariscotta as coastal limits. The instrument’s February 1631 Old Style date falls in 1632 using a January-based year.', 'https://www.maine.gov/dacf/parks/discover_history_explore_nature/history/colonialpemaquid/research/books/Ten_Years_at_Pemaquid.pdf');
  add(me,'1632',null,'Way and Purchase patent at Pejepscot','claim','George Way and Thomas Purchase received a grant on the Pejepscot, now the Androscoggin. The inland interpretation remains uncertain.',maineGrantReport);
  add(me,'1500','1605','Wabanaki communities of the Maine coast','unresolved','Villages and seasonal sites occupied the tidal rivers before Champlain’s survey. The consulted sources supply no sixteenth-century boundary between the Saco, Androscoggin and Kennebec communities.',source.wabanaki);
  add(me,'1605','1608','Chouacoit on the lower Saco','indigenous','Champlain’s 1605 plan locates houses and planted fields beside the Saco estuary. A 1607 attack disrupted the settlement. Registration stops short of this coast on the main artwork.',source.saco);
  add(me,'1608','1675','Wabanaki communities on the coastal rivers','indigenous','The Saco and Kennebec records locate communities around river mouths. The 1610s epidemics disrupted coastal settlements. Sources leave the changing inland limits and allegiance of individual villages unresolved.',source.wabanaki);
  add(me,'1639-04-13','1649','Gorges’s charter for Maine','claim','The Crown granted Gorges a province in April 1639. Documentary History gives April 3 Julian and April 13 Gregorian. Local courts at Agamenticus establish a narrower working jurisdiction.',source.maineRecords);
  add(me,'1640','1649','Gorges government at Agamenticus','english','Officials governed from the lower York River. Local settlements formed a new compact following Gorges’s death. The charter’s reach exceeded the documented settlements.', 'https://www.yorkmaine.org/685/17th-Century');
  add(me,'1649','1652','Compact of Wells, Gorgeana and Piscataqua','english','These three settlements organized a government under Edward Godfrey. Their July 1649 compact identifies the participating communities.',source.maineRecords);
  add(me,'1652','1665-07-03','York and Kittery under Massachusetts','english','York and Kittery submitted in 1652. Massachusetts administered Yorkshire. Gorges’s heirs disputed the jurisdiction, and in 1662 officials from both sides sat in court.',source.york);
  add(me,'1653-07','1665-07-03','Wells, Cape Porpoise and Saco under Massachusetts','english','Local acts of submission in July 1653 extended Massachusetts administration to these coastal settlements. Black Point, Blue Point, Spurwink and Casco followed in 1658.',source.york);
  add(me,'1665-07-03','1668-07','Royal commissioners at York','english','On June 23 Julian, July 3 Gregorian, royal commissioners received the province and appointed local justices. Massachusetts protested. This transfer concerned English civil jurisdiction.',source.maineRecords);
  add(me,'1668-07','1680','Massachusetts court restored at York','english','Massachusetts ordered submission in May and its commissioners enforced the change at York in July 1668. The purchase of the Gorges title in 1678 changed proprietorship.',source.york);
  add(me,'1675','1678','Wabanaki resistance on the southern Maine rivers','contested','War disrupted English settlement at the Saco and other coastal rivers. Surviving garrisons and local Wabanaki authority make a continuous colonial belt untenable.',source.sacoWar);
  add(me,'1678','1688','Wabanaki and English settlement under the Casco peace','indigenous','Negotiators at Casco agreed that returning English settlers would provide corn annually. Wabanaki leaders retained a role in setting conditions for settlement. The original treaty is lost and accounts differ on the obligations.',source.treaty);
  add(me,'1680','1686','Province of Maine under Thomas Danforth','english','Massachusetts organized a provincial government with Danforth as president. Authority on the ground remained concentrated in settlements and courts.',source.maineGov);
  add(me,'1686','1689','Maine under Dominion administration','english','The Dominion absorbed the provincial government. English officials continued to govern the surviving southern settlements.',source.maineGov);
  add(me,'1689','1692-05-26','Danforth administration restored','english','After the fall of the Dominion, Maine returned to the provincial administration under Massachusetts. War disrupted its effective reach at coastal settlements.',source.maineGov);
  add(me,'1688','1699','Wabanaki and English conflict on the coast','contested','Renewed warfare forced settlers away from Saco Falls. By 1690 the inland houses and mills had been abandoned. Further negotiations and truces did not immediately restore settlement.',source.sacoWar);
  add(me,'1692-05-26',null,'Massachusetts provincial government in southern Maine','english','The new provincial charter brought Maine into Massachusetts. The York and Wells settlements experienced attacks in 1692. Survival of local garrisons gives no measure of control farther inland.', 'https://www.me.ng.mil/About/Our-History/Settlement-of-the-Province-of-Maine/');
  add(me,'1699',null,'Wabanaki diplomacy after the Casco negotiations','indigenous','Wabanaki representatives and Massachusetts renewed a peace at Casco in 1699. The terms and the authority of particular signatories were debated. The agreement supplies no line enclosing English occupation.',source.treaty);

  add(edge,'1500','1600','Upper Connecticut and Champlain basin communities','unresolved','Archaeological evidence records long use of river floodplains. The Winooski site study describes successive seasonal occupations. It gives no dated jurisdictional perimeter in 1500.',source.north);
  add(edge,'1600','1650','Western Abenaki river communities','indigenous','Sokoki and Cowasuck communities are associated with the middle and upper Connecticut River. Communities west of the divide used the Champlain drainage. Political limits between those places remain uncertain.',source.north);
  add(edge,'1650','1675','Sokoki and allies in the upper valley','contested','During the 1650s and 1660s, alliances with other Indigenous communities and the French in conflicts with Haudenosaunee affected settlement. The starting year marks a decade of activity.',source.missisquoi);
  add(edge,'1675','1688','Western Abenaki refuge and alliance networks','indigenous','Families displaced from the Merrimack and Connecticut valleys found refuge among related communities, including at Missisquoi. Some moved to Sillery or Schaghticoke. These alliances crossed river basins.',source.missisquoi);
  add(edge,'1688',null,'Western Abenaki alliances in the northern valleys','indigenous','Communities in the Champlain and Connecticut basins allied with the French during the 1688–1697 war and retained their own political authority. The sources do not establish a new perimeter at the peace.',source.missisquoi);
  const lancasterRecords = 'https://brittlebooks.library.illinois.edu/brittlebooks_open/Books2009-08/lancas0001earrec/lancas0001earrec.pdf';
  const lancasterSurvey = 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/lan.pdf';
  const lancasterBounds = [[4547,3003],[4815,3108],[4651,3288],[4633,3424],[4416,3338]];
  const northampton = 'https://historicnorthampton.org/timeline/';
  const squakheag = 'https://www.northfieldma.gov/DocumentCenter/View/499/Appendix-B---Inventory-PDF';
  const springfield = 'https://www.sec.state.ma.us/divisions/mhc/archaeology/download/Indian_Crossing_Site_REPORT.pdf';
  add(bay,'1600','1675','Nashaway at Waushacum','indigenous','East and West Waushacum ponds anchored the Nashaway settlement and the seat of Sholan. Nashaway people also used the valley at the confluence farther east. Farm and fishing rights had local dimensions within the wider Nipmuc network.', 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/ste.pdf',[4431,3282]);
  add(bay,'1643','1653-05-28','Nashaway plantation proprietors','claim','Sholan’s agreement around 1643 preceded the trading post at George Hill and the organization of a town. The deed and private enterprise alone did not establish township government.',lancasterSurvey,[4575,3216]);
  add(bay,'1653-05-28','1659','Court-authorized Lancaster township','english','The 18 May 1653 Old Style order defined the township from the Nashua ford, five miles each north, south and east and three miles west. This approximates its intended limits before a field survey.',lancasterRecords,[[4474,3030],[4762,3030],[4762,3390],[4474,3390]]);
  add(bay,'1659','1672-10-28','Lancaster under the Court’s committee','english','Thomas Noyes measured the township in 1659. The mapped traverse starts near the river confluence and follows his directions, distances and bend at Whipsuffrage. Original monuments and the exact ford remain uncertain. The Court had yet to approve the return.',lancasterRecords,lancasterBounds);
  add(bay,'1672-10-28','1676-02','Lancaster under confirmed bounds','english','The deputies gave final consent on 18 October 1672 Old Style, reserving a 640-acre farm for public use. The location of that reservation is uncertain. This is the measured township with an estimated ford and orientation.',lancasterRecords,lancasterBounds);
  add(bay,'1676-02','1679','Lancaster during wartime abandonment','contested','The February attack and evacuation interrupted town government here. The previous township was still claimed. Nashaway parties and their allies acted independently during the war.',lancasterSurvey,lancasterBounds);
  add(bay,'1679','1681','Rebuilding Lancaster','english','The county committee authorized rebuilding in 1679. Accounts place actual return between then and 1681. The historic house lots by the Nashua were reoccupied before the surrounding farms.',lancasterSurvey,[4575,3216]);
  add(bay,'1681',null,'Reoccupied township of Lancaster','english','Families again governed and occupied the township. Its former grant remained in force, as the 1701 confirmation by Sholan’s nephew George Tahanto attests. The extra lands obtained in 1701 lie outside this reconstruction.',lancasterRecords,lancasterBounds);
  add(bay,'1600','1653','Nonotuck communities on the middle Connecticut','indigenous','Nonotuck people cultivated the floodplain and lived around the great bend of the Connecticut River. The local sachems’ relations to the river and meadows are documented more securely than the limits of any single district.',northampton,[2960,3498]);
  add(bay,'1653','1675','Nonotuck after the Northampton deed','indigenous','Several Nonotuck sachems negotiated the September 1653 agreement. Northampton’s museum distinguishes continuing Native uses of the valley from the settlers’ understanding of title.',northampton,[2960,3498]);
  add(bay,'1654',null,'Northampton • first home-lot district','english',
    'English families established Northampton in 1654. The outline approximates the first lots on Pleasant, King, Market and Hawley streets along the rise west of the Connecticut River meadows. The town-record plan reconstructs individual lots at a scale finer than this artwork. The preceding Nonotuck deed described a considerably larger tract and allowed continued Indigenous uses.',
    'https://historicnorthampton.org/timeline/',
    [[2903,3467],[2914,3462],[2929,3468],[2940,3477],[2931,3488],[2916,3485],[2906,3478]]);

  // These narrow village footprints use the river bends and meadow margins.
  // The original streets and lot stakes are below the artwork's resolution.
  const hadleyWestStreet = [[2943,3429],[2953,3426],[2965,3431],[2968,3445],[2965,3459],[2956,3459],[2949,3449]];
  add(bay,'1659','1663','Hadley • first settlement on West Street','english',
    'The first households settled along a mile-long street in the bend of the Connecticut in 1659. The town’s preservation plan identifies the original residential layout on both sides of the street. The outline follows that corridor as reconstructed from the later home-lot plan. It excludes the common meadows, the west-bank settlement and the wider deed tract. The founding year does not date the occupation of each lot.',
    'https://www.hadleyma.org/sites/g/files/vyhlif651/f/uploads/hadleymasterplan_0.pdf#page=63',hadleyWestStreet);
  add(bay,'1663',null,'Hadley • West Street home-lot district','english',
    'Hadley’s 1663 village plan records forty-seven home lots on both sides of a single broad street in the Connecticut River bend. English settlement began here by 1659 and the town was incorporated in 1661. The outline follows the street shared by the recorded lots. The larger deed tract and the west-bank settlement have separate entries.',
    'https://upload.wikimedia.org/wikipedia/commons/2/29/Celebration_of_the_two_hundredth_anniversary_of_the_settlement_of_Hadley%2C_Massachusetts%2C_at_Hadley%2C_June_8%2C_1859%3B_including_the_address_%28IA_celebrationoftwo00hadl%29.pdf',
    hadleyWestStreet);
  const hatfieldLots = [[2960,3328],[2970,3327],[2974,3341],
    [2972,3358],[2964,3365],[2956,3359],[2957,3343]];
  const hatfieldSurvey = 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/htf.pdf';
  add(bay,'1661','1670-05-21','West Hadley • Hatfield home lots','english',
    'Hadley proprietors laid out west-bank home lots near the southern end of present Main Street. The state survey documents the first settlement cluster in 1661. This outline follows the village corridor beside the Connecticut and excludes the larger 1660 deed and separately divided meadows. Capawonk and Nonotuck people continued to use local lands.',
    hatfieldSurvey,hatfieldLots);
  add(bay,'1670-05-21',null,'Hatfield • independent town core','english',
    'Hatfield separated from Hadley on May 11 Old Style. The town retained the documented Main Street core. This approximate outline does not encompass the wider town bounds or settle rights to the meadows reserved to Hadley.',
    'https://ldsgenealogy.com/MA/books/Gazetteer-of-Hampshire-County-Mass-1654-1887-part-35.htm',hatfieldLots);
  add(bay,'1636','1640','Springfield plantation on the Connecticut','english','William Pynchon’s party established the east-bank settlement in 1636. The agreement covered meadows from Longmeadow toward Chicopee and preserved planted ground separately. The founding record locates the settlement without fixing the extent of its first house lots.',springfield,[2963,3995]);
  add(bay,'1640',null,'Springfield • Town Street home lots','english',
    'The National Register inventory reproduces a reconstruction of Springfield and describes the village in 1640. The house lots faced the west side of Town Street, between the Connecticut River and the wet meadow. The outline follows the east-bank strip upstream of the Westfield River mouth. Its ends and individual lot lines are approximate. The 1636 deed reserved Indigenous planting ground. The 1675 attack burned much of the village, but settlers continued to hold the site.',
    'https://npgallery.nps.gov/pdfhost/docs/NRHP/Text/64000278.pdf',
    [[2943,3977],[2951,3974],[2961,3985],[2971,3995],[2981,4007],[2973,4011],[2961,4001],[2952,3990]]);
  add(bay,'1636','1675','Agawam rights retained in planting ground','indigenous','Commuck and Metaneham acted for several rights holders in the 1636 bargain, which excluded already planted land. The record distinguishes holdings on each bank and underlines the limits of the English purchase. The individual fields remain unlocated.', 'https://tile.loc.gov/storage-services/service/gdc/gdclccn/84/24/25/19/84242519/84242519.pdf');
  add(bay,'1600','1675','Squakheag community on the Connecticut','indigenous','Squakheag people occupied the intervales near the river crossing. English town records describe land dealings in the 1670s. They leave the bounds of the earlier polity unresolved.',squakheag,[3236,2604]);
  // Green's reproduction of the Danforth plan, fitted to Massapoag and Forge ponds.
  const grotonBounds = [[4646,2643],[4814,2624],[4864,2591],[4892,2630],[4887,2720],[4882,2745],[4882,2762],[4891,2811],[4887,2901],[4837,2956],[4806,3036],[4588,2965]];
  add(bay,'1668-04','1676-03-23','Groton • surveyed plantation','english',
    'Jonathan Danforth’s April 1668 survey fixes the bounds of the inhabited plantation first granted in 1655. Its traverse runs from the Nashua past Buck Meadow and neighboring farms to Massapoag Pond, follows the Chelmsford and Nashobah sides and crosses the Nashua again in the southwest. The outline is a reconstruction from the survey plan, aligned to Massapoag and Forge ponds. The town allocated land within this jurisdiction. The survey does not establish English occupation of every parcel or extinguish Native rights.',
    'https://upload.wikimedia.org/wikipedia/commons/e/e8/The_boundary_lines_of_old_Groton_%28IA_boundarylinesofo00ingree%29.pdf#page=10',grotonBounds);
  add(bay,'1676-03-23','1678-07-09','Groton • destruction and evacuation','claim',
    'The attack on March 13 Old Style destroyed much of the settlement. Residents evacuated after sheltering in garrisons. English proprietors retained a claim to the surveyed township. Hubbard still labels Groton on his 1677 map during the interruption in resident government. The precise departure and return dates of individual households are uncertain.',
    'https://www.grotonhistory.org/exploring/1677-hubbard/',grotonBounds);
  add(bay,'1678-07-09',null,'Groton • restored township','english',
    'After resettlement the town meeting of June 29 Old Style redistributed common land near the former meetinghouse. This supplies a dated benchmark for resumed town government within the 1668 survey. Some households returned earlier. The 1694 attack caused deaths, including that of the town clerk, but the town records continue. The outline shows the approximate township jurisdiction.',
    'https://upload.wikimedia.org/wikipedia/commons/1/1c/The_early_records_of_Groton%2C_Massachusetts._1662-1707_%28IA_earlyrecordsofgr00grot%29.pdf',grotonBounds);
  const northfieldSurvey = 'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/nfl.pdf';
  const marlboroughPlan = 'https://marlborough-ma.gov/DocumentCenter/View/768/1667-Marlborough-Plantation-Map-PDF';
  const courtVolumeFive = 'https://archive.org/details/recordsofgoverno05mass';
  // Cooke's reconstruction of the 1638 register, fitted to Horn, Winter and Wedge ponds.
  const waterfield = [[5420,3171],[5512,3117],[5516,3126],[5524,3121],[5527,3133],
    [5532,3137],[5521,3148],[5520,3161],[5508,3169],[5504,3185],[5498,3201],
    [5450,3229],[5443,3210],[5435,3212],[5429,3193]];
  add(bay,'1638','1642-10-07','Charlestown • Waterfield lot divisions','english',
    'The 1638 Charlestown Book of Possessions records town allocations around Horn, Winter and Wedge ponds. George Cooke reconstructed the strips from that register. The outline follows their extent and excludes the unsurveyed commons. Some recipients managed or sold their lots from Charlestown. Later dams and canals changed the waterways, making the river-side edges approximate.',
    'https://www.winchester.us/DocumentCenter/View/3028#page=2',waterfield);
  add(bay,'1642-10-07','1650-12-26','Waterfield • Charlestown and Woburn','english',
    'Woburn became a separate town on September 27 Old Style. Its inhabitants began allocating land previously administered by Charlestown. The two towns disputed the position of their division. This outline identifies the previously registered Waterfield strips under English administration while the line remained unsettled.',
    'https://woburnma.gov/about-woburn/history/',waterfield);
  add(bay,'1650-12-26',null,'Waterfield • Charlestown–Woburn division agreed','english',
    'On December 16 Old Style the representatives signed the July settlement of their bounds. The division passed the northwest end of Nowell’s lot and ran between the Symmes and Converse farms. The Woburn side lay north of the division, the Charlestown side south. The outline retains the registered Waterfield lots. The agreement also exchanged 500 acres of commons for 3,000 acres in the north, whose edges are outside this outline.',
    'https://www.pelhamnhhistory.org/library/pdffiles/neighbors/histories/woburn_johnson.pdf',waterfield);
  const quinsigamondSurvey = courtVolumeFive+'/page/413/mode/2up';
  const worcesterStudy = 'https://www.americanantiquarian.org/proceedings/44806618.pdf';
  // 1683 traverse in rods, registered at the northern end of Lake Quinsigamond.
  const quinsigamond = [[4449,3643],[4279,3756],[4201,3365],[4371,3251],[4421,3485],[4440,3546]];
  add(bay,'1668-11-03','1683-05-29','Quinsigamond • proposed inland plantation','claim',
    'The October 24 Old Style grant called for the equivalent of eight miles square near the lake. The committee drew a perimeter only later. A small first settlement followed in 1673–74 and was abandoned in 1675. Pakachoag, Tataessit and Wigwam Hill were distinct Nipmuc village localities within or beside the proposed tract.',
    quinsigamondSurvey);
  add(bay,'1674-07-23',null,'Quinsigamond • agreement with Pakachoag and Tataessit sachems','deed-extent',
    'On July 13 Old Style the Pakachoag and Tataessit sachems agreed with the plantation committee to convey rights in the land around Quinsigamond. The named parties and consideration identify a transaction. They do not delimit each village or demonstrate resident English administration throughout the later survey.',
    'https://www.umass.edu/nativetrails/nations/Nipmuc/history.html');
  add(bay,'1683-05-29','1684-05-04','Quinsigamond • plantation survey return','deed-extent',
    'The survey dated May 19 Old Style records six courses, measured in rods, from a chestnut by the pond, across Pakachoag Hill and back to the pond’s north end. The court approved the return. The outline uses those courses anchored at the lake. The 1668 grant specified area but did not locate these corners.',
    quinsigamondSurvey,quinsigamond);
  add(bay,'1684-05-04','1699','Quinsigamond • second English plantation, later Worcester','english',
    'Residents were present by spring 1684. On April 24 Old Style the plantation committee allocated lots for a sawmill and gristmill. The outline follows the approved 1683 survey, with approximate corners. Actual settlement clustered near Mill Brook and Sagatabscot. The October 1684 court session named the plantation Worcester. War and departures progressively reduced the settled area.',
    worcesterStudy,quinsigamond);
  add(bay,'1699',null,'Worcester • withdrawal of frontier support','contested',
    'Worcester ceased to appear on the list of frontier towns in 1699. Some households remained after others withdrew. Accounts place final abandonment in the early 1700s. The earlier survey identifies the affected jurisdiction, while control of land beyond the remaining households is unresolved.',
    worcesterStudy,quinsigamond);
  // Andrews's bearings and distances start at the northwest corner of the planting field.
  const marlboroughBounds = [[4773,3401],[4761,3300],[4545,3400],[4610,3557],[4702,3543],
    [4719,3560],[4813,3560],[4858,3493],[4868,3457],[4868,3398],[4796,3398],[4793,3412],[4774,3409]];
  const whipsufferage = [[4773,3401],[4761,3300],[4814,3293],[4821,3325],[4864,3322],
    [4868,3398],[4796,3398],[4793,3412],[4774,3409]];
  const whipsufferagePlan = 'https://upload.wikimedia.org/wikipedia/commons/1/1c/History_of_the_town_of_Marlborough%2C_Middlesex_County_%28IA_cu31924025963285%29.pdf#page=43';
  const whipsufferageName = 'Ockoocangansett Nipmuc';
  add(bay,'1654-05-13','1659-06-29','Ockoocangansett • Indigenous praying town','indigenous',
    'Nipmuc families cultivated the planting hill before colonial recognition. The May 3 Old Style order allowed their town and restricted alienation. A later order specified 6,000 acres with meadow. The English survey subsequently fixed two of its borders.',
    whipsufferagePlan,[4774,3409]);
  add(bay,'1659-06-29','1675-09-09','Ockoocangansett • Nipmuc plantation and planting field','indigenous',
    'The June 19 Old Style committee return placed the 6,000-acre plantation’s west limit at the existing planting-field fence. Hudson’s diagram combines two early plans. The west side crossed the Assabet. The planting field projected toward Marlborough’s meetinghouse. The stepped northeast outline is approximate. Gookin recorded Onomog’s leadership and the community’s own officers in 1674.',
    whipsufferagePlan,whipsufferage,whipsufferageName);
  add(bay,'1675-09-09','1682-05-29','Ockoocangansett • wartime removal','contested',
    'On August 30 Old Style colonial soldiers arrested people at the community’s fort and the government ordered confinement to other designated towns. This interrupted resident governance. There was no documented conveyance of the plantation with this removal.',
    'https://historicipswich.net/wp-content/uploads/2021/12/894f4-gookin-praying-indians-account.pdf',whipsufferage);
  add(bay,'1667-05-27','1676-04-05','Marlborough • surveyed English township','english',
    'Samuel Andrews’s 1667 plan locates the settlement, the neighboring Indigenous planting field, Cedar Swamp and the Sudbury River. The deputies approved the survey on May 17 Old Style. Its main tract measured 29,419 acres. The outline follows the survey courses from the planting field near the meetinghouse. It excludes the separate 6,000-acre Indigenous plantation to the northeast and a small detached addition whose registration is uncertain.',
    marlboroughPlan,marlboroughBounds);
  add(bay,'1676-04-05','1677-06-11','Marlborough • town dispersed','contested',
    'The March 26 Old Style attack burned the meetinghouse, houses and barns. Surviving garrisons sheltered residents, and most families withdrew. The former survey shows the extent of the interrupted township. The surviving garrisons provide no perimeter for control of its countryside.',
    'https://www.southboroughma.gov/DocumentCenter/View/1308/Narrative-History-of-Southborough-PDF',marlboroughBounds);
  add(bay,'1677-06-11',null,'Marlborough • town government reestablished','english',
    'Constable John Woods reported the return of twenty-seven families. The June 1 Old Style court session authorized an election of selectmen and other officers. The old survey identifies the English jurisdiction. Individual farms were resettled at different times. The adjoining Indigenous township remained legally distinct.',
    courtVolumeFive+'/page/146/mode/2up',marlboroughBounds);
  add(bay,'1682-05-29','1685-06','Whipsufferage proprietors • Gookin mill lease','indigenous',
    'Indigenous proprietors at Whipsufferage licensed Samuel Gookin to construct a sawmill and dam on approximately three acres for thirty years, with specified timber rights. Their agreement, acknowledged at Natick on May 19 Old Style, documents continuing authority within the Indigenous township. The mill site cannot be placed securely.',
    courtVolumeFive+'/page/353/mode/2up',whipsufferage,'Whipsufferage Nipmuc proprietors');
  add(bay,'1684-07-25','1685-06','Whipsufferage • disputed township conveyance','claim',
    'A deed dated July 15 Old Style purported to sell 5,800 acres of the Indigenous township to Marlborough inhabitants. The General Court later declared it void. There is no established transfer of township government on this date.',
    courtVolumeFive+'/page/486/mode/2up');
  add(bay,'1685-06','1686-11-08','Whipsufferage • court voids the sale','indigenous',
    'The court invalidated the 1684 instrument and required its license for any later transfer. The ruling documents both the Indigenous proprietors’ continuing interest and colonial restrictions on alienation. The 6,000-acre tract is excluded from the adjacent English polygon.',
    courtVolumeFive+'/page/486/mode/2up',whipsufferage,'Whipsufferage Nipmuc proprietors');
  add(bay,'1686-11-08',null,'Whipsufferage • English lot division despite voided sale','contested',
    'Although the court had voided the deed, on October 29 Old Style the English proprietors ordered thirty-acre lots surveyed for each member and highways laid out. Their 1693 agreement continued this private division. Indigenous owners had contested the sale and the proprietors still lacked confirmation in 1700. The outline is the affected Indigenous plantation; individual lots cannot be located.',
    'https://upload.wikimedia.org/wikipedia/commons/1/1c/History_of_the_town_of_Marlborough%2C_Middlesex_County_%28IA_cu31924025963285%29.pdf#page=106',whipsufferage,'Whipsufferage Nipmuc rights and disputed English lot divisions');
  add(bay,'1700-07-13',null,'Marlborough • annexation toward Stow','claim',
    'The July 2 Old Style resolve added land to Marlborough for town duties and privileges. The council located it by Stow, Alcock’s farm and Marlborough and described land once reserved for an Indigenous plantation. Hudson’s comparison of early plans places the addition north of the plantation. Other histories include the plantation itself. The record changes municipal jurisdiction, while its precise perimeter and the validity of the private purchasers’ title are separate issues.',
    'https://books.google.com/books?id=ZfwUAAAAQAAJ&pg=PA389');
  add(bay,'1673','1675-09','English plantation at Squakheag','english',
    'The 1672 plan assigned twenty house lots on the southern part of Town Street. Sixteen households occupied lots in 1673 on land already cleared and cultivated by Squakheag people. The outline approximates that first occupied row on the east-bank terrace. Its palisade and lot corners cannot be resolved. The English evacuated in September 1675.',
    northfieldSurvey,[[3235,2594],[3244,2596],[3238,2608],[3232,2621],[3223,2619],[3228,2607]]);
  add(bay,'1675-09','1683','Squakheag and allied river peoples','contested','After the settlers withdrew, Squakheag, Pocumtuck, Nonotuck and Agawam people gathered near Bennett’s Meadow in 1676. The dates of return and control of individual fields remain uncertain.',squakheag,[3236,2604]);
  add(bay,'1683','1688','Second English settlement at Squakheag','english',
    'By 1683 households had reoccupied the east bank. The state survey locates the new house lots on Main Street between Mill Brook and Maple Street. The outline approximates that corridor upstream of the first village. The survey dates final evacuation to 1690. Other accounts emphasize the 1688 attack, so continuous occupation of the whole corridor after 1688 is uncertain.',
    northfieldSurvey,[[3242,2573],[3251,2574],[3248,2587],[3242,2601],[3234,2599],[3239,2586]]);
  add(bay,'1688',null,'Contested upper river crossing at Squakheag','contested','Accounts date the settlers’ withdrawal to the 1688 attack or to 1690. Local authority at the crossing during the following years is unresolved. Permanent English resettlement followed after this timeline.', 'https://americancenturies.org/collection/l02-006/',[3236,2604]);
  const penobscot = 'https://www.penobscotnation.org/services/cultural_historic_preservation/historic_preservation/tribal_timeline/index.php';
  add(me,'1568','1615','Bessabez and the Penobscot River','indigenous','The Penobscot Nation dates an account naming the chief Bessabez to 1568 and his death to 1615. The documentary interval is long. The tribal chronology connects these accounts without specifying a continuous perimeter. The river lies beyond the registered artwork.',penobscot);
  add(me,'1607','1608','Popham colony at the Kennebec mouth','english','The English operated Fort St George at the river mouth. Its brief occupation took place within Wabanaki country. The fort is outside the registered main sheet.',penobscot);
  add(me,'1615',null,'Penobscot River communities','indigenous','Penobscot accounts describe the death of Bessabez, epidemics, trade and changing alliances. French trading and military activity at Pentagoet from 1635 concerned a particular coastal post. The watershed’s settlements and political boundaries cannot be traced on this artwork.',penobscot);
  add(bay,'1639','1650','Squaw Sachem’s reserved lands at the Mystic Lakes','indigenous','In their Charlestown deed, Squaw Sachem and Webcowit reserved ground on the west side of the Mystic Lakes during her lifetime. The surviving terms distinguish the reserved land and uses from the grant. The western perimeter is unresolved.', 'https://sandbox.arlingtonhistorical.org/wp-content/uploads/2021/05/truemeaningofmenotomy.pdf');
  add(bay,'1684','1687','Wenepoykin’s heirs on the Essex coast','indigenous','The Essex registry identifies the family of Wenepoykin as parties to the Marblehead and Salem deeds. The 1686 Salem deed and witness depositions concern Naumkeag. This is evidence for specific retained rights recognized in transactions.', 'https://salemdeeds.com/NAD/indiandeedsummary_9-20-06.pdf',salem);
  add(bay,'1676',null,'Nonotuck, Pocumtuck and Woronoco after dispersal','indigenous','After the invitation to Schaghticoke in 1676, families continued moving between the Connecticut and Hoosic valleys and communities farther north. Individual tenures after the war cannot be enclosed from these records.', 'https://historicnorthampton.org/topic/native-histories/nonotuck-to-northampton-recovering-indigenous-stories/');
  // Approximate historic town footprints in zoom-5 artwork coordinates.
  // The town lots and jurisdictional bounds describe different extents.
  add(bay,'1635',null,'Newtowne (Cambridge) • occupied village','english',
    'The Cambridge Historical Commission reconstructs the 1635 street grid and palisaded village between Harvard Square and the Charles. This outline represents the occupied core at artwork scale.',
    'https://www.cambridgema.gov/-/media/files/historicalcommission/pdf/slideshows/ss_harvardsquare.pdf',
    [[5430,3397],[5444,3396],[5451,3404],[5446,3417],[5434,3415],[5428,3408]]);
  add(bay,'1635-09-12',null,'Concord • original Musketaquid township','english',
    'The September 2 Old Style court order authorized six miles square. The approximately 36-pixel-per-mile reconstruction uses the historic settlement as an anchor and follows the diagonal orientation described by Walcott, drawing on Danforth’s seventeenth-century plans and surviving corner evidence. The original core remains shown after later additions. The separate Indigenous agreement and customary land uses are part of the same landscape.',
    'https://upload.wikimedia.org/wikipedia/commons/5/5d/Concord_in_the_colonial_period_-_being_a_history_of_the_town_of_Concord%2C_Massachusetts%2C_from_the_earliest_settlement_to_the_overthrow_of_the_Andros_government%2C_1635-1689_%28IA_concordincolonia00wal%29.pdf',
    [[4911,3185],[5049,3020],[5214,3159],[5076,3324]]);
  add(bay,'1636-03-13',null,'Watertown • Charles River settlement and town lands','english',
    'The court order of March 3, 1635/36 Old Style extended town jurisdiction inland from the meetinghouse. The period boundary descriptions locate the settlement between the Charles, the Fresh Pond line and the river weir. The red area represents the eastern town lands in the vicinity of those anchors. The western survey limits and later changes are unresolved on the artwork.',
    'https://tile.loc.gov/storage-services/public/gdcmassbookdig/historicalsketch00whitn/historicalsketch00whitn.pdf',
    [[5295,3360],[5363,3340],[5394,3349],[5416,3390],[5388,3413],[5357,3411],[5327,3401],[5300,3386]]);
  const medfieldRegister = 'https://archive.org/details/historyoftownofm00tild';
  const medfieldLots = [[5211,3801],[5217,3799],[5220,3809],[5217,3814],[5224,3823],
    [5218,3826],[5211,3820],[5207,3815],[5202,3816],[5199,3812],[5207,3809]];
  const boggestowOldGrant = [[5147,3781],[5045,3792],[5054,3935],[5061,3930],
    [5071,3928],[5075,3939],[5087,3943],[5092,3940],[5100,3944],[5115,3945],
    [5119,3932],[5130,3929],[5134,3918],[5144,3910],[5154,3906],[5165,3893],
    [5169,3884],[5165,3865],[5167,3855],[5176,3848],[5183,3849],[5192,3845],
    [5193,3835],[5184,3827],[5173,3819],[5171,3812],[5163,3811],[5161,3804],
    [5156,3806],[5157,3798],[5154,3796],[5158,3793],[5150,3788]];
  add(bay,'1650-06-01','1652','Boggestow • surveyed west-bank Old Grant','deed-extent',
    'On May 22 Old Style the General Court accepted Robert Keayne and Edward Jackson’s survey. From a meadow island north of Boggestow Pond the line ran about three miles west, then south to the Charles. The river closed the tract. The surveyors reported only three and a quarter miles along the west side. The river bends and approximate School Street corner register this outline. The location of the original meadow monument is uncertain.',
    medfieldRegister+'/page/35/mode/2up',boggestowOldGrant);
  add(bay,'1652',null,'Medfield • west-bank meadows and common land','english',
    'Medfield divided the west-bank Broad Meadows for hay and laid a common way through the lots in 1652–53. Outlying farms were destroyed in 1676 and the stone garrison survived. The 1693 assessment lists sixteen west-bank householders. Most land between the holdings remained common or woodland. The outline follows the jurisdiction surveyed in 1650.',
    'https://archive.org/details/historyofmedwaym01jame',boggestowOldGrant);
  const medfieldNewGrant = [[5045,3792],[4976,3800],[4980,3932],[4990,3931],
    [5001,3929],[5008,3931],[5019,3937],[5028,3944],[5041,3941],[5054,3935]];
  add(bay,'1659-06-07','1660-02-16','Medfield • western New Grant','deed-extent',
    'On May 28 Old Style the General Court authorized an addition west of the Old Grant, nominally two miles wide by four long and subject to prior grants. Winthrop Pond and the west side of the Old Grant anchor the approximate bounds. Its southern edge follows the Charles on the historical plan. The authorization preceded the town’s division of the land.',
    medfieldRegister,medfieldNewGrant);
  add(bay,'1660-02-16',null,'Medfield • western division and common highways','english',
    'The February 6, 1659/60 Old Style town meeting voted to divide the New Grant among proprietors by household and estate. In April the town ordered an east–west road north of the Charles and another road through the tract. These acts document town administration of common land and individual lots. Surviving deeds describe woodland within the grant. The outline follows the original division reconstructed on the historical Medway plan.',
    'https://storage.googleapis.com/juniper-media-library/117/2024/09/medway_book_final_04112016.pdf#page=12',medfieldNewGrant);
  add(bay,'1650-06-29','1651-01-11','Dedham Village • Medfield house lots','english',
    'On June 19 Old Style Dedham’s delegates divided thirteen upland house lots. Their register describes the crossroads of the Dedham–Boggestow road and the road toward Natick, the common near Meetinghouse Pond, and frontage along Vine Brook. The ring approximates this village nucleus. Some grantees built later or occupied a different lot. The west-bank grant and distant meadow rights lie outside it.',
    medfieldRegister+'/page/43/mode/2up',medfieldLots);
  add(bay,'1651-01-11',null,'Medfield • government of the village lots','english',
    'On January 1, 1650/51 Old Style, Dedham transferred town government to Medfield’s inhabitants and selectmen. The General Court recognized full town powers in the following May session. The outline follows the original eastern village lots. The 1676 attack burned about half the houses, but garrisons and residents remained, and the town rebuilt.',
    medfieldRegister+'/page/46/mode/2up',medfieldLots);
  add(bay,'1636-08-28','1637','Contentment • seven measured home lots','english',
    'On August 18 Old Style the proprietors confirmed seven twelve-acre home lots surveyed by Thomas Bartlet. Nicholas Phillips’s lot crossed High Street, abutting the Charles on the north and the swamp and burial place on the south. These landmarks locate the village nucleus. The divisions between the seven holdings are approximate.',
    'https://archive.org/details/proceedingsatcel02dedh/page/156/mode/2up',
    [[5440,3668],[5445,3667],[5451,3665],[5456,3667],[5454,3674],[5447,3677],[5440,3674]]);
  add(bay,'1637',null,'Dedham • Charles River village and home lots','english',
    'The original village lots followed High and East streets, Wigwam Brook and the Charles River loop. This outline approximates the occupied core as shown by the lot reconstruction and the state survey. The large Dedham grant included lands much farther south and west, with settlements that developed at different times.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/ded.pdf',
    [[5435,3662],[5440,3667],[5446,3667],[5452,3665],[5458,3667],[5459,3674],
      [5467,3684],[5477,3692],[5473,3698],[5466,3691],[5455,3682],[5448,3678],[5435,3677]]);
  const dedhamIsland = [[5415,3618],[5421,3606],[5424,3607],[5428,3610],
    [5431,3611],[5436,3612],[5440,3616],[5442,3617],[5444,3621],[5445,3626],
    [5447,3632],[5447,3636],[5446,3639],[5445,3642],[5445,3646],[5446,3649],
    [5446,3653],[5445,3656],[5444,3659],[5443,3661],[5435,3661],[5433,3659],
    [5430,3655],[5426,3653],[5423,3650],[5419,3649],[5418,3646],[5417,3643],
    [5415,3641],[5416,3638],[5418,3637],[5417,3634],[5420,3631],[5420,3629],
    [5418,3627],[5417,3625],[5419,3622],[5418,3620]];
  add(bay,'1652',null,'Dedham Island • town-managed upland and meadow','english',
    'Dedham’s proprietors already maintained fields, fences and a way through the Charles River neck in the 1640s. In 1652 the town authorized cutting Long Ditch across Broad Meadows to drain common grazing land. The ditch, completed by 1653, and the outer river loop identify the district on the town water-trail map. Indigenous landholding interests persisted alongside the town’s administration.',
    'https://www.mass.gov/doc/section-3-cutler-park-reservation/download',dedhamIsland);
  add(bay,'1680-04',null,'Dedham Island • Nahaton family conveyance','deed-extent',
    'William Nahaton, his brothers Peter and Benjamin and their sisters conveyed family interests in land extending from the Great Falls of the Charles toward the Natick sawmill brook. Accounts date the transaction April 13 or 14 Old Style. Consideration included land near the falls. The river island is one identifiable part of the much larger transaction. An exact perimeter of the whole deed and its reserved land remains unresolved.',
    'https://ldsgenealogy.com/MA/The-early-records-of-the-town-of-Dedham-Massachusetts-1659-1673-Volume-4.htm',dedhamIsland);
  add(bay,'1629',null,'Salem • North and South River town core','english',
    'The first meetinghouse dates to 1629. The original layout occupied the peninsula between the North and South rivers. This outline follows the illustrated peninsula near the meetinghouse and early house lots. Outlying farms and later towns had distinct limits.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/sal.pdf',
    [[5918,2967],[5932,2954],[5963,2955],[5972,2965],[5962,2973],[5949,2978],[5940,2987],[5928,2981]]);
  add(bay,'1630',null,'Charlestown • Town Hill and harbor settlement','english',
    'The Massachusetts Historical Commission locates the seventeenth-century town grid and Great House at Town Hill, near City Square on the Mishawum peninsula. The outline covers the original village vicinity between the rivers. Inland town lands and later filled shoreline are outside this footprint.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/bos.pdf',
    [[5568,3346],[5581,3341],[5594,3348],[5606,3361],[5594,3373],[5581,3369],[5567,3358]]);
  add(bay,'1634',null,'Ipswich • Meetinghouse Green and river village','english',
    'The incorporated town developed a village at Meetinghouse Green and along the river, with early lots following the High Street and North Main corridors. This outline is limited to the village vicinity. Ipswich administered lands elsewhere and Masconomet retained a distinct Indigenous authority.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/ips.pdf',
    [[6144,2653],[6160,2651],[6173,2660],[6176,2671],[6164,2681],[6150,2678],[6140,2666]]);
  // Fit the Essex shore villages to the Merrimack entrance, Parker River
  // crossing, and the two ends of Plum Island on the illustrated coastline.
  add(bay,'1635',null,'Newbury • Lower Green and Parker River landing','english',
    'English households settled on the north bank of the Parker River in 1635. The outline approximates the first lots around Lower Green and the lane leading to the landing. Some families stayed when the town established a new center in 1642. The outer marshes and scattered fields had separate allotments.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/new.pdf',
    [[5987,2455],[5997,2451],[6008,2453],[6016,2460],[6011,2465],[6003,2462],[5993,2462]]);
  add(bay,'1642',null,'Newbury • Upper Green settlement','english',
    'The town laid out Upper Green in 1642 as a training ground and new civic center north of its first Parker River settlement. This outline follows the village around the green. The state survey dates recorded house and farm allotments in New Town to 1645. The inland common and the intervening farms are outside this reconstruction.',
    'https://www.newburyma.gov/DocumentCenter/View/2208/Upper-Green-National-Historical-Registry-District-PDF',
    [[5968,2405],[5976,2399],[5985,2405],[5992,2416],[5986,2420],[5976,2414]]);
  add(bay,'1639',null,'Salisbury • first division around the Green','english',
    'The first division assigned house lots along the circular road around the Green, now identifiable by Mudnock Road and the Ferry Road and Beach Road approaches. The outline approximates these lots on the north side of the Merrimack. Outlying grants, pasture and salt marsh had separate boundaries.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/sls.pdf',
    [[5967,2304],[5972,2296],[5986,2296],[5996,2300],[5994,2309],[5985,2315],[5976,2315]]);
  add(bay,'1643',null,'Rowley • registered village house lots','english',
    'Rowley was settled in 1639. Its 1643 register lists fifty-nine householders. The largest cluster of lots followed Bradford, Wethersfield and Holme streets. The outline approximates that cluster inland from the tidal Rowley River. The separate meadow, planting-field and mill allotments are outside it.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/row.pdf',
    [[5942,2542],[5955,2539],[5965,2546],[5971,2556],[5962,2560],[5955,2552],[5946,2553]]);
  // The connecting segments pass through water so the shared land mask
  // supplies the actual island shore and channels at every zoom level.
  add(bay,'1649-10-27',null,'Plum Island • Ipswich, Newbury and Rowley commons','english',
    'The October 17 Old Style General Court grant assigned two fifths of Plum Island to each of Ipswich and Newbury, and one fifth to Rowley. Towns regulated grazing and hay cutting here. The outline follows the barrier island between the Merrimack and Ipswich entrances. Changes in the shoreline and the internal divisions prevent an exact seventeenth-century parcel map. The order concerns the towns’ rights and supplies no evidence of an Indigenous surrender.',
    'https://historicipswich.net/history-of-plum-island/',
    [[6034,2345],[6046,2354],[6034,2355],[6034,2357],[6041,2372],[6044,2384],[6049,2392],
      [6057,2399],[6061,2412],[6059,2425],[6055,2433],[6055,2443],[6051,2449],[6051,2454],
      [6064,2455],[6059,2459],[6059,2466],[6064,2485],[6064,2492],[6061,2500],[6062,2510],
      [6070,2526],[6076,2532],[6077,2543],[6085,2549],[6083,2553],[6083,2559],[6091,2568],
      [6092,2576],[6100,2578],[6100,2581],[6106,2584],[6120,2585],[6114,2586],[6113,2588],
      [6106,2589],[6102,2590],[6110,2595],[6105,2600],[6116,2604],[6124,2604],[6133,2597],
      [6135,2594],[6135,2590],[6125,2561],[6114,2542],[6107,2525],[6099,2498],[6091,2480],
      [6090,2465],[6086,2449],[6072,2405],[6074,2373],[6062,2355],[6046,2345]]);
  const islandFarms = 'https://www.nps.gov/boha/learn/historyculture/farming.htm';
  const nahant = [[5846,3219],[5859,3219],[5874,3223],[5863,3240],[5866,3246],[5907,3245],
    [5923,3268],[5918,3280],[5848,3280],[5848,3248],[5852,3237]];
  add(bay,'1634','1657','Nahant • Saugus common pasture','english',
    'William Wood’s 1634 account describes Saugus settlers keeping cattle, goats and swine behind a fence on the neck at the end of the long beach. The outline follows Little and Great Nahant beyond the beach. Later witnesses gave conflicting testimony about Thomas Dexter’s claimed purchase from Black Will and the settlers’ right to use the common.',
    'https://ldsgenealogy.com/MA/books/History-of-Lynn-Essex-County-Massachusetts-including-Lynnfield-Saugus-Swampscot-and-Nahant-1629-1864-part-14.htm',nahant);
  add(bay,'1657',null,'Nahant • Lynn planting lots and common pasture','english',
    'Lynn assigned temporary planting lots to householders. Town rules required sowing grass before returning the land to common pasture and forbade building on the lots. The state survey and the contested testimony distinguish the town’s management from Dexter’s disputed title. No change to the peninsula’s outer extent is implied.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/nah.pdf',nahant);
  const deerIsland = [[5803,3422],[5798,3427],[5809,3432],[5822,3447],[5828,3447],[5827,3433],[5812,3422]];
  const thompsonIsland = [[5737,3500],[5717,3517],[5723,3520],[5719,3523],[5725,3528],[5731,3528],[5740,3506],[5749,3500]];
  const peddocks = [[5862,3544],[5857,3546],[5856,3557],[5845,3572],[5831,3573],
    [5829,3575],[5833,3581],[5839,3581],[5855,3580],[5853,3573],[5859,3566],[5862,3558],[5872,3550],[5872,3545],[5870,3544]];
  add(bay,'1633-04-11',null,'Noddle’s Island • Maverick farm and reserved wood rights','english',
    'On April 1 Old Style the court granted Noddle’s Island to Samuel Maverick with an annual rent. Boston and Charlestown inhabitants retained the right to gather wood on its southern side. The red area follows the island across the channel from Shawmut, before the filling of East Boston. The 1640 decision about tidal flats falls outside the drawn land.',
    'https://www.nps.gov/boha/learn/historyculture/timbering.htm',
    [[5715,3343],[5708,3347],[5705,3351],[5675,3352],[5672,3354],[5671,3357],[5673,3360],[5674,3368],
      [5667,3383],[5673,3397],[5678,3402],[5697,3402],[5702,3398],[5702,3394],[5690,3390],[5690,3384],
      [5692,3382],[5696,3381],[5697,3379],[5711,3378],[5718,3376],[5716,3373],[5699,3371],[5699,3370],
      [5705,3369],[5712,3361],[5721,3360],[5725,3356],[5729,3349],[5724,3343]]);
  add(bay,'1634-09-13','1642-04-19','Peddocks Island • Charlestown pasture','english',
    'The September 3 Old Style lease put this island under Charlestown for pasture. The National Park Service records early cattle grazing. A conditional assignment to Nantasket followed in 1641, and commissioners named its planters in 1642. The outline includes the island heads between Houghs Neck and Nantasket, with tidal bars shown as on the artwork.',
    'https://irma.nps.gov/DataStore/FileSource/Get/2288324?filename=BOHA_Peddocks+Island_CLI+Park+Report_2021rev.pdf',peddocks);
  add(bay,'1642-04-19',null,'Peddocks Island • Nantasket planting allotments','english',
    'On April 9 Old Style commissioners authorized Nantasket planters to plant on Peddocks and provided for later four-acre allotments. Compensation was due if the final division moved a planter. Fishing stages remained open for use and part of the island continued as common ground. The change reassigned the same island.',
    'https://upload.wikimedia.org/wikipedia/commons/1/15/Records_of_the_governor_and_company_of_the_Massachusetts_bay_in_New_England_-_Printed_by_order_of_the_legislature_%28IA_cu31924091024582%29.pdf',peddocks);
  add(bay,'1636-11','1675-11-09','Deer Island • Boston woodlot and tenant farm','english',
    'Boston’s November 1636 order regulated the townspeople’s cutting of wood across Deer Island. The town later leased the farm and in 1655 restricted cutting to supply the tenant. The shore below Pulling Point fixes the island’s local extent.',
    'https://www.nps.gov/boha/learn/historyculture/timbering.htm',deerIsland);
  add(bay,'1675-11-09','1677','Deer Island • colonial confinement and release','english',
    'Daniel Gookin dates the forced embarkation of Natick families to October 30 Old Style. The colony imprisoned Indigenous people on Deer and Long islands, where many died from exposure and hunger. In May 1676 the General Court authorized removal to the mainland. People left at different times. This island outline identifies where the colony exercised that power.',
    'https://historicipswich.net/wp-content/uploads/2021/12/894f4-gookin-praying-indians-account.pdf',deerIsland);
  add(bay,'1677',null,'Deer Island • Boston after wartime confinement','english',
    'By 1677 the wartime confinement had ended. Boston continued to administer Deer Island. The island remained significant to the descendants of the Indigenous families imprisoned there in 1675–76.',
    'https://www.nps.gov/places/deer-island.htm',deerIsland);
  add(bay,'1639',null,'Long Island • Boston planting lots','english',
    'Boston’s records locate tenant planting lots on this island by 1639, following the 1634 grant. Farm fields, orchards and pastures are documented through the end of the century. Colonial officials also confined Indigenous families here during the war of 1675–76. The shoreline limits the area of Boston’s administration. Individual leases cannot be separated on this sheet.',
    islandFarms,[[5818,3474],[5799,3495],[5793,3517],[5786,3525],[5797,3525],[5808,3518],[5814,3492],[5826,3478],[5825,3474]]);
  add(bay,'1649-04',null,'Spectacle Island • Boston school-rent lots','english',
    'Boston townspeople had cleared land here by 1640. In April 1649 fifteen holders undertook to pay the town sixpence per acre annually for the school or forfeit their lots. The outline follows the two drumlins and their narrow connecting bar. The lot boundaries and the original tidal shoreline remain approximate.',
    'https://upload.wikimedia.org/wikipedia/commons/a/a9/Catalogue_of_the_Boston_Public_Latin_School%2C_established_in_1635_-_with_an_historical_sketch_%28IA_catalogueofbosto00bostrich%29.pdf',
    [[5754,3482],[5760,3478],[5774,3479],[5774,3485],[5768,3491],[5772,3497],[5769,3502],[5759,3501],[5759,3491]]);
  add(bay,'1639','1648','Thompson Island • Dorchester school rents','english',
    'David Thompson established a trading post on the island in 1626. In 1639 Dorchester voted to use the island rent for a school. The outline shows the town-administered island beside the mouth of the Neponset. The precise limits of the earlier post are unknown.',
    'https://ldsgenealogy.com/MA/books/History-of-the-town-of-Dorchester-Massachusetts-part-28.htm',thompsonIsland);
  add(bay,'1648',null,'Thompson Island • court award to John Thompson','english',
    'The court awarded the island to John Thompson as heir of David in 1648, ending Dorchester’s school revenues there. A notarial instrument from that year identifies the island as his property. The island continued under colonial jurisdiction and was used for husbandry. Its Indigenous occupants before colonization and the later Native claim mentioned in testimony are distinct from the English succession.',
    'https://ldsgenealogy.com/MA/books/Volume-relating-to-the-early-history-of-Boston-containing-the-Aspinwall-notarial-records-from-1644-to-1651-part-13.htm',thompsonIsland);
  add(bay,'1635-09-28',null,'Hingham • Town Street and Broad Cove lots','english',
    'The house lots drawn September 18 Old Style lay along Town Street and extended toward Broad Cove Lane. The town’s harbor history and early lot map place this occupied strip at the head of the inner harbor. The polygon approximates that strip on the artwork.',
    'https://www.hingham-ma.gov/839/History-of-Hingham-Harbor',
    [[5899,3647],[5905,3638],[5929,3640],[5935,3649],[5922,3659],[5904,3657]]);
  add(bay,'1633',null,'Dorchester • Allen’s Plain and Savin Hill','english',
    'The original village ran from the first meetinghouse on Allen’s Plain toward Savin Hill. The survey documents estates on the hill by 1633. The ribbon approximates the early house corridor and ends at the illustrated shore.',
    'https://www.cityofboston.gov/Images_Documents/Guide%20to%20the%20Town%20of%20Dorchester%20records_tcm3-30011.pdf',
    [[5562,3545],[5577,3543],[5594,3550],[5604,3564],[5594,3574],[5577,3569],[5565,3559]]);
  add(bay,'1632',null,'Roxbury • meetinghouse village and Fort Hill','english',
    'The survey locates the early meetinghouse at Eliot Square, the defensive site at Fort Hill and nearby houses above Boston Neck. The polygon represents the occupied ridge around the meetinghouse and fort. The later farms and outlying town lands extend beyond it.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/bos.pdf',
    [[5516,3495],[5531,3493],[5542,3502],[5544,3515],[5530,3526],[5515,3519]]);
  add(bay,'1633','1643-03-17','Scituate • palisaded Kent Street settlement','english',
    'The state survey records nine palisaded houses along Kent Street at the harbor in 1633. The outline follows the settled road behind First Cliff, near the rise at Meeting House Lane. The March 1643 court survey supplies the larger jurisdiction.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/sci.pdf',
    [[6219,3792],[6225,3788],[6229,3796],[6228,3806],[6223,3814],[6219,3812]]);
  add(bay,'1636',null,'Weymouth • North Weymouth settlement','english',
    'The state survey locates the early settlement around North and Sea streets at the head of the harbor between the Fore and Back rivers. The 1630s town incorporated a much larger area. This schematic polygon represents the northern settlement core.',
    'https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/wey.pdf',
    [[5823,3676],[5834,3675],[5848,3682],[5858,3694],[5849,3703],[5831,3699],[5825,3691]]);
  // Generalized deed extents use the river frontage and approximate inland
  // distances on the artwork. Dashes signal the limits of that reconstruction.
  add(bay,'1653-09',null,'Nonotuck west-bank deed • Northampton','deed-extent',
    'Seven Nonotuck signatories conveyed land from Saukwonk below the Manhan to Masquomp near Capawonk, approximately nine miles west from the river. The outer line and brook mouths are schematic. Pynchon owed sixteen acres of plowed land on the east bank and the deed allowed another spring of planting on the west. The extent depicts the deed and its reservations.',
    'https://historicnorthampton.org/topic/native-histories/nonotuck-to-northampton-recovering-indigenous-stories/',
    [[2672,3370],[2990,3378],[2990,3420],[3010,3458],[2990,3480],[2974,3520],[2956,3554],[2965,3595],[2647,3591]]);
  add(bay,'1658-12-25',null,'Nolwotogg east-bank deed • Hadley','deed-extent',
    'The deed describes land between Fort River and Mohawk Brook, from the Connecticut east about nine to ten miles. The mouths and back line are generalized on the artwork. The signatories retained a cornfield and rights to fish, hunt, trap, camp and take firewood.',
    'https://www.digitalamherst.org/exhibits/show/before1759/indiandeeds',
    [[3011,3180],[3335,3175],[3340,3432],[3001,3420],[2989,3380],[2993,3340],[3000,3308],[3013,3280],[3004,3240]]);
  add(bay,'1660-07-10',null,'Cappowoungonuck to Mincomonk deed • Hatfield','deed-extent',
    'Umpanchala conveyed west-bank land above Northampton from the Mill River vicinity to Mincomonk, running nine miles west. The marked trees and exact northern river point are unresolved. The schematic deed extent includes reserved planting land and continued hunting, fishing, camping and wood gathering.',
    'https://www.emergingamerica.org/media/source-deed-hadley-1660.pdf',
    [[2681,3177],[2999,3190],[3001,3240],[3010,3280],[2993,3320],[2987,3359],[2990,3378],[2672,3370]]);
  add(bay,'1665',null,'Dedham proprietors’ initial grant • Deerfield','deed-extent',
    'Massachusetts allotted 8,000 acres to the Dedham proprietors and Joshua Fisher surveyed the first tract in the mid-1660s. This schematic footprint locates that original allotment at the Deerfield River floodplain and uses the recorded acreage for scale. Chauk and other Pocumtuck landholders signed separate deeds from 1667. Chauk retained hunting, fishing and gathering. The outline leaves later additions and individual reserves unresolved.',
    source.reoccupation,
    [[2868,2915],[3023,2912],[3044,2966],[3034,3015],[2959,3030],[2872,3010]]);
  add(bay,'1670-04-24',null,'Westfield • surveyed Woronoco township','english',
    'The Springfield committee’s return of April 14 Old Style lays out a five-mile northern line between East and West mountains, a nine-mile south-southwest course and a four-mile southern line. The outline estimates the ridge and the lost tree monuments using the Woronoco valley as the anchor. Alquat’s 1669 conveyance and the subsequent reserved-meadow agreement cover particular land and rights within this jurisdiction.',
    'https://upload.wikimedia.org/wikipedia/commons/6/60/Books_from_the_Library_of_Congress_%28IA_westfieldjubilee00westm%29.pdf',
    [[2494,3749],[2674,3749],[2550,4048],[2406,4048],[2447,3886]]);
  const sudburyHistory = 'https://www.jch.com/sudbury/HudsonSudbury1889.html';
  const waylandAtlas = 'https://www.wayland.ma.us/DocumentCenter/View/15205/Historic-Settlement-Atlas-Wayland-375th-Anniversary-Maps#page=4';
  // Plate 4 shows the separate colonial grants around the Sudbury River,
  // Heard Pond, Dudley Pond and Lake Cochituate. Its dashed town line is modern.
  const jennisonFarm = [[5147,3480],[5160,3483],[5152,3505],[5139,3524],
    [5124,3518],[5128,3509],[5131,3506],[5130,3501],[5137,3494],[5142,3488],[5143,3483]];
  const dunsterFarm = [[5106,3469],[5147,3480],[5143,3483],[5142,3488],
    [5137,3494],[5130,3501],[5131,3506],[5128,3509],[5124,3518],[5116,3517],
    [5108,3521],[5101,3528],[5098,3534],[5093,3534],[5086,3523],[5080,3488],
    [5086,3481],[5091,3481],[5092,3477],[5098,3477],[5101,3475],[5105,3476]];
  const gloverFarm = [[5055,3456],[5106,3469],[5105,3476],[5101,3475],
    [5098,3477],[5092,3477],[5091,3481],[5086,3481],[5080,3488],[5074,3495],
    [5076,3498],[5075,3505],[5081,3510],[5081,3514],[5077,3518],[5075,3523],
    [5071,3524],[5069,3519],[5067,3515],[5063,3519],[5060,3517],[5056,3508],
    [5054,3499],[5056,3491],[5054,3482],[5055,3477],[5059,3473],[5064,3476],
    [5065,3472],[5069,3468],[5067,3467],[5065,3470],[5061,3471],[5058,3467]];
  add(bay,'1638','1657-04-18','Cochituate • Jennison grant','deed-extent',
    'The General Court granted Captain William Jennison 200 acres for service in the Pequot War. Wayland’s settlement atlas locates the tract east of the Pond Farm, between a brook and the old Watertown side. The drawn perimeter is approximate. The grant alone gives no date for occupation.',
    waylandAtlas,jennisonFarm);
  add(bay,'1657-04-18',null,'Cochituate • Rice family holdings on the Jennison tract','english',
    'Edmund Rice purchased Jennison’s tract on April 8 Old Style. The farm formed the eastern part of a group of holdings worked by Rice’s family. Cochituate out-dwellers participated in Sudbury’s town obligations before formal annexation in 1723. The map follows the historical grant outline near the Watertown side. Occupation during wartime evacuations is uncertain.',
    sudburyHistory,jennisonFarm);
  add(bay,'1642-09-23',null,'Cochituate • occupied Dunster Pond Farm','english',
    'Rice’s six-year farm lease dated September 13 Old Style required an increasing annual rent in grain. A later lease and sale kept the farm under English management. The estate lay between Cochituate Pond and the Jennison tract. Sources disagree on the nominal grant acreage and the year of Rice’s subsequent purchase. The outline locates the farm using the settlement atlas. It represents management of fields and woods.',
    'https://tile.loc.gov/storage-services/public/gdcmassbookdig/historyofframing00barry/historyofframing00barry_bw.pdf',dunsterFarm);
  add(bay,'1640-10-17','1647-10-09','Cochituate • Glover court grant','deed-extent',
    'On October 7 Old Style the General Court ordered a 600-acre allowance laid out outside Sudbury’s southern addition, between the town bounds and the Cochituate watercourse. The later farm survey returned a larger acreage. The atlas locates the eventual farm between the Sudbury River, brook and ponds.',
    waylandAtlas,gloverFarm);
  add(bay,'1647-10-09','1657-10-09','Cochituate • John Glover farm under lease','english',
    'The surviving lease gave Edmund Rice the farm from September 29, 1647 through September 29, 1657 Old Style. It specifies the Sudbury line, Cochituate Brook, two ponds, fields, fences and the river. Rice was required to maintain fencing and build. These terms locate an operating farm and distinguish it from the earlier grant.',
    'https://www.colonialsociety.org/node/1203',gloverFarm);
  add(bay,'1657-10-09','1697','Cochituate • Glover and Appleton estate','english',
    'Rice’s documented lease expired. The estate passed through John Glover and Priscilla Appleton, his sister, and was subsequently known as the Appleton Farm. Occupancy by particular tenants between the lease and the next recorded sale is uncertain.',
    sudburyHistory,gloverFarm);
  add(bay,'1697',null,'Cochituate • division of Appleton Farm','english',
    'John Appleton and his wife sold the estate, estimated at 960 acres, to Thomas Brown, Thomas Drury and Caleb Johnson of Sudbury. Subsequent divisions put holdings on both sides of the later Framingham town line. The outline shows the estate acquired jointly. Its internal allotment lines remain unresolved.',
    sudburyHistory,gloverFarm);
  const pelhamFarm = [[5064,3414],[5070,3414],[5075,3412],[5079,3415],
    [5085,3413],[5088,3410],[5092,3410],[5095,3407],[5098,3415],[5101,3420],
    [5098,3428],[5100,3434],[5102,3440],[5096,3439],[5092,3444],[5088,3443],
    [5086,3439],[5088,3436],[5083,3432],[5085,3429],[5084,3425],[5080,3420],
    [5076,3419],[5073,3422],[5073,3428],[5066,3423]];
  add(bay,'1639',null,'Sudbury • Pelham and Walgrave island grant','deed-extent',
    'Herbert Pelham and William Walgrave received the farm between the Great River, the pond later called Heard Pond and the surrounding marshes. The Wayland atlas reconstructs a 400-acre grant. Pelham himself lived in Cambridge. This event records the private grant within the broader Sudbury landscape.',
    waylandAtlas,pelhamFarm);
  const riceEnd = [[5071,3524],[5075,3523],[5078,3519],[5081,3515],
    [5083,3510],[5086,3522],[5093,3534],[5083,3527],[5077,3540],[5074,3541],
    [5071,3539],[5069,3541],[5063,3543],[5061,3542],[5060,3536],[5063,3532],[5070,3528]];
  add(bay,'1652','1662','Cochituate Brook • Rice grant','deed-extent',
    'The General Court granted land to Edmund Rice near Cochituate Brook. Wayland’s grant atlas locates Rice’s tract south of the Glover farm at the pond and brook. Framingham histories also distinguish another grant and later property called New Trouble. The outline identifies only the district shown on the atlas.',
    waylandAtlas,riceEnd);
  add(bay,'1662',null,'Cochituate Brook • Rice and Bent farm district','english',
    'Henry Rice held and settled the tract near the brook. In 1662 he sold John Bent land at the ford west of the old Connecticut Path, where Bent built his house. The two farms give evidence of settled and divided land. The exact boundary between them is unresolved. The 1670s war temporarily displaced outlying settlers. Bent subsequently acquired additional land and served in Framingham town government.',
    'https://biographies.framinghamhistory.org/category/17century/',riceEnd);
  add(bay,'1673-03-20',null,'Cochituate Brook • Indigenous deed to Henry Rice','deed-extent',
    'A deed dated March 10, 1672/73 Old Style confirmed an interest in land south of Cochituate Brook to Henry Rice. The English farms predated this transaction. The identity of each grantor and the extent common to the deed and the earlier court grant require the original instrument.',
    'https://archive.org/details/historyofframing00temp',riceEnd);
  // Fit the historical grant diagram to the Sudbury River corridor, the
  // Assabet valley, and the old road below Wayland. Corners are approximate.
  const sudburyOriginal = [[4975,3180],[5146,3237],[5160,3421],
    [5099,3417],[4975,3440]];
  const sudburySouth = [[4975,3440],[5099,3417],[5160,3421],
    [5170,3460],[5033,3471],[4975,3470]];
  const sudburyWest = [[4908,3157],[4975,3180],[4975,3470],[4908,3470]];
  add(bay,'1638-09-16','1639-09-14','Sudbury • first plantation bounds','english',
    'The September 6 Old Style court session authorized the plantation and appointed men to set out its bounds. The outline reconstructs the first grant between Concord, Watertown’s western country and the ridge near Nobscot. The occupied early house lots clustered east of the Sudbury River.',
    sudburyHistory,sudburyOriginal);
  add(bay,'1639-09-14',null,'Sudbury • original township','english',
    'The September 4 Old Style court session named Sudbury and authorized division of land. The outline approximates the original grant in the historical reconstruction. Later additions to the south and west have separate records.',
    sudburyHistory,sudburyOriginal);
  add(bay,'1640-05-23',null,'Sudbury • southern enlargement','deed-extent',
    'The General Court allowed an additional southerly mile after a survey found a deficiency, subject to earlier grants and room for another plantation. The outline follows the Sudbury Historical Society’s grant diagram approximately. Separately granted parcels remain unresolved.',
    'https://jch.com/sudbury/Grants.html',sudburySouth);
  add(bay,'1649','1651-12-07','Sudbury • two-mile western grant','deed-extent',
    'The General Court granted two miles west of Sudbury, subject to William Browne’s prior farm. This is the claimed extension shown in the historical grant diagram. The location of the prior farm’s precise corners is unresolved.',
    sudburyHistory,sudburyWest);
  add(bay,'1651-12-07',null,'Sudbury • western tract under town administration','english',
    'The November 27 Old Style town meeting levied a rate to pay for laying out the two-mile western grant and agreed to an allocation rule. The outline represents the district where the town acted. The lot division and occupation developed over time, and Indigenous proprietors signed a separate instrument in 1684.',
    sudburyHistory,sudburyWest);
  add(bay,'1684-10-25',null,'Sudbury • Indigenous deed for the western tract','deed-extent',
    'An instrument dated July 11 Old Style was acknowledged on October 15, with some other signatures and acknowledgments recorded separately. Named Indigenous proprietors included Jehojakim, John Magnus, Mary Nepamun, Dorothy Wexneto and members of the Speen family. The deed confirms title claimed by the English occupants and applies to the same approximate two-mile district.',
    sudburyHistory,sudburyWest);
  const readingCore = [[5598,3068],[5607,3061],[5615,3065],
    [5623,3076],[5611,3083],[5599,3077]];
  const readingHistory = 'https://wakefieldhistory.org/2016/12/13/history-of-wakefields-old-burying-ground/';
  add(bay,'1639','1644-06-20','Lynn Village • Lake Quannapowitt settlement','english',
    'The first English homes of Lynn Village clustered on the south shore of the Great Pond, present Lake Quannapowitt. The polygon approximates the village near the later meetinghouse and burial ground. The broader plantation and Indigenous use of the area had distinct extents.',
    readingHistory,readingCore);
  add(bay,'1644-06-20',null,'Reading • first town center at Lake Quannapowitt','english',
    'The June 10 Old Style town establishment renamed Lynn Village Reading. The outline retains the documented south-shore core in present Wakefield. It does not represent the larger original town, which also included later Reading and North Reading.',
    'https://www.readingma.gov/DocumentCenter/View/19106/Reading-Arts-and-Culture-Action-Plan-2025-PDF',readingCore);

  window.authorityRecords.push(...records);
}

// The Penobscot and Pemaquid estuaries have no registerable coastline on the
// main sheet. The regional index preserves their governments and separate dates.
{
  const region = 'Maine';
  const castine = 'https://www.walkwhere.org/archives/fort-pentagoet-contested-territory';
  const pemaquid = 'https://www.maine.gov/dacf/parksearch/PropertyGuides/PDF_GUIDE/colonialpemaquidbrochure.pdf';
  const papers = 'https://www.maine.gov/dacf/parks/discover_history_explore_nature/history/colonialpemaquid/research/books/Papers_Relating_to_Pemaquid_and_Parts_Ad.pdf';
  for (const [from, until, name, status, detail, url] of [
    ['1629','1635','Plymouth trading house on the Bagaduce','english','Plymouth traders operated on the Penobscot estuary. The excavated post provides a locality within Penobscot country.', 'https://www.maine.gov/dacf/municipalplanning/comp_plans/Castine_2024.pdf'],
    ['1635','1654','French trading fort at Pentagoet','french','Archaeology identifies a fortified commercial post where the Bagaduce meets the Penobscot. Its garrison governed the post. Penobscot people continued to control access and exchange in the wider river country.',castine],
    ['1654','1670','English possession of Pentagoet','english','English forces captured the French post in 1654. Local occupation was intermittent. The return provided for at Breda in 1667 took place in 1670.',castine],
    ['1670','1674','Acadian government at Pentagoet','french','Grandfontaine reoccupied the fort and maintained a small garrison. Chambly succeeded him. The defensible extent is the post on the estuary.','https://www.biographi.ca/en/bio/22?revision_id=13'],
    ['1674','1675','Dutch seizure of Pentagoet','contested','Aernoutsz’s privateers captured the fort and removed the French governor. Its destruction and the failure to maintain a garrison leave no evidence of sustained Dutch administration on the Penobscot.','https://www.atlasofmutualheritage.nl/page/9563/pentagouet-fort'],
    ['1675','1699','Madockawando, Saint-Castin and the Penobscot','indigenous','Kinship, trade and diplomacy at the estuary linked Saint-Castin with Madockawando. Both led Penobscot forces in 1690. English and French claims did not settle which government could dispose of Penobscot land.','https://www.biographi.ca/en/bio/594?revision_id=31736'],
    ['1500','1676','Wawenock communities of the Damariscotta estuary','indigenous','Long occupation and the oyster middens locate Indigenous communities at the river. French and English fisheries appeared along the coast. The earlier distributions of authority between neighboring estuaries are unresolved.','https://www.damariscotta.maine.gov/277/Town-History'],
    ['1664','1677','Duke of York’s Pemaquid claim','claim','The grant included Pemaquid. Massachusetts asserted a competing jurisdiction during the Dutch restoration at New York. An English garrison under New York authority followed only after wartime abandonment.',papers],
    ['1676','1677','Wabanaki attacks and evacuation at Pemaquid','contested','Warfare forced the colonists to leave the river settlement. No survey distinguishes control of particular houses, fields or fishing stations after the evacuation.',pemaquid],
    ['1677','1687','Fort Charles and Pemaquid under New York','english','A garrison protected a resettled local community. The 1683 county act provided for representation from Cornwall. The royal transfer to the Dominion came later.',papers],
    ['1687','1689','Pemaquid under Dominion officials','english','The royal order transferring the fort and country from New York to the Dominion was implemented by 1687. The fortified settlement marks the extent securely occupied.','https://publications.newberry.org/ahcb/documents/ME_Consolidated_Chronology.htm'],
    ['1689','1692','Wabanaki capture of Fort Charles','contested','Wabanaki forces took the fort and the English abandoned the settlement for three years. This military outcome leaves inland boundaries unresolved.','https://www.maine.gov/dacf/parks/discover_history_explore_nature/history/colonialpemaquid/fort_charles.shtml'],
    ['1692','1696','Massachusetts garrison at Fort William Henry','english','Massachusetts built a new fort on the Pemaquid River. Its garrison held the site until 1696.',pemaquid],
    ['1696',null,'Wabanaki and French victory at Pemaquid','contested','French and Wabanaki forces took Fort William Henry. English garrison occupation ended, and the settlement remained abandoned through 1700. The victory supplies no division of the surrounding coast.',pemaquid],
  ]) window.authorityRecords.push({region, from, until, name, status, detail, url});
}

{
  const region = 'Northern edge';
  for (const [from, until, name, status, detail, url] of [
    ['1609','1610','Champlain and Indigenous allies at Bitawbagw','claim','Champlain traveled with Indigenous allies and claimed the region for France. A military encounter near the lake documents an alliance and conflict. There was no resident French garrison on the lake at this date.','https://vermonthistory.org/new-frontier-the-french-in-vermont'],
    ['1666-07','1669','French garrison at Fort Sainte Anne','french','The Carignan-Salières regiment built this post on Isle La Motte. Excavation and records locate the garrison on one island in a lake used by Western Abenaki and Mohawk communities. The island cannot be registered on this sheet.','https://vtarchaeology.org/wp-content/uploads/VAS_Vol15_Jamison.pdf'],
    ['1669','1690','Isle La Motte after the last documented occupation','unresolved','Evidence of garrison occupation ends around 1668. Accounts differ on the year of abandonment. By 1690 the fort was in ruins. No continuous French occupation is inferred from the earlier garrison.','https://www.vtarchaeology.org/wp-content/uploads/v7_ch3_reduced.pdf'],
  ]) window.authorityRecords.push({region, name, from, until, status, detail, url});
}

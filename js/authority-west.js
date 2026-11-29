// Geometry is in zoom-5 artwork pixels. See reports/authority-west.md for registration.
// The visible Staten Island landmass, clipped to the illustrated sheet.
// The northwestern edge follows the Kill van Kull and the Arthur Kill.
const statenIslandGrantRing = [[65,7380],[91,7353],[128,7335],[171,7343],
  [204,7341],[246,7328],[283,7324],[323,7326],[337,7363],
  [348,7405],[351,7444],[326,7492],[303,7545],[254,7561],
  [226,7595],[151,7632],[65,7636]];
{
  const hudson = 'Hudson Valley and Manhattan';
  const island = 'Long Island';
  const archive = 'https://encyclopedia.nahc-mapping.org/document/';
  const mohican = 'https://www.mohican.com/wp-content/uploads/2025/07/Tribal-History-Timeline_Mohican.Com_.pdf';
  const montauk = 'https://preservationlongisland.org/wp-content/uploads/2018/08/McGovern-2015-Disrupting-the-Narrative_-Labor-and-Survivance-for-the-Montaukett.pdf';
  const fortCourt = 'https://www.newnetherlandinstitute.org/application/files/4616/8372/5016/Fort_Orange_Records_16561678.pdf';
  const transfer = 'https://www.archives.nyc/blog/2017/5/4/the-dutch-the-english-part-4-invasion';
  const restored = 'https://www.archontology.org/nations/us/new_york/01_polity_1673_74.php';
  const localCourts = 'https://history.nycourts.gov/about_period/local-courts-in-new-netherland/';
  const oaths = archive + 'minute-qualifying-magistrates-several-towns';
  const summons = archive + 'summons-english-towns-long-island-and-westchester-send-delegates-new-orange';
  const refusal = archive + 'answer-town-southampton-refusing-swear-allegiance-dutch-government';
  const delegates = archive + 'answer-dutch-authorities-petition-delegates-five-english-towns-long-island';
  const laws = 'https://history.nycourts.gov/about_period/hempstead-convention/';
  const southampton = 'https://ny-southampton.civicplus.com/207/Historic-Documents';
  const commissioners = 'https://upload.wikimedia.org/wikipedia/commons/d/d6/Report_of_the_regents_of_the_University%2C_on_the_boundaries_of_the_state_of_New_York_%28IA_reportofregentso03univ%29.pdf';
  const eastTowns = 'https://www.cga.ct.gov/hco/books/The_Judicial_and_Civil_History_of_CT.pdf';
  const shinnecock = 'https://www.bia.gov/sites/default/files/media_document/004_pf.pdf';
  const cityWall = 'https://home.nps.gov/afbg/learn/historyculture/african-burial-ground-in-history.htm';
  const revolt = 'https://www.originalsources.com/Document.aspx?DocID=UF5Y36TM532PGB7';
  const esopus = 'https://clerk.ulstercountyny.gov/sites/default/files/resources/Nicolls%20Esopus%20Peace%20Treaty_2015.pdf';
  const lenape = 'https://americanindian.si.edu/nk360/lenape-homeland/new-york/pdf/Lenape-Classroom-Connections.pdf';
  const towns = 'https://documents.dps.ny.gov/public/Common/ViewDoc.aspx?DocRefId=%7BCFF0AF6B-E944-4FC5-B769-FEE4F6F3E414%7D';
  const eastOfFortPond = [[4097,6375],[4116,6446],[4121,6490],[4307,6442],[4307,6328],[4140,6324]];
  // The shoreline mask supplies the estuary and the irregular south end of Manhattan.
  const wallCore = [[423,7183],[461,7188],[466,7196],[444,7208],[417,7208]];
  const manhattan = [[614,6831],[590,6833],[582,6839],[573,6862],[555,6883],[556,6895],[547,6926],[532,6941],[473,7052],[463,7057],[450,7092],[437,7115],[427,7189],[428,7203],[434,7203],[460,7186],[487,7182],[500,7173],[500,7150],[505,7140],[498,7133],[498,7125],[503,7111],[516,7091],[538,7070],[553,7050],[559,7037],[556,7023],[567,7015],[568,7005],[583,6993],[583,6984],[575,6967],[576,6925],[571,6913],[573,6904],[595,6868],[594,6863],[602,6862],[618,6841],[616,6831]];
  const nicollsCharter = 'https://upload.wikimedia.org/wikipedia/commons/a/a3/Treatise_upon_the_estate_and_rights_of_the_corporation_of_the_city_of_New_York%2C_as_proprietors_%28IA_cu31924070686773%29.pdf';
  const ehRecords = 'https://ehtrustees.com/about/history/1600s/';
  const ehNicolls = 'https://www.digitallongisland.org/record/2159';
  const ehDongan = 'https://ehtrustees.com/about/dongan-patent/dongan-patent-text/';
  const shRecords = 'https://narf.org/nill/bulletins/federal/documents/shinnecock_indian_nation.html';
  const countyAct = 'https://empirestateplaza.ny.gov/1683-act';
  const shNation = 'https://www.shinnecock-nsn.gov/who-we-are';
  const gardiner = 'https://www.newyorkfamilyhistory.org/knowledgebase/manors-new-york-part-one';
  const gardinersIsland = [[3764,6228],[3780,6228],[3899,6320],[3900,6342],[3880,6416],[3856,6462],[3840,6462],[3847,6415],[3767,6344]];
  const smith = 'https://upload.wikimedia.org/wikipedia/commons/4/47/Records_of_the_town_of_Smithtown%2C_Long_Island%2C_N.Y._-_with_other_ancient_documents_of_historic_value_%28IA_recordsoftowno00smit%29.pdf';
  const upperTransfer = 'https://www.newnetherlandinstitute.org/application/files/2616/8372/5025/Court_Minutes_of_Albany_Rennselaerswyck_and_Schenectady_1668-1673_Vol_I.pdf';
  const leisler = 'https://history.nycourts.gov/case/jacob-leisler-treason-trial/';
  const southold = 'https://www.southoldtownny.gov/DocumentCenter/View/12030/European-Settlement-of-Southold';
  const northFork = [[2510,6580],[2900,6500],[3440,6150],[3750,6100],[3750,6200],[3540,6301],[3449,6302],[3400,6329],[3367,6379],[3334,6393],[3325,6411],[3355,6429],[3352,6484],[3220,6570],[3110,6600],[2986,6716],[2820,6719],[2530,6670],[2517,6610]];
  const staten = 'https://s-media.nyc.gov/agencies/lpc/arch_reports/1613.pdf';
  const southForkWest = [[3509,6533],[3586,6730]];
  // Straight town division runs from the Sag Harbor vicinity to the ocean.
  // Follow open water closely enough to exclude Shelter and Gardiners islands.
  const eastHampton = [...southForkWest,[4330,6430],[4310,6330],[4110,6340],[3922,6460],[3795,6470],[3760,6415],[3575,6429],[3550,6517]];
  const initialEastHampton = [...southForkWest,[4015,6540],[3984,6487],[3922,6460],[3795,6470],[3760,6415],[3575,6429],[3550,6517]];
  const southamptonTown = [...southForkWest,[3180,6900],[2591,7093],[2591,7008],[2840,6717],[2900,6720],[3006,6715],[3131,6772],[3190,6754],[3251,6683],[3333,6641],[3370,6564],[3410,6540],[3470,6540]];
  const records = [];
  function add(region, from, until, name, status, detail, url, geometry) {
    const record = {region, from, until, name, status, detail, url};
    if (geometry) record[Array.isArray(geometry[0]) ? 'ring' : 'point'] = geometry;
    records.push(record);
  }
  function h(...args) { add(hudson, ...args); }
  function li(...args) { add(island, ...args); }

  h('1500','1620','Mohican council country on the upper Hudson','indigenous','Stockbridge-Munsee history locates the central fire at Schodack Island and Mohican communities along the tidal river. The early date opens the map within that longer history. The artwork omits the upper river channel and its islands.',mohican);
  h('1620',null,'Mohican communities and the Hudson trade','indigenous','The Nation dates the wars with the Mohawk, epidemics and successive colonial land agreements to the 1620s–1700. These changed control of trade and settlement. The sources do not delineate one new border after the fighting.',mohican);
  h('1500',null,'Mohawk Valley and shared upland hunting grounds','indigenous','Mohawk villages moved within the Mohawk Valley. Mohawk and Mohican families also used the Adirondack uplands. Archaeology and oral history describe overlapping hunting and travel, with no surveyed division at the western edge.','https://home.nps.gov/articles/adirondacks-native-americans.htm');
  h('1677',null,'Haudenosaunee–English Covenant Chain councils','indigenous','Mohawk and other Haudenosaunee diplomats negotiated at Albany in 1677. The council established obligations between governments. No line of territorial cession follows from the alliance.','https://nysm.nysed.gov/sites/default/files/onondaga_and_empire_a.pdf');
  h('1600','1675','Wappinger and Esopus communities of the middle Hudson','indigenous','Munsee-speaking communities including Wappinger on the east bank and Esopus on the west used the middle valley and tributaries. The written names describe shifting associations. A riverbank alone would overstate their territorial separation.','https://documents.dps.ny.gov/public/Common/ViewDoc.aspx?DocRefId=%7BC8F24162-F1BD-4EF4-B054-92AC3D00D0D1%7D');
  h('1675',null,'Mohican, Wappinger and Highlands alliances','indigenous','By 1675 a Mohican-led alliance involved Wappinger and Housatonic communities. Membership establishes diplomacy across the Highlands. The extent and duration of authority over individual valleys remain unresolved.','https://documents.dps.ny.gov/public/Common/ViewDoc.aspx?DocRefId=%7BC8F24162-F1BD-4EF4-B054-92AC3D00D0D1%7D');
  h('1683-08-18','1685-10-27','Wappinger agreement • Fishkill to Wappingers Creek','claim','Megriesken and other Wappinger signatories conveyed a tract on the east bank of the Hudson to Francis Rombout and Gulian Verplanck. The creek mouths and a distance measured by travel inland identify the tract. The sheet lacks control points for those calls. The Crown issued the related patent in 1685. Deed of 8 August 1683 Old Style, Book of Patents V, p. 72, transcribed in Hasbrouck, History of Dutchess County, pp. 35–37.','https://flexpub.com/epubs/history/epub/chap_0001_split_000');
  h('1685-10-27',null,'Rombout Patent (Rumbout) • eastern Hudson bank','claim','New York letters patent confirmed the Fishkill tract to Francis Rombout, Jacobus Kip and Stephanus Van Cortlandt after the separate 1683 Wappinger deed. A Dutchess County historical reconstruction puts the tract at about 85,000 acres. The creek mouths and inland limit lack secure control points on the sheet. Holwell’s 1689 survey still showed Native fields and dwellings. Columbia, Philipse–Gouverneur family papers, item 131, certified copy dated 17 October 1685 Old Style.','https://www.dutchessny.gov/Graphics/Transformations_of_an_American_County_1683-1983_ocr.pdf');
  h('1500','1626','Lenape communities of Manhattan and the estuary','indigenous','Lenape accounts identify this estuary as homeland. Seasonal gathering at Pagganck and travel on both rivers connect distinct local communities. The sources give no perimeter for an individual 1500 sachemship.',lenape);
  h('1500','1626','Lenape communities on Manahatta','indigenous','Lenape communities lived and tended fields on the island before contact. Other communities traveled here to trade and harvest. The shoreline locates that part of their homeland. Individual village territories and leadership in 1500 remain unresolved.','https://americanindian.si.edu/nk360/manhattan/native-people/native-people.cshtml',manhattan);
  h('1626','1643','Lenape communities in northern Manhattan','indigenous','Dutch accounts continue to place Indigenous communities on the north end after the reported purchase. Their village bounds and the extent of shared use across the rest of the island are unknown.','https://history.nycourts.gov/about_period/dutch-charters/',[570,6908]);
  h('1626-11-05','1664-09-08','Manhattes agreement and continuing Lenape interests','claim','On 5 November 1626 Schaghen reported receiving news of a purchase. The shore locates the island named in his letter. It omits the signers, terms and limits of actual settlement. Lenape interpretations emphasize shared use.','https://nysl.nysed.gov/newnetherland/schaghentrans',manhattan);
  h('1664-09-08',null,'Lenape land interests under English rule','unresolved','The European transfer records specify changes in provincial authority. They supply no reconstruction of Lenape tenure on particular Manhattan parcels, or of continuing access around the harbor.',lenape);
  h('1630','1661','Staten Island • patroon grants and failed settlements','claim','The West India Company granted land to Pauw. Several subsequent attempts at settlement were destroyed amid conflict with local communities. No continuous administration across the island follows from the grant.',staten);
  h('1661','1664-09-08','Oude Dorp on Staten Island','dutch','Stuyvesant authorized a fortified village near the northern part of South Beach. Twelve to fourteen families lived there by 1664. The point locates the eastern shore vicinity.',staten,[294,7445]);
  h('1664-09-08','1670','Oude Dorp under English government','english','The existing fortified village passed to English provincial government. An island-wide deed followed in 1670. The blockhouse location is approximate.',staten,[294,7445]);
  h('1670',null,'Staten Island conveyance by several sachems','deed-extent','Thirteen sachems and representatives from several Lenape communities took part in the island conveyance. The polygon shows the portion of the island visible on this sheet. Its effects on continuing settlement and use require separate evidence.','https://www.nps.gov/pagr/learn/historyculture/upload/Paterson-Great-Falls-Historic-Resource-Study-2020-Final508-2.pdf',statenIslandGrantRing);
  h('1683-11-11',null,'Richmond County • Staten Island','english','The act made Staten Island and nearby islands in the bay a county. The southwest edge of the artwork truncates this jurisdiction. The point locates the visible island.',countyAct,[294,7445]);
  h('1600',null,'Hackensack and Tappan communities','indigenous','The Hackensack and lower Passaic valleys, and the corridor between Hackensack and Hudson, appear in seventeenth-century records. Leaders from several communities later joined in the Staten Island conveyance. Their separate territorial limits remain unresolved.','https://www.nps.gov/pagr/learn/historyculture/upload/Paterson-Great-Falls-Historic-Resource-Study-2020-Final508-2.pdf');
  h('1643','1646','Lenape communities and New Netherland during Kieft’s War','contested','Massacres at Pavonia and Corlear’s Hook and attacks on outlying farms disrupted colonial settlement throughout the lower estuary. The 1645 peace did not establish a single new boundary.','https://www.nps.gov/sapa/planyourvisit/new-netherland-the-dutch-commercial-colony.htm');
  const kingstonRecords = 'https://upload.wikimedia.org/wikipedia/commons/a/a7/Historical_account_and_inventory_of_records_of_the_city_of_Kingston_%28IA_historicalaccoun00univ%29.pdf';
  h('1659-09-21','1660-07-15','First Esopus War','contested','Violence centered on the Dutch settlement above Esopus Creek. Effective control beyond the stockade varied.',kingstonRecords);
  h('1660-07-15','1663-06-07','First Esopus peace with New Netherland','indigenous','The peace articles identify Esopus parties who negotiated with the Dutch authorities. The stockade and the places used by the signatories do not supply a closed jurisdiction.','https://encyclopedia.nahc-mapping.org/document/articles-peace-concluded-esopus-indians');
  h('1663-06-07','1664-05-15','Second Esopus War','contested','An attack on the stockade settlements and a Dutch military campaign disrupted residence in Esopus country. The extent of occupation beyond the settlements varied.',kingstonRecords);
  h('1664-05-15','1665-10-17','Esopus sachems and the Stuyvesant peace','indigenous','Esopus leaders concluded peace with New Netherland on May 15 in the Dutch calendar. Named parties and settlements establish local diplomatic authority. The agreement supplies no perimeter for the sachems.','https://newnetherlandinstitute.org/history-and-heritage/digital-exhibitions/the-dutch-among-the-natives/the-english-takeover/');
  h('1665-10-17',null,'Esopus sachems and the Nicolls peace','indigenous','Esopus sachems kept a copy of the peace agreement with New York and returned to renew it. Nine renewals from 1669–81 survive with the treaty. These meetings document continued political representation amid colonial grants.',esopus);
  h('1614','1618','Fort Nassau on Castle Island','dutch','Trading post founded about 1614 and abandoned in 1618. Position extrapolated south of Albany because the printed sheet omits Castle Island. The point represents the locality only.','https://museum.dmna.ny.gov/forts/nassau',[996,2756]);
  h('1624','1652-04-10','Fort Orange','dutch','West India Company post on the upper Hudson. The map omits this reach of the river, so the position is an extrapolated locality.','https://nysm.nysed.gov/exhibitions/ongoing/fort-orange',[1007,2701]);
  h('1630','1652-04-10','Rensselaerswijck patroonship','dutch','The patroon administered tenant farms surrounding the company fort. Disagreement between the patroon and the West India Company culminated in the separate Beverwijck court. Individual purchases and occupied farms are not georeferenced here.',fortCourt);
  h('1652-04-10','1664-09-24','Beverwijck and Fort Orange','dutch','Stuyvesant separated the company court from the surrounding patroonship. The proclamation specified 3,000 feet around Fort Orange. The fort’s registered position is too uncertain to plot that measure.',fortCourt,[1007,2701]);
  h('1664-10-05','1673-08-09','Albany court','english','Fort Orange surrendered separately later in September. The English court heard cases from Albany, Rensselaerswijck and Schenectady. The marker locates its approximate seat.',fortCourt,[1007,2701]);
  h('1673-09-01','1674-11-10','Willemstadt court','dutch','During the restoration the court at Willemstadt also served Rensselaerswijck and Schenectady. Surviving October 1673 conveyances name the court. Local handover days remain unresolved.',fortCourt,[1007,2701]);
  h('1674-11-10','1686','Albany court under New York','english','English government resumed. The court continued to keep records in Dutch.',fortCourt,[1007,2701]);
  h('1686',null,'City of Albany','english','Dongan chartered the municipality. The point marks the approximate town center. The extensive charter bounds cannot be traced on this part of the artwork.',fortCourt,[1007,2701]);
  for (const [place, point] of [['Beverwijck',[1007,2701]],['Schenectady',[683,2285]]]) {
    h('1664-09-24','1664-10-05',place+' • upper Hudson handover','unresolved','The court editors date Fort Orange’s surrender to 24 September but do not label its calendar in the introduction. This interval covers the reported day in both calendars (24 September or 4 October Gregorian). Local court minutes for the transition are missing.',upperTransfer,point);
    h('1673-08-09','1673-09-01',place+' • upper Hudson transfer','unresolved','News and Dutch troops traveled upriver after the capture of Manhattan. A Dutch council order of 1 September names Willemstadt. The uncertain interval distinguishes the upper river from the transfer at the coast.',fortCourt,point);
  }
  h('1676',null,'Schaghticoke community on the Hoosic','indigenous','Refugees from King Philip’s War joined a Mohican settlement near the Hoosic and Tomhannock. New York sought a protective alliance. Accounts differ between 1675 and 1676 over Andros’s symbolic tree. The tributaries are absent from this part of the sheet.','https://www.williamstownhistoricalmuseum.org/wp-content/uploads/2014/01/Hoosic_History.pdf');
  h('1685-11-14',null,'Manor of Rensselaerswijck','claim','Governor Dongan confirmed the Van Rensselaer estate as a manor around Albany on 4 November 1685 Old Style (Land Patents V, pp. 102–110). The former patroonship’s tenant farming and the incorporated city had distinct jurisdictions. This part of the sheet lacks identifiable upper Hudson survey corners.','https://history.nycourts.gov/case/van-rensselaer-clarke/');
  h('1689-06','1690-03','Albany’s resistance to Leisler','contested','Albany’s mayor and garrison refused militia leader Jacob Leisler’s authority from Manhattan. The destruction of Schenectady early in 1690 changed the balance. Both factions claimed to act for the English Crown.','https://nysm.nysed.gov/sites/default/files/onondaga_and_empire_a.pdf',[1007,2701]);
  h('1689-06','1691-03','Leisler’s provincial government • Fort James','contested','Leisler’s militia controlled the Manhattan fort and asserted authority in the new monarchs’ names. The commissioned governor Henry Sloughter took possession in March 1691.',leisler,[434,7195]);
  h('1688','1689-06','New York under the Dominion of New England','english','James II attached New York to Andros’s dominion. Lieutenant-governor Nicholson represented it in New York. His departure in 1689 left rival local authorities contesting provincial power.','https://history.nycourts.gov/judiciary-timeline/');
  h('1624','1625','West India Company settlers on Nutten Island','dutch','The first party in New York Harbor wintered on the island called Pagganck by the Lenape. In 1625 settlers moved across the water to Manhattan.','https://www.nps.gov/gois/learn/historyculture/a-brief-history-of-governors-island.htm',[429,7232]);
  h('1625','1653','Fort Amsterdam','dutch','Fort site at the southern end of Manhattan, between the Hudson and East River. The point locates the fort within the illustrated island.','https://home.nps.gov/afbg/planyourvisit/african-american-freedom-trail.htm',[434,7195]);
  h('1653','1664-09-08','New Amsterdam • walled town','dutch','The Wall Street palisade crossed between the two rivers in 1653. The polygon approximates the urban core south of the wall. Farms and northern Manhattan settlements had different histories.',cityWall,wallCore);
  h('1664-09-08','1665-06-22','New York • lower town','english','English troops took possession on 8 September Gregorian. The polygon follows the earlier town core between the rivers. The articles protected inhabitants’ property and customs.',transfer,wallCore);
  h('1658','1664-09-08','Nieuw Haarlem','dutch','New Netherland established another village on the East River in northern Manhattan, linked by a road to New Amsterdam. The point represents the village vicinity.',cityWall,[560,6981]);
  h('1664-09-08','1665-06-22','New Harlem under New York','english','The former Dutch village remained a distinct settlement on the upper island. Governor Nicolls subsequently incorporated its inhabitants with those of the lower town.',nicollsCharter,[560,6981]);
  h('1665-06-22','1673-08-09','City of New York • Manhattan Island','english','The 12 June Julian charter incorporated the residents of New York and New Harlem under one mayor, aldermen and sheriff. The shoreline encloses their municipal jurisdiction. Farming and settlement density varied across it.',nicollsCharter,manhattan);
  h('1673-08-09','1674-11-10','New Orange • lower town','dutch','Dutch troops captured the fort on 30 July Julian / 9 August Gregorian 1673. The previous urban core identifies where the new government sat.',restored,wallCore);
  h('1673-12-27','1674-11-10','Haarlem under Governor Colve','dutch','Colve corresponded with the schout and magistrates at Haarlem and Fordham. This records a local government outside the lower urban core.',archive+'letter-gov-colve-schout-and-magistrates-harlem-and-fordham',[560,6981]);
  h('1674-11-10','1686-05-02','City of New York • English administration restored','english','English officials received the fort on 10 November Gregorian. The subsequent municipal petition describes the continued practice of the island-wide mayoral charter.',nicollsCharter,manhattan);
  h('1686-05-02',null,'City of New York • Dongan charter','english','The 22 April Julian charter explicitly extended municipal jurisdiction throughout Manhattan to low water. The polygon follows the artwork’s shoreline. Farms, villages and Indigenous land interests within the city had distinct histories.',nicollsCharter,manhattan);
  h('1652','1658','Dutch settlement at Esopus Creek','dutch','Farmers occupied the creek floodplain. The extent of their scattered farms and their exact placement on this sheet are unknown.','https://clerk.ulstercountyny.gov/sites/default/files/resources/Persen%20House%20Archaeological%20Excavations%20Vol.1%2C%202004_compressed.pdf',[446,4263]);
  const kingston = [446,4263];
  h('1664-09-24','1664-11','Wiltwijck • upriver handover','unresolved','Cartwright stopped at Esopus after taking Fort Orange. The order of events is clearer than the local calendar day. This interval covers the transition to English administration.','https://ldsgenealogy.com/NY/books/History-of-the-state-of-New-York-Vol-II-Pt-1-part-6.htm',kingston);
  h('1673-08-09','1673-10-31','Esopus • restoration in progress','unresolved','The Dutch reached Esopus after the capture of Manhattan. The surviving October order documents the installed system for selecting local magistrates. The date of the first local change remains unresolved.',archive+'oath-be-administered-magistrates-and-militia-officers-esopus',kingston);
  h('1673-08-09','1673-12-27','Haarlem • local oath unresolved','unresolved','Colve’s December letter presupposes that local officers have sworn their oath. The date they did so after the capture of New York remains unresolved.',archive+'letter-gov-colve-schout-and-magistrates-harlem-and-fordham',[560,6981]);
  h('1658','1664-09-24','Wiltwijck stockade','dutch','The inhabitants moved uphill into a palisade in 1658. Archaeology places it in the Kingston Stockade district. Its expansions cannot be measured on this sheet.','https://clerk.ulstercountyny.gov/FAQ/archives/what-stockade-national-historic-district-why-persen-house-part-it-what-else-there-dosee',kingston);
  h('1664-11','1673-08-09','Esopus town under New York','english','New York inherited the stockaded settlement and its court. Esopus sachems separately negotiated the 1665 peace.',esopus,kingston);
  h('1673-10-31','1674-11-10','Swaenenburgh (Kingston)','dutch','The restoration government appointed magistrates at Swaenenburgh, Hurley and Marbletown. The Dutch October order records how their oaths were to be administered.',archive+'oath-be-administered-magistrates-and-militia-officers-esopus',kingston);
  h('1674-11-10',null,'Kingston under New York','english','The town returned to English government. Its stockade expanded again in 1677. Only the approximate town seat is located.','https://clerk.ulstercountyny.gov/FAQ/archives/what-stockade-national-historic-district-why-persen-house-part-it-what-else-there-dosee',kingston);
  h('1677',null,'New Paltz • English patent','claim','Governor Andros granted the patent following negotiations with Esopus owners. The grant extended inland from the Hudson. The point locates the later settlement on the Wallkill. Survey corners remain unregistered.','https://dos.ny.gov/system/files/documents/2020/06/lloydappb.pdf',[228,4537]);
  h('1661','1662','Mohawk grant at Schenectady','claim','Mohawk representatives granted land at the Great Flats. Van Curler sought Dutch permission to settle it. The deed is distinct from the later town and grant of individual lots.','https://schenectadyhistory.org/resources/mvgw/history/021.html',[683,2285]);
  h('1662','1664-09-24','Schenectady • Dutch settlement','dutch','Settlers laid out a community on the Mohawk flats. The point is extrapolated in the part of the artwork lacking the Mohawk River.','https://schenectadyhistory.org/resources/mvgw/history/021.html',[683,2285]);
  h('1664-10-05','1673-08-09','Schenectady under Albany court','english','English officials extended Albany’s court to Schenectady and Rensselaerswijck.',fortCourt,[683,2285]);
  h('1673-09-01','1674-11-10','Schenectady under Willemstadt court','dutch','The restored Dutch court’s title includes Schenectady in surviving 1673 conveyances.',fortCourt,[683,2285]);
  h('1674-11-10',null,'Schenectady under New York','english','English provincial administration resumed on the Mohawk flats. French and Indigenous forces destroyed much of the settlement in 1690. The raid established no French municipal government here.','https://www.nps.gov/fost/upload/508_FOST-Final-508-LibertyUGRR-Study-2021.pdf',[683,2285]);
  h('1660','1664-09-08','Bergen village','dutch','Planned settlement west of the Hudson near the later Bergen church. The village center lies on the ridge between Newark Bay and the Hudson.','https://npgallery.nps.gov/GetAsset/a1e09873-3a17-475a-baab-210d7b499927',[329,7147]);
  h('1664-09-08','1673-08-09','Bergen under English administration','english','New Jersey passed into English hands in the 1664 conquest. The ridge settlement persisted as a local community.','https://documents.dps.ny.gov/public/Common/ViewDoc.aspx?DocRefId=%7BCFF0AF6B-E944-4FC5-B769-FEE4F6F3E414%7D',[329,7147]);
  h('1673-08-21','1674-11-10','Bergen • Dutch magistrates','dutch','Bergen’s schout and magistrates swore to the Dutch council during August. The schout also sought and received authority to conduct auctions.',oaths,[329,7147]);
  h('1674-11-10',null,'Bergen under English government','english','The restoration ended with the return of the province to English government. The town’s church and center continued on the same ridge.',restored,[329,7147]);
  h('1673-08-09','1673-08-21','Bergen • handover pending','unresolved','The capture of Manhattan preceded the recorded oath of the Bergen magistrates.',oaths,[329,7147]);
  const westchester = [693,6947];
  h('1654','1656','Westchester • disputed settlement','contested','Pell’s associates and settlers on the mainland claimed land under an Indigenous conveyance. New Netherland challenged their authority. The point locates the community near Westchester Creek.','https://www.ngsgenealogy.org/wp-content/uploads/Archive/ngsq_106n1_issue_low_secured.pdf',westchester);
  h('1656','1664-09-08','Oostdorp (Westchester)','dutch','After Dutch intervention, English-speaking inhabitants petitioned to stay under New Netherland with their own magistrates. Local court records survive.','https://www.ngsgenealogy.org/wp-content/uploads/Archive/ngsq_106n1_issue_low_secured.pdf',westchester);
  h('1664-09-08','1673-08-13','Westchester under New York','english','The mainland community sent delegates to the Hempstead convention. The local court continued within the provincial system.',laws,westchester);
  h('1673-08-13','1673-08-22','Westchester • summoned to New Orange','contested','The Dutch council demanded submission and replacement of the provincial symbols of office.',summons,westchester);
  h('1673-08-22','1674-11-10','Westchester and Eastchester • Dutch magistracy','dutch','The council received the flag and constable’s staff and authorized elections. Eastchester’s magistrate could hear small suits, with larger ones reserved to the Westchester board.',oaths,westchester);
  h('1674-11-10',null,'Westchester under the restored province','english','The restoration ended in 1674. The county act later explicitly named Eastchester and Westchester as distinct localities.',countyAct,westchester);
  h('1683-11-11',null,'New York county jurisdictions in the Hudson Valley','english','The assembly named Kingston, Hurley, Marbletown and New Paltz in Ulster, the Highlands in Westchester, and creeks and settlements along both banks. These were jurisdictions over colonial inhabitants. The artwork omits most surveyed river landmarks.',countyAct);

  li('1500','1628','Long Island coastal communities','unresolved','Archaeology and oral traditions document Indigenous occupation. The thirteen fixed tribal territories common in later maps derive from a nineteenth-century reconstruction. Local political boundaries for this opening period remain unresolved.','https://collections.dartmouth.edu/archive/text/occom/ctx/placeography/place0129.ocp.html');
  li('1500','1628','Shinnecock stewardship on the South Fork','indigenous','The Nation describes long residence, local sachems responsible for villages and a wider network of relatives. The point marks the Shinnecock Bay vicinity. Specific names and lines dividing village authority in 1500 are unknown.',shNation,[3215,6790]);
  li('1600','1648','Montaukett leadership at the eastern end','indigenous','Shinnecock oral history remembers a coordinating sachem at Montauk during the contact period. The point identifies the locality of that leadership. The island-wide scope described by the Nation cannot be plotted as a surveyed domain.',shNation,[4228,6406]);
  li('1645','1656','Western Long Island sachems in the peace','indigenous','The 1645 treaty names a representative for western Long Island communities. The peace established a diplomatic relationship after Kieft’s War. The individual villages’ territories remain unbounded.','https://nysarchaeology.org/download/nysaa/bulletin/number_083.pdf');
  li('1656','1664-09-08','Tackapousha and the western Long Island alliance','indigenous','Representatives of Massapequa, Matinecock, Secatogue, Merrick, Rockaway and Canarsie recognized Tackapousha in a diplomatic agreement with New Netherland. The point marks Massapequa. The Dutch promise of a fort does not prove that it was built.','https://nysarchaeology.org/download/nysaa/bulletin/number_108.pdf',[1120,7215]);
  li('1628',null,'Western and central Long Island communities','unresolved','Local place-names, planting grounds, alliances and deeds identify communities at different times. The record does not give a continuous boundary between Matinecock, western Lenape and neighboring peoples across these two centuries.','https://collections.dartmouth.edu/archive/text/occom/ctx/placeography/place0129.ocp.html');
  li('1628','1638','Shinnecock leadership and Pequot tribute','indigenous','De Rasières described elected leaders and tribute to the Pequot. Tribute linked governments and did not remove local Shinnecock leadership. The years after the Pequot War require different evidence.',shinnecock,[3215,6790]);
  li('1638','1640','Shinnecock country after the Pequot War','unresolved','The earlier record of tribute no longer securely describes relations following the war. The 1640 Southampton agreement supplies the next local evidence for named leaders and land use.',shinnecock,[3215,6790]);
  li('1640','1657','Shinnecock leadership around Southampton','indigenous','Shinnecock leaders negotiated with Southampton. Community histories describe sharing use and protection. Town records construed the grants as conveyances. Residence and collective negotiation persisted.','https://www.americanindianmagazine.org/story/Shinnecock-Nation',[3215,6790]);
  li('1657','1662','Wyandanch and Shinnecock leaders','indigenous','A Connecticut court recorded Shinnecock recognition of Montaukett sachem Wyandanch. He and his son negotiated the Quogue transaction in 1659. Later testimony disputed how far he could convey other communities’ land.',shRecords,[3215,6790]);
  li('1662','1686','Weany Sunk Squaw and Shinnecock leadership','indigenous','Weany Sunk Squaw and other Shinnecock leaders negotiated with Topping in 1662. Subsequent deeds record continuing collective negotiations. The point marks Shinnecock country and makes no claim about the duration of her individual tenure.',shRecords,[3215,6790]);
  li('1686',null,'Shinnecock communities under pressure','indigenous','The Nation dates the resolution of Quashawam?s complaint to 1686. Shinnecock families continued at Southampton despite growing restrictions on land. The 1703 lease lies beyond the map?s endpoint.',shNation,[3215,6790]);
  li('1662','1686','Quashawam’s Shinnecock–Montaukett land complaint','contested','The Shinnecock Nation recalls Quashawam’s complaint concerning unpaid occupation by English and Dutch settlers. Tribal history dates its resolution to 1686. The parcels named in the complaint have not been located on the artwork.',shNation);
  li('1655',null,'Montaukett community at Montauk','indigenous','Families kept fields, negotiated grazing rights and sought redress for damage. Late-century agreements recognize their continuing residence. The point indicates Montauk generally. Their fields and seasonal sites changed through time.',montauk,[4228,6406]);
  li('1639','1665-10-15','Gardiner’s acquisition • Manchonack','deed-extent','Lion Gardiner acquired an island from Montaukett owners and established an estate. The shoreline identifies the property. The initial conveyance and subsequent English confirmation do not specify the bounds of retained Indigenous use.','https://dos.ny.gov/system/files/documents/2019/04/completelwrp.pdf',gardinersIsland);
  li('1665-10-15','1673-08-09','Gardiners Island • separate local jurisdiction','english','Nicolls made Gardiner answerable directly to the governor. The island estate lay outside the neighboring towns’ administrations.',gardiner,gardinersIsland);
  li('1673-08-09','1674-11-10','Gardiners Island • superior authority unresolved','unresolved','The Gardiners held the estate during the changes of provincial government. The local evidence reviewed does not establish a Dutch magistracy on this island.',gardiner,gardinersIsland);
  li('1674-11-10','1686-09-21','Gardiners Island under New York','english','English administration resumed. The estate’s separate local jurisdiction preceded its later manorial charter.',gardiner,gardinersIsland);
  li('1686-09-21',null,'Manor of Gardiners Island','english','Dongan granted court leet and court baron to the island manor. Its shoreline identifies the extent of this distinctive local jurisdiction.',gardiner,gardinersIsland);
  li('1663','1677-04-04','Nissequogue • disputed Smith holdings','contested','Smith’s 1663 acquisition from Gardiner prompted a challenge by the Nissequogue sagamore. Later instruments include Nicolls’s conditional patent. Local copies and commemorative histories differ in dating it. Survey stakes remain unregistered.',smith,[1585,6889]);
  // Approximate historic cross-island lines in artwork pixels. The shared
  // Huntington–Smithtown edge is generalized between the surviving calls.
  const huntingtonEast = [[1701,6615],[1711,6760],[1713,6868]];
  const smithtownBounds = [...huntingtonEast,[1772,6898],[1847,6952],[1948,6905],
    [1941,6828],[1891,6582]];
  li('1677-04-04',null,'Smithtown • Andros confirmation','english','The March 25 Old Style patent confirmed the Nissequogue tract and described two parts, using Stony Brook, Ronkonkoma Pond, the head of the Nissequogue and the Huntington line. The outline generalizes those calls. The line with Brookhaven remained contested, and the patent did not resolve ownership of the river or harbor.',smith,smithtownBounds);
  const huntingtonBase = [[1364,6650],[1367,6836],[1376,7032],[1400,7235]];
  const huntingtonNorth = [huntingtonBase[0],huntingtonBase[1],[1371,6922],[1577,6926],
    [1713,6868],[1711,6760],[1701,6615]];
  const huntingtonBounds = [...huntingtonBase,[1690,7235],[1702,7065],...huntingtonEast.slice().reverse()];
  const huntingtonHistory = 'https://huntingtonny.gov/content/13747/99540/16487/16489/default.aspx';
  const huntingtonFirstDeed = 'https://www.huntingtonny.gov/filestorage/13747/99540/16499/First_Purchase.pdf';
  const huntingtonRecords = 'https://ldsgenealogy.com/NY/Huntington-Town-records-including-Babylon-Long-Island-NY-Volume-I-1653-1688.htm';
  // The first purchase excludes the independent Lloyd and Eaton necks.
  // Its inland limit is reconstructed near the old Country Path.
  const huntingtonFirst = [[1390,6758],[1470,6742],[1519,6731],[1560,6751],
    [1560,6775],[1582,6804],[1596,6816],[1570,6915],[1500,6923],
    [1410,6918],[1418,6860],[1404,6825]];
  li('1653-04-12','1657','Huntington • Raseokan’s first purchase','deed-extent',
    'Matinecock sachem Raseokan’s April 2 Old Style deed names Cold Spring Harbor, the Sound, the stream at the head of Northport Harbor, and the southern reach of his lands. The Huntington Town Clerk places the southern line near the later Old Country Road and the town estimates about six square miles. The shape follows those approximate calls and omits Lloyd and Eaton necks.',
    huntingtonFirstDeed,huntingtonFirst);
  li('1657','1660','Huntington • locally governed settlement core','english',
    'A surviving 1657 court or town meeting agreement and local court records document administration within the early English settlement. The outline uses the well-described first purchase around the settlement as its approximate core. Later purchases and independently held necks are excluded.',
    huntingtonRecords,huntingtonFirst);
  li('1660','1664-12-10','Huntington • settlement core under Connecticut','english',
    'The town voted in 1660 to join Connecticut. This fill shows the core governed by the town within the approximate first purchase. The colony’s broader claims and nearby meadow rights have different evidence.',
    'https://nyheritage.org/node/16662',huntingtonFirst);
  li('1664-12-10','1666-12-10','Huntington • settlement core under New York','english',
    'Royal commissioners assigned Long Island to the Duke of York. The local settlement remained under English town officers before the Nicolls confirmation expanded the mapped jurisdiction. The shape follows the earlier settlement core.',
    commissioners,huntingtonFirst);
  li('1666-12-10','1673-08-13','Huntington • settled northern lands under Nicolls','english',
    'The Nicolls patent confirmed the earlier Matinecock purchases and southern meadow interests. The outline shows the northern settlement lands around Huntington and Northport. The bounds of the south-shore necks and the eastern dispute require separate evidence.',
    huntingtonHistory,huntingtonNorth);
  li('1674-11-10','1694-10-15','Huntington • northern town lands under restored English rule','english',
    'Town officers returned to English provincial administration. Dongan confirmed town trustees in 1688. This outline shows the northern town lands while the separate southern meadow interests and disputed edges remain unresolved until the later description.',
    huntingtonHistory,huntingtonNorth);
  li('1694-10-15',null,'Huntington • Fletcher township confirmation','english',
    'Fletcher’s October 5 Old Style patent describes a township between Cold Spring and a line from Fresh Pond through Whitman’s Dale to the river east of Sampauwams, from Long Island Sound to the ocean. The mapped cross-island lines generalize those calls. The disputed Lloyd Neck is omitted from the northwest edge and separate manorial interests remained.',
    'https://upload.wikimedia.org/wikipedia/commons/a/af/Reports_of_cases_adjudged_in_the_Court_of_Chancery_of_New_York_%28IA_cu31924088299213%29.pdf',
    huntingtonBounds);
  li('1683',null,'Connetquot • Winnequaheagh and William Nicoll','claim','Winnequaheagh conveyed land at Connetquot to Nicoll. The Islip precinct was established in 1710. A seventeenth-century town jurisdiction cannot be inferred from this purchase alone.','https://d1.islipny.gov/community-and-services/explore-islip-history',[1825,7084]);
  li('1640','1661','Corchaug fortified site • Cutchogue vicinity','indigenous','The North Fork archaeological site dates approximately 1640–60. Its palisade documents a local place of refuge and wampum production. This marker identifies Cutchogue generally.','https://www.nps.gov/subjects/nationalregister/upload/MCLS-Proceedings-vol1-final_2015.pdf',[3119,6539]);
  li('1639','1645','Hashamomuck • private farm','claim','Sinderland established a farm under a grant distinct from New Haven’s settlement. The early description does not match the apparent location precisely. The point follows the map’s Hashamomuk place-name.',southold,[3300,6380]);
  li('1645','1658','Hashamomuck • Corchaug conveyance','claim','Paukhamp and his son Ambuscow gave Salmon a deed for two localities. The deed and Salem settlers’ private farm predated settlement of who could tax this land.',southold,[3300,6380]);
  li('1658','1664-12-10','Hashamomuck • taxation disputed','contested','New Haven sought a list of the private settlement’s taxable estates. Residents held a separate conveyance from Corchaug owners. Property and government had divergent histories.',southold,[3300,6380]);
  li('1661','1676-11-10','Southold • North Fork allotments','claim','A lottery allocated lots at Aquebogue, Mattituck, Cutchogue and Oysterponds. Town records distinguish the allocation from the date each lot was settled.',southold);
  li('1676-11-10',null,'Town of Southold • Andros patent','english','The North Fork tract ran from Wading Creek to Plum Island between Long Island Sound and the Peconic waters. The western inland line is approximate. Governor Andros issued the confirmation on 31 October 1676 Old Style. Van Wyck, Long Island Colonial Patents, pp. 168–171. Settlement and Indigenous use varied within it.','https://longislandgenealogy.com/LIpatents.pdf#page=190',northFork);
  li('1648','1653','Montaukett sachemship • Montauk','indigenous','Wyandanch joined three neighboring sachems in the East Hampton agreement. The text retained hunting, fishing and shellfish rights. The marker locates Montauk, not an exclusive four-sachem district.',montauk,[4228,6406]);
  li('1648-05-09','1667-03-23','East Hampton deed • retained Indigenous use','deed-extent','Four sachems granted land from Southampton to the eastern side of Napeague, sea to sea. They reserved hunting, shellfish, fishing and rights to stranded whales. The western line approximates the later Southampton agreement. Lyman Beecher estimated the deed tract at 30,720 acres in 1806. Both parties continued using this tract.',ehRecords,initialEastHampton);
  li('1667-03-23','1673-08-13','East Hampton • Nicolls patent','english','The English governor confirmed town lands from the Southampton division to Montauk Point, where Montaukett residence and pasture rights continued. The surviving patent catalog and Dongan’s later recital give March 13, 1666/67 Old Style, or March 23, 1667 Gregorian. The trustees’ chronology instead lists March 17 Old Style.',ehNicolls,eastHampton);
  li('1673-08-13','1674-11-10','East Hampton township • provincial allegiance contested','contested','The town retained local officers within the earlier patent. Its delegates negotiated with the Dutch council, while the eastern towns disputed the sovereignty claimed at New Orange.',delegates,eastHampton);
  li('1674-11-10','1686-12-19','East Hampton • English township','english','Under the restored province the town continued to manage meadows and commons. The municipal line follows the old Southampton division and the two shores. Montaukett rights remained distinct.',ehRecords,eastHampton);
  li('1686-12-19',null,'East Hampton • Dongan trustees','english','The Dongan patent established elected trustees and restated the limits from Southampton to Montauk Point. The municipality overlapped Montaukett communities, including residence east of Fort Pond.',ehDongan,eastHampton);
  li('1653','1655','Montaukett and East Hampton pasture agreement','indigenous','Proprietors obtained grazing access at Montauk from the Montauketts. Settlement remained concentrated farther west.',montauk,[4228,6406]);
  li('1655','1687','Montaukett fields and English pasture east of Fort Pond','contested','The 1655 agreement required fencing and compensation for damage in return for grazing rights. The boundary follows the Fort Pond vicinity across the South Fork and the illustrated shores eastward.',montauk,eastOfFortPond);
  li('1662','1670','Hither Woods transaction','claim','Figure 4.2 locates the 1662 purchase west of Fort Pond. Its inland corners have not been registered to the artwork. Montaukett occupation continued farther east.',montauk);
  li('1670',null,'Nine-score-acre purchase','claim','The mapped 1670 transaction added a smaller tract near the Montauk ponds. The acreage alone does not locate its corners on this artwork.',montauk);
  li('1687',null,'Montaukett residence and East Hampton title east of Fort Pond','contested','The 1687 agreement reserved residence in perpetuity. Disputes over livestock and payment led to a rival sale. The shore-bounded tract extends east of Fort Pond. The 1703 allocation of specific fields falls outside the timeline.',montauk,eastOfFortPond);
  li('1640-12-23','1659-05-22','Southampton • first Shinnecock conveyance','claim','The December 13 Old Style deed starts at Canoe Place and uses bays, an old planting ground and a creek on Shinnecock Plain. It reserves Indigenous cultivation west of the creek and calls for defense by the settlers. The eastern creek has not been located securely on this artwork.','https://southamptontownny.gov/DocumentCenter/View/228',[3215,6790]);
  li('1659-05-22','1662-04-20','Quogue purchase • John Ogden','claim','On May 12 Old Style, Wyandanch and his son conveyed an interest west of Canoe Place to Ogden, subject to prior meadow use and annual payment. The deed names Accobaucke, Peheconnacke and Potunck, whose corners remain uncertain here. The tract was then outside Southampton jurisdiction.','https://ldsgenealogy.com/NY/books/Records-of-the-town-of-Southhampton-with-other-ancient-documents-of-historic-value-Vol-II-part-28.htm');
  // The west edge reuses the Seatuck–head-of-bay corridor of the later patent.
  // The southeast edge ends at Canoe Place and the mainland shore.
  const toppingPurchase = [[2591,7008],[2840,6717],[2900,6720],[3006,6715],
    [3131,6772],[3134,6796],[3050,6890],[2920,6950],[2750,6978],[2600,7009]];
  li('1662-04-20','1666-10-13','Topping and Ogden • overlapping grants west of Canoe Place','deed-extent',
    'Weany Sunk Squaw, Anabackus and Jackanapes conveyed their interest to Topping on April 10 Old Style, from Canoe Place west to Seatuck and north to the head of the bay. The mainland outline generalizes those landmarks. The deed separately conveys half the beach proceeds and overlaps the older Quogue deed, which reached the Southampton proprietors via John Scott in 1663.',
    'https://www.southamptontownny.gov/DocumentCenter/View/219/1-st-Indian-Deed-of-Toppings-1662---transcription?bidId=',toppingPurchase);
  li('1666-10-13','1676-11-11','Southampton • Nicolls determination west of Canoe Place','deed-extent',
    'On October 3 Old Style, Nicolls awarded Topping’s interest to Southampton and ordered payment to the Shinnecock claimants. An acknowledgment and assignment followed in 1667. The 1676 patent established the larger mapped township. The shape approximates the property dispute’s mainland extent.',
    shRecords,toppingPurchase);
  li('1700',null,'Unkechaug • Poospatuck Creek','indigenous','A recorded deed reserved planting lands at four localities for Unkechaug families and descendants. The point marks the Poospatuck Creek locality. It does not apply the later reservation boundary.','https://www.govinfo.gov/content/pkg/GOVPUB-I29-PURL-gpo186500/pdf/GOVPUB-I29-PURL-gpo186500.pdf',[2435,7043]);
  li('1650','1664','Hartford agreement • Oyster Bay division','claim','Dutch and English negotiators used Oyster Bay as the division on Long Island. Local governments and Indigenous communities held overlapping interests on both sides. Colonial claims to Oyster Bay itself differed.','https://encyclopedia.nahc-mapping.org/place/oyster-bay-ny',[1295,6830]);
  li('1676-11-11','1686-12-16','Southampton • Andros patent','english','Andros confirmed the town between Seatuck and Wainscott. The patent provided for buying remaining Indigenous lands. The map approximates the northern reach at the Peconic River and Bay, and the Sag Harbor–ocean division in the east.',shRecords,southamptonTown);
  li('1686-12-16',null,'Southampton • incorporated trustees','english','Dongan confirmed the Seatuck–Wainscott limits and incorporated the town’s trustees. The Shinnecock remained a community within the patent. Exact survey stakes cannot be placed on this sheet.',shRecords,southamptonTown);
  li('1665-03-11','1673-08-09','Duke’s Laws • Yorkshire ridings','english','The original promulgation at Hempstead reads 1 March 1664 in English Old Style, equivalent to 11 March 1665 Gregorian. Courts of Sessions heard appeals from town courts.','https://history.nycourts.gov/wp-content/uploads/2019/01/Publications_Dukes-Transcript-compressed.pdf');
  li('1674-11-10','1683-11-11','Duke’s Laws • English courts restored','english','The code of the English province governed through local courts and ridings following the restoration. The 1683 assembly reorganized the courts and counties.',laws);
  li('1683-11-11',null,'Kings, Queens and Suffolk • New York county jurisdictions','english','The assembly assigned the western Brooklyn towns to Kings and listed Hempstead, Jamaica, Flushing, Newtown and Oyster Bay in Queens. Suffolk extended east from Huntington to Montauk. Town assignments are documented more precisely than the inland dividing lines.',countyAct);

  // The same village could have English-speaking residents, a locally elected
  // bench and Dutch provincial authority. Color follows the last of these.
  const westernTowns = [
    ['Breuckelen','1646-06-12',[478,7215],archive+'dutch-colonial-council-minutes-12-june-1646',false],
    ['Hempstead','1644',[1100,7121], 'https://www.hempsteadny.gov/475/History-of-the-Town',true],
    ['Flushing','1645',[739,7056],localCourts,true],
    ['Gravesend','1645',[506,7388],localCourts,true],
    ['Midwout (Flatbush)','1651',[552,7274],towns,false],
    ['Middelburgh (Newtown)','1652',[624,7104],localCourts,true],
    ['Rustdorp (Jamaica)','1656',[866,7195],localCourts,true],
    ['New Utrecht','1657',[463,7346],towns,false],
    ['Boswijck (Bushwick)','1660',[549,7154],towns,false],
  ];
  for (const [name, from, point, url, rebel] of westernTowns) {
    li(from,rebel ? '1663-11' : '1664-09-08',name+' • New Netherland','dutch','Local settlement under New Netherland. Charters, court appointments and surviving town records locate a community here. The point marks the approximate village, without reconstructing all patented lands.',url,point);
    if (rebel) li('1663-11','1664-09-08',name+' • disputed provincial authority','contested','English towns challenged Dutch officials late in 1663. John Scott claimed leadership of a combination in early 1664. Allegiance changed before the fall of Manhattan.',revolt,point);
    li('1664-09-08','1673-08-09',name+' • New York','english','English provincial administration replaced New Netherland. Records of the Hempstead convention document continued local representation.',laws,point);
    const submitted = ['Hempstead','Flushing','Middelburgh (Newtown)','Rustdorp (Jamaica)'].includes(name) ? '1673-08-22' : '1673-08-21';
    li('1673-08-09',submitted,name+' • transfer pending','contested','The Dutch held Manhattan and summoned towns to submit. This locality’s magistrates and deputies appear in later council minutes.',summons,point);
    li(submitted,'1674-11-10',name+' • restored New Netherland','dutch','Deputies or magistrates submitted to the Dutch council. Its August minutes identify the individual town and the selection of local officers.',oaths,point);
    li('1674-11-10',null,name+' • New York','english','The province returned to English administration. This locality point records the town seat. Later county organization introduced another level of government.',restored,point);
  }
  const easternTowns = [
    ['Southampton','1640','1644','Connecticut',[3299,6787]],
    ['Southold','1640','1649-05','New Haven',[3232,6427]],
    ['East Hampton','1648','1657','Connecticut',[3694,6604]],
    ['Setauket (Brookhaven)','1655','1659','Connecticut',[2010,6683]],
  ];
  for (const [name, from, joined, colony, point] of easternTowns) {
    if (name === 'Southold') {
      li(from,joined,'Southold • New Haven branch settlement','english','New Haven financed the branch and directed its government. Youngs and then Tuthill handled local affairs. In 1649 the town sought to hold its own deed as a partner.',southold,point);
    } else {
      li(from,joined,name+' • local English settlement','english','The settlers organized a local community before attachment to a mainland colony. The point identifies the village vicinity.',name === 'Southampton' ? southampton : eastTowns,point);
    }
    li(joined,name === 'Southold' ? '1662' : '1664-12-10',name+' • '+colony,'english','The town sought the protection and courts of '+colony+'. Connecticut later claimed the eastern towns. The transfer to New York was negotiated separately from the fall of Manhattan.',eastTowns,point);
    if (name === 'Southold') li('1662','1664-12-10','Southold ? Connecticut claims jurisdiction','contested','Connecticut claimed the Long Island towns under its charter while New Haven remained a separate government. The commissioners? decision settled which province would govern the island.',eastTowns,point);
    li('1664-12-10','1673-08-13',name+' • New York','english','The Connecticut–New York commissioners assigned Long Island to New York on 30 November Julian. The town retained local offices.',commissioners,point);
    li('1673-08-13','1674-11-10',name+' • disputed allegiance','contested','The Dutch summoned the towns and received a conditional submission from delegates. Enforcement varied. Southampton’s town meeting explicitly refused the oath in October.',name === 'Southampton' ? refusal : delegates,point);
    li('1674-11-10',null,name+' • New York','english','The return to English government ended the competing provincial claims of the restoration. The town seat marks local jurisdiction.',restored,point);
  }
  // The eastern boundary uses the Wading River vicinity and the North Fork’s
  // approximate western end. The Smithtown boundary remained disputed.
  const brookhavenBounds = [[1891,6582],[2120,6544],[2392,6511],[2510,6580],
    [2530,6670],[2591,7008],[2591,7160],[2020,7290],[1962,7110],[1941,6828]];
  const brookhavenPatent = 'https://repository.library.noaa.gov/view/noaa/35544/noaa_35544_DS1.pdf';
  li('1667-03-17','1673-08-13','Brookhaven • Nicolls township bounds','english',
    'Nicolls confirmed the town on March 7, 1666/67 Old Style. The patent described lands purchased or to be purchased from the Smithtown line to Red Creek or Wading River, with the Sound and ocean as outer limits. The western line remained disputed and both cross-island lines are approximate. The patent did not settle title to individual holdings.',
    brookhavenPatent,brookhavenBounds);
  li('1674-11-10','1687-01-06','Brookhaven • English town administration restored','english',
    'English provincial government resumed after the Dutch restoration. The map shows the earlier town extent between the Smithtown and Wading River corridors, with the disputed western line generalized.',
    brookhavenPatent,brookhavenBounds);
  li('1687-01-06',null,'Brookhaven • Dongan trustees','english',
    'Dongan’s December 27 Old Style patent established elected trustees with powers over town property, taxes and local government. The outline follows the earlier town corridor. Private holdings, Indigenous claims and the unsettled Smithtown line remained distinct.',
    'https://www.brookhavenny.gov/525/Establishment-of-Brookhaven',brookhavenBounds);
  li('1653','1663-11','Oyster Bay • English settlement','english','An English settlement grew at the disputed intercolonial division. The marker locates the harbor village.','https://encyclopedia.nahc-mapping.org/place/oyster-bay-ny',[1295,6830]);
  li('1663-11','1664-09-08','Oyster Bay • competing jurisdictions','contested','Oyster Bay joined the English towns challenging New Netherland. The earlier boundary agreement had left competing interpretations.',revolt,[1295,6830]);
  li('1664-09-08','1673-08-22','Oyster Bay • New York','english','Oyster Bay participated in the English provincial town system. Dutch officials summoned deputies in August 1673.',laws,[1295,6830]);
  li('1673-08-22','1674-11-10','Oyster Bay • Dutch council','dutch','Deputies delivered their flag and staff to the council and were ordered to nominate magistrates.',oaths,[1295,6830]);
  li('1674-11-10',null,'Oyster Bay • New York','english','The town returned to English provincial administration.',restored,[1295,6830]);
  const highlands = 'https://findingaids.library.columbia.edu/pdf/cul-4079215.pdf#page=24';
  h('1691-07-25','1697-06-26','Hudson Highlands • Dorlandt and Seberinge deed','claim','Anguikenagg, Raentagg, Wassawrawigh, Mannakahorint, Moakenap, Weaweinoww and Awanganugh signed the conveyance to Lambert Dorlandt and Jan Seberinge (Sebring). The tract reached inland from the Hudson to a marked tree on the Rombout line. The original is Columbia, Philipse–Gouverneur papers, box 2, folder 59, dated 15 July 1691 Old Style. No registered corner fixes that tree.',highlands);
  h('1697-06-26',null,'Hudson Highlands • release to Adolph Philipse','claim','Dorlandt and Seberinge released the land covered by their 1691 deed to Adolph Philipse. The provincial patent issued the next day claimed a larger tract. Columbia, Philipse–Gouverneur papers, box 2, folder 58, original release of 16 June 1697 Old Style. The marked inland boundary remains unregistered.',highlands);
  h('1686-08-01',null,'Livingston Manor patent','claim','Robert Livingston received a manorial grant in the eastern Hudson Valley. Dongan united his holdings into a manor. Land Patents V, pp. 491–498, 22 July 1686 Old Style. The riverbank and eastern interior claims lack registered survey corners.','https://www.newyorkfamilyhistory.org/knowledgebase/manors-new-york-part-one');
  h('1693-06-22',null,'Philipsburg Manor patent','claim','Governor Fletcher created the manor of Phillipsborrough for Frederick Philipse in Westchester. The grant survey remains unregistered on this artwork. Land Patents VI, pp. 409–429, 12 June 1693 Old Style.','https://www.newyorkfamilyhistory.org/knowledgebase/manors-new-york-part-two');
  h('1697-06-27',null,'Cortlandt Manor patent','claim','Stephanus Van Cortlandt received a manorial patent in the lower Hudson Valley. Governor Fletcher issued the patent on 17 June 1697 Old Style. Its survey is unregistered. Land Patents VII, pp. 165–170.','https://www.newyorkfamilyhistory.org/knowledgebase/manors-new-york-part-one');
  h('1697-06-27',null,'Philipse Highland Patent','claim','Governor Fletcher patented the Highland tract to Adolph Philipse. The letters patent extended to Connecticut, beyond the marked tree in the earlier Indigenous deed. A further deed followed in 1702. Columbia, Philipse–Gouverneur papers, box 2, folder 61, certified copy. The grant of 17 June 1697 Old Style is distinct from Frederick Philipse’s Philipsburg Manor.',highlands);
  h('1697',null,'Beekman Patent','claim','Henry Beekman received a patent in the eastern Hudson Valley. The tract east of Rombout extended to the Connecticut line. A replacement patent followed on 25 June 1703 Old Style. The survey remains unregistered. Hasbrouck, History of Dutchess County, chapter IV.','https://flexpub.com/epubs/history/epub/chap_0001_split_000');
  h('1697-06-06',null,'Great Nine Partners Patent','claim','Governor Fletcher patented the Great or Lower Nine Partners tract to Caleb Heathcote, Augustus Graham, James Emott, Henry Filkins, David Jamison, Hendryck Ten Eyck, John Aaretson, William Creed and Jarvis Marshall. Its calls include Fish Creek on the Hudson, Harmensen’s land, a marked oak and the Connecticut line. Later subdivisions created the individual lots. Hasbrouck, History of Dutchess County, pp. 39–40, patent of 27 May 1697 Old Style.','https://flexpub.com/epubs/history/epub/chap_0001_split_000');
  window.authorityRecords.push(...records);
}

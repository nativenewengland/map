// Geometry is in zoom-5 artwork pixels. See reports/authority-west.md for registration.
// The visible Staten Island landmass, clipped to the illustrated sheet.
// The northwestern edge follows the Kill van Kull and the Arthur Kill.
const statenIslandGrantRing = [[65,7380],[91,7353],[128,7335],[171,7343],
  [204,7341],[246,7328],[283,7324],[323,7326],[337,7363],
  [348,7405],[351,7444],[326,7492],[303,7545],[254,7561],
  [226,7595],[151,7632],[65,7636]];
const pagganckShore = [[421,7229],[428,7225],[432,7226],[435,7229],[435,7234],
  [432,7238],[426,7239],[424,7237],[425,7231],[422,7233]];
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
  const districtInstructions = archive + 'minute-instructions-schout-and-magistrates-have-been-sent-long-island-south-river-esopus';
  const summons = archive + 'summons-english-towns-long-island-and-westchester-send-delegates-new-orange';
  const refusal = archive + 'answer-town-southampton-refusing-swear-allegiance-dutch-government';
  const delegates = archive + 'answer-dutch-authorities-petition-delegates-five-english-towns-long-island';
  const laws = 'https://history.nycourts.gov/about_period/hempstead-convention/';
  const southampton = 'https://ny-southampton.civicplus.com/207/Historic-Documents';
  const commissioners = 'https://upload.wikimedia.org/wikipedia/commons/d/d6/Report_of_the_regents_of_the_University%2C_on_the_boundaries_of_the_state_of_New_York_%28IA_reportofregentso03univ%29.pdf';
  const eastTowns = 'https://www.cga.ct.gov/hco/books/The_Judicial_and_Civil_History_of_CT.pdf';
  const shinnecock = 'https://www.bia.gov/sites/default/files/media_document/004_pf.pdf';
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
  function add(region, from, until, name, status, detail, url, geometry, options) {
    const record = {region, from, until, name, status, detail, url, ...options};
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
  h('1630-08-10',null,'Staten Island • recorded conveyance to Michiel Pauw','claim',
    'The Dutch register records Krahorat, Tamekap, Tetemakwemama, Wieromies, Siearewach, Sackwewew, Wissipoock and Saheinsios conveying an interest for merchandise to Michiel Pauw. The ring follows the visible island on the artwork. Subsequent patroonships and continuing Lenape interests had distinct histories. NYSA A1880, GG:6.',
    archive+'patent-michael-pauw-staten-island',statenIslandGrantRing);
  const oudeDorpLots = [[304,7454],[313,7456],[310,7464],[304,7472],[297,7468],[298,7462]];
  const oldTownPlan = 'https://s-media.nyc.gov/agencies/lpc/arch_reports/1613.pdf#page=83';
  h('1661-08-22',null,'Staten Island • Billou and other immigrants petition for land','claim',
    'Pierre Billou and other newly arrived immigrants petitioned the Dutch council for land. The point marks the eventual Old Town settlement near northern South Beach. The petition preceded the occupied village and gives no lot perimeter. NYSA A1809, 9:735.',
    archive+'petition-several-recently-arrived-immigrants-land-staten-island',[304,7463]);
  h('1662','1664-09-08','Oude Dorp on Staten Island','dutch',
    'Stuyvesant reported in April 1664 that twelve to fourteen Dutch and French households had settled here about two years earlier. McMillen’s lot reconstruction, archaeological report figure 3.11, places them along Old Town Road near Old Town Creek and the northern end of South Beach. The outline generalizes that shore-side village cluster. The blockhouse and individual farms are below the resolution of the artwork.',
    oldTownPlan,oudeDorpLots);
  h('1664-09-08','1673-08-09','Oude Dorp under English government','english',
    'The existing village passed to English provincial government. The outline retains the documented Old Town locality, while the 1670 conveyance concerned broader island title.',
    oldTownPlan,oudeDorpLots);
  h('1670',null,'Staten Island conveyance by several sachems','deed-extent','Thirteen sachems and representatives from several Lenape communities took part in the island conveyance. The polygon shows the portion of the island visible on this sheet. Its effects on continuing settlement and use require separate evidence.','https://www.nps.gov/pagr/learn/historyculture/upload/Paterson-Great-Falls-Historic-Resource-Study-2020-Final508-2.pdf',statenIslandGrantRing);
  h('1673-08-09','1673-08-13','Staten Island • provincial handover','unresolved','The English fort on Manhattan had fallen. A Dutch council minute dated August 13 records that the island’s deputies had already submitted. The day of their appearance is uncertain.',archive+'minute-submission-dutch-towns-long-island-and-staten-island',[294,7445]);
  h('1673-08-13','1673-08-25','Staten Island • local Dutch magistracy','dutch',
    'The council recorded the islanders’ submission by August 13 and called for nominations for local offices. The outline locates the occupied district of Old Town. The minute supplies no bounds for the island magistracy.',
    archive+'minute-submission-dutch-towns-long-island-and-staten-island',oudeDorpLots);
  h('1673-08-25','1674-11-10','Oude Dorp • restored Dutch administration','dutch',
    'On August 25 the Dutch council appointed magistrates for Staten Island. The outline locates Old Town on the reconstructed house-lot plan. The officers represented island inhabitants outside this village as well. NYSA A1881, 23:32.',
    archive+'order-towns-east-end-long-island-nominate-magistrates-appointment-magistrates-staten-island',oudeDorpLots);
  h('1674-11-10','1683-11-11','Staten Island • settlements under New York','english','English provincial government resumed. In 1679 Jasper Danckaerts visited both Old Town, where several houses stood empty, and New Dorp, then continued among individual plantations. His itinerary supports continued settlement with gaps between occupied places.','https://tile.loc.gov/storage-services/service/gdc/lhbtn/13556/13556.pdf',[294,7445]);
  h('1674-11-10','1683-11-11','Oude Dorp • English administration restored','english',
    'New York resumed provincial government. Jasper Danckaerts’s 1679 itinerary distinguishes Old Town, where some houses stood empty, from New Dorp. The outline retains the Old Town locality and ends when the county act established the broader Richmond jurisdiction.',
    'https://tile.loc.gov/storage-services/service/gdc/lhbtn/13556/13556.pdf',oudeDorpLots);
  h('1683-11-11',null,'Richmond County • Staten Island','english','The November 1 Old Style county act assigned all Staten Island to Richmond County. The fill follows the visible mainland of the island, clipped at the southwest artwork edge. The act also names several small offshore islands whose individual positions are unresolved here. The 1670 conveyance by Lenape leaders remains a distinct event.',countyAct,statenIslandGrantRing);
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
  h('1630-08-06',null,'Rensselaerswijck • Mohican agreement','claim',
    'The New York State Library dates this surviving contract of sale to August 6. Mohican grantors conveyed land along the Hudson to Kiliaen van Rensselaer. It is recorded separately from the West India Company court. The upper Hudson islands and creek mouths needed to register the land are missing from the artwork.',
    'https://nyslibrary.libguides.com/vrpapers/sale');
  h('1631',null,'Rensselaerswijck • Beeren Island to Smacckx Island','claim',
    'The Dutch patent register describes Kiliaen van Rensselaer’s west-bank tract from Beeren Island upstream to Smacckx Island and two days’ travel inland. The register index assigns April 18, 1630 to the purchase. Van Laer’s comparison of the undated register copy with the patroonship correspondence places it in 1631. The inventory uses that year provisionally. The missing river landmarks and travel-distance description leave the tract unplotted.',
    archive+'patent-kiliaen-van-renselaer-tract-land-west-side-north-river');
  h('1640-02-10','1643-10','Vriessendael • David Pietersz de Vries’s plantation','dutch',
    'De Vries dates the start of his west-bank plantation to February 10, 1640. Edgewater under the Palisades is one proposed site. Other accounts associate the name with Tappan, where his journal records a separate purchase that April. Kieft’s War disrupted the plantation in 1643. October marks De Vries’s departure. The site and farm limits remain uncertain.',
    'https://www.bergencountyhistory.org/nativeamericans-in-bergen-county');
  h('1652-04-10','1664-09-24','Beverwijck and Fort Orange','dutch','Stuyvesant separated the company court from the surrounding patroonship. The proclamation specified 3,000 feet around Fort Orange. The fort’s registered position is too uncertain to plot that measure.',fortCourt,[1007,2701]);
  h('1664-10-05','1673-08-09','Albany court','english','Fort Orange surrendered separately later in September. The English court heard cases from Albany, Rensselaerswijck and Schenectady. The marker locates its approximate seat.',fortCourt,[1007,2701]);
  h('1673-09-01','1674-11-10','Willemstadt court','dutch','During the restoration the court at Willemstadt also served Rensselaerswijck and Schenectady. Surviving October 1673 conveyances name the court. Local handover days remain unresolved.',fortCourt,[1007,2701]);
  h('1674-11-10','1686-08-01','Albany court under New York','english','English government resumed. The court continued to keep records in Dutch.',fortCourt,[1007,2701]);
  h('1686-08-01',null,'City of Albany','english','Dongan’s charter of July 22 Old Style incorporated Albany. Miller’s 1695 plan locates the defended town beside the Hudson. The artwork omits this river reach, so the point locates the approximate city seat. Its charter extended inland beyond the defended blocks.','https://www.loc.gov/item/mm78003407/',[1007,2701]);
  for (const [place, point] of [['Beverwijck',[1007,2701]],['Schenectady',[683,2285]]]) {
    h('1664-09-24','1664-10-05',place+' • upper Hudson handover','unresolved','The court editors date Fort Orange’s surrender to 24 September but do not label its calendar in the introduction. This interval covers the reported day in both calendars (24 September or 4 October Gregorian). Local court minutes for the transition are missing.',upperTransfer,point);
    h('1673-08-09','1673-09-01',place+' • upper Hudson transfer','unresolved','News and Dutch troops traveled upriver after the capture of Manhattan. A Dutch council order of 1 September names Willemstadt. The uncertain interval distinguishes the upper river from the transfer at the coast.',fortCourt,point);
  }
  h('1676',null,'Schaghticoke community on the Hoosic','indigenous','Refugees from King Philip’s War joined a Mohican settlement near the Hoosic and Tomhannock. New York sought a protective alliance. Accounts differ between 1675 and 1676 over Andros’s symbolic tree. The tributaries are absent from this part of the sheet.','https://www.williamstownhistoricalmuseum.org/wp-content/uploads/2014/01/Hoosic_History.pdf');
  h('1685-11-14',null,'Manor of Rensselaerswijck','claim','Governor Dongan confirmed the Van Rensselaer estate as a manor around Albany on 4 November 1685 Old Style (Land Patents V, pp. 102–110). The former patroonship’s tenant farming and the incorporated city had distinct jurisdictions. This part of the sheet lacks identifiable upper Hudson survey corners.','https://history.nycourts.gov/case/van-rensselaer-clarke/');
  h('1689-06','1690-03','Albany’s resistance to Leisler','contested','Albany’s mayor and garrison refused militia leader Jacob Leisler’s authority from Manhattan. The destruction of Schenectady early in 1690 changed the balance. Both factions claimed to act for the English Crown.','https://nysm.nysed.gov/sites/default/files/onondaga_and_empire_a.pdf',[1007,2701]);
  h('1689-06','1691-03','Leisler’s provincial government • Fort James','contested','Leisler’s militia controlled the Manhattan fort and asserted authority in the new monarchs’ names. The commissioned governor Henry Sloughter took possession in March 1691.',leisler,[434,7195]);
  h('1688','1689-06','New York under the Dominion of New England','english','James II attached New York to Andros’s dominion. Lieutenant-governor Nicholson represented it in New York. His departure in 1689 left rival local authorities contesting provincial power.','https://history.nycourts.gov/judiciary-timeline/');
  const nuttenHistory = 'https://www.nps.gov/gois/learn/historyculture/a-brief-history-of-governors-island.htm';
  h('1624','1625','West India Company settlers on Nutten Island','dutch',
    'Walloon settlers wintered on the island called Pagganck by the Lenape before moving to Manhattan in 1625. The outline locates the small island on the historical artwork. The settlers’ individual structures and the earlier Lenape gathering places are unlocated.',
    nuttenHistory,pagganckShore);
  h('1639','1664-09-08','Noten Eylandt • Dutch mill and farm island','dutch',
    'The 1639 Manatus map depicts the windmill and identifies the island with Wouter van Twiller. Company and private title accounts differ after the recorded 1637 Lenape conveyance. The outline follows the small historical island and excludes the modern landfill addition. The fields and mill occupied part of the island.',
    nuttenHistory,pagganckShore);
  h('1625','1653-02-02','Fort Amsterdam','dutch','Fort site at the southern end of Manhattan, between the Hudson and East River. The point locates the fort within the illustrated island.','https://home.nps.gov/afbg/planyourvisit/african-american-freedom-trail.htm',[434,7195]);
  h('1633','1639','New Amsterdam • early East River waterfront','dutch','The municipal excavations and documentary reconstruction place the 1633 wooden church, house and stable on the waterfront block now at Pearl and Whitehall streets, outside Fort Amsterdam. The small outline locates this occupied block beside the original East River strand. The buried deposits that survived excavation date chiefly to later periods.','https://s-media.nyc.gov/agencies/lpc/arch_reports/322_A.pdf#page=132',[[435,7195],[437,7194],[440,7196],[439,7198],[436,7198]]);
  const newAmsterdamStrand = [[435,7195],[438,7195],[444,7191],[446,7192],[442,7196],[437,7199],[435,7198]];
  h('1639','1653-02-02','New Amsterdam • houses and trading waterfront','dutch','The 1639 Manatus map shows the waterfront road. Houses and trading premises occupied the old shore from the market at the fort toward the later town tavern and Coenties Slip. The outline approximates the developed section of the strand. Reclaimed wharves, the later wall and outlying bouweries had different limits.','https://s-media.nyc.gov/agencies/lpc/arch_reports/322_A.pdf#page=134',newAmsterdamStrand);
  h('1653-02-02','1653-03-13','New Amsterdam • municipal government on the Strand','dutch','The first burgomasters and schepens assumed municipal office on February 2. The former city tavern at Coenties Slip became the town hall. The outline identifies the occupied waterfront where the government sat before the decision to enclose the town.','https://www.archives.nyc/blog/2023/1/31/a-charter-for-new-amsterdam-february-2-1653',newAmsterdamStrand);
  h('1653-03-13','1664-09-08','New Amsterdam • walled town','dutch','On March 13 the provincial and city officers resolved to enclose the occupied town. The works followed during 1653. The polygon approximates the urban core south of the wall. Farms and northern Manhattan settlements had different histories.','https://www.archives.nyc/blog/2023/3/9/anniversary-of-wall-street',wallCore);
  h('1664-09-08','1665-06-22','New York • lower town','english','English troops took possession on 8 September Gregorian. The polygon follows the earlier town core between the rivers. The articles protected inhabitants’ property and customs.',transfer,wallCore);
  const haarlemLots = [[570,6981],[575,6976],[577,6976],[577,6978],[572,6983],[570,6983]];
  h('1643-06-14','1646-06-14','Vredendael • La Montagne’s farm under lease','dutch',
    'Johannes de la Montagne leased the farm to Bout Francen for three years. The lease records a house, barn, orchard and thirteen morgens already sown. The outline approximates the documented farm corridor from the north end of present Central Park toward the historic East River shore. Individual field edges are unknown. NYSA A0270, vol. 2, fol. 59b; NYC archaeological report 406, p. 18 of PDF.',
    archive+'lease-johannes-la-montagne-bout-francen-farm-vredendael',[[551,6999],[569,7002],[566,7015],[556,7025],[543,7022]]);
  h('1647-05-09',null,'Vredendael and Rechgawanes • La Montagne patent','claim',
    'The Dutch patent catalog records 100 morgens granted to Johannes de la Montagne, reciting his auction purchase from the Hendrick Foreest estate. The description refers to a flat between hills and a creek and a point between two creeks running to the East River. Those original corners cannot be matched securely to the artwork. NYSA A1880, GG:216a.',
    archive+'patent-johannes-la-montagne-land-manhattan-island-harlem',[554,7011]);
  h('1658-03-04','1660-03-23','Nieuw Haarlem • village authorized','dutch','The council offered inducements to settlers willing to form a village. Its ordinance provided for a road to New Amsterdam. The point locates the proposed community. Council minutes 16-1:135–138.','https://encyclopedia.nahc-mapping.org/document/ordinance-establishing-new-village-end-manhattan-island-harlem',[560,6981]);
  h('1660-03-23','1660-08-16','Nieuw Haarlem • village night watch','dutch','Stuyvesant ordered a night watch for the newly settled village on March 23. The small outline approximates the two rows of home lots approaching the Harlem River landing. NYC archaeological report 1374, figure 5, locates the village grid from the early allotments.','https://s-media.nyc.gov/agencies/lpc/arch_reports/1374.pdf',haarlemLots);
  h('1660-08-16','1664-09-08','Nieuw Haarlem • village magistrates','dutch','On August 16 the provincial council established an inferior court for the inhabitants. Subsequent appointments name the magistrates. The outline follows the compact roadside village and landing approach. New Netherland Council minutes 9:371–372.','https://ldsgenealogy.com/NY/books/Revised-History-of-Harlem-City-of-New-York-Its-Origin-and-Early-Annals-Or-Notices-of-Its-Founders-Before-Emigration-Also-Sketches-of-Numerous-Families-and-the-History-of-the-Land-titles-part-20.htm',haarlemLots);
  h('1664-09-08','1665-06-22','New Harlem under New York','english','The former Dutch village remained a distinct settlement on the upper island. Governor Nicolls subsequently incorporated its inhabitants with those of the lower town.',nicollsCharter,haarlemLots);
  h('1665-06-22','1666-05','New Harlem • village within the city corporation','english','Nicolls’s June 12 Old Style charter expressly incorporated New Harlem’s inhabitants with the city under its mayor, aldermen and sheriff. This outline locates the upper village within the island-wide charter.',nicollsCharter,haarlemLots);
  h('1666-05','1667-10-21','New Harlem • Lancaster patent and ferry','english','The first Nicolls patent directed the freeholders to use the name Lancaster and to provide ferry boats. Its May 1666 provisions also allowed grazing farther west. The mapped house lots adjoin the landing; the separate grazing range extended inland. Nicolls–Lovelace Papers, 22:13.','https://newnetherlandinstitute.org/research/online-publications/from-the-collections-of-the-new-york-state-archives/volumes-xxii-administrative-papers-of-governors-richard-nicolls-and-francis-lovelace-1664-1673/',haarlemLots);
  h('1667-10-21','1673-08-09','New Harlem • freeholders’ village','english','The October 11 Old Style patent named the town New Harlem and confirmed its freeholders. The settlement around the landing was only part of the lands described in the instrument. The later Dongan patent recites this grant.','https://www.newyorkfamilyhistory.org/online-records/collection/new-york-county-harlem-cemetery-disinterments',haarlemLots);
  h('1674-11-10','1687-03-17','New Harlem • village under restored New York','english','The province returned to English administration. The surviving plots of New Harlem’s house lots show the continuing home district beside the landing, separate from its meadows and common lands. NYC archaeological report 1374, figure 5.','https://s-media.nyc.gov/agencies/lpc/arch_reports/1374.pdf',haarlemLots);
  h('1687-03-17',null,'New Harlem • Dongan confirmation of freeholders','english','Dongan confirmed the freeholders while expressly saving the city’s and other owners’ rights. His instrument is dated March 7, 1686 Old Style in James II’s third regnal year, March 17, 1687 Gregorian. The outline locates the inhabited village, a small part of the confirmed lands.','https://upload.wikimedia.org/wikipedia/commons/d/d9/New_Harlem_past_and_present%3B_the_story_of_an_amazing_civic_wrong%2C_now_at_last_to_be_righted_%28IA_newharlempast00pier%29.pdf#page=193',haarlemLots);
  h('1665-06-22','1673-08-09','City of New York • Manhattan Island','english','The 12 June Julian charter incorporated the residents of New York and New Harlem under one mayor, aldermen and sheriff. The shoreline encloses their municipal jurisdiction. Farming and settlement density varied across it.',nicollsCharter,manhattan);
  h('1673-08-09','1674-11-10','New Orange • lower town','dutch','Dutch troops captured the fort on 30 July Julian / 9 August Gregorian 1673. The previous urban core identifies where the new government sat.',restored,wallCore);
  const greatBouwery = [[470,7141],[478,7127],[485,7119],[500,7123],[499,7133],
    [503,7140],[497,7145],[488,7144],[481,7148]];
  h('1651-03-12','1664-09-08','Great Bouwery • Stuyvesant’s working farms','dutch',
    'The West India Company conveyed its working Bowery farms to Petrus Stuyvesant on March 12, 1651. The purchase included farm buildings, livestock and two enslaved people. The outline approximates the cultivated east-side corridor described in the Bowery Historic District nomination, from the old highway near Cooper Square toward the East River in the vicinity of present Fifth through Seventeenth streets. The estate grew through separate transactions. The outline gives the general farm locality, with individual property lines unresolved.',
    'https://npgallery.nps.gov/GetAsset/299316bc-9174-4860-beb0-b14d2a6bd37e#page=74',greatBouwery);
  const manhattanOutDistrict = [[435,7130],[437,7115],[450,7092],[463,7057],[473,7052],
    [532,6941],[537,6932],[550,7058],[538,7070],[516,7091],[503,7111],[498,7125],
    [498,7133],[505,7140],[500,7150],[500,7158],[443,7162],[428,7164]];
  h('1673-11-14','1674-11-10','New Orange • Out District on Manhattan','dutch',
    'The city instructed the deputy schout and schepens for the district between New Haarlem and the Fresh Water (Collect Pond) on November 14. The district already had sworn officers in August. The outline approximates the intervening part of Manhattan between the two shores, the Collect Pond vicinity and New Haarlem’s earlier surveyed southern line. The Dutch instructions identify districts without setting new survey stakes. NYC Municipal Archives, New Amsterdam court minutes VI, book 3, pp. 213 and 271.',
    'https://encyclopedia.nahc-mapping.org/document-list?page=89',manhattanOutDistrict);
  h('1673-12-27','1674-11-10','Haarlem under Governor Colve','dutch','Colve corresponded with the schout and magistrates at Haarlem and Fordham. The home lots beside the Haarlem landing locate the village government.',archive+'letter-gov-colve-schout-and-magistrates-harlem-and-fordham',haarlemLots);
  h('1674-11-10','1686-05-02','City of New York • English administration restored','english','English officials received the fort on 10 November Gregorian. The subsequent municipal petition describes the continued practice of the island-wide mayoral charter.',nicollsCharter,manhattan);
  h('1686-05-02',null,'City of New York • Dongan charter','english','The 22 April Julian charter explicitly extended municipal jurisdiction throughout Manhattan to low water. The polygon follows the artwork’s shoreline. Farms, villages and Indigenous land interests within the city had distinct histories.',nicollsCharter,manhattan);
  h('1652','1658','Dutch settlement at Esopus Creek','dutch','Farmers occupied the creek floodplain. The extent of their scattered farms and their exact placement on this sheet are unknown.','https://clerk.ulstercountyny.gov/sites/default/files/resources/Persen%20House%20Archaeological%20Excavations%20Vol.1%2C%202004_compressed.pdf',[446,4263]);
  const kingston = [446,4263];
  h('1664-09-24','1664-11','Wiltwijck • upriver handover','unresolved','Cartwright stopped at Esopus after taking Fort Orange. The order of events is clearer than the local calendar day. This interval covers the transition to English administration.','https://ldsgenealogy.com/NY/books/History-of-the-state-of-New-York-Vol-II-Pt-1-part-6.htm',kingston);
  h('1673-08-09','1673-10-31','Esopus • restoration in progress','unresolved','The Dutch reached Esopus after the capture of Manhattan. The surviving October order documents the installed system for selecting local magistrates. The date of the first local change remains unresolved.',archive+'oath-be-administered-magistrates-and-militia-officers-esopus',kingston);
  const haarlemTransfer = 'https://ldsgenealogy.com/NY/books/Revised-History-of-Harlem-City-of-New-York-Its-Origin-and-Early-Annals-Or-Notices-of-Its-Founders-Before-Emigration-Also-Sketches-of-Numerous-Families-and-the-History-of-the-Land-titles-part-34.htm';
  h('1673-08-09','1673-08-21','Haarlem • transfer of authority pending','unresolved','The city summoned village deputies on August 19. Haarlem’s written reply and surrender of the constable’s staff followed on August 21, both dates explicitly New Style.',haarlemTransfer,[560,6981]);
  h('1673-08-21','1673-08-28','Haarlem • village submits to New Orange','dutch','Two village deputies delivered the constable’s staff and a written submission. On August 22 New Orange ordered residents to nominate eight candidates from whom four magistrates would be selected. Riker prints the village and city letters, pp. 300–302.',haarlemTransfer,haarlemLots);
  h('1673-08-28','1673-12-27','Haarlem • recorded oaths of allegiance','dutch','The surviving August 28 roll names those who took the oath at Haarlem. It establishes local allegiance months before Colve’s December letter. New York State Archives A1881, volume 23, folio 276.','https://upload.wikimedia.org/wikipedia/commons/c/cb/Calendar_of_historical_manuscripts_in_the_office_of_the_secretary_of_state%2C_Albany%2C_N.Y._%28IA_cu31924092229446%29.pdf#page=40',haarlemLots);
  const fordhamStreet = [[625,6833],[628,6834],[626,6841],[624,6846],[622,6847],[624,6841],[625,6838]];
  const threeFarms = [[632,6793],[638,6792],[643,6793],[643,6796],[637,6797],[632,6796]];
  h('1645',null,'Saeghkil • Van der Donck’s original mill grant','claim',
    'Van der Donck’s petition of May 26, 1653 recites his 1645 grant at the Saw Mill River and separately seeks protection of his lands at Paperinemin (Spuyten Duyvil). This record identifies the Yonkers river mouth geographically. The stream and original parcel corners cannot be identified reliably on the artwork. NYSA A1810, 11:80a.',
    archive+'petition-adriaen-van-der-donck-concerning-land-granted-him-saeghkil-1645',[660,6580]);
  h('1646',null,'Nepperhaem / Colen Donck • patroonship claim','claim',
    'Adriaen van der Donck’s estate reached inland toward the Bronx River from the east bank of the Hudson. The 1666 English confirmation recites limits at Mackassin, Nepperhaem, Spuyten Duyvil and Paperinemen. The archaeological reconstruction and confirmed deed identify the region but differ in the precision of the north reach. The point identifies the lower estate locality near Kingsbridge. The missing tributary controls leave the full perimeter unresolved.',
    'https://s-media.nyc.gov/agencies/lpc/arch_reports/54.pdf#page=53',[632,6822]);
  const fordhamMap = 'https://s-media.nyc.gov/agencies/lpc/arch_reports/43.pdf#page=18';
  h('1669-08-10','1671-11-23','Fordham • tenant village at the wading place','english','The contemporary Draught of Fordham and the Meadow shows tenant houses in a row on the east bank of the Harlem River near the wading place. On May 3 Old Style Lovelace gave Archer leave to settle sixteen families. The outline approximates the shoreward part of the village street, on the mainland opposite the eastern entrance of Spuyten Duyvil Creek. Law Papers I, p. 12; NYC archaeological report 43, figure 6.',fordhamMap,fordhamStreet);
  h('1671-11-23','1673-08-09','Fordham • village under Archer’s manor','english','Lovelace’s November 13 Old Style patent identifies an existing village and establishes Archer’s manor. The outline follows the inhabited street documented in the earlier survey. The patent claimed a much wider tract toward the Bronx River. New York Patents IV, pp. 83–85.','https://hpsbg.weebly.com/uploads/2/3/6/6/2366012/1848_history_of_county_-_bolton.pdf#page=359',fordhamStreet);
  h('1673-10-04','1674-11-10','Fordham • village nominates its magistrates','dutch','Inhabitants complained to the restored Dutch council about John Archer’s government. He gave up governmental authority while retaining his private property. The council confirmed the inhabitants’ right to nominate magistrates. The village street approximates the community that petitioned.',archive+'complaint-inhabitants-fordham-against-john-archer',fordhamStreet);
  h('1674-11-10',null,'Fordham • tenant village under restored New York','english','English provincial administration returned. Philip Welles’s July 1684 survey again depicts homes on the Fordham side of the disputed meadow. The outline follows the tenant village by the Harlem River. Title to the manor lands subsequently changed hands.','https://kingsbridgehistoricalsociety.org/colendonck-and-the-younckers-plantation/',fordhamStreet);
  h('1669-08-10','1673-08-09','Younckers • Betts, Tippett and Hadden’s three farms','english','The 1669 draught depicts three houses on a ridge north of the marsh, across the meadow from Archer’s Fordham houses. The July 31 Old Style council minute names both parties in their meadow dispute. A 1670 minute identifies the three farms. The outline approximates their upland row near today’s Van Cortlandt House. The salt meadow and the larger planting fields had different bounds. New York Executive Council minutes, pp. 52, 195 and facing plate.','https://kingsbridgehistoricalsociety.org/colendonck-and-the-younckers-plantation/',threeFarms);
  h('1674-11-10',null,'Younckers • farming community north of the meadow','english','A petition from the Yonkers inhabitants describes their own blockhouse and asks for relief from joining the people of Fordham in an emergency. Philip Welles’s 1684 survey marks the expanded settlement. The outline retains the three earlier home sites on the ridge. The exact blockhouse site is unresolved. Documents Relative to the Colonial History of New York, XIII, p. 492.','https://kingsbridgehistoricalsociety.org/colendonck-and-the-younckers-plantation/',threeFarms);
  h('1658-05-31','1661','Wiltwijck stockade','dutch',
    'Stuyvesant ordered a stockade on May 31. The original enclosure ran from North Front Street to Clinton Avenue, then to John Street and nearly to Green Street. Ulster County’s archaeological report, map 3, reconstructs the phases. The artwork omits the local Hudson and tributaries, so only the approximate town locality is shown.',
    'https://clerk.ulstercountyny.gov/archives/exhibits/prelude-peace/slideshow',kingston,{timelineEvent:true});
  h('1661','1664-09-24','Wiltwijck • first stockade enlargement','dutch',
    'The first addition extended south of John Street in 1661, nearly doubling the enclosure. The Persen House stood within the enlargement. The later extensions on the same archaeological plan belong to the English period. The point locates the town approximately on the artwork.',
    'https://clerk.ulstercountyny.gov/sites/default/files/resources/Persen%20House%20Archaeological%20Excavations%20Vol.1%2C%202004_compressed.pdf#page=153',kingston,{timelineEvent:true});
  h('1664-11','1673-08-09','Esopus town under New York','english','New York inherited the stockaded settlement and its court. Esopus sachems separately negotiated the 1665 peace.',esopus,kingston);
  h('1673-10-31','1674-11-10','Swaenenburgh (Kingston)','dutch','The restoration government appointed magistrates at Swaenenburgh, Hurley and Marbletown. The Dutch October order records how their oaths were to be administered.',archive+'oath-be-administered-magistrates-and-militia-officers-esopus',kingston);
  h('1674-11-10','1677','Kingston under New York','english','The town returned to English government in the existing enclosure. The county archaeological reconstruction identifies a southward extension by 1670. Only the approximate town seat is located.','https://clerk.ulstercountyny.gov/node/56148',kingston);
  h('1677','1695','Kingston • final southern stockade extension','english','The county dates the last enlargement of the palisade to 1677. The Esopus and Rondout creek locations on this artwork do not register its street corners reliably.','https://clerk.ulstercountyny.gov/node/56148',kingston);
  h('1695',null,'Kingston • Miller’s stockade plan','english','John Miller located the gates, the blockhouse and a separately fortified portion inside the town. Ulster County’s excavation report overlays the earlier construction phases on the plan. The printed town seat locates this defended district at regional scale.','https://clerk.ulstercountyny.gov/sites/default/files/resources/Persen%20House%20Archaeological%20Excavations%20Vol.1%2C%202004_compressed.pdf',kingston);
  h('1677',null,'New Paltz • English patent','claim','Governor Andros granted the patent following negotiations with Esopus owners. The grant extended inland from the Hudson. The point locates the later settlement on the Wallkill. Survey corners remain unregistered.','https://dos.ny.gov/system/files/documents/2020/06/lloydappb.pdf',[228,4537]);
  h('1661','1662','Mohawk grant at Schenectady','claim','Mohawk representatives granted land at the Great Flats. Van Curler sought Dutch permission to settle it. The deed is distinct from the later town and grant of individual lots.','https://schenectadyhistory.org/resources/mvgw/history/021.html',[683,2285]);
  h('1662','1664-09-24','Schenectady • Dutch settlement','dutch','Settlers laid out a community on the Mohawk flats. The point is extrapolated in the part of the artwork lacking the Mohawk River.','https://schenectadyhistory.org/resources/mvgw/history/021.html',[683,2285]);
  h('1664-10-05','1673-08-09','Schenectady under Albany court','english','English officials extended Albany’s court to Schenectady and Rensselaerswijck.',fortCourt,[683,2285]);
  h('1673-09-01','1674-11-10','Schenectady under Willemstadt court','dutch','The restored Dutch court’s title includes Schenectady in surviving 1673 conveyances.',fortCourt,[683,2285]);
  h('1674-11-10','1684-11-11','Schenectady under New York','english','English provincial administration resumed on the Mohawk flats. Residents continued to choose local commissaries.','https://www.schenectadyhistory.org/resources/patent/05.html',[683,2285]);
  h('1672','1684-11-11','Schenectady • Mohawk representatives’ valley conveyance','claim','Dongan’s patent recites a 1672 deed from Tohorywachqua and Crage on behalf of Mohawk representatives. It describes land on both sides of the river between Canaquarioeny and Ael Place. Those corners are absent from the artwork. The deed concerns one tract within continuing Mohawk country.','https://schenectadyhistory.org/resources/mvgw/history/023.html',[683,2285]);
  h('1684-11-11','1690-02','Schenectady • Dongan township patent','english','Dongan’s November 1 Old Style patent vested the lands in five named holders acting for the inhabitants. Earlier commissaries had overseen local affairs. The river and the outlying limits are unregistered here.','https://www.schenectadyhistory.org/resources/patent/05.html',[683,2285]);
  h('1690-02','1695','Schenectady • destroyed stockade and rebuilding','english','A French and Indigenous force burned nearly the whole village in February 1690. The inhabitants rebuilt the stockade. The state military museum describes the immediate reconstruction, although its exact day and the rebuilding sequence are uncertain.','https://museum.dmna.ny.gov/forts/schenectady-stockade',[683,2285]);
  h('1695',null,'Schenectady • rebuilt fort in Miller’s survey','english','John Miller’s 1695 plan depicts a defended settlement on the Mohawk after the 1690 destruction. Its gates and defenses locate an English garrison within Schenectady. The underlying artwork does not show the river or supply control points for its walls.','https://digitalcommons.unl.edu/etas/17/',[683,2285]);
  const bergenSquare = [[325,7148],[328,7143],[333,7146],[330,7151]];
  const communipawLots = [[340,7194],[341,7194],[340,7196],[338,7197],[335,7200],[333,7203],[332,7203],[333,7199],[337,7196]];
  const communipawSurvey = 'https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0900/nj0915/data/nj0915data.pdf#page=13';
  h('1661-02-10','1664-09-08','Gemoenepa • Communipaw shore village','dutch',
    'Cortelyou was ordered to lay out village lots along the bay in September 1660. On February 10, 1661 an order on the inhabitants’ petition required palisading the settlement. The survey description gives the lots a depth of about 200 feet, extending south along the old bay shore from the ferry road. The narrow strip approximates that frontage. New Netherland Council minutes 9:521.',
    communipawSurvey,communipawLots);
  h('1664-09-08','1673-08-09','Communipaw • occupied ferry village','english',
    'English administration succeeded New Netherland along the western Hudson shore. Carteret’s 1668 Bergen charter included this shore village. The ferry road connected the occupied frontage with inland Bergen. Its home lots were much smaller than the adjoining farms.',
    communipawSurvey,communipawLots);
  h('1673-08-21','1674-11-10','Gemoenepa • dependent hamlet of Bergen','dutch',
    'Bergen’s local officers swore to the restored Dutch government. On May 24, 1674 the provincial council explicitly named Gemoenepa, Mingaghqué and Pemrepogh as dependent hamlets and considered their dispute over common fencing. The mapped frontage is Gemoenepa’s occupied shore village.',
    archive+'orders-various-petitions-aghter-col-new-jersey',communipawLots);
  h('1674-11-16',null,'Communipaw • shore village under East Jersey','english',
    'Carteret’s commission was published at Bergen on November 6 Old Style. Communipaw remained a shore hamlet within Bergen. Danckaerts’s journal independently describes the inhabited place during his 1679 travels. The outline approximates its pre-fill shoreline frontage.',
    'https://upload.wikimedia.org/wikipedia/commons/f/f3/Journal_of_Jasper_Danckaerts%2C_1679-1680%3B_%28IA_journalofjasperd03danc%29.pdf',communipawLots);
  h('1660','1664-09-08','Bergen village','dutch','The original village square occupied four blocks around the crossing of Bergen Avenue and Academy Street. Its enclosing streets survive as Newkirk, Tuers, Vroom and Van Reypen. The outline approximates this small enclosure on the ridge between Newark Bay and the Hudson.','https://jclibrary.libguides.com/jerseycitypastandpresent/bergensquare',bergenSquare);
  h('1664-09-08','1668-10-02','Bergen under English administration','english','The Dutch settlement passed to English provincial government. The shape locates the original village square. Carteret’s later charter included the other plantations and farms.','https://www.nj.gov/transportation/commuter/roads/rt1_9t/covert.shtm',bergenSquare);
  const bergenPeninsula = [[473,6974],[437,6954],[389,6933],
    [391,6949],[386,6958],[346,6960],
    [322,6975],[302,6990],[295,7005],[288,7020],[285,7035],[284,7050],
    [280,7065],[274,7080],[276,7091],[310,7092],[299,7110],[282,7125],
    [270,7140],[265,7155],[251,7170],[241,7186],[224,7215],[208,7240],
    [191,7275],[168,7305],[177,7330],[240,7325],[281,7309],[296,7299],
    [278,7287],[269,7276],[277,7259],[288,7241],[322,7218],[350,7199],
    [381,7187],[407,7170],[421,7138],[429,7105],[435,7075],[449,7040],
    [460,7015]];
  const bergenCharter = 'https://www.hobokenmuseum.org/wp-content/uploads/2023/09/1854-1855-Gavit.pdf';
  h('1658-01-30','1661','Pavonia • west-bank conveyance to New Netherland','claim',
    'Wawappehack, Memewokan and other parties conveyed interests to the Dutch from the great rock above Weehawken across to the vicinity of Secaucus Island and along the Kill van Kull to Constable Hook. The later Bergen surveys supply clearer mapped reference points. The Dutch deed and subsequent grant to Bergen inhabitants are separate instruments.',
    archive+'indian-deed-tract-land-west-side-north-river',[329,7147]);
  h('1661-09-05','1664-09-08','Bergen • Dutch court district on the west bank','dutch',
    'The Dutch council established an inferior court on September 5 (NYSA A1809, 9:763). Stuyvesant and his former council later certified that in 1661 they granted Bergen inhabitants the lands described in the 1658 Pavonia purchase, saving cultivated farms at Communipaw and protecting common pasture. The outline follows the overlapping river-bounded district using the later surveyed charter, with an approximate northern line near Weehawken and Secaucus. Indigenous interests and separately held farms extended through the district.',
    'https://upload.wikimedia.org/wikipedia/commons/7/74/History_of_the_county_of_Hudson%2C_New_Jersey_-_from_its_earliest_settlement_to_the_present_time_%28IA_historyofcountyo01winf%29.pdf#page=132',bergenPeninsula);
  h('1668-10-02','1673-08-09','Bergen • Carteret’s town jurisdiction','english','The September 22 Old Style charter put the villages and plantations of the Bergen peninsula under one town government. Its survey reported 11,520 English acres between the Hackensack, Newark Bay, Kill van Kull and Hudson. The northern fence from Mordavis Meadow above Weehawken to the Hackensack is approximate. Individual farms and earlier Hackensack land interests had separate histories.',bergenCharter,bergenPeninsula);
  h('1673-08-21','1673-10-01','Bergen • Dutch magistrates','dutch','Bergen’s schout and magistrates swore to the Dutch council during August. The outline marks the village where they administered local affairs.',oaths,bergenSquare);
  h('1673-10-01','1674-11-10','Bergen • district under the Dutch magistrates','dutch','The October 1 Dutch council minute records instructions sent to Bergen’s sworn officials. They could regulate highways, land allotments and public works in their district, with a special limit on the value of cases they could decide. The outline approximates the existing town bounds between the Hudson and Hackensack. The council gave no replacement survey.',districtInstructions,bergenPeninsula);
  h('1674-11-10','1674-11-16','Bergen • restoration of English provincial government','unresolved','The New York handover preceded publication of Philip Carteret’s commission at Bergen. The sources establish local installation on November 6 Old Style.','https://upload.wikimedia.org/wikipedia/commons/d/d8/East_Jersey_under_the_proprietary_governments-_%28IA_eastjerseyunderp01whit%29.pdf',[329,7147]);
  h('1674-11-16',null,'Bergen • restored English township','english','Philip Carteret published his commission at Bergen on November 6 Old Style before commissioners from the surrounding towns. Municipal administration resumed within the earlier surveyed peninsula. Danckaerts’s 1679 journey independently places Communipaw between the Kill van Kull, the Hudson and the water toward Elizabethtown.','https://upload.wikimedia.org/wikipedia/commons/d/d8/East_Jersey_under_the_proprietary_governments-_%28IA_eastjerseyunderp01whit%29.pdf',bergenPeninsula);
  h('1673-08-09','1673-08-21','Bergen • handover pending','unresolved','The capture of Manhattan preceded the recorded oath of the Bergen magistrates.',oaths,[329,7147]);
  // Local registration uses Throgs Neck, Hart Island and City Island along the Sound.
  const westchester = [738,6901];
  // West bank of the tidal creek at the landing and village green.
  const westchesterVillage = [[735,6898],[738,6896],[741,6898],[741,6904],[738,6906],[735,6903]];
  const mamaroneckDocuments = 'https://upload.wikimedia.org/wikipedia/commons/c/cb/History_of_the_town_of_Mamaroneck_in_the_county_of_Westchester_and_state_of_New_York_%28microform%29_%28IA_cihm_04218%29.pdf';
  const mamaroneckHarbor = [941,6675];
  const mamaroneckLots = [[904,6687],[916,6679],[929,6670],[941,6659],
    [946,6663],[943,6673],[932,6683],[920,6690],[908,6695]];
  h('1661','1668-10-26','Wappaquewam and Mahatahan • Mamaroneck necks','claim','The brothers’ conveyance to John Richbell named three necks on the Sound. A rival purchase, Dutch proceedings and a 1666 renewal followed. The inland reach was disputed. The point locates the harbor where the transaction is commemorated.','https://tile.loc.gov/storage-services/master/pnp/habshaer/ny/ny0800/ny0860/data/ny0860data.pdf',mamaroneckHarbor);
  h('1668-10-26','1669','Mamaroneck • local constable authorized','english','On October 16 Old Style the English patent confirmed Richbell’s lands and allowed local inhabitants to choose a constable to preserve the peace and decide small cases. The point marks the harbor settlement. The patent’s twenty-mile inland reach did not map the populated area.',mamaroneckDocuments,mamaroneckHarbor, {timelineEvent: true});
  h('1669','1673-08-09','Mamaroneck • Westchester Path house lots','english','Eight house lots were laid out north of the old Westchester Path between the river crossing and the harbor shore. A dated 1669 conveyance places John Bassett on one of them. The outline follows the settled roadside section. The northern woodland attached to the lots and the two other necks are excluded.',mamaroneckDocuments,mamaroneckLots);
  h('1673-08-09','1673-11-20','Mamaroneck • provincial transfer awaiting local evidence','unresolved','The fall of New York preceded the first local evidence identified for Mamaroneck. The Dutch provincial secretary’s mortgage in November provides a dated acknowledgment by Richbell.',mamaroneckDocuments,mamaroneckHarbor, {timelineEvent: true});
  h('1673-11-20','1674-11-10','Mamaroneck • plantations under New Netherland','dutch','On November 20 in the Dutch register, Richbell appeared as a Mamaroneck resident within the province and recorded his West Neck mortgage to Cornelis Steenwyck. The outline retains the inhabited roadside section. The mortgage itself concerned a separate piece of property.',mamaroneckDocuments,mamaroneckLots);
  h('1674-11-10','1697-04-12','Mamaroneck • English government restored','english','The handover restored English provincial jurisdiction. Later house-lot deeds document continuing settlement on the old road. Henry Disbrough’s deed gives the proportions of the larger lot division, two miles inland. Individual woodland cuts remain approximate.',mamaroneckDocuments,mamaroneckLots);
  h('1697-04-12',null,'Mamaroneck • first recorded town meeting','english','Residents held their first town meeting at Ann Richbell’s house on April 2 Old Style. The early house lots around the harbor form the documented seat of local administration. The meeting supplies no surveyed expansion beyond them.','https://www.townofmamaroneckny.gov/31/Resident-Hub',mamaroneckLots);
  const ryeRecords = 'https://upload.wikimedia.org/wikipedia/commons/0/08/Chronicle_of_a_border_town_%28IA_chronicleofborde01bair%29.pdf';
  const manursingSite = [1068,6618];
  const peningoSettlement = [[1029,6616],[1043,6613],[1061,6624],[1052,6642],
    [1041,6653],[1028,6656],[1021,6640]];
  h('1660','1663-10-18','Hastings • Manursing Island settlement','contested','Settlers from Greenwich established a village on Manursing Island after a purchase from local Native owners. The international border and the settlers’ provincial allegiance were unsettled. The point locates the island settlement; its house-lot perimeter remains unknown.',ryeRecords,manursingSite, {timelineEvent: true});
  h('1663-10-18','1665-05-21','Hastings • Connecticut magistrate on Manursing Island','english','On October 8 Old Style Hartford appointed John Budd to exercise magistratical power at Hastings. The original settlement occupied the island. A second community was forming across the water on Peningo Neck.',ryeRecords,manursingSite, {timelineEvent: true});
  h('1665-05-21','1683-12-08','Rye • Connecticut plantation on Peningo Neck','english','On May 11 Old Style the Connecticut court united Hastings and Rye. The mainland village stretched from the shore of Peningo Neck toward Blind Brook. The outline approximates this settlement, where Connecticut appointed officers. During the Dutch restoration Connecticut continued its involvement despite Dutch naval activity on the Sound.',ryeRecords,peningoSettlement);
  h('1683-12-08','1697-01-29','Rye • New York provincial administration','english','The intercolonial agreement of November 28 Old Style assigned Rye to New York. The ring follows the earlier settled neck. The larger border settlement also concerned extensive inland lands.',ryeRecords,peningoSettlement);
  h('1697-01-29','1700-10-21','Rye • Connecticut resumes local protection','english','On January 19 Old Style residents sought and received protection from Connecticut. Connecticut appointed a local justice while New York continued to assert its jurisdiction. Both provinces claimed the same settled neck.',ryeRecords,peningoSettlement);
  h('1700-10-21',null,'Rye • local jurisdiction returned to New York','english','After the Crown confirmed the boundary, Connecticut formally released Rye on October 10 Old Style. The Gregorian equivalent is October 21 in 1700. New York resumed administration of the established mainland town.',ryeRecords,peningoSettlement);
  const tenFarms = [770,6786];
  const eastchesterCore = [[764,6788],[765,6780],[772,6779],[775,6785],[773,6790]];
  const hutchinsonMeadows = [[760,6775],[770,6772],[779,6777],[777,6793],
    [774,6805],[778,6812],[779,6824],[774,6830],[767,6821],[762,6802],[761,6793]];
  const shute = 'https://www.nps.gov/articles/000/richard-shute-the-man-under-the-oldest-legible-gravestone-at-st-paul-s.htm';
  const tenFarmsOrder = 'https://upload.wikimedia.org/wikipedia/commons/5/5d/Documents_relative_to_the_colonial_history_of_the_state_of_New-York_%28IA_documentsrelati01legigoog%29.pdf';
  h('1664-09-08','1665','Ten Farms • Eastchester settlement','english','Families had acquired land from Thomas Pell in 1664. New York assumed provincial government in September. The village green at the present St. Paul’s site locates their settlement. Pell’s sale alone leaves the occupied perimeter unknown.',shute,tenFarms, {timelineEvent: true});
  h('1665','1666-07-24','Eastchester • covenant and village common','english','The settlers’ covenant regulated their town. The common, the road past it and Richard Shute’s ten-acre home lot west of that road locate the original inhabited core. The outline approximates those sites.',shute,eastchesterCore);
  h('1666-07-24','1673-08-13','Eastchester • Ten Farms and Hutchinson’s meadows','english','On July 14 Old Style the provincial government ordered Westchester to leave the Ten Farms settlers in possession of their lands and meadows at Hutchinson’s. The ring follows the home lots and nearby meadow reach of the Hutchinson River. Their disputed outer line and the later northern township extension are excluded.',tenFarmsOrder,hutchinsonMeadows);
  h('1673-08-13','1673-08-22','Eastchester • change of magistracy pending','contested','The new Dutch government summoned the English mainland towns. Its subsequent minute establishes Eastchester’s own magistrate and the Westchester board’s appellate jurisdiction.',summons,hutchinsonMeadows, {territoryLabel: 'Eastchester • change of magistracy pending'});
  h('1673-08-22','1674-11-10','Eastchester • Dutch local magistracy','dutch','The Dutch council qualified a magistrate for Eastchester. He could hear small suits, with larger matters heard at Westchester. The existing farm and meadow district locates that local jurisdiction.',oaths,hutchinsonMeadows);
  h('1674-11-10',null,'Eastchester • restored English farm district','english','English provincial administration resumed. The 1683 county act identifies Eastchester separately from Westchester. The ring retains the documented early farm and meadow district.',countyAct,hutchinsonMeadows);
  const rochelleFields = [[815,6725],[835,6718],[854,6738],[861,6755],[849,6773],
    [834,6777],[820,6764],[814,6749]];
  const rochelleDeed = 'https://www.newrochelleny.gov/DocumentCenter/View/123/An-Early-and-Unique-Settlement---17th-and-18th-ce';
  h('1688','1690','New Rochelle • Huguenot settlement','english','French Protestant refugees established a settlement in New York. In 1689 John and Rachel Pell conveyed 6,000 acres and an additional 100 acres for the church to Jacob Leisler. The deed measured a larger property than the settlers’ initial house lots.',rochelleDeed,[851,6752], {timelineEvent: true});
  h('1690','1699-12-12','New Rochelle • settled roadside lots','english','The local library’s reconstruction of the early land records places the French settlement along the Boston road by 1690. The approximate outline follows the inhabited plots west of North Avenue toward the shore. Large speculative holdings farther east had different histories.','https://www.newrochellelibrary.org/media/288',rochelleFields);
  h('1699-12-12',null,'New Rochelle • town officers and settled lands','english','The surviving town record of December 2 Old Style names local officers and fence viewers. It documents municipal administration of the plantations. The mapped lands retain the earlier settlement footprint; this meeting supplied no new perimeter.','https://upload.wikimedia.org/wikipedia/commons/7/73/Records_of_the_town_of_New_Rochell%2C_1699-1828_%28IA_recordsoftownofn00newr%29.pdf',rochelleFields);
  h('1654','1655-04-19','Westchester • disputed settlement','contested','Pell’s associates claimed land under an Indigenous conveyance. On November 5 the Dutch council instructed its fiscal to forbid English settlement at Vreedland. The point locates the community near Westchester Creek. Documents Relative to the Colonial History of New York, XIII, p. 36.','https://www.ngsgenealogy.org/wp-content/uploads/Archive/ngsq_106n1_issue_low_secured.pdf',westchester);
  h('1655-04-19','1656-03-16','Westchester • English settlement under protest','contested','The Dutch fiscal protested to Thomas Pell against English settlement at Vreedland. The April 19 protest and subsequent proceedings locate the occupied village. The outline approximates the west-bank landing and green at the tidal creek head, identified in NYC archaeological report 1845. The surrounding common pasture and marsh extend beyond it. Documents Relative to the Colonial History of New York, XIII, pp. 36–37.','https://s-media.nyc.gov/agencies/lpc/arch_reports/1845.pdf#page=15',westchesterVillage);
  h('1656-03-16','1664-09-08','Oostdorp (Westchester)','dutch','Thomas Wheeler and fifteen settlers petitioned to remain under New Netherland with their own local officers. The outline locates the village around the creek landing. New Netherland Council minutes 6:335b, copy 7:341; Documents Relative to the Colonial History of New York, XIII, pp. 65–66.','https://upload.wikimedia.org/wikipedia/commons/a/a2/Documents_relative_to_the_colonial_history_of_the_state_of_New_York_%28IA_documentsrelativ13brod%29.pdf#page=112',westchesterVillage);
  h('1664-09-08','1673-08-13','Westchester under New York','english','The mainland community sent delegates to the Hempstead convention. The village court continued within the provincial system.',laws,westchesterVillage);
  h('1673-08-13','1673-08-22','Westchester • summoned to New Orange','contested','The Dutch council demanded submission and replacement of the provincial symbols of office.',summons,westchester);
  h('1673-08-22','1674-11-10','Westchester and Eastchester • Dutch magistracy','dutch','The council received the flag and constable’s staff and authorized elections. Eastchester’s magistrate could hear small suits, with larger ones reserved to the Westchester board. The village at the creek landing locates the board.',oaths,westchesterVillage);
  h('1674-11-10',null,'Westchester under the restored province','english','English provincial administration resumed. The county act identifies Eastchester and Westchester separately. The older landing and green remained Westchester’s village center.',countyAct,westchesterVillage);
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
  // The shared edge starts in Cold Spring Harbor, reaches its illustrated
  // head, and continues toward Narraskatuck Creek on the southern mainland.
  const coldSpringLine = [[1373,6748],[1387,6808],[1411,6857],[1420,6922],[1466,7309]];
  // The narrow connections at Lloyd Neck and Eaton's Neck can be identified
  // separately. Both estates lay outside the northern town lands drawn here.
  const huntingtonCoast = [[1610,6678],[1579,6704],[1574,6714],[1508,6742],[1383,6748]];
  const huntingtonNorth = [...coldSpringLine.slice(0,4),[1577,6926],
    ...huntingtonEast.slice().reverse(),...huntingtonCoast];
  const huntingtonBounds = [...coldSpringLine,[1690,7235],[1702,7065],
    ...huntingtonEast.slice().reverse(),...huntingtonCoast];
  const huntingtonHistory = 'https://huntingtonny.gov/content/13747/99540/16487/16489/default.aspx';
  const huntingtonFirstDeed = 'https://www.huntingtonny.gov/filestorage/13747/99540/16499/First_Purchase.pdf';
  const huntingtonRecords = 'https://ldsgenealogy.com/NY/Huntington-Town-records-including-Babylon-Long-Island-NY-Volume-I-1653-1688.htm';
  const huntingtonGreen = [[1488,6821],[1492,6819],[1496,6822],[1495,6829],[1491,6830],[1490,6825]];
  const huntingtonGreenSurvey = 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/64000562_text#page=15';
  const sylvesterYard = [[3413,6373],[3415,6370],[3417,6371],[3417,6374],[3415,6375]];
  const sylvesterExcavations = 'https://www.fiskecenter.umb.edu/Projects/SylvesterManor.html';
  li('1652','1673-08-29','Manhanset • Sylvester plantation work and dwelling area','english',
    'Manhanset workers, enslaved Africans and the Sylvester family lived and worked at this provisioning plantation on Gardiners Creek. Excavations identified a work building, wampum production, food processing and domestic deposits. The outline approximates the occupied creek-bank yard. The proprietors’ contested island purchase and the later manorial charter have separate entries.',
    sylvesterExcavations,sylvesterYard);
  li('1673-08-29','1674-11-10','Manhanset • plantation during the Dutch restoration','dutch',
    'The restored Dutch council issued Nathaniel Sylvester a new patent. Provisioning continued at the established creek-bank work and dwelling site. The outline follows that site within the larger island claimed by the patent.',
    archive+'patent-nathaniel-silvester-shelter-island',sylvesterYard);
  li('1674-11-10','1680-10-12','Manhanset • Sylvester plantation under restored New York','english',
    'English provincial government resumed. Nathaniel Sylvester’s will of March 19, 1679/80 Old Style identifies enslaved people and family relationships at the plantation. His heirs later received the estate. The outline locates the occupied creek-side yard.',
    'https://alansinger.net/wp-content/uploads/2020/01/1679-1680.-n.-sylvester-will.pdf',sylvesterYard);
  li('1680-10-12',null,'Manhanset • Sylvester heirs’ tenant farm','english',
    'Sylvester’s will was proved October 2 Old Style (Shelter Island Historical Society, General Sylvester Dering II Documents 1:6). It divided enslaved people among his heirs. Excavations identify the subsequent transition to a tenant-run farm at the same creek-bank site. Properties elsewhere on Shelter Island had different histories.',
    sylvesterExcavations,sylvesterYard);
  li('1653','1657','Huntington • home lots around the Town Spot','english',
    'Households occupied the eastern valley south of Huntington Harbor where two Indigenous paths crossed, now Park Avenue and Main Street. The National Register field survey locates the village green, Richard Latting’s 1653 dwelling and the early tavern used for meetings. The outline approximates this small roadside cluster. Other early homesteads lay in two neighboring valleys.',
    huntingtonGreenSurvey,huntingtonGreen);
  // The first purchase excludes the independent Lloyd and Eaton necks.
  // Its inland limit is reconstructed near the old Country Path.
  const huntingtonFirst = [[1390,6758],[1470,6742],[1519,6731],[1560,6751],
    [1560,6775],[1582,6804],[1596,6816],[1570,6915],[1500,6923],
    [1410,6918],[1418,6860],[1404,6825]];
  li('1653-04-12','1657','Huntington • Raseokan’s first purchase','deed-extent',
    'Matinecock sachem Raseokan’s April 2 Old Style deed names Cold Spring Harbor, the Sound, the stream at the head of Northport Harbor, and the southern reach of his lands. The Huntington Town Clerk places the southern line near the later Old Country Road and the town estimates about six square miles. The shape follows those approximate calls and omits Lloyd and Eaton necks.',
    huntingtonFirstDeed,huntingtonFirst);
  li('1657','1660','Huntington • locally governed settlement core','english',
    'The surviving 1657 court and town records document local administration. The outline follows the houses around the Town Spot in the eastern valley south of the harbor. The first-purchase deed covers a much larger area.',
    huntingtonRecords,huntingtonGreen);
  li('1660','1664-12-10','Huntington • settlement core under Connecticut','english',
    'The town voted in 1660 to join Connecticut. The houses near the green in the eastern valley locate its village center. The colony’s broader claims and nearby meadow rights have different evidence.',
    'https://nyheritage.org/node/16662',huntingtonGreen);
  li('1664-12-10','1666-12-10','Huntington • settlement core under New York','english',
    'Royal commissioners assigned Long Island to the Duke of York. The local settlement remained under English town officers before the Nicolls confirmation expanded the mapped jurisdiction. The shape follows the earlier settlement core.',
    commissioners,huntingtonGreen);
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
  li('1674-11-10','1686-12-19','East Hampton • English township','english','Andros reasserted the restored province’s laws and grants. The town continued to manage meadows and commons while seeking to remain with Connecticut. The municipal line follows the old Southampton division and the two shores. Montaukett rights remained distinct.',ehRecords,eastHampton);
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

  // Local land use before the cross-island patents. Each outline ends when
  // the enclosing township takes over, or when provincial control is disputed.
  const southoldLots = [[3224,6444],[3231,6437],[3240,6430],[3244,6434],
    [3237,6442],[3233,6447],[3227,6449]];
  const southoldLotsHistory = 'https://southoldtownny.gov/159/History-of-Southold';
  li('1640','1673-08-13','Southold • Town Creek home lots','english',
    'New Haven’s settlers laid out four-acre home lots from Town Creek on land the Corchaug had cleared. The first meetinghouse also served as the seat of government. The footprint follows the approximate creek-head to meetinghouse district. Household corners and the outlying common land are unresolved. Local government continued while New Haven and Connecticut disputed superior jurisdiction.',
    southoldLotsHistory,southoldLots);
  li('1674-11-10','1676-11-10','Southold • restored Town Creek district','english',
    'The return of New York to English administration ended the dispute with New Orange. Southold still sought Connecticut government until Andros’s representative asserted New York jurisdiction there on December 10 Old Style. The Town Creek home-lot district is shown until the Andros township confirmation.',
    southoldLotsHistory,southoldLots);
  const southamptonLots = [[3293,6786],[3299,6782],[3304,6784],[3305,6794],
    [3302,6806],[3297,6809],[3294,6806],[3297,6794]];
  const southamptonLotsHistory = 'https://www.southamptonhistory.org/post/if-these-walls-could-talk';
  const saggVillage = [[3516,6710],[3520,6709],[3523,6714],[3522,6718],[3518,6717]];
  const mecoxMeeting = [[3491,6716],[3495,6713],[3498,6715],[3497,6718],[3493,6720]];
  const saggTestimony = 'https://upload.wikimedia.org/wikipedia/commons/7/7a/Memorial_of_old_Bridgehampton_%28IA_memorialofoldbri00adams%29.pdf#page=84';
  const mecoxRecords = 'https://www.southamptontownny.gov/DocumentCenter/View/322/BK-06?bidId=#page=22';
  const wainscottHome = [[3578,6693],[3581,6691],[3584,6692],[3583,6695],[3579,6696]];
  const wainscottRoad = [[3568,6695],[3572,6693],[3581,6690],[3584,6692],[3583,6695],[3576,6697],[3569,6698]];
  const osbornMinutes = 'https://ldsgenealogy.com/NY/Records-of-the-town-of-East-Hampton-Long-Island-Suffolk-Co-NY-with-other-ancient-documents-of-historic-value-volume-I.htm';
  li('1670-06','1673-08-13','Wainscott • Osborn farm by the pond','english',
    'John Osborn acquired pond-side lands in 1668. In June 1670 the town gave him priority at the mill because his household lived far from East Hampton village. His home stood west of Wainscott Pond near the later Main Street. The outline approximates the residential site, excluding distant fields and the pond meadows previously used for the town herd.',
    osbornMinutes,wainscottHome);
  li('1673-08-13','1675-04-16','Wainscott • East Hampton’s allegiance disputed','contested',
    'The Osborn farm remained in East Hampton while the eastern towns disputed the authority of New Orange and sought Connecticut government. East Hampton petitioned to join Connecticut in June 1674. The later English acknowledgment records the east-end towns’ submission to New York. East Hampton Town Records I, p. 370.',
    osbornMinutes,wainscottHome);
  li('1675-04-16','1695','Wainscott • East Hampton outlying farm','english',
    'East Hampton’s households, including the outlying farm at Wainscott, had submitted to New York by April 1675. The settlement survey locates the Osborn homestead on the west side of Wainscott Pond.',
    'https://www.ehamptonny.gov/DocumentCenter/View/28996/John-Osborn-Homestead-Management-Plan',wainscottHome);
  li('1695',null,'Wainscott • Main Street and Hollow Road households','english',
    'By about 1695 the Osborns had been joined by other farming households. The surviving frame of Thomas Strong’s house dates to this period near Wainscott Hollow Road. The outline follows the approximate roadside cluster toward the Osborn farm. The individual planting tracts extended beyond the houses.',
    'https://s3.amazonaws.com/NARAprodstorage/lz/electronic-records/rg-079/NPS_NY/04001451.pdf#page=6',wainscottRoad);
  li('1657','1673-08-13','Sagaponack • first houses east of Sagg Pond','english',
    'Charles Barnes testified in February 1657/58 that he had visited Josiah Stanborough at Sagaponack the preceding spring. Later documents explicitly name the dwelling. East Hampton Town Records I, p. 127; Southampton Town Records I, p. 116. The small outline follows the lower Sagg Main Street cluster, east of the pond. The 1654 division of farm lots preceded this evidence of residence.',
    saggTestimony,saggVillage);
  li('1670','1673-08-13','Mecox • meetinghouse west of Sagg Pond','english',
    'Southampton’s settlement survey places the first meetinghouse on the west bank by 1670. Isaac Willman’s 1688 deed and later home-lot transactions place the site beside the road that became Bridge Lane. The outline approximates the meetinghouse neighborhood west of the pond. Indigenous residents continued to use the neighboring waters and fields.',
    'https://www.southamptontownny.gov/DocumentCenter/View/742/Bridgehampton-Hamlet-Heritage-Area-Report?bidId=#page=9',mecoxMeeting);
  for (const [place,core] of [['Sagaponack',saggVillage],['Mecox',mecoxMeeting]]) {
    li('1673-08-13','1675-04-16',place+' • disputed provincial allegiance','contested',
      'Residents remained part of Southampton, whose town meeting refused the Dutch oath. The town subsequently sought Connecticut government. By April 1675 the Duke acknowledged that Southampton had submitted to New York. The outline locates this settled part of the town beside Sagg Pond.',
      refusal,core);
    li('1675-04-16','1686',place+' • Sagg Pond settlement under New York','english',
      'Southampton had yielded to New York. Home lots and the meetinghouse serving inhabitants on opposite sides of Sagg Pond preceded the town bridge. The outline locates this roadside settlement within the township.',
      mecoxRecords,core);
    li('1686',null,place+' • bridged Sagg Pond settlement','english',
      'Ezekiel Sandford built the town bridge across Sagg Pond in 1686, linking the Mecox and Sagaponack settlements. Home-lot deeds identify residents on both banks along Bridge Lane. The name Bridge Hampton appears in the 1699 records. Southampton Town Records VI, printed pp. 12–15. Each outline shows the occupied neighborhood on its own side of the pond.',
      mecoxRecords,core);
  }
  li('1640-06','1648','Southampton • Old Town Pond settlement','english',
    'The settlers established their first village at the head of Old Town Pond in June 1640. The early meetinghouse and home lots preceded the move west to Main Street in 1648. The outline locates the dry ground at the pond head approximately. Shinnecock lands and the settlers’ much wider claimed purchase extend beyond it.',
    'https://www.southamptonhistory.org/post/if-these-walls-could-talk',
    [[3353,6807],[3354,6802],[3359,6800],[3362,6802],[3361,6806],[3357,6808]]);
  li('1648','1673-08-13','Southampton • Main Street home lots','english',
    'The settlers had first lived near the head of Old Town Pond. In 1648 they laid out forty home lots along Main Street, west of their first settlement. The outline approximates the village street and its house lots. Shinnecock residence and cultivation continued in the surrounding country.',
    southamptonLotsHistory,southamptonLots);
  li('1674-11-10','1676-11-11','Southampton • restored Main Street district','english',
    'The wider province returned to English administration. The settlement continued to seek Connecticut government before yielding to Andros. The occupied Main Street district is shown until Andros confirmed the larger township.',
    southamptonLotsHistory,southamptonLots);
  const eastHamptonLots = [[3674,6623],[3680,6611],[3694,6599],[3701,6604],[3695,6619],[3705,6638],[3694,6642],[3683,6633]];
  li('1648','1667-03-23','East Hampton • Hook Pond home lots','english',
    'East Hampton’s 1648 layout placed eight- to twelve-acre home lots on both sides of the village common. They extended east toward Hook Pond and west to the road behind the lots, now Toilsome Lane. The outline approximates that residential district. The eastern planting plains and the wider deed with its retained Indigenous harvest rights are separate.',
    'https://www.ehamptonny.gov/DocumentCenter/View/1201/Community-Preservation-Project-Plan---Community-Preservation-Project-Plan-Adopted-PDF',
    eastHamptonLots);
  const connecticutCourt = 'https://upload.wikimedia.org/wikipedia/commons/d/d1/History_of_the_town_of_Southampton_%28east_of_Canoe_place%29_%28IA_historyoftownofs00jame%29.pdf';
  const eastEndReturn = 'https://static1.squarespace.com/static/590be125ff7c502a07752a5b/t/5ccdd7bd51e58c0001e9746a/1556994004043/Whitaker%2C%2BEpher%2C%2BHistory%2Bof%2BSouthold%2C%2BL.I..pdf';
  for (const [name,lots] of [['Southold',southoldLots],['Southampton',southamptonLots],['East Hampton',eastHamptonLots]]) {
    li('1674-05-24','1674-11-10',name+' • Connecticut county court','english',
      'On May 14 Old Style the Connecticut General Court empowered county magistrates for these three eastern towns. A session met at East Hampton on June 13 Old Style. The outline shows the local residential district under that court while New Orange claimed the island. The extent of enforcement beyond the settled districts is uncertain.',
      connecticutCourt,lots);
  }
  const setauketRecords = 'https://longislandgenealogy.com/EarliestBrookhaven.pdf';
  const setauketLots = [[2031,6675],[2038,6669],[2046,6674],[2041,6681],[2030,6689],[2026,6685]];
  li('1657','1667-03-17','Setauket • town brook home lots','english',
    'The surviving town records begin in 1657. John H. Innes locates the first inhabited plat on both sides of the brook above Setauket Harbor, where the later millpond filled the ravine. Home lots ranged from six to ten acres. Their order is incompletely known. The outline approximates the occupied strip above the head of tide.',
    setauketRecords,setauketLots);
  li('1659-06','1667-03-17','Setauket • common fields on Crane Neck','english',
    'In June 1659 the settlers organized work parties for their common fields. Innes identifies a tract of former Indigenous planting ground at the north of Crane Neck, between Flax Pond and the later lighthouse. The outline follows the coastal part of that tract. The inland edge is approximate. Dividing the fields into individual lots in 1661 preserved their place within the settlement.',
    setauketRecords,[[1969,6625],[2018,6598],[2045,6598],[2044,6619],[2031,6634],[2010,6638],[1992,6641],[1977,6637]]);

  // The same village could have English-speaking residents, a locally elected
  // bench and Dutch provincial authority. Color follows the last of these.
  const westernTowns = [
    ['Breuckelen','1646-06-12',[478,7215],archive+'dutch-colonial-council-minutes-12-june-1646',false],
    ['Hempstead','1644',[1100,7121], 'https://www.hempsteadny.gov/475/History-of-the-Town',true],
    ['Flushing','1645',[739,7056],localCourts,true],
    ['Gravesend','1645',[506,7388],localCourts,true],
    ['Midwout (Flatbush)','1651',[552,7274],towns,false],
    ['Amersfoort (Flatlands)','1654',[547,7301],towns,false],
    ['Middelburgh (Newtown)','1652',[624,7104],localCourts,true],
    ['Rustdorp (Jamaica)','1656',[866,7195],localCourts,true],
    ['New Utrecht','1657',[463,7346],towns,false],
    ['Boswijck (Bushwick)','1660',[549,7154],towns,false],
  ];
  const westernVillagePlans = {
    'Breuckelen': {
      from: '1660-02-23',
      earlyDetail: 'The proprietors elected Jan Eversen Bout and Huych Aertsen on May 21, 1646. On June 12 Kieft and his council confirmed them as village magistrates. The point locates the village before the later records describing its inhabited frontage. New Netherland Council minutes 4:259.',
      ring: [[474,7214],[477,7213],[482,7214],[482,7216],[477,7217],[474,7216]],
      detail: 'On February 23 the council commissioned De Sille to survey and enclose the existing villages of Breuckelen and New Utrecht (New Netherland Council minutes 9:78a). At Breuckelen on September 2 the fiscal installed Henricus Selyns before the consistory and magistrates. His October 4 letter records worship in a barn. The outline approximates the inland road frontage near the later church at Fulton and Lawrence streets. Ecclesiastical Records of New York I, September–October 1660; NYC archaeological report 264.',
      url: 'https://ldsgenealogy.com/NY/books/Ecclesiastical-records-state-of-New-York-Volume-I-part-46.htm',
    },
    'Midwout (Flatbush)': {
      from: '1654',
      ring: [[545,7272],[546,7264],[551,7264],[554,7271],[562,7273],
        [563,7277],[555,7277],[552,7283],[547,7282]],
      detail: 'The joint court of Midwout and Amersfoort sat principally at Midwout. The village was laid out around the crossing of Flatbush and Church avenues, with central strip lots reserved for the church. New York’s court minutes and archaeology locate that district. The upland plantations lay outside the home lots.',
      url: 'https://s-media.nyc.gov/agencies/lpc/lp/0170E.pdf',
    },
    'Amersfoort (Flatlands)': {
      ring: [[540,7299],[545,7295],[550,7297],[555,7303],[552,7307],[546,7305]],
      detail: 'The Dutch charter established a village court in 1654 shared with Midwout. Hubbard’s later map identifies the clustered settlement beside the road to Gravesend near the later Flatbush Avenue and Kings Highway junction. The original three planting plains and the separate Canarsie fields extend beyond this village district.',
      url: 'https://s-media.nyc.gov/agencies/lpc/arch_reports/260.pdf',
    },
    'New Utrecht': {
      from: '1660',
      ring: [[454,7343],[459,7341],[474,7347],[472,7351],[457,7346]],
      detail: 'By 1660 eleven houses stood in the village. The residential street ran along the line of today’s 84th Street between 16th and 18th avenues. Hubbard’s 1666 map depicts the facing strips of home lots there. The outer fields had different bounds.',
      url: 'https://s-media.nyc.gov/agencies/lpc/lp/1978.pdf',
    },
    'Gravesend': {
      ring: [[503,7385],[509,7385],[509,7391],[503,7391]],
      detail: 'The Gravesend plan enclosed a sixteen-acre square. Forty home lots occupied four quarters divided by two streets. The outline follows the palisaded square and excludes the radiating farm lots.',
      url: 'https://s-media.nyc.gov/agencies/lpc/arch_reports/1069.pdf',
    },
    'Boswijck (Bushwick)': {
      ring: [[542,7153],[550,7148],[557,7151],[556,7157],[546,7159]],
      detail: 'Cortelyou laid out twenty-two home lots at Het Dorp in 1660. The village lay between Bushwick Creek and Newtown Creek around Woodpoint Road, near the later junction of Bushwick and Metropolitan avenues. Its house-lot district is approximate.',
      url: 'https://s-media.nyc.gov/agencies/lpc/arch_reports/132.pdf',
    },
  };
  const achterveltFarm = [[534,7300],[538,7298],[542,7299],[542,7302],[538,7304],[534,7303]];
  li('1636-06-16',null,'Keskateuw • western flat conveyance to Hudde and Gerritsen','claim',
    'Tenkirau and six fellow owners conveyed the western flat to Andries Hudde and Wolphert Gerritsen. Pennawys and Kakappetteno witnessed as district chiefs. The instrument names a tidal stream, a marsh and woods without surviving corners that close the tract. The point locates the western Flatlands vicinity. The register notes ratification on August 22, 1658. NYSA A1880, GG:14.',
    archive+'patent-andries-hudde-and-wolphert-gerritsen-van-couwenhoven-tract-land-long-island',[538,7301]);
  li('1638','1654','Achtervelt • Dutch farm at the western flat','dutch',
    'The early inventory records a palisaded house, barn and hayrick. In 1639 Hudde released his interest in the buildings and garden to Gerritsen while retaining an interest in land and livestock. The small outline places the occupied farm precinct near the later Flatlands road junction. The city archaeological study discusses a possible homestead site near East 35th Street and Kings Highway. The larger tract and exact building footprint remain unresolved.',
    'https://s-media.nyc.gov/agencies/lpc/arch_reports/260.pdf#page=12',achterveltFarm);
  li('1652-11-22',null,'Gowanus to Mechwanienck • Van Werckhoven conveyance','claim',
    'The notarized record documents Cornelis van Werckhoven’s payment to Seijseu and Mattano to settle an earlier Company purchase. It describes land from behind Paulus’s property at Gowanus over the hills to Mechwanienck, past Gravesend to the sea, and along the bay. The point locates the New Utrecht vicinity. The upland turning point and marked-tree line remain unresolved. Dutch correspondence, pp. 186–187.',
    'https://www.newnetherlandinstitute.org/application/files/2116/8372/4466/42652574_Correspondence_1647-1653.pdf#page=219',[463,7346]);
  const ferryHouse = [[471,7199],[475,7198],[477,7200],[474,7202],[471,7201]];
  const bedfordCorners = [[534,7238],[539,7236],[543,7237],[542,7241],[538,7243],[535,7241]];
  const bedfordSurvey = 'https://s-media.nyc.gov/agencies/lpc/arch_reports/137.pdf#page=25';
  li('1654-06-01','1664-09-08','Breuckelen Ferry • company ferry house','dutch',
    'The June 1 lease gave ferryman Egbert van Borsum the use of a house already standing on the Long Island bank, with responsibility for repairs. A July 1 ordinance regulated the crossing. The outline approximates the landing and the immediate landward approach at the foot of the later Fulton Street. The inland Breuckelen village occupied a different site.',
    archive+'last-part-lease-ferry-egbert-van-borsum',ferryHouse);
  li('1664-09-08','1673-08-09','Breuckelen Ferry • New York landing settlement','english',
    'The established ferry settlement remained on the Long Island bank under English provincial government. Nicolls’s Brooklyn patent of October 18, 1667 Old Style specifically included the plantations at the Ferry. The outline follows the landing and ferry-house approach.',
    'https://s-media.nyc.gov/agencies/lpc/lp/0956.pdf#page=5',ferryHouse);
  li('1667-10-28','1673-08-09','New Bedford • houses at the road junction','english',
    'Nicolls’s Brooklyn patent of October 18 Old Style names Bedford. Thomas Lamberts’s confirmation also describes a house and barn beside the cartway within New Bedford (Kings County Conveyances II, p. 213). The outline locates the early hamlet near the junction of the Jamaica, Cripplebush and Clove roads, now Bedford Avenue and Fulton Street. Separate fields extended outward.',
    bedfordSurvey,bedfordCorners);
  for (const [site,core] of [['Breuckelen Ferry',ferryHouse],['New Bedford',bedfordCorners]]) {
    li('1673-08-21','1674-11-10',site+' • Brooklyn’s Dutch magistrates','dutch',
      'The Dutch council received Brooklyn’s officers during August 1673. The outline locates this occupied hamlet of Brooklyn. The provincial transfer on Manhattan preceded the recorded local oath.',
      oaths,core);
    li('1674-11-10',null,site+' • English provincial government restored','english',
      'The established Brooklyn hamlet returned to English provincial government. A 1679 traveler recorded the route from the ferry into the inland village. The Bedford land records preserve the separate house-and-barn site along the cartway.',
      site === 'New Bedford' ? bedfordSurvey : 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Journal_of_Jasper_Danckaerts%2C_1679-1680%3B_%28IA_journalofjasperd03danc%29.pdf#page=90',core);
  }
  for (const [name, from, point, url, rebel] of westernTowns) {
    const plan = westernVillagePlans[name];
    const seat = plan ? plan.ring : point;
    if (plan?.from) li(from,plan.from,name+' • early settlement','dutch',plan.earlyDetail || 'New Netherland authorized the settlement. The point locates its village before the first evidence for the occupied residential district.',url,point);
    li(plan?.from || from,rebel ? '1663-11' : '1664-09-08',name+' • New Netherland','dutch',plan ? plan.detail : 'Local settlement under New Netherland. Charters, court appointments and surviving town records locate a community here. The point marks the approximate village, without reconstructing all patented lands.',plan ? plan.url : url,seat);
    if (rebel) li('1663-11','1664-09-08',name+' • disputed provincial authority','contested','English towns challenged Dutch officials late in 1663. John Scott claimed leadership of a combination in early 1664. Allegiance changed before the fall of Manhattan.',revolt,point);
    li('1664-09-08','1673-08-09',name+' • New York','english','English provincial administration replaced New Netherland. Records of the Hempstead convention document continued local representation.',laws,seat);
    const submitted = ['Hempstead','Flushing','Middelburgh (Newtown)','Rustdorp (Jamaica)'].includes(name) ? '1673-08-22' : '1673-08-21';
    li('1673-08-09',submitted,name+' • transfer pending','contested','The Dutch held Manhattan and summoned towns to submit. This locality’s magistrates and deputies appear in later council minutes.',summons,point);
    li(submitted,'1674-11-10',name+' • restored New Netherland','dutch','Deputies or magistrates submitted to the Dutch council. Its August minutes identify the individual town and the selection of local officers.',oaths,seat);
    li('1674-11-10',null,name+' • restored New York government','english','The province returned to English administration. The town seat continued under the restored province. Later county organization introduced another level of government.',restored,seat);
  }
  const hubbard = 'https://bklynlibrary.org/digitalcollections/item/2e1a42d9-89d0-44cb-9111-9ee75badf7ee';
  const flushingVillage = [[731,7058],[736,7051],[746,7051],[747,7057],
    [742,7062],[743,7069],[737,7069],[736,7061]];
  const jamaicaVillage = [[852,7196],[854,7190],[867,7189],[879,7191],
    [880,7196],[868,7196],[864,7200],[856,7200]];
  const newtownVillage = [[610,7104],[625,7098],[635,7097],[635,7102],
    [628,7105],[614,7109]];
  const jamaicaRecords = 'https://ldsgenealogy.com/NY/Records-of-the-town-of-Jamaica-Long-Island-New-York-1656-1751-Volume-I.htm';
  li('1656-11-25','1663-11','Rustdorp • Beaver Pond home lots','dutch',
    'On November 25, explicitly New Style, seventeen signatories described themselves as living at the plantation near Beaver Pond. The town book distinguishes six-acre home lots in the west, north and south quarters from planting and meadow allotments. Hubbard’s 1666 survey locates the approximate village road. The individual 1656 lot corners are unresolved. Town records I, pp. 1–3.',
    jamaicaRecords,jamaicaVillage);
  li('1664-09-08','1666-07-13','Jamaica • Beaver Pond village under New York','english',
    'The existing village passed to New York. The town book records five more house lots on a highway opposite John Rodes’s lot in 1660. Hubbard’s July 1666 survey shows the road settlement that continued under English administration. The outline approximates the inhabited center. Town records I, pp. 9–10.',
    jamaicaRecords,jamaicaVillage);
  for (const [name,ring,description] of [
    ['Flushing',flushingVillage,'Hubbard depicts house lots at the crossing on the east bank of Flushing Creek and separate dwellings along the Sound. The outline approximates the creekside cluster only.'],
    ['Jamaica',jamaicaVillage,'Hubbard depicts houses along the road east from the Flushing crossroads and an enclosed block south of the hills. The approximate outline covers the village at the junction, west of the separate quartering house.'],
    ['Newtown',newtownVillage,'Hubbard depicts a line of houses beside the brook and road toward the mill, distinct from the Flushing settlement. New York City’s archaeological surveys identify the original village along Horse Brook in Elmhurst.'],
  ]) {
    li('1666-07-13','1667-03-16',name+' • house lots on Hubbard’s survey','english',description+' The map is dated July 3 Old Style.',hubbard,ring);
    li('1673-08-22','1673-10-01',name+' • occupied village under New Netherland','dutch','The August 22 council minutes record the deputies’ submission and the order to nominate officers. The outline follows the occupied site on Hubbard’s earlier survey. On October 1 the council sent instructions extending specifically to the district’s highways, fields and public works.',oaths,ring);
  }
  const newtownRecords = 'https://tile.loc.gov/storage-services/public/gdcmassbookdig/annalsofnewtowni00rike/annalsofnewtowni00rike_bw.pdf';
  li('1642','1643','Mespat • Doughty’s settlement','dutch','New Netherland granted Doughty and his associates a tract at the headwaters of Newtown Creek. The first village was destroyed in 1643 and its residents withdrew to Manhattan. The later Middleburgh village occupied a different site on Horse Brook.','https://s-media.nyc.gov/agencies/lpc/arch_reports/1722.pdf',[581,7145]);
  li('1656',null,'Maspeth • shared hunting and gathering lands','indigenous','New York’s Landmarks Preservation Commission describes the 1656 agreement between the Lenape at Mas-pet or Wandowenock and Middleburgh’s settlers as one to share hunting, fishing and gathering lands. Later English township grants and competing accounts of the transaction do not locate or date the end of those uses. The point identifies the vicinity at Newtown Creek.','https://s-media.nyc.gov/agencies/lpc/lp/2593.pdf',[581,7145]);
  li('1648-04-27','1658-03-26','Flushing • village magistrates','dutch','New Netherland approved village officers to judge local civil cases on April 27, 1648. The approximate creekside district is reconstructed from the later Hubbard plan. Neither the court order nor the map locates every house standing in 1648.','https://upload.wikimedia.org/wikipedia/commons/6/6c/Laws_and_Ordinances_of_New_Netherland%2C_1638-1674_%28IA_lawsandordinanc01calgoog%29.pdf',flushingVillage);
  li('1658-03-26','1663-11','Flushing • council regulates the local government','dutch','After Flushing’s officers opposed the restrictions on Quakers, the provincial council issued new rules for the village and its officers. Its March 26 ordinance is in the Dutch official calendar. The limits of the occupied creekside center are approximate.',archive+'ordinance-better-government-town-flushing-l-i',flushingVillage);
  li('1664-09-08','1666-07-13','Flushing • creekside settlement under New York','english','The English government inherited the local settlement on the east side of Flushing Creek. Two delegates took part in the Hempstead convention. Hubbard’s later plan supplies the approximate village extent.',laws,flushingVillage);
  li('1652','1663-11','Middleburgh • Horse Brook settlement','dutch','Settlers established a village on Horse Brook in 1652 under New Netherland. NYC’s site survey locates the original settlement near the crossing of Broadway and Queens Boulevard. The later Hubbard drawing supplies the approximate row of house lots toward the mill.','https://s-media.nyc.gov/agencies/lpc/arch_reports/524.pdf',newtownVillage);
  li('1664-09-08','1666-07-13','Newtown • Horse Brook district under New York','english','English administration succeeded New Netherland at the existing Horse Brook settlement. Town records describe the election of town officers and later the levy for a sessions house. Hubbard’s plan shows the residential strip.',newtownRecords,newtownVillage);
  li('1666-07-13','1669-02-15','Canarsie • planting field and disputed meadow','indigenous','Hubbard’s plan distinguishes a Canarsie planting field from a neighboring meadow in dispute beside Fresh Kill. The point marks that Jamaica Bay shore vicinity. An exact field perimeter cannot be registered. Lovelace’s later confirmation of additional lands to Flatlands changed the colonists’ claim.',hubbard,[649,7286]);
  const queensBounds = 'https://www.casemine.com/judgement/us/5914cef9add7b0493481e40c';
  const littleNeckBay = [[895,7061],[887,7045],[880,7024],[878,7003],[875,6985]];
  const jamaicaHills = [[946,7116],[891,7118],[842,7126],[785,7139],[737,7150]];
  const flushingTown = [...littleNeckBay,[803,6985],[745,6985],[727,6997],
    [700,7020],[708,7053],[719,7076],[725,7112],
    ...jamaicaHills.slice().reverse()];
  const newtownTown = [[700,7020],[708,7053],[719,7076],[725,7112],[737,7150],
    [707,7158],[679,7174],[625,7181],[610,7150],[582,7144],[566,7128],
    [540,7116],[525,7111],[531,7098],[539,7080],[556,7062],[564,7040],
    [576,7024],[611,7010],[649,7015],[675,7020]];
  const flushingCharter = 'https://www.bownehouse.org/records-of-bownes-trial/flushing-charter';
  li('1645-10-10',null,'Vlissingen • Kieft’s Flushing charter','claim',
    'Director Willem Kieft and council granted Thomas Farrington and seventeen other named patentees land between Flushing Creek and Matthew Garretson’s Bay, now Little Neck Bay. The memorandum entered before sealing limits the grant to the hills, qualifying the cross-island language in the body. The West India Company reserved a parcel for its own use and the charter required settlement within two years. New York Deed Book II, p. 178, as printed in Laws and Ordinances of New Netherland, pp. 48–50.',
    flushingCharter,flushingTown);
  li('1648-04-27','1663-11','Vlissingen • Dutch town jurisdiction from the Sound to the hills','dutch',
    'The council confirmed village magistrates on April 27, 1648, exercising the powers of the 1645 Flushing charter. Its final memorandum limits the district to the hills. The outline follows Flushing Creek, Little Neck Bay and the approximate moraine using the charter and the later confirmed town limits. The lost inland corners and the company’s reserved parcel cannot be placed individually. The district shows municipal jurisdiction over colonial inhabitants.',
    flushingCharter,flushingTown);
  for (const [from,until] of [['1667-03-16','1673-08-09'],['1674-11-10','1686-12-05']]) {
    li(from,until,from === '1674-11-10' ? 'Newtown • restored township between the two creeks' : 'Newtown • Flushing Creek to Maspeth Kills','english',
      'Nicolls’s patent of March 6, 1666/67 Old Style placed the plantations between Flushing Creek, the Sound, the south side of the hills and Maspeth Kills under Newtown. The regnal year confirms 1667. One-third of Seller Neck in Jamaica was a meadow right across the town line. The missing western branch of Maspeth Creek and inland hill marks are approximate.',
      newtownRecords,newtownTown);
  }
  li('1672',null,'Newtown and Bushwick • disputed creek and hill division','contested','A 1672 arbitration addressed the disputed Mespat branch and inland hill line. The two towns continued to contest the division beyond 1700. Its later survey cannot supply an undisputed seventeenth-century boundary.',newtownRecords,[610,7150]);
  li('1686-12-05',null,'Newtown • Dongan town jurisdiction','english','The November 25 Old Style confirmation kept the outlying plantations and old village in one township, while reserving the original purchasers’ control of unallotted lands inside their purchase. The Bushwick boundary was still disputed. Seller Neck meadow rights lay in neighboring Jamaica.',newtownRecords,newtownTown);
  const jamaicaTown = [...jamaicaHills,[707,7158],[679,7174],[693,7236],
    [697,7307],[715,7327],[774,7310],[805,7332],[849,7351],[888,7350],
    [911,7300],[929,7256],[945,7225]];
  // Follow the mainland fingers into the south bays. Keeping the line in the
  // tidal channels avoids cutting off the fingers or collecting the outer beach.
  const hempsteadSouth = [[1341,7343],[1318,7348],[1295,7336],[1270,7336],
    [1253,7345],[1238,7352],[1222,7364],[1208,7371],[1192,7363],
    [1179,7364],[1169,7379],[1152,7378],[1139,7372],[1126,7389],
    [1111,7398],[1094,7396],[1082,7392],[1069,7373],[1052,7365],
    [1034,7366],[1019,7366],[1004,7372],[993,7377],[986,7406],
    [982,7431],[948,7432],[945,7225],[946,7116]];
  const nicollsHempstead = [[895,7061],[1221,7068],[1221,7123],[1330,7123],
    ...hempsteadSouth];
  const hempsteadVillage = [[1093,7114],[1099,7110],[1106,7114],[1108,7122],
    [1101,7128],[1095,7125]];
  li('1644-11-16',null,'Heemstede • Kieft’s Great Plains charter','claim',
    'Kieft and his council granted Robert Fordham, John Stickland, John Ogden, John Carman, John Laurence and Jonas Wood self-government under New Netherland and lands between Hempstead Bay and Matthew Garretson’s Bay from the north water to the sea. An eastward extension required settlement by one hundred families within five years. The later Nicolls survey expressly departed from the earlier straight-line courses. The point locates the town; the full 1644 polygon remains unresolved.',
    'https://en.wikisource.org/wiki/Laws_and_ordinances_of_New_Netherland,_1638-1674/1644',[1100,7121]);
  li('1645-12-19',null,'Gravesande • Kieft’s patent to the Moody settlers','claim',
    'Kieft and council granted Deborah Moody, Henry Moody, George Baxter, James Hubbard and associates a mainland tract near Coney Island Creek. The patent refers to the adjoining Van Salee and Pennoyer farms and the pond in the old Indigenous field. It granted grazing on Coney Island. The uncertain western division and the historical shoreline prevent closing the patent. Kings County Old Town Records, reel 164, envelope 5.',
    'https://www.archives.nyc/new-visions-of-old-new-york/gravesend',[506,7388]);
  li('1656-07-19',null,'Gravesande • Van Salee and Pennoyer boundary review','contested',
    'The commissioners visited the mouth of the creek opposite Coney Island and reported on the competing patent lines. They recommended a survey of Van Salee’s 100 morgens before deciding where the neighboring Gravesend land began. The adjoining parcels and disputed meadow are not individually plotted. NYSA A1809, 8:73b.',
    archive+'report-commissioners-bounds-between-town-gravesend-and-lands-anthony-jansen-van-salee',[506,7388],{timelineEvent:true});
  const gravesendEast = [[499,7387],[507,7352],[562,7320],[570,7316],[592,7360],
    [605,7370],[599,7387],[569,7405],[553,7428],[504,7431],[497,7405]];
  const gravesendDivision = 'https://www.newyorkfamilyhistory.org/sites/default/files/741_1.pdf#page=29';
  const gravesendPatents = 'https://www.nyc.gov/assets/records/pdf/KingsCountyOldTownMicrofilmInventory.pdf#page=21';
  li('1664-06','1664-09-08','Gravesande • district along the Strom Kill','dutch',
    'The June 20 town agreement traced the Flatlands boundary along the Strom Kill valley to the Gravesend wagon road, now Kings Highway, and the west end of Albert the weaver’s field. The outline approximates the mainland district centered on the town and the north side of Coney Island Creek. It stops east of the unresolved Van Salee and Pennoyer boundary and omits the tidal islands. Gravesend Town Records III, p. 55, microfilm 61.',
    gravesendDivision,gravesendEast);
  li('1664-09-08','1670-07-11','Gravesend • mainland district under New York','english',
    'English administration succeeded the Dutch at Gravesend. The outline retains the part of the mainland district supported by the 1664 division with Flatlands. Lovelace’s subsequent patent dealt separately with the western dispute and Coney Island rights.',
    gravesendDivision,gravesendEast);
  li('1670-07-11','1673-08-21','Gravesend • Lovelace confirmation at the Strom Kill','english',
    'The July 1 Old Style patent confirmed the earlier town and addressed the Francis Brown dispute and Coney Island fishing rights. The outline retains the part of the mainland district that can be matched to the 1664 division, the village and the creeks. It does not trace the whole patent. NYC Municipal Archives, Old Town microfilm 164, envelope 6 and transcript volume 3009.',
    gravesendPatents,gravesendEast);
  li('1673-08-21','1674-11-10','Gravesande • restored Dutch town district','dutch',
    'The schout, secretary and schepens of Gravesend took the oath before the restored Dutch council. The outline retains the documented mainland district between the village and the Strom Kill. The oath minute changes the town’s provincial authority. It supplies no new survey and does not settle Indigenous or private rights.',
    oaths,gravesendEast);
  li('1674-11-10',null,'Gravesend • mainland district returned to New York','english',
    'The transfer to New York restored English administration. This outline retains the mainland district documented in the 1664 agreement and 1670 confirmation. The 1686 Dongan patent is separately recorded.',
    gravesendPatents,gravesendEast);
  li('1686-09-20',null,'Gravesend • Dongan confirmation','claim',
    'Dongan’s patent to the freeholders, dated September 10 Old Style, recited earlier deeds and agreements and the 1670 Lovelace patent. The point identifies Gravesend. Resolving the enlargements and rights on Coney Island requires the original survey and shoreline evidence. Old Town microfilm 164, envelope 7 and transcript volume 3009.',
    gravesendPatents,[506,7388]);
  li('1660-08-19','1661-09-16','New Utrecht • Nyack plantation tenancy','dutch',
    'The town book and Dutch council record Albert Albertsen occupying a leased portion of Van Werckhoven’s Najack plantation near the Fort Hamilton bluff. A second removal order on September 15, 1661 documents continued residence, the last day shown for this tenancy. The point locates the vicinity of the bluff and wharf. The leased portion and actual departure date are uncertain. Council minutes IX:380; Documentary History of New York I, pp. 648–649.',
    'https://www.newyorkfamilyhistory.org/sites/default/files/741_1.pdf#page=23',[400,7365],{timelineEvent:true});
  li('1657-08-27',null,'New Utrecht • replacement patent for the village marsh','claim',
    'Stuyvesant granted the inhabitants 130 morgens of marsh and associated waters opposite Coney Island. The earlier entry to Jacques Cortelyou was canceled in favor of this patent. Van Salee’s lands adjoined it on the west and northwest. The creek of the Gravesend mill bounded it on three sides. The point identifies the vicinity of the marsh. NYSA A1880, HH part 2, no. 90.',
    archive+'patent-inhabitants-new-utrecht-130-morgens-land-long-island',[472,7425]);
  li('1662-01-18',null,'New Utrecht • Rutger Joosten’s upland, village and marsh lots','claim',
    'Stuyvesant and his council granted Rutger Joosten (Van Brunt) forty-eight acres of upland between Tomas Jansen and Jan Gerrits, a twenty-by-thirty-rod village lot between Cornelis Beeckman and Nicasius de Sille, and marsh lots 17 and 20 described as four acres and 320 rods. Tithes were due after ten years. The point identifies the village. The three groups of parcels are separate and their corners remain unresolved. Original Book of New York Deeds, pp. 72–73.',
    'https://upload.wikimedia.org/wikipedia/commons/2/25/Original_book_of_N.Y._deeds.._%28IA_originalbookofny00newy%29.pdf#page=92',[463,7346]);
  for (const [from,until,status,title] of [['1648','1663-11','dutch','meetinghouse and home lots'],['1664-09-08','1667-03-16','english','English administration of the town spot'],['1673-08-22','1673-10-01','dutch','town spot under restored Dutch government']]) {
    li(from,until,'Hempstead • '+title,status,'The town spot stood between two streams at the south edge of the Hempstead Plains. The meetinghouse was completed by 1648, and town orders regulated fencing and taxed harvested fields and home lots. The small outline approximates the residential center. The council’s August 1673 record separately dates the Dutch restoration.',
      'https://www.hempsteadny.gov/475/History-of-the-Town',hempsteadVillage);
  }
  for (const [name,ring] of [['Flushing',flushingTown],['Middelburgh',newtownTown],['Rustdorp',jamaicaTown],['Hempstead',nicollsHempstead]]) {
    li('1673-10-01','1674-11-10',name+' • district under the Dutch magistrates','dutch',
      'The Dutch council sent the district instructions in English to Schout William Lawrence and the magistrates of the named towns. They could regulate roads, land allotments and public works within each district. The outline uses the last documented town bounds. The council issued no new survey and these instructions settled no disputed proprietary or Indigenous title.',
      districtInstructions,ring);
  }
  li('1685-10-16','1685-11-13','Rockaway Neck • Pamon and Tackapousha deed','claim','Pamon and Tackapousha marked a deed to John Palmer dated October 6 Old Style. The instrument was acknowledged on October 9 and recorded on October 27 Old Style. The ocean inlet marking the neck’s west end has moved substantially. The point indicates the eastern neck.','https://www.nycourts.gov/reporter/pdfs/2017/2017_32796.pdf#page=20',[922,7385]);
  li('1685-11-13','1687','Rockaway Neck • Palmer’s patent disputed by Hempstead','claim','Dongan patented the neck between Hempstead’s western claim, the ocean, the inlet and Jamaica Bay on November 3 Old Style. Hempstead asserted that the land belonged to its town, and Dongan disputed that interpretation. The moving historic inlet prevents tracing Palmer’s full parcel on the artwork.','https://www.nyc.gov/html/records/pdf/govpub/4321annual_report_queens_dept_parks_1912_part2.pdf',[922,7385]);
  li('1687','1690','Rockaway Neck • Cornell’s purchase','claim','Richard Cornell acquired Palmer’s property in 1687. The transfer records private ownership. New York’s archaeological assessment places the family’s residence here by 1690.','https://s-media.nyc.gov/agencies/lpc/arch_reports/623.pdf',[922,7385]);
  li('1690',null,'Rockaway • Cornell household','english','By 1690 Richard Cornell and his family occupied an ocean-facing house near the later Bay 19th Street. The point represents the occupied homestead. Hempstead’s disputed pasture claim, the Palmer deed and the moving barrier have different geographic extents.','https://s-media.nyc.gov/agencies/lpc/arch_reports/1040.pdf',[922,7385]);
  for (const [from,until] of [['1667-03-16','1673-08-09'],['1674-11-10',null]]) {
    const resumed = from === '1674-11-10';
    li(from,until,resumed ? 'Flushing • restored town jurisdiction' : 'Flushing • creek, Sound and moraine jurisdiction','english',
      'New York’s town lines ran from Flushing Creek along the Sound to Little Neck Bay, southeast toward Rocky Hill, then along the moraine dividing Jamaica. The March 6, 1666/67 Old Style Hempstead confirmation explicitly recognizes Flushing’s eastern boundary. Flushing’s own earlier Nicolls patent is reported as February 15 or 16. The ridge and lost marked trees are approximate. Regional government changed again in 1673–74.',
      queensBounds,flushingTown);
    li(from,until,resumed ? 'Jamaica • restored hills and bay jurisdiction' : 'Jamaica • hills and bay jurisdiction','english',
      'Nicolls assigned the land south of the Flushing hills to the eastern creek at Plunder’s Neck and the Rockaway swamp. The March 1666/67 Hempstead confirmation independently recognizes Jamaica as its neighbor. The county sessions house operated at Jamaica by 1667. The mainland outline omits the shifting barrier and tidal islands. The creek mouths and marked trees are approximate.',
      'https://hallapproved.com/ny/cases/appeals/1910/5381124/',jamaicaTown);
    li(from,until || '1685-04-27',resumed ? 'Hempstead • restored Great Plains township' : 'Hempstead • Great Plains township','english',
      'The operative Nicolls patent (Patents I:76) placed farms in relation to the town while saving individual rights. From the head of Little Neck Bay its northern line approached Robert Williams’s purchase. The eastern boundary turned at the Great Plains and reached the southern meadows. A second, recalled copy described a wider tract. This reconstruction uses the operative version and omits the offshore barriers and unsurveyed stakes.',
      'https://longislandgenealogy.com/LIpatents.pdf#page=175',nicollsHempstead);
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
    li('1673-08-13',name === 'Setauket (Brookhaven)' ? '1673-10-28' : '1674-11-10',name+' • disputed allegiance','contested','The Dutch summoned the towns and received a conditional submission from delegates. Enforcement varied. Southampton’s town meeting explicitly refused the oath in October.',name === 'Southampton' ? refusal : delegates,point);
    const setauket = name === 'Setauket (Brookhaven)';
    const confirmed = setauket ? '1674-11-10' : name === 'Southold' ? '1674-12-20' : '1675-04-16';
    if (!setauket) li('1674-11-10',confirmed,name+' • Connecticut and New York dispute jurisdiction','contested',
      'The town continued to press for Connecticut government after Andros took possession at Manhattan. His representative gave formal notice at Southold on December 10 Old Style. The Duke’s acknowledgment of April 6, 1675 Old Style confirms that all three towns had yielded by then. The precise local day of submission for each Hampton is unresolved.',eastEndReturn,point);
    li(confirmed,null,name+' • New York','english','The town seat marks local jurisdiction under the restored English province of New York.',setauket ? restored : eastEndReturn,point);
  }
  const dutchCourtOrder = archive+'order-defining-jurisdiction-magistrates-huntington-and-seatalcot';
  li('1673-10-28','1674-11-10','Huntington • local court under New Netherland','dutch',
    'The commissioners reported magistrates sworn at Huntington by October 28. Colve’s November 21 order authorized local judgments and reserved larger appeals to the governor and council. The outline shows the earlier settlement district. The record establishes civil government despite resistance to military obligations.',
    dutchCourtOrder,huntingtonGreen);
  li('1673-10-28','1674-11-10','Setauket • local court under New Netherland','dutch',
    'The commissioners reported a sworn Setauket magistrate by October 28. Colve’s November 21 instructions gave the court local civil jurisdiction and reserved larger appeals. The home-lot district locates the court community. The extent of provincial enforcement across the cross-island patent is unresolved.',
    dutchCourtOrder,setauketLots);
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
  const oysterTownSpot = [[1280,6827],[1289,6825],[1300,6827],[1310,6832],
    [1308,6839],[1299,6837],[1296,6843],[1288,6840],[1289,6833],[1280,6832]];
  li('1653','1663-11','Oyster Bay • English settlement','english','The purchasers built houses at the Town Spot and laid out about twenty six-acre lots between Mill River and Cove Hill, with South Street leading inland from the harbor. The outline approximates those home lots. The settlers handled their own affairs. Neither New Netherland nor the mainland English colonies exercised secure provincial authority over the settlement.','https://oysterbayhistory.org/freejh1.html',oysterTownSpot);
  li('1663-11','1664-09-08','Oyster Bay • competing jurisdictions','contested','Oyster Bay joined the English towns challenging New Netherland. The earlier boundary agreement had left competing interpretations.',revolt,[1295,6830]);
  li('1664-09-08','1673-08-13','Oyster Bay • New York','english','Oyster Bay participated in the English provincial town system. The outline shows the harbor home lots.',laws,oysterTownSpot);
  li('1673-08-13','1673-08-22','Oyster Bay • Dutch summons pending','contested','The Dutch council summoned the English towns to send deputies. Oyster Bay delivered its flag and staff nine days later. The harbor district marks the settlement whose provincial allegiance was then in question.',summons,oysterTownSpot);
  li('1673-08-22','1674-11-10','Oyster Bay • Dutch council','dutch','Deputies delivered their flag and staff to the council and were ordered to nominate magistrates. The outline carries forward the occupied harbor district.',oaths,oysterTownSpot);
  li('1674-11-10','1677-10-09','Oyster Bay • New York','english','The harbor village returned to English provincial administration. The larger statutory township followed under Andros.',restored,oysterTownSpot);
  const oysterHempsteadLine = [[1341,7343],
    [1330,7123],[1221,7123],[1221,7068],[1084,6993],[1082,6965],[1081,6945],
    [1073,6910],[1066,6881],[1051,6854],[1035,6814]];
  const oysterTownship = [[1351,6700],...coldSpringLine,[1432,7311],[1394,7321],
    ...oysterHempsteadLine,[1141,6740],[1220,6719]];
  const donganHempstead = [...littleNeckBay,[885,6935],[892,6890],[915,6850],
    [949,6818],[1020,6800],...oysterHempsteadLine.slice().reverse(),
    ...hempsteadSouth.slice(1)];
  li('1685-04-27',null,'Hempstead • coastal necks and Great Plains township','english',
    'Dongan’s April 17 Old Style confirmation explicitly traced the shore from Little Neck Bay around the northern necks to Hempstead Harbor and the Cantiagge division, then across the plains and southern meadows. Earlier lawful holdings remained protected. The local agreements with Flushing constrain the western line, and the 1698 Indigenous testimony locates the vicinity of Cantiagge. The lost stakes and shifting southern barrier are omitted or generalized.',
    'https://longislandgenealogy.com/LIpatents.pdf#page=178',donganHempstead);
  li('1677-10-09',null,'Oyster Bay • Andros township','english',
    'The September 29 Old Style patent assigned town government from Hempstead Harbor to Cold Spring and south to the Massapequa meadows. It preserved existing titles and required separate purchases from Indigenous owners. The outline follows the harbor shores and the Huntington division to Narraskatuck Creek. The Cantiagge tree, the plain and the western meadow creek are approximate. The offshore barrier is omitted. Matinecock and Massapequa families continued to live within the township.',
    'https://www.oysterbayhistorical.org/uploads/4/9/5/1/4951065/_transcription.pdf#page=3',oysterTownship);
  li('1687',null,'Massapequa families • reserved land at Hempstead Harbor','indigenous',
    'New York set aside two tracts at the head of Hempstead Harbor. Massapequa people lived there and also continued at Fort Neck on the south shore. The point locates the head of the harbor. No surveyed corners for either reserve are identified here.',
    'https://nysm.nysed.gov/sites/default/files/nysmrecord-vol5-1.pdf',[1085,6993]);
  li('1698-11-15',null,'Cantiagge • Indigenous witnesses identify the township boundary','claim',
    'On November 5 Old Style, Indigenous witnesses from Oyster Bay marked a white oak between Jericho and Hempstead to resolve which tree the towns meant by Cantiagge. The evidence identifies participants and the vicinity. The precise position of that seventeenth-century tree is unresolved.',
    'https://fromthepage.com/nyc-archives/records-of-slavery/mss0004-4-08-005?page=14');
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

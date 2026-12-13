import { access, humanDate, notice, paiyun } from "./facts.mjs";
import { mountainGuides } from "./mountain-guides.mjs";
import { routeIndex } from "./route-index.mjs";
import { articles, archiveModified, articleSources, homeModified } from "./articles.mjs";

export const sources = {
  ...articleSources,
  tarokoGeology: ["Taroko National Park · marble and gorge formation", "https://www.taroko.gov.tw/en/sglarticle/landform-%26-geology"],
  yushanSunrise: ["Yushan National Park · views of sunrise and cloud from the high ridges (Chinese)", "https://www.ysnp.gov.tw/FAQ/C007000?ID=b0b6ba95-413e-411e-b730-1ec54454aa5d&PageIndex=5&PageType=1"],
  yunlongTrail: ["Yushan National Park · Dongpu to Yunlong Waterfall", "https://www.ysnp.gov.tw/En/RecreationArea/1fbfec62-e8ce-4916-a902-a6c28c9dd33e?ID=2645d6e1-615f-4fee-8629-fbb3df188ebf&Tab=4"],
  taoshanTrail: ["Taiwan Forest Recreation · Taoshan Waterfall approach", "https://recreation.forest.gov.tw/en/Trail/RT?tr_id=063"],
  jundaWorks: ["Nantou Branch · forest-road repairs and rockfall precautions (Chinese)", "https://nantou.forest.gov.tw/news/0078691"],
  northStages: ["Hike Smart Taiwan · Yushan Peaks stages and North Peak–Paiyun distance (Chinese)", "https://hike.taiwan.gov.tw/information_1.aspx?c_id=35"],
  northAccount: ["National Park Service · the Main–North junction and North Peak ridge (Chinese)", "https://www.taiwan.nps.gov.tw/home/zh-tw/topic/18319.html"],
  northSafety: ["Yushan National Park · wind gap, check-in and North Peak weather station (Chinese)", "https://www.ysnp.gov.tw/Trail/7fa5c242-df1a-4a8e-bcab-32dc55b1f7b6?Tab=5"],
  jundaGuide: ["Forestry and Nature Conservation Agency · Junda walking guide and access (PDF, Chinese)", "https://recreation.forest.gov.tw/Files/RT/Doc/07-%E9%83%A1%E5%A4%A7%E5%B1%B10531.pdf"],
  jundaRoad: ["Nantou Branch · Junda Forest Road controls, works and contact (Chinese)", "https://nantou.forest.gov.tw/ForestRoad/10003316"],
  jundaPolice: ["National Police Agency · online mountain-entry permits (Chinese)", "https://nv2.npa.gov.tw/NM107-604Client/nV01A01Q_01_Action.do?method=doList&mode=query"],
  yangStages: ["Hike Smart Taiwan · Taroko itineraries and the Ci’en trailhead (Chinese)", "https://hike.taiwan.gov.tw/information_1.aspx?c_id=8"],
  yangCien: ["Taroko National Park · Ci’en and the Yangtou return time (Chinese)", "https://www.taroko.gov.tw/ch/trailsAttractions/trail-list/72"],
  yangLocal: ["Taroko National Park · Ci’en cloud forest and Yangtou summit (Chinese)", "https://www.taroko.gov.tw/ch/trailsAttractions/attractions/34"],
  tarokoRoutes: ["Ministry of the Interior · Yangtou and Pingfeng route distances, p. 13 (PDF, Chinese)", "https://www.nlma.gov.tw/filesys/file/EMMA/a1120424-4.pdf#page=13"],
  highway8Dec: ["Highway Bureau · December 2026 access between Dayuling and Taroko (Chinese)", "https://www.thb.gov.tw/News_Content_Table.aspx?n=7839&s=310228"],
  pingEntrance: ["National Park Service · new km 111.2 entrance and distance to Pingfeng Cabin (Chinese)", "https://www.nps.gov.tw/ch/titlelist/parknews/2166"],
  pingTerrain: ["Taroko National Park · Pingfeng terrain and the Tacijili River bypass", "https://www.taroko.gov.tw/en/trailsAttractions/trail-list/176"],
  pingUpper: ["National Park Service · upper Pingfeng trail through the large trees (Chinese)", "https://www.nps.gov.tw/ch/titlelist/parknews/1862"],
  pingEntry: ["Taroko National Park · Pingfeng ecological zone and route permits from April 2026 (Chinese)", "https://hike.taiwan.gov.tw/news_0_1.aspx?id=4787"],
  pingReopen: ["Taroko National Park · post-typhoon reopening dates (Chinese)", "https://www.taroko.gov.tw/ch/titlelist/news/4635"],
  xiulinPolice: ["Ministry of the Interior · Xiulin routes exempt from police entry, including Pingfeng (PDF, Chinese)", "https://ws.moi.gov.tw/Download.ashx?n=5YWN5YWl5ZyS6LOH5paZLnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvT2xkRmlsZV9UQVJPS08vV2ViRmlsZXMvQXJ0aWNsZUZpbGVzLzc1NzIvZmlsZTI2MzY2NjI5ODcyMjIyOTk2MzEucGRm"],
  dajianRidge: ["National Park Service · Dajian, Jiayang and Xiaojian ridge elevations (Chinese)", "https://www.taiwan.nps.gov.tw/home/zh-tw/trails/21204.html"],
  dajianHut: ["National Park Service · Youpolan Hut, water and the Xiaojian return (Chinese)", "https://www.taiwan.nps.gov.tw/home/zh-tw/topic/32822.html"],
  yushan: ["Yushan National Park · Yushan Peaks Trail", "https://www.ysnp.gov.tw/En/Trail/7fa5c242-df1a-4a8e-bcab-32dc55b1f7b6?Tab=1"],
  peaks: ["Yushan National Park · summit elevations", "https://www.ysnp.gov.tw/En/StaticPage/MountainEn"],
  permits: ["Hike Smart Taiwan · Yushan permit requirements by trail", "https://hike.taiwan.gov.tw/en/notice_a1.aspx"],
  lodge: ["Hike Smart Taiwan · Paiyun Lodge fees, facilities and beds", "https://hike.taiwan.gov.tw/en/bed_6.aspx?node_id=3"],
  draw: ["Hike Smart Taiwan · Paiyun application and draw instructions", "https://hike.taiwan.gov.tw/en/news_7_1.aspx?ID=2567"],
  advance: ["Hike Smart Taiwan · international advance application rules", "https://hike.taiwan.gov.tw/en/news_7_1.aspx?ID=2602"],
  calendar: ["Hike Smart Taiwan · Yushan draw calendar", "https://hike.taiwan.gov.tw/en/bed_8.aspx"],
  apply: ["Hike Smart Taiwan · park permit application", "https://hike.taiwan.gov.tw/en/apply_1.aspx"],
  day: ["Hike Smart Taiwan · Yushan one-day route availability", "https://hike.taiwan.gov.tw/en/bed_7.aspx"],
  transport: ["Yushan National Park · Tataka trailhead access", "https://www.ysnp.gov.tw/En/Trail/7fa5c242-df1a-4a8e-bcab-32dc55b1f7b6?Tab=4"],
  main: ["Taroko National Park · Hehuan Main Peak Trail", "https://www.taroko.gov.tw/en/trailsAttractions/trail-list/168"],
  shimen: ["Taroko National Park · Mt. Shimen Trail", "https://www.taroko.gov.tw/en/trailsAttractions/trail-list/171"],
  hehuanEast: ["Taroko National Park · Hehuan East Peak", "https://www.taroko.gov.tw/en/trailsAttractions/trail-list/169"],
  eastLength: ["Taiwan Forest Recreation · East Peak trail length", "https://recreation.forest.gov.tw/en/Trail/RT?tr_id=062"],
  hehuanNorth: ["Taroko National Park · Hehuan North Peak", "https://www.taroko.gov.tw/en/trailsAttractions/trail-list/170"],
  hehuanWest: ["Taroko National Park · time and terrain beyond North Peak", "https://www.taroko.gov.tw/en/trailsAttractions/trail-list/177"],
  hehuanTimes: ["Taroko National Park · Hehuan entrances and round-trip times (Chinese)", "https://www.taroko.gov.tw/ch/listicle/faq/341"],
  tarokoPermits: ["Taroko National Park · permits by route", "https://www.taroko.gov.tw/en/listicle/faq/517"],
  qilai: ["Taroko National Park · Mt. Qilai route and junction notice", "https://www.taroko.gov.tw/en/trailsAttractions/trail-list/180"],
  xiaoqilai: ["Taroko National Park · Xiaoqilai approach and map", "https://www.taroko.gov.tw/en/trailsAttractions/trail-list/182"],
  qilaiHut: ["Taroko National Park · Qilai Cabin access and overnight rules", "https://www.taroko.gov.tw/en/titlelist/news%28n%29/4489"],
  tarokoQuota: ["Hike Smart Taiwan · Taroko route quotas and permit notes", "https://hike.taiwan.gov.tw/en/bed_5.aspx"],
  tarokoBeds: ["Hike Smart Taiwan · Taroko cabins by date", "https://hike.taiwan.gov.tw/en/bed_4.aspx"],
  hehuan: ["Taroko National Park · trail grades and permit rules", "https://www.taroko.gov.tw/en/listicle/faq/505"],
  area: ["Taroko National Park · visitor access by area", "https://www.taroko.gov.tw/en/listicle/faq/536"],
  taroko: ["Taroko National Park · trail list and closure notices", "https://www.taroko.gov.tw/en/trailsAttractions/trail-list"],
  gorgeAccess: ["Taroko National Park · gorge closures and partial openings (Chinese)", "https://www.taroko.gov.tw/ch/listicle/faq/404"],
  zhuilu: ["Taroko National Park · Zhuilu Old Road closure", "https://www.taroko.gov.tw/en/trailsAttractions/trail-list/165"],
  sheipa: ["Hike Smart Taiwan · Shei-Pa trail quotas", "https://hike.taiwan.gov.tw/en/bed_10.aspx"],
  cabins: ["Hike Smart Taiwan · Shei-Pa huts and campgrounds", "https://hike.taiwan.gov.tw/en/bed_1.aspx"],
  wuling: ["Shei-Pa National Park · Wuling Recreation Area permits", "https://www.spnp.gov.tw/en/listicle/faq/420"],
  eastXue: ["National Park Service · East Xue itinerary and distances (Chinese)", "https://www.taiwan.nps.gov.tw/home/zh-tw/trails/21209.html"],
  xuePlants: ["Shei-Pa National Park · elevations and vegetation on the Xue route (Chinese)", "https://www.spnp.gov.tw/ch/titlelist/conservation-column/1673"],
  xueEntry: ["Hike Smart Taiwan · Shei-Pa entry requirements", "https://hike.taiwan.gov.tw/en/notice_a7.aspx"],
  xuePermits: ["Ministry of the Interior · Shei-Pa permits, question 37 (Chinese)", "https://www.moi.gov.tw/News_toggle3.aspx?PageSize=30&_CSN=5353&n=174&page=2&sms=9015"],
  xueSnow: ["Shei-Pa National Park · winter hazards in the forest and summit bowl (Chinese)", "https://www.spnp.gov.tw/ch/specialreport/latest-news/2414"],
  altitude: ["Shei-Pa National Park · recognising altitude illness", "https://www.spnp.gov.tw/en/titlelist/safety-reminder/2848"],
  jiaming: ["Taiwan Forest Recreation · Jiaming Lake trail and map", "https://recreation.forest.gov.tw/en/Trail/RT?tr_id=139"],
  lakeRules: ["Taitung Branch · Jiaming Lake lodging and police permit rules", "https://jmlnt-en.forest.gov.tw/travelInfo/index.php?parent_id=285"],
  lakeBooking: ["Taitung Branch · Xiangyang and Jiaming Lake reservations", "https://jmlnt-en.forest.gov.tw/room/"],
  lakeWater: ["Forestry and Nature Conservation Agency · hut equipment and water (Chinese)", "https://hike.taiwan.gov.tw/news_7_1.aspx?ID=2804"],
  lakeDay: ["Forestry and Nature Conservation Agency · same-day registration (Chinese)", "https://hike.taiwan.gov.tw/news_7_1.aspx?ID=2805"],
  forestClosures: ["Taiwan Forest Recreation · closure notices (Chinese)", "https://recreation.forest.gov.tw/Forest/CloseList"],
  rescue: ["National Park Service · getting lost and calling for help", "https://www.taiwan.nps.gov.tw/home/en-us/ThemedArticles/31601"],
  trails: ["Hike Smart Taiwan · current trail status", "https://hike.taiwan.gov.tw/en/open.aspx"],
  roads: ["Highway Bureau · provincial road conditions (Chinese)", "https://168.thb.gov.tw/"],
  weather: ["Central Weather Administration · mountain forecasts", "https://www.cwa.gov.tw/V8/E/L/Mountain/Mountain.html"],
  nanhuGuide: ["Taroko National Park · Nanhu cirques, cabins and winter conditions", "https://www.taroko.gov.tw/en/trailsAttractions/trail-list/173"],
  nanhuGrade: ["National Park Service · Taroko route grading and round-trip distances (PDF, Chinese)", "https://www.nps.gov.tw/uploads/files/8cd15390119f30eef7378e91da18ac3b.pdf"],
  nanhuApproach: ["Hike Smart Taiwan · select Taroko, then Nanhu, for approach details (Chinese)", "https://hike.taiwan.gov.tw/information_1.aspx"],
  nanhuMap: ["Taroko National Park · Nanhu elevations and trail map (Chinese)", "https://www.taroko.gov.tw/ch/trailsAttractions/trail-list/58"],
  nanhuStages: ["Taroko National Park · northern ridge stages and Five Crags (Chinese)", "https://www.taroko.gov.tw/ch/listicle/faq/350"],
  forestryEntry: ["Nantou Branch · Yuntian Temple entrance and approach hazards (Chinese)", "https://www.forest.gov.tw/about/news/0077654"],
  tianchiRules: ["Nantou Branch · Tianchi Lodge, signed distances and trailhead registration (Chinese)", "https://tconline.forest.gov.tw/ifa/index.php"],
  tianchiNews: ["Nantou Branch · Tianchi Lodge and western trail notices (Chinese)", "https://tconline.forest.gov.tw/news/"],
  renaiEntry: ["Hike Smart Taiwan · Ren’ai police entry rules and Qilai South park entry (Chinese)", "https://hike.taiwan.gov.tw/news_0_HISmain.aspx?id=4321"],
  qilaiSouthPermit: ["Hike Smart Taiwan · park entry for Qilai South Peak (Chinese)", "https://hike.taiwan.gov.tw/news_7_1.aspx?ID=2782"],
  sheiGrades: ["Shei-Pa National Park · route grades, distances and seasonal hazards (PDF, Chinese)", "https://hike.taiwan.gov.tw/nationpark/manasystem/news/files/news/c92c8752-ee10-4125-9b78-57b275da4304.pdf"],
  dabaGuide: ["Hsinchu Branch · Daba trail, Zhongbaping and the rock base (Chinese)", "https://99online.forest.gov.tw/basic/?mode=detail&node=12"],
  dabaLimit: ["National Park Service · Daba summit restriction and approach (Chinese)", "https://www.taiwan.nps.gov.tw/home/zh-tw/topic/32399"],
  dalu: ["Forestry and Nature Conservation Agency · Dalu East Forest Road (Chinese)", "https://www.forest.gov.tw/0003290"],
  wulingFour: ["National Park Service · Wuling Four Peaks and three-day itinerary (Chinese)", "https://www.taiwan.nps.gov.tw/home/zh-tw/topic/18664.html"],
  zhijiaGuide: ["National Park Service · Zhijiayang’s two high points and valley approach (Chinese)", "https://www.taiwan.nps.gov.tw/home/zh-tw/trails/21230"],
  frontSpur: ["Yushan National Park · Front Peak junction, terrain and summit (Chinese)", "https://www.ysnp.gov.tw/Trail/7fa5c242-df1a-4a8e-bcab-32dc55b1f7b6?ID=5c698c2c-b9ff-406c-bd80-242e6445d812&Tab=2"],
  southernPeaks: ["Yushan National Park · Southern Cross-Island Highway trail distances", "https://www.ysnp.gov.tw/En/Trail/382f4797-1eb1-4746-a122-4e13a9e0c7e4"],
  southernAccess: ["Yushan National Park · Southern Cross-Island Highway trailheads and road controls (Chinese)", "https://www.ysnp.gov.tw/Trail/382f4797-1eb1-4746-a122-4e13a9e0c7e4?Tab=4"],
  southernSafety: ["Yushan National Park · water, terrain and precautions", "https://www.ysnp.gov.tw/En/Trail/382f4797-1eb1-4746-a122-4e13a9e0c7e4?Tab=5"],
  southernPermits: ["Hike Smart Taiwan · southern peaks permit rules by summit (Chinese)", "https://hike.taiwan.gov.tw/news_7_1.aspx?ID=1029"],
  southernHut: ["Yushan National Park · Kuhanuosin Cabin and water supply (Chinese)", "https://www.ysnp.gov.tw/Trail/382f4797-1eb1-4746-a122-4e13a9e0c7e4?ID=b7e29b9e-a9f3-4bff-b6c3-b8e2de6b63cd&Tab=3"],
  yushanStatus: ["Yushan National Park · current trail closures (Chinese)", "https://www.ysnp.gov.tw/Trail/Status"],
  beidawuGuide: ["Taiwan Forest Recreation · Beidawu trail markers and approach-road status (Chinese)", "https://recreation.forest.gov.tw/Trail/RT?tr_id=119&typ=1"],
  beidawuHut: ["Pingtung Branch · Kuaigu Inn permits, equipment and trip times (Chinese)", "https://kgonline.forest.gov.tw/questions/"],
  beidawuRoad: ["Pingtung Branch · landslide on the Beidawu approach road (Chinese)", "https://recreation.forest.gov.tw/News/News?id=20261110001"],
  zhijiaMarkers: ["National Police Agency · published field account from Sijielan Creek, pp. 87–91 (PDF, Chinese)", "https://police.npa.gov.tw/ch/app/data/doc?detailNo=1045621374451716096&module=wg079&type=s#page=87"],
  nenggaoMap: ["Nantou Branch · Nenggao western trail and summit branches (PDF, Chinese)", "https://recreation.forest.gov.tw/Files/RT/PDF/064.pdf"],
  taguanGuide: ["National Park Service · Taguan summit and cliffs (Chinese)", "https://www.taiwan.nps.gov.tw/home/zh-tw/trails/21228.html"],
  guanGuide: ["National Park Service · east-tunnel Guanshanling trail (Chinese)", "https://www.taiwan.nps.gov.tw/home/zh-tw/trails/21229.html"],
  southernTerrain: ["National Park Service · terrain on the three southern peaks (Chinese)", "https://www.taiwan.nps.gov.tw/home/zh-tw/topic/18595.html"],
  kuhanPlace: ["Yushan National Park · Kuhanuosin summit and vegetation (Chinese)", "https://www.ysnp.gov.tw/Trail/382f4797-1eb1-4746-a122-4e13a9e0c7e4?ID=5e3041d7-6553-481e-a96d-a1b777b2f09c&Tab=2"],
  frontLength: ["Yushan National Park · Tataka to Front Peak distance (Chinese)", "https://www.ysnp.gov.tw/StaticPage/Trails"],
  guanScenery: ["Yushan National Park · Guanshanling summit outlook (Chinese)", "https://www.ysnp.gov.tw/Trail/382f4797-1eb1-4746-a122-4e13a9e0c7e4?ID=a67b9149-afe3-43bf-ac1a-96311151770a&Tab=2"],
  beidawuEn: ["Forestry and Nature Conservation Agency · Beidawu trail and Kuaigu Inn", "https://www.forest.gov.tw/en/0000333"],
  beidawuBook: ["Pingtung Branch · Kuaigu Inn accommodation reservations", "https://kgonline-en.forest.gov.tw/"]
};

// Every answer here is published in the visible FAQ and in its structured data.
export const faqGroups = [
  { id: "permits", title: "Choosing a hike", questions: [
    ["park-permits", "Do I need a permit to hike in Taiwan?", "It depends on the exact trail and how far you go. Yushan Main Peak requires both park entry and restricted mountain entry. Taroko lists Hehuan Main Peak and Mt. Shimen among the hikes that can be walked without an entry permit.", ["permits", "hehuan"], ["routes.html#permits","Compare permit requirements by route"]],
    ["first-day-hike", "Which high-mountain day hike can I plan without a hut?", "Mt. Shimen in the Hehuan area is an out-and-back walk on steps above Provincial Highway 14A. The park gives about half an hour from the trail entrance to the summit. Add time for the return, rest and the walk from your parking or bus stop.", ["shimen"], ["hehuanshan-day-hikes.html#shimen","Find the Mt. Shimen trailhead"]],
    ["wuling", "Are Wuling Pass and Wuling Farm the same destination?", "They are different places. Wuling Pass (武嶺) is on Highway 14A in the Hehuan mountains. Wuling Farm (武陵農場) is in the Shei-Pa recreation area and is the approach for Xueshan. Use the Chinese name when checking a map or arranging transport.", ["main", "wuling"], ["xueshan-main-east-peaks.html#route","Find the Xueshan trailhead at Wuling Farm"]]
  ]},
  { id: "foreign", title: "Yushan permits and Paiyun Lodge", questions: [
    ["paiyun-booking", "How do I reserve Paiyun Lodge for Yushan Main Peak?", "Include Paiyun Lodge as your overnight stop in your Yushan park entry application. Check the draw calendar, then follow the payment and approval instructions in the permit portal. A space showing on the calendar alone does not give entry approval.", ["draw", "calendar"], ["yushan-permit-guide.html#permits","Yushan Main Peak application steps"]],
    ["advance", "When can international hikers apply for Paiyun Lodge?", `${paiyun.advance} The park processes those requests in order of receipt. Check the group and document requirements before you apply. Reviewed ${humanDate(paiyun.reviewed)}.`, ["advance", "permits", "calendar"], ["yushan-permit-guide.html#permits","Compare the Paiyun application windows"]],
    ["paiyun-price", "How much does a night at Paiyun Lodge cost?", `Hike Smart Taiwan lists ${paiyun.fee} for lodging at Paiyun Lodge, checked ${humanDate(paiyun.reviewed)}. Plan meals and sleeping equipment separately. The lodge is 8.5 km from the Tataka trail entrance.`, ["lodge"], ["yushan-permit-guide.html#hut","Plan a night at Paiyun Lodge"]],
    ["camp", "Can I camp beside Paiyun Lodge if a bed is unavailable?", "No. The official lodge rules prohibit camping around Paiyun Lodge. Check the waiting list or another date, or choose an itinerary with a designated campsite that you can reserve.", ["lodge", "draw"], ["yushan-permit-guide.html#hut","Check Paiyun lodging arrangements"]],
    ["one-day", "Can I use the Yushan one-day route as a substitute for a lodge permit?", "A one-day ascent has its own application category, criteria and quota. Check the park’s one-day route and permit requirements before selecting it. An unsuccessful overnight application does not transfer into that category.", ["day", "permits"], ["yushan-front-peak.html#permits","See the Yushan Front Peak day route"]]
  ]},
  { id: "route-permits", title: "Route permits and overnight stays", questions: [
    ["pingfeng-permit", "Which permit covers an overnight hike to Pingfeng from Dayuling?", "Apply for park entry on the Pingfeng Route and request the cabin for your overnight stop. Taroko’s route notice effective April 28, 2026 covers one to three days. Its English FAQ still lists Pingfeng among permit-free walks. Use the dated route notice and confirm the current rules with the park. Checked December 13, 2026.", ["pingEntry", "tarokoPermits", "tarokoBeds"], ["pingfeng-mountain.html#permits","Check the Pingfeng route and cabin permit"]],
    ["snow-hut", "Where can I check Xueshan trail and hut availability?", "Select the Xue Mountain trailhead and your dates in Shei-Pa’s route calendar. Then check the exact overnight site. Qika Cabin and the Sanliujiu temporary campground appear as separate listings. A campground allocation requires your own tent. Read the notes beside each listing before applying.", ["sheipa", "cabins", "trails"], ["xueshan-main-east-peaks.html#overnight","Compare Xueshan overnight stops"]],
    ["qilai-entry", "Where does the permit-free Xiaoqilai walk end?", "The boundary is 1.4 km from the Qilai trailhead. Return from there if you are walking Xiaoqilai without a permit. Continuing toward Chenggong Cabin or either Qilai summit requires advance park approval.", ["hehuan", "tarokoPermits", "tarokoQuota"], ["qilai-main-north-peaks.html#approach","Find the Xiaoqilai permit boundary"]],
    ["jiaming-permit", "Does a Jiaming Lake hut reservation cover mountain entry?", "For the lake itinerary, arrange a police mountain entry permit as well as a confirmed bed or designated campsite for each night. The Taitung Branch also has a separate registration process for a same-day return.", ["lakeRules", "lakeBooking", "lakeDay"], ["jiaming-lake-trail.html#permits","Plan Jiaming Lake entry and lodging"]],
    ["daba-summit", "Where does the Dabajianshan hike end?", "The permitted route ends at the base of the Daba rock tower. Climbing the tower is prohibited. The mountain-trail kilometre markers start at Madala Creek, beyond the roughly 19 km Dalu East Forest Road approach from Guanwu.", ["dabaGuide", "dabaLimit", "dalu"], ["daba-base-via-guanwu.html#conditions","Find the permitted turnaround at Daba"]],
    ["southern-three", "Do all three Southern Cross-Island Highway peaks have the same entry rules?", "All three require a police mountain entry permit. Kuhanuosin also requires a park entry permit. Taguan and Guanshanling are outside that park-entry requirement. Check the separate Highway 20 road controls for the date you will enter and leave.", ["permits", "southernPermits", "southernAccess"], ["kuhanuosin-mountain.html#permits","Compare the Kuhanuosin day and overnight permits"]],
    ["tianchi-entry", "Does a Tianchi Lodge booking allow entry to Qilai South Peak?", "Register at the Yuntian Temple service station and use the forestry system for the lodge or designated campsite. An itinerary including Qilai South Peak also needs Taroko park entry approval. The lodge and Nanhua Mountain lie outside that park-entry boundary.", ["forestryEntry", "tianchiRules", "qilaiSouthPermit", "tarokoQuota"], ["qilai-south-nanhua.html#permits","Check the Qilai South and Nanhua applications"]]
  ]},
  { id: "planning", title: "Trail access, weather and emergencies", questions: [
    ["zhuilu-open", "Can I hike Zhuilu Old Road in Taroko Gorge?", notice("zhuilu") + " The 3.1 km mentioned in the older trail description does not establish current access.", access.zhuilu.refs, ["taroko-trail-closures.html#zhuilu","Read the Zhuilu access notice"]],
    ["junda-approach", "Does Junda’s 7.2 km include the forest road?", "The 7.2 km is the return walk from the trailhead at forest-road km 32. Allow separate time for the drive, the police entry check and the road works on the approach. Nantou Branch posts the current controls.", ["jundaGuide", "jundaRoad"], ["junda-mountain.html#access","Check Junda Forest Road access"]],
    ["road", "Does an open road mean the trails beside it are open?", "A road bulletin covers road travel. Trail closures can apply even when vehicles can pass through the area. Match your trail name and entrance to the park’s entry, then check the road used to reach it.", ["taroko", "roads"], ["taroko-trail-closures.html#bulletin","Read a trail and road bulletin"]],
    ["forecast", "Where do I check the forecast for a Taiwan summit?", "Use the Central Weather Administration’s mountaineering forecast. Select the mountain or nearby high-elevation location and the hours you expect to be there. Check the approach road separately before departure.", ["weather", "roads"]],
    ["emergency", "What should I do if I lose the trail in Taiwan?", "Stop in a safe place and keep the group together. If you need rescue, call 119 where a signal is available. Give your coordinates, the trail name and the group’s condition. Stay at the safe location you reported and follow the dispatcher’s instructions. Before departure, save an offline map and share your route and expected return with someone off the mountain.", ["rescue"]]
  ]}
];

export const pages = {
  ...Object.fromEntries(articles.map(article => [article.file, {
    ...article, type: "Article", section: "articles", label: article.topic + " · " + article.chineseName,
    share: article.image
  }])),
  ...Object.fromEntries(Object.entries(mountainGuides).map(([file, guide]) => [file, {
    ...guide, type: "Article", label: guide.region + " · " + guide.chineseName,
    share: guide.image
  }])),
  "index.html": {
    name: "Home", type: "WebPage", title: "Hiking in Taiwan: High Mountain Routes, Permits & Huts", h1: "Hiking Taiwan’s high mountains.",
    label: "Taiwan Mountain Journal", lead: "Explore day hikes and overnight trails with practical guides to permits, mountain huts and access.",
    description: "Explore Taiwan’s high-mountain hikes, from Hehuanshan and the southern highway peaks to Nanhu, Daba and Beidawu. Find official permits, mountain huts and access notices.", image: "qilai-sunrise", share: "qilai-sunrise", modified: homeModified
  },
  "articles.html": {
    name: "Articles", type: "CollectionPage", title: "Taiwan Mountain Stories, Forest Wildlife and Hiking History",
    h1: "Stories from Taiwan’s mountains", label: "Articles · 台灣山林",
    lead: "Explore the names on Taiwan’s maps, the wildlife in its forests and the people who shaped the island’s hiking culture.",
    description: "Read illustrated articles about Taiwan’s mountain landscapes, native plants and animals, and hiking history, with Chinese place names and links to local sources.",
    share: articles[0].image, modified: archiveModified
  },
  "routes.html": {
    name: "Route index", type: "CollectionPage", title: "Taiwan Hiking Routes by Trailhead, Area and Trip Type", h1: "Find a hiking route in Taiwan",
    label: "Routes & access", lead: "Find a day hike, plan an overnight stay or check an access notice. Each entry includes the trailhead, a planning note and official sources.",
    description: `Compare ${routeIndex.length} Taiwan hiking routes and access entries. Search English or Chinese trail names, compare day and overnight hikes, and check official permits and closures.`, share: "chilai", modified: "2026-12-13", reviewed: "2026-12-02"
  },
  "yushan-permit-guide.html": {
    name: "Yushan Main Peak", chineseName: "玉山主峰", type: "Article", title: "Yushan Main Peak Permits and Paiyun Lodge: A Two-Day Guide", h1: "How to plan Yushan Main Peak with a night at Paiyun Lodge",
    label: "Yushan National Park · 玉山", lead: "Apply for the Tataka route and request Paiyun Lodge in the same park entry application. The route also requires restricted mountain entry. Start with the dates your group can actually walk.",
    description: "Plan a two-day Yushan Main Peak hike from Tataka. Check the Paiyun Lodge fee, ordinary lottery, international advance window and both permit requirements.", image: "paiyun", share: "paiyun",
    published: "2026-11-29T15:53:31+08:00", modified: "2026-12-13T23:32:08+08:00", reviewed: "2026-12-13"
  },
  "hehuanshan-day-hikes.html": {
    name: "Hehuanshan day hikes", chineseName: "合歡山", type: "Article", title: "Four Hehuanshan Day Hikes from Highway 14A", h1: "Four Hehuanshan day hikes from Highway 14A",
    label: "Taroko National Park · 合歡山", lead: "Four trailheads share one mountain road. Shimen has a short stairway, Main Peak follows an old access road, East Peak climbs through bamboo and North Peak rises onto an exposed ridge.",
    description: "Compare Mt. Shimen and Hehuan Main, East and North peaks. Find their Highway 14A entrances, walking times, permit rules and fog or winter hazards.", image: "hehuan", share: "hehuan",
    published: "2026-11-29T15:53:31+08:00", modified: "2026-12-02T07:24:53+08:00", reviewed: "2026-12-02"
  },
  "xueshan-main-east-peaks.html": {
    name: "Xueshan Main and East Peaks", chineseName: "雪山主東峰", type: "Article", title: "Xueshan Main and East Peaks from Wuling Farm", h1: "Xueshan Main and East Peaks via the Black Forest",
    label: "Shei-Pa National Park · 雪山主東峰", lead: "East Peak opens a view across the ridge. Farther on, Taiwan firs close over the trail before it emerges into the rocky bowl beneath the 3,886 m Main Peak.",
    description: "Plan Xueshan’s Main and East Peaks from Wuling Farm. Check the 10.9 km one-way distance, Qika Cabin, the 369 campground and winter hazards.", image: "xueshan-forest", share: "xueshan-forest",
    published: "2026-12-02T07:24:53+08:00", modified: "2026-12-02T07:24:53+08:00", reviewed: "2026-12-02"
  },
  "qilai-main-north-peaks.html": {
    name: "Qilai Main and North Peaks", chineseName: "奇萊主北峰", type: "Article", title: "Qilai Main and North Peaks via Xiaoqilai", h1: "Qilai Main and North Peaks via Xiaoqilai",
    label: "Taroko National Park · 奇萊主北峰", lead: "The first stretch drops through bamboo and fir below Hehuanshan. Beyond Xiaoqilai, the route climbs back out of the valley toward two steep summits and an overnight stop that needs advance planning.",
    description: "Plan the Qilai Main and North Peaks route. Find the 1.4 km permit boundary, Qilai Cabin approach time, the park’s junction restriction and ridge hazards.", image: "chilai-north", share: "chilai-north",
    published: "2026-12-02T07:24:53+08:00", modified: "2026-12-02T07:24:53+08:00", reviewed: "2026-12-02"
  },
  "jiaming-lake-trail.html": {
    name: "Jiaming Lake National Trail", chineseName: "嘉明湖國家步道", type: "Article", title: "Jiaming Lake National Trail from Xiangyang", h1: "Walking from Xiangyang to Jiaming Lake",
    label: "Taitung · 嘉明湖國家步道", lead: "Above the forest, the ridge rolls across grassland before dropping towards a small blue lake. The lake sits 13 km from the trailhead, well beyond the mountain hut that shares its name.",
    description: "Plan the 13 km one-way hike to Jiaming Lake. Locate both huts, arrange police mountain entry and accommodation, and check water and road conditions.", image: "jiaming-lake", share: "jiaming-lake",
    published: "2026-12-02T07:24:53+08:00", modified: "2026-12-02T07:24:53+08:00", reviewed: "2026-12-02"
  },
  "taroko-trail-closures.html": {
    name: "Taroko Gorge trail access", chineseName: "太魯閣峽谷", accessSection: "zhuilu", type: "Article", title: "Taroko Gorge Trail Closures: How to Check Zhuilu and Road Access", h1: "Taroko Gorge trail closures and access",
    label: "Hualien · 太魯閣", lead: access.zhuilu.summary,
    description: `Taroko listed Zhuilu Old Road as closed on ${humanDate(access.zhuilu.reviewed)}. Find the trail notice, distinguish partial openings and check Highway 8 separately.`, image: "taroko", share: "taroko", reviewLabel: "trail notices checked",
    published: "2026-11-29T15:53:31+08:00", modified: "2026-12-13T23:32:08+08:00", reviewed: "2026-12-13"
  },
  "faq.html": {
    name: "Hiking FAQ", type: "FAQPage", title: "Taiwan Hiking FAQ: Permits, Paiyun Lodge and Trail Conditions", h1: "Taiwan hiking FAQ",
    label: "Planning desk", lead: "Find the right permit, check hut bookings and prepare for trail or road closures.",
    description: "Find answers about Taiwan hike permits, Paiyun Lodge fees, Jiaming Lake reservations, the Xiaoqilai boundary, trail closures and emergency contacts.", share: "paiyun", modified: "2026-12-13"
  },
  "editorial-policy.html": {
    name: "About the journal", type: "AboutPage", title: "About the Journal and Our Editorial Standards", h1: "About ABOVE 3,000",
    label: "Editorial standards", lead: "ABOVE 3,000 is an independent, noncommercial English-language journal about Taiwan’s mountains. We publish route guides and stories about the island’s landscapes, wildlife and hiking history.",
    description: "How ABOVE 3,000 researches Taiwan’s mountain stories, checks hiking information, creates imagery and handles reader corrections.", share: "chilai", modified: "2026-12-14"
  },
  "usage-policy.html": {
    name: "使用規則", type: "WebPage", lang: "zh-Hant-TW", title: "使用規則與自動化存取政策", headingParts: ["使用規則與", "自動化存取政策"],
    label: "ABOVE 3,000", lead: "本規則適用於 ABOVE 3,000 公開的登山指南、路線索引、問答與圖像，涵蓋一般瀏覽與自動化存取。",
    shareAlt: "岩稜從雲霧籠罩的山谷中向上延伸。",
    description: "說明如何分享、摘要與引用 ABOVE 3,000 的登山指南，以及搜尋索引、AI 推薦、模型訓練和其他利用的授權範圍。", share: "chilai", modified: "2026-12-13"
  },
  "credits.html": {
    name: "Image notes & sources", type: "CollectionPage", title: "Taiwan Mountain Landscapes and Official Hiking Sources", h1: "Mountain landscapes and trail sources",
    label: "Image notes", lead: "Find the landscape behind each scene, then follow the links to park maps, trail photographs and current access notices.",
    description: "Explore the mountain landscapes of Taiwan and find the park, forestry, permit, road and weather sources used in our hiking guides.", share: "hehuan", modified: "2026-12-14"
  }
};

export const checked = "2026-11-29";

export const sources = {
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
  hehuan: ["Taroko National Park · trail grades and permit rules", "https://www.taroko.gov.tw/en/listicle/faq/505"],
  area: ["Taroko National Park · visitor access by area", "https://www.taroko.gov.tw/en/listicle/faq/536"],
  taroko: ["Taroko National Park · roads and trails bulletin", "https://www.taroko.gov.tw/en/trailopen/roads-and-trails"],
  zhuilu: ["Taroko National Park · Zhuilu Old Road closure", "https://www.taroko.gov.tw/en/trailsAttractions/trail-list/165"],
  sheipa: ["Hike Smart Taiwan · Shei-Pa trail quotas", "https://hike.taiwan.gov.tw/en/bed_10.aspx"],
  cabins: ["Hike Smart Taiwan · Shei-Pa huts and campgrounds", "https://hike.taiwan.gov.tw/en/bed_1.aspx"],
  wuling: ["Shei-Pa National Park · Wuling Recreation Area permits", "https://www.spnp.gov.tw/en/listicle/faq/420"],
  trails: ["Hike Smart Taiwan · current trail status", "https://hike.taiwan.gov.tw/en/open.aspx"],
  roads: ["Highway Bureau · provincial road conditions (Chinese)", "https://168.thb.gov.tw/"],
  weather: ["Central Weather Administration · mountain forecasts", "https://www.cwa.gov.tw/V8/E/L/Mountain/Mountain.html"]
};

// Every answer here is published in the visible FAQ and in its structured data.
export const faqGroups = [
  { id: "permits", title: "Choosing a route", questions: [
    ["park-permits", "Do I need a permit to hike in Taiwan?", "It depends on the exact trail and how far you go. Yushan Main Peak requires both park entry and restricted mountain entry. Taroko lists Hehuan Main Peak and Mt. Shimen among the hikes that can be walked without an entry permit.", ["permits", "hehuan"]],
    ["first-day-hike", "Which high-mountain day hike can I plan without a hut?", "Mt. Shimen in the Hehuan area is an out-and-back walk on steps above Provincial Highway 14A. The park gives about half an hour from the trail entrance to the summit. Add time for the return, rest and the walk from your parking or bus stop.", ["shimen"]],
    ["zhuilu-open", "Can I hike Zhuilu Old Road in Taroko Gorge?", "Taroko National Park lists Zhuilu Old Road as closed after earthquake and typhoon damage in 2024. Leave it out of your itinerary until the park publishes a reopening for that trail. Check the separate road bulletin for access to other sites.", ["zhuilu", "taroko"]],
    ["wuling", "Are Wuling Pass and Wuling Farm the same destination?", "They are different places. Wuling Pass (武嶺) is on Highway 14A in the Hehuan mountains. Wuling Farm (武陵農場) is in the Shei-Pa recreation area and is the approach for Xueshan. Use the Chinese name when checking a map or arranging transport.", ["main", "wuling"]]
  ]},
  { id: "foreign", title: "Yushan permits and Paiyun Lodge", questions: [
    ["paiyun-booking", "How do I reserve Paiyun Lodge for Yushan Main Peak?", "Include Paiyun Lodge as your overnight stop in your Yushan park entry application. Check the draw calendar, then follow the payment and approval instructions in the permit portal. A space showing on the calendar alone does not give entry approval.", ["draw", "calendar"]],
    ["advance", "When can international hikers apply for Paiyun Lodge?", "For the eligible two-day Yushan Main Peak itinerary, the advance scheme accepts applications from four months to 35 days before entry. It reserves 24 places per night from Sunday through Thursday, excluding Taiwan public holidays. The ordinary draw has its own schedule.", ["advance", "calendar"]],
    ["paiyun-price", "How much does a night at Paiyun Lodge cost?", "The permit portal lists NT$480 per person per night for lodging. Plan food and sleeping equipment separately. The lodge is 8.5 km from the trail entrance on the Tataka approach.", ["lodge"]],
    ["camp", "Can I camp beside Paiyun Lodge if a bed is unavailable?", "No. The official lodge rules prohibit camping around Paiyun Lodge. Check the waiting list or another date, or choose an itinerary with a designated campsite that you can reserve.", ["lodge", "draw"]],
    ["one-day", "Can I use the Yushan one-day route as a substitute for a lodge permit?", "A one-day ascent has its own application category, criteria and quota. Check the park’s one-day route and permit requirements before selecting it. An unsuccessful overnight application does not transfer into that category.", ["day", "permits"]]
  ]},
  { id: "planning", title: "Trail conditions and departure", questions: [
    ["road", "Does an open road mean the trails beside it are open?", "A road bulletin covers road travel. Trail closures can apply even when vehicles can pass through the area. Match your trail name and entrance to the park’s entry, then check the road used to reach it.", ["taroko", "roads"]],
    ["forecast", "Where do I check the forecast for a Taiwan summit?", "Use the Central Weather Administration’s mountaineering forecast. Select the mountain or nearby high-elevation location and the hours you expect to be there. Check the approach road separately before departure.", ["weather", "roads"]],
    ["snow-hut", "Where can I check Xueshan trail and hut availability?", "Use the Shei-Pa route quota and campground calendars on Hike Smart Taiwan. Check the route entry and the named overnight stop for the same dates, then read the latest trail notices for closures or seasonal restrictions.", ["sheipa", "cabins", "trails"]]
  ]}
];

export const pages = {
  "index.html": {
    name: "Home", type: "WebPage", title: "Hiking in Taiwan: High Mountain Routes, Permits & Huts", h1: "A field guide to Taiwan’s high mountains.",
    label: "Taiwan Mountain Journal", lead: "Which summits need a permit? Where can you stay overnight? Start with the trail you want to walk, from a morning on Hehuanshan to a night at Paiyun Lodge.",
    description: "Plan a high-mountain hike in Taiwan. Compare Yushan permits and Paiyun Lodge with permit-free Hehuanshan day hikes, and check access to Taroko Gorge.", image: "chilai", share: "chilai"
  },
  "routes.html": {
    name: "Route index", type: "CollectionPage", title: "Taiwan Hiking Route Index: Peaks, Huts and Permits", h1: "Taiwan hiking route index",
    label: "Routes & access", lead: "Compare entry requirements before choosing a summit. Use the Chinese place names to match a trail sign, map or permit application.",
    description: "Compare Yushan, Hehuan, Xueshan and Taroko hiking routes. Find Chinese trail names, official permit rules, lodge information and links to live trail conditions.", share: "chilai"
  },
  "yushan-permit-guide.html": {
    name: "Yushan permit guide", type: "Article", title: "Yushan Main Peak Permits and Paiyun Lodge: A Two-Day Guide", h1: "How to plan Yushan Main Peak with a night at Paiyun Lodge",
    label: "Yushan National Park · 玉山", lead: "Apply for the Tataka route and request Paiyun Lodge in the same park entry application. The route also requires restricted mountain entry. Start with the dates your group can actually walk.",
    description: "Plan a two-day Yushan Main Peak hike from Tataka. Check the Paiyun Lodge fee, ordinary lottery, international advance window and both permit requirements.", image: "paiyun", share: "paiyun", sources: ["yushan", "peaks", "permits", "draw", "advance", "calendar", "lodge", "transport", "day", "trails", "weather"]
  },
  "hehuanshan-day-hikes.html": {
    name: "Hehuanshan day hikes", type: "Article", title: "Hehuanshan Day Hikes: Hehuan Main Peak and Mt. Shimen", h1: "Two day hikes on Hehuanshan",
    label: "Taroko National Park · 合歡山", lead: "Hehuan Main Peak and Mt. Shimen are two named high-mountain walks that Taroko lists as permit-free. The first follows a former military access road. The second climbs a stepped path to a 3,237 m summit.",
    description: "Choose between Hehuan Main Peak and Mt. Shimen on Highway 14A in Taiwan. Compare the paths, permit rules, forecast and road checks before leaving.", image: "hehuan", share: "hehuan", sources: ["main", "shimen", "hehuan", "area", "roads", "weather"]
  },
  "taroko-trail-closures.html": {
    name: "Taroko trail access", type: "Article", title: "Taroko Gorge Trail Closures: How to Check Zhuilu and Road Access", h1: "Which Taroko Gorge trails can you visit?",
    label: "Hualien · 太魯閣", lead: "Start with the park’s status for the named trail. Taroko lists Zhuilu Old Road as closed following earthquake and typhoon damage. Other trails and the approach highway have separate notices.",
    description: "Check Zhuilu Old Road’s closure, read Taroko’s named trail and Highway 8 bulletins, and understand what a partial trail opening permits.", image: "taroko", share: "taroko", sources: ["zhuilu", "taroko", "area", "roads"]
  },
  "faq.html": {
    name: "Hiking FAQ", type: "FAQPage", title: "Taiwan Hiking FAQ: Permits, Paiyun Lodge and Trail Conditions", h1: "Taiwan hiking questions, answered",
    label: "Planning desk", lead: "Straight answers to the questions that change a trip, with the park or government page behind each one.",
    description: "Find sourced answers about Taiwan hiking permits, permit-free peaks, Paiyun Lodge booking and costs, Taroko closures, mountain forecasts and Xueshan huts.", share: "paiyun"
  },
  "editorial-policy.html": {
    name: "About the journal", type: "AboutPage", title: "About ABOVE 3,000 and Our Editorial Standards", h1: "About the journal",
    label: "Editorial standards", lead: "ABOVE 3,000 is an independent, noncommercial English-language guide to Taiwan’s mountains. We help readers find the right trail, the right permit and the authority responsible for each.",
    description: "How ABOVE 3,000 checks Taiwan hiking information, dates changing facts, labels generated imagery and accepts reader corrections.", share: "chilai"
  },
  "credits.html": {
    name: "Image notes & sources", type: "CollectionPage", title: "AI Mountain Illustrations and Official Taiwan Hiking Sources", h1: "Image notes and official sources",
    label: "About the imagery", lead: "The journal’s landscapes are AI-generated illustrations inspired by Taiwan. Use the official park and highway sources below to check an actual trail, hut or access condition.",
    description: "Explore the journal’s AI-generated mountain scenes and find the official Taiwan park, permit, road and weather sources used in its hiking guides.", share: "hehuan"
  }
};

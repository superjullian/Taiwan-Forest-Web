import { mountainGuides } from "./mountain-guides.mjs";

// Some routes share a guide or lead directly to the agency that manages them.
const otherRoutes = {
  "hehuanshan-day-hikes.html#shimen": {
    name: "Mt. Shimen", chineseName: "石門山", categories: ["day"],
    indexNote: "Permit-free day hike to 3,237 m. Return by the same stepped trail.",
    indexSources: ["shimen"]
  },
  "hehuanshan-day-hikes.html#main-peak": {
    name: "Hehuan Main Peak", chineseName: "合歡主峰", categories: ["day"],
    indexNote: "Permit-free day hike to 3,417 m on the former access road.",
    indexSources: ["main","tarokoPermits"]
  },
  "hehuanshan-day-hikes.html#east-peak": {
    name: "Hehuan East Peak", chineseName: "合歡東峰", categories: ["day"],
    indexNote: "3,421 m. A steep, permit-free climb from Songxue Lodge. Snow can cover the path.",
    indexSources: ["hehuanEast","tarokoPermits"]
  },
  "hehuanshan-day-hikes.html#north-peak": {
    name: "Hehuan North Peak", chineseName: "合歡北峰", categories: ["day"],
    indexNote: "3,422 m. Permit-free ridge walk from near Xiaofengkou. Allow about 3½ hours out and back to North Peak.",
    indexSources: ["hehuanNorth","tarokoPermits"]
  },
  "yushan-permit-guide.html": {
    name: "Yushan Main Peak", chineseName: "玉山主峰", categories: ["overnight"],
    indexNote: "3,952 m. The two-day Tataka approach requires park and mountain entry. Request Paiyun Lodge on the park application.",
    indexSources: ["permits"]
  },
  "yunlong-waterfall": {
    name: "Yunlong Waterfall", chineseName: "雲龍瀑布", categories: ["day"], official: "yunlongTrail",
    indexNote: "From Dongpu the waterfall is about 4.5 km one way. The park lists this stretch as permit-free. Continuing beyond the waterfall enters the ecological protection area.",
    indexSources: ["yunlongTrail","permits"]
  },
  "xueshan-main-east-peaks.html": {
    name: "Xueshan Main and East Peaks", chineseName: "雪山主東峰", categories: ["overnight"],
    indexNote: "10.9 km one way from the Wuling trailhead to Main Peak. Apply for park entry and confirm your cabin bed or tent platform.",
    indexSources: ["eastXue","cabins"]
  },
  "qilai-main-north-peaks.html": {
    name: "Qilai (Chilai) Main and North Peaks", chineseName: "奇萊主北峰", categories: ["overnight"],
    indexNote: "Park entry applies beyond Xiaoqilai’s first 1.4 km. Check the junction restriction and the overnight site on your permit.",
    indexSources: ["hehuan","qilai"]
  },
  "jiaming-lake-trail.html": {
    name: "Jiaming Lake National Trail", chineseName: "嘉明湖國家步道", categories: ["overnight"],
    indexNote: "13 km one way from Xiangyang. Arrange police mountain entry and a separate hut or campsite reservation for an overnight trip.",
    indexSources: ["jiaming","lakeRules"]
  },
  "taoshan-waterfall": {
    name: "Taoshan Waterfall", chineseName: "桃山瀑布", categories: ["day"], official: "taoshanTrail",
    indexNote: "Shei-Pa lists Wuling Farm and its waterfall trail as accessible without park or mountain entry permits. Mountain routes above Wuling have separate rules.",
    indexSources: ["taoshanTrail","wuling"]
  },
  "taroko-trail-closures.html": {
    name: "Zhuilu Old Road", chineseName: "錐麓古道", categories: ["closure"],
    indexNote: "Closed in the park notice reviewed on 2 December 2026. Check the trail-specific bulletin before including it in a future trip.",
    indexSources: ["zhuilu"]
  }
};

export const routeGroups = [
  {
    id: "shei-pa", name: "Shei-Pa National Park", searchName: "Shei-Pa 雪霸", image: "daba-base",
    entries: [
      ["xueshan-main-east-peaks.html", "Wuling Farm · 武陵農場", "Snow Mountain Syueshan"],
      ["wuling-four-peaks.html", "Wuling Farm · 武陵農場", "Taoshan 桃山 池有山 品田山 喀拉業山"],
      ["daba-base-via-guanwu.html", "Guanwu · 觀霧", "Daba 大霸"],
      ["dajian-xiaojian.html", "Songmao · 松茂", "Youpolan Hut 油婆蘭 大劍山 小劍山"],
      ["zhijiayang-dashan.html", "Huanshan · 環山"],
      ["taoshan-waterfall", "Wuling Farm · 武陵農場", "Wuling Waterfall 武陵瀑布"]
    ]
  },
  {
    id: "taroko", name: "Taroko and the Nenggao trail", searchName: "Taroko 太魯閣", image: "nanhu-cirque",
    entries: [
      ["hehuanshan-day-hikes.html#shimen", "Highway 14A · 台14甲線", "Hehuanshan 合歡山 Shihmen"],
      ["hehuanshan-day-hikes.html#main-peak", "Highway 14A · 台14甲線", "Hehuanshan 合歡山"],
      ["hehuanshan-day-hikes.html#east-peak", "Songxue Lodge · 松雪樓", "Hehuanshan 合歡山"],
      ["hehuanshan-day-hikes.html#north-peak", "Xiaofengkou · 小風口", "Hehuanshan 合歡山"],
      ["qilai-main-north-peaks.html", "Songxue Lodge · 松雪樓", "Chilai 奇萊山"],
      ["qilai-south-nanhua.html", "Yuntian Temple · 雲天宮", "Chilai Nenggao 能高 Tianchi Lodge 天池山莊"],
      ["nanhu-main-peak.html", "Siyuan Pass · 思源埡口", "Nanhu Dashan"],
      ["yangtou-mountain.html", "Ci’en · 慈恩"],
      ["pingfeng-mountain.html", "Dayuling · 大禹嶺"],
      ["taroko-trail-closures.html", "Taroko Gorge · 太魯閣峽谷", "Zhuilu Old Trail Zhuilu Historic Trail"]
    ]
  },
  {
    id: "yushan", name: "Yushan National Park", searchName: "Yushan 玉山", image: "yushan-front-rocks",
    entries: [
      ["yushan-permit-guide.html", "Tataka Saddle · 塔塔加鞍部", "Jade Mountain Paiyun Lodge 排雲山莊"],
      ["yushan-front-peak.html", "Tataka Saddle · 塔塔加鞍部", "Jade Mountain"],
      ["yushan-north-peak.html", "Tataka Saddle · 塔塔加鞍部", "Jade Mountain Paiyun Lodge 排雲山莊"],
      ["taguan-mountain.html", "Kuaigu · 檜谷", "Highway 20 南橫"],
      ["guanshanling-mountain.html", "Daguan Mountain Tunnel · 大關山隧道", "Highway 20 南橫"],
      ["kuhanuosin-mountain.html", "Jinjing Bridge · 進涇橋", "Highway 20 南橫"],
      ["yunlong-waterfall", "Dongpu · 東埔"]
    ]
  },
  {
    id: "forest-trails", name: "Nantou, Taitung and Pingtung forest trails", searchName: "Forest trails 林業保育署", image: "beidawu-hemlock",
    entries: [
      ["junda-mountain.html", "Junda Forest Road · 郡大林道", "Nantou Xinyi 南投 信義"],
      ["jiaming-lake-trail.html", "Xiangyang · 向陽", "Taitung 臺東 嘉明湖"],
      ["beidawu-mountain.html", "Taiwu · 泰武", "Pingtung 屏東 北大武"]
    ]
  }
];

export const routeIndex = routeGroups.flatMap(group =>
  group.entries.map(([key, trailhead, aliases = ""]) => {
    const route = mountainGuides[key] ?? otherRoutes[key];
    if (!route) throw new Error(`Unknown route in ${group.name}: ${key}`);
    return { ...route, key, trailhead, aliases: `${aliases} ${route.region ?? ""} ${group.searchName}`, area: group.id };
  })
);

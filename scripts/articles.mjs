// Long-form articles have their own archive. Only route guides belong in the trail finder.
export const articleSources = {
  thousandNote: ["Central Bank · the NT$1,000 design in 2000 (Chinese)", "https://www.cbc.gov.tw/tw/cp-432-20835-0A0E6-1.html"],
  noteThistle: ["Central Bank · identifying the thistle in 2019 (Chinese)", "https://www.cbc.gov.tw/tw/cp-302-80584-77768-1.html"],
  tatakaThistle: ["Chang, Tzeng & Tseng · the two thistles in PhytoKeys", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6384280/"],
  forestPheasants: ["Shei-Pa National Park · the two pheasants", "https://www.spnp.gov.tw/en/titlelist/life-in-the-park/2854"],
  mikadoPlumage: ["National Park Service · Mikado pheasant (Chinese)", "https://www.taiwan.nps.gov.tw/home/zh-tw/eco-gallery/21316"],
  swinhoePlumage: ["National Park Service · Swinhoe’s pheasant (Chinese)", "https://www.taiwan.nps.gov.tw/home/zh-tw/eco-gallery/21315.html"],
  firCones: ["Taiwan Forestry Research Institute · Taiwan fir, p. 27 (PDF)", "https://ws.tfri.gov.tw/001/Upload/OldFile/files/Ext_268.pdf#page=31"],
  formosanBear: ["Yushan National Park · Formosan black bear (Chinese)", "https://www.ysnp.gov.tw/StaticPage/Science"],
  bearSubspecies: ["National Park Service · Taiwan’s endemic bear subspecies (Chinese)", "https://www.taiwan.nps.gov.tw/home/zh-tw/ConservationFocus/31985"],
  baiyueClub: ["New Taipei City Mountaineering Association · how the club began (Chinese)", "https://www.thma.org.tw/hill.php"],
  baiyueHistory: ["Sunriver · a history of the Baiyue and the 1978 guidebook (Chinese)", "https://www.sunriver.com.tw/takayama/history.htm"],
  baiyueProfiles: ["Taipei Times · the people behind the 100 Peaks Club", "https://www.taipeitimes.com/News/feat/archives/2026/05/17/2003857465"],
  centralTraverse: ["National Park Service · Dongpu’s Bunun guides and the 1971 traverse (Chinese)", "https://www.taiwan.nps.gov.tw/home/zh-tw/quarterly/7944/7170.html"],
  jadePeaks: ["Yushan National Park · the eleven summits of the Yushan group (Chinese)", "https://www.ysnp.gov.tw/Trail/7fa5c242-df1a-4a8e-bcab-32dc55b1f7b6"]
};

// The opening feature is independent of the twice-weekly editions. For those,
// slot is the scheduled Taipei date, even if publication resumes on a later day.
const editionDate = story => story.slot === "launch" ? "" : story.slot;
export const articles = [
  {
    file: "taiwan-endemic-species.html", slot: "2026-12-14",
    name: "Taiwan’s endemic species", topic: "Forest ecology", chineseName: "台灣山林特有種",
    title: "Four Endemic Species of Taiwan’s Mountain Forests",
    h1: "Which mountain species live only in Taiwan?",
    lead: "The Mikado pheasant, Swinhoe’s pheasant, Tataka thistle and Taiwan fir are all endemic to Taiwan. That means their entire natural range lies on the island. You can find two of them on the back of a single NT$1,000 note.",
    description: "Find the hidden thistle on Taiwan’s NT$1,000 note, tell two endemic pheasants apart by their tails and look for Taiwan fir cones high on Xueshan.",
    image: "xueshan-forest", published: "2026-12-14", modified: "2026-12-14", reviewed: "2026-12-14"
  },
  {
    file: "taiwan-100-peaks-baiyue.html", slot: "launch",
    name: "Taiwan’s 100 Peaks", topic: "Mountain history", chineseName: "台灣百岳",
    title: "Taiwan’s 100 Peaks (Baiyue) and How Climbers Chose Them",
    h1: "How did Taiwan choose its 100 Peaks?",
    lead: "Taiwan’s Baiyue are 100 mountains chosen by climbers in the early 1970s. They weighed names on maps, survey markers and the difficulty of each climb alongside elevation. One peak, Lushan, stands just 2,981 metres high.",
    description: "From a 1972 gathering on Yangtou to a summit below 3,000 metres, discover how Taiwan’s Baiyue were chosen and why height alone can’t explain the list.",
    image: "yangtou-crest", published: "2026-12-14", modified: "2026-12-14", reviewed: "2026-12-14"
  }
].sort((a, b) => b.published.localeCompare(a.published) || editionDate(b).localeCompare(editionDate(a)));

export const latestArticles = articles.slice(0, 3);
export const homeModified = ["2026-12-14", ...latestArticles.map(a => a.modified)].sort().at(-1);
export const archiveModified = articles.map(article => article.modified).sort().at(-1);

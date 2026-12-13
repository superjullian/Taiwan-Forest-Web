// Long-form articles have their own archive. Only route guides belong in the trail finder.
export const articleSources = {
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

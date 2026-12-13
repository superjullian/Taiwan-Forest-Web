// Review dates belong to the facts below, independently of a page edit or deployment.
export const humanDate = (iso, locale = "en-US") =>
  new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "Asia/Taipei" }).format(new Date(iso));

export const permitMatrixReviewed = "2026-12-13";

export const paiyun = {
  reviewed: "2026-12-13",
  fee: "NT$480 per person per night",
  advance: "The advance application for international visitors covers the two-day Yushan Main Peak route. Apply from four months to 35 days before entry. Paiyun Lodge reserves 24 places per night, Sunday through Thursday, excluding Taiwan public holidays."
};

export const access = {
  zhuilu: {
    reviewed: "2026-12-13",
    summary: "Taroko National Park lists Zhuilu Old Road as closed. Wait for the park to confirm reopening before planning a visit.",
    refs: ["zhuilu", "taroko", "gorgeAccess"]
  },
  beidawu: {
    reviewed: "2026-12-13",
    summary: "Road access from Dawu Mountain Gate to the new Beidawu trailhead is closed to cars. January 7, 2027 is an estimate. Check Taiwu Township’s decision before traveling.",
    refs: ["beidawuGuide", "beidawuRoad"]
  },
  junda: {
    reviewed: "2026-12-13",
    summary: "Allow for construction controls on Junda Forest Road at km 8–12 and 19–34. Confirm both directions with the Nantou Branch.",
    refs: ["jundaRoad", "jundaWorks"]
  }
};

export function notice(key) {
  const entry = access[key];
  return `${entry.summary} Checked ${humanDate(entry.reviewed)}.`;
}

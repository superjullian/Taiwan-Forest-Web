// All route names, notes and agency links are rendered in the static directory.
const tools = document.querySelector("[data-route-tools]");
if (tools) {
  const search = tools.querySelector("#route-search");
  const area = tools.querySelector("#route-area");
  const buttons = [...tools.querySelectorAll("[data-filter]")];
  const status = tools.querySelector("[data-count]");
  const reset = tools.querySelector("[data-reset]");
  const empty = document.querySelector("[data-empty]");
  const types = buttons.map(button => button.dataset.filter);
  let type = "all";

  function normalize(text) {
    return text.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
      .replaceAll("臺", "台").replace(/['’\-]/g, "").trim();
  }

  const routes = [...document.querySelectorAll("#route-results [data-route]")].map(row => ({
    row, types: row.dataset.route.split(" "), area: row.dataset.area,
    text: normalize(row.querySelector("h3").textContent + " " +
      row.querySelector(".trailhead").textContent + " " + row.dataset.aliases)
  }));

  function showResults() {
    const words = normalize(search.value).split(/\s+/).filter(Boolean);
    let count = 0;
    for (const route of routes) {
      const visible = (!area.value || area.value === route.area) &&
        (type === "all" || route.types.includes(type)) && words.every(word => route.text.includes(word));
      route.row.hidden = !visible;
      if (visible) count++;
    }
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.filter === type));
    status.textContent = `${count} ${count === 1 ? "route" : "routes"}`;
    empty.hidden = count !== 0;
    reset.hidden = !search.value && !area.value && type === "all";
  }

  function update() {
    showResults();
    const url = new URL(location.href);
    for (const [key, value] of [["q", search.value.trim()], ["area", area.value], ["type", type === "all" ? "" : type]]) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== location.href) history.replaceState(history.state, "", url);
  }

  function restore() {
    const params = new URLSearchParams(location.search);
    search.value = params.get("q") ?? "";
    area.value = params.get("area") ?? "";
    if (area.selectedIndex === -1) area.value = "";
    type = types.includes(params.get("type")) ? params.get("type") : "all";
    showResults();
  }

  search.addEventListener("input", update);
  area.addEventListener("change", update);
  for (const button of buttons) button.addEventListener("click", () => {
    type = button.dataset.filter;
    update();
  });
  reset.addEventListener("click", () => {
    search.value = "";
    area.value = "";
    type = "all";
    update();
    search.focus();
  });
  restore();
  tools.hidden = false;
  window.addEventListener("pageshow", restore);
  window.addEventListener("popstate", restore);
}

// Opening a linked FAQ answer also works when the fragment changes on this page.
function openLinkedAnswer() {
  const answer = document.getElementById(location.hash.slice(1));
  if (answer instanceof HTMLDetailsElement) answer.open = true;
}
openLinkedAnswer();
window.addEventListener("hashchange", openLinkedAnswer);

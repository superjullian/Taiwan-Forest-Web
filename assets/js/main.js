// The directory and all guide links are static. Enhance them only when available.
const one = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
let toastTimer;
function announce(message) {
  const toast = one(".toast");
  clearTimeout(toastTimer);
  toast.textContent = message;
  toastTimer = setTimeout(() => { toast.textContent = ""; }, 3400);
}

function navigation() {
  const bar = one(".bar");
  const toggle = one(".menu-toggle");
  const small = matchMedia("(max-width: 800px)");
  const menu = one("#primary-nav");
  function setOpen(open) {
    bar.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  bar.classList.add("enhanced");
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    const show = !bar.classList.contains("open");
    setOpen(show);
    if (show) one("a", menu).focus({preventScroll: true});
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && bar.classList.contains("open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  function dismiss(event) {
    if (!bar.contains(event.target)) setOpen(false);
  }
  document.addEventListener("click", dismiss);
  bar.addEventListener("focusout", event => {
    if (event.relatedTarget && !bar.contains(event.relatedTarget)) setOpen(false);
  });
  small.addEventListener("change", () => setOpen(false));
}

function normalize(text) {
  return text.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
    .replaceAll("臺", "台").replace(/[^\p{L}\p{N}]/gu, "");
}
function terms(text) {
  return text.split(/\s+/).map(normalize).filter(Boolean);
}

function finder(form) {
  const input = one("#home-query");
  const panel = one(".suggestion-panel");
  const list = one("#suggestions");
  const more = one(".more-results");
  const routes = JSON.parse(one("#search-data").textContent).map(route => ({
    ...route, text: normalize([route.name, route.chinese, route.start, route.aliases].join(" "))
  }));
  let matches = [];
  let active = -1;
  function close() {
    panel.hidden = true;
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
    active = -1;
  }
  function show() {
    close();
    const words = terms(input.value);
    if (!words.length) return;
    const results = routes.filter(route => words.every(word => route.text.includes(word)));
    matches = results.slice(0, 4);
    more.hidden = results.length <= matches.length;
    more.textContent = "See all " + results.length + " matching routes →";
    list.replaceChildren();
    matches.forEach((route, i) => {
      const option = document.createElement("li");
      option.id = "match-" + i;
      option.setAttribute("role", "option");
      option.setAttribute("aria-selected", "false");
      const chinese = document.createElement("span");
      chinese.lang = "zh-Hant";
      chinese.textContent = route.chinese;
      option.append(route.name + " ", chinese);
      option.addEventListener("mousedown", event => event.preventDefault());
      option.addEventListener("click", () => location.assign(route.url));
      list.append(option);
    });
    one("p", panel).hidden = matches.length > 0;
    panel.hidden = false;
    input.setAttribute("aria-expanded", "true");
  }
  input.addEventListener("input", show);
  input.addEventListener("focus", show);
  input.addEventListener("click", show);
  input.addEventListener("keydown", event => {
    if (event.isComposing) return;
    if (event.key === "Escape" && !panel.hidden) {
      event.preventDefault();
      close();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (panel.hidden) show();
      if (panel.hidden || !matches.length) return;
      event.preventDefault();
      const last = matches.length - 1;
      if (event.key === "ArrowDown") active = active === last ? 0 : active + 1;
      else active = active <= 0 ? last : active - 1;
      [...list.children].forEach((item, i) => item.setAttribute("aria-selected", String(i === active)));
      input.setAttribute("aria-activedescendant", list.children[active].id);
      list.children[active].scrollIntoView({block: "nearest"});
    } else if (event.key === "Enter" && active >= 0) {
      event.preventDefault();
      location.assign(matches[active].url);
    } else if (event.key === "Tab" && more.hidden) close();
  });
  form.addEventListener("focusout", event => {
    if (event.relatedTarget && !form.contains(event.relatedTarget)) close();
  });
  form.addEventListener("keydown", event => {
    if (event.key === "Escape" && event.target !== input) {
      input.focus();
      close();
    }
  });
  document.addEventListener("click", event => { if (!form.contains(event.target)) close(); });
  // Initial pageshow can arrive after someone has started typing on a slow connection.
  window.addEventListener("pageshow", event => {
    if (event.persisted) close();
  });
  form.hidden = false;
}

// Load alternate illustrations on demand. Keep the current image if a request fails.
function landscapes(controls) {
  const scenes = all(".landscapes picture");
  const labels = all(".scene-info");
  let current = 0;
  let loading = false;
  all("button", controls).forEach((button, i) => {
    button.addEventListener("click", async () => {
      if (loading) return;
      const next = (current + (i ? 1 : -1) + scenes.length) % scenes.length;
      const img = one("img", scenes[next]);
      loading = true;
      controls.setAttribute("aria-busy", "true");
      img.loading = "eager";
      try {
        await img.decode();
        scenes[current].hidden = labels[current].hidden = true;
        scenes[next].hidden = labels[next].hidden = false;
        current = next;
      } catch {
        announce("This illustration couldn’t load. Try again later.");
      } finally {
        loading = false;
        controls.removeAttribute("aria-busy");
      }
    });
  });
  controls.hidden = false;
}

const savedKey = "above3000.routes.v1";
const saveButtons = all("[data-save]");
const savedLink = one(".saved-link");
let saved;
function readSaved() {
  try {
    const keys = JSON.parse(localStorage.getItem(savedKey) || "[]");
    return new Set(Array.isArray(keys) ? keys.filter(key => typeof key === "string") : []);
  } catch {
    return new Set();
  }
}

function showSaved() {
  saved = readSaved();
  const count = one("[data-saved-count]");
  count.textContent = saved.size;
  count.hidden = !saved.size;
  savedLink.hidden = false;
  for (const button of saveButtons) {
    const selected = saved.has(button.dataset.save);
    button.setAttribute("aria-pressed", String(selected));
    const label = one("span", button);
    if (label) label.textContent = selected ? "Saved" : "Save";
    button.title = selected ? "Remove from saved routes" : "Save in this browser";
    button.hidden = false;
  }
}
showSaved();
for (const button of saveButtons) {
  button.addEventListener("click", () => {
    const keys = readSaved();
    const key = button.dataset.save;
    const remove = keys.has(key);
    if (remove) keys.delete(key);
    else keys.add(key);
    try {
      localStorage.setItem(savedKey, JSON.stringify([...keys]));
    } catch {
      announce("Couldn’t update saved routes. Allow site storage in this browser and try again.");
      return;
    }
    showSaved();
    announce(remove ? "Removed from saved routes." : "Route saved in this browser.");
    refreshRoutes();
    if (button.closest("[hidden]")) {
      // Stay close to the removed item in a filtered list.
      const index = saveButtons.indexOf(button);
      const neighbour = saveButtons.slice(index + 1).find(b => !b.closest("[hidden]")) ||
        saveButtons.slice(0, index).reverse().find(b => !b.closest("[hidden]"));
      (neighbour || one("[data-browse-all]")).focus();
    }
  });
}

// The public directory describes the complete list. Never serialize a search
// term or someone's saved subset into structured data.
function directoryMetadata() {
  const script = one('script[type="application/ld+json"]');
  const skip = () => {};
  if (!script) return skip;
  const full = script.textContent;
  let data;
  try {
    data = JSON.parse(full);
  } catch {
    return skip;
  }
  if (!Array.isArray(data?.["@graph"])) return skip;
  data["@graph"] = data["@graph"].filter(node => node["@type"] !== "ItemList");
  const page = data["@graph"].find(node => node["@type"] === "CollectionPage");
  if (page) delete page.mainEntity;
  const limited = JSON.stringify(data).replaceAll("<", "\\u003c");
  return filtered => {
    const value = filtered ? limited : full;
    if (script.textContent !== value) script.textContent = value;
  };
}

function directory(tools) {
  const updateMetadata = directoryMetadata();
  const search = one("#route-search");
  const area = one("#route-area");
  const buttons = all("[data-filter]", tools);
  const savedOnly = one("[data-saved-only]");
  const status = one("[data-count]");
  const reset = one("[data-reset]");
  const empty = one("[data-empty]");
  const routes = all("#route-results [data-route]").map(row => ({
    row, types: row.dataset.route.split(" "), area: row.dataset.area,
    text: normalize(one("h3", row).textContent + one(".trailhead", row).textContent.replace("Approach ", "") + row.dataset.aliases)
  }));
  let type = "all";
  let bookmarks = false;

  function showResults() {
    const words = terms(search.value);
    let count = 0;
    for (const route of routes) {
      const visible = (!bookmarks || saved.has(route.row.dataset.key)) &&
        (!area.value || area.value === route.area) &&
        (type === "all" || route.types.includes(type)) && words.every(word => route.text.includes(word));
      route.row.hidden = !visible;
      if (visible) count++;
    }
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.filter === type));
    savedOnly.setAttribute("aria-pressed", String(bookmarks));
    status.textContent = `${count} ${count === 1 ? "route" : "routes"}`;
    empty.hidden = count !== 0;
    if (!count) {
      const noneSaved = bookmarks && !saved.size;
      one("h3", empty).textContent = noneSaved ? "No saved routes yet" : "No matching routes";
      one("p", empty).textContent = noneSaved
        ? "Use the bookmark on any route to keep it here in this browser."
        : "Try another mountain or trailhead, or clear your filters.";
    }
    reset.hidden = !search.value && !area.value && type === "all" && !bookmarks;
    updateMetadata(!reset.hidden);
  }

  function update() {
    showResults();
    const url = new URL(location.href);
    for (const [key, value] of [["q", search.value.trim()], ["area", area.value],
      ["type", type === "all" ? "" : type], ["saved", bookmarks ? "1" : ""]]) {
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
    type = buttons.some(b => b.dataset.filter === params.get("type")) ? params.get("type") : "all";
    bookmarks = params.get("saved") === "1";
    showResults();
  }
  function resetResults() {
    search.value = "";
    area.value = "";
    type = "all";
    bookmarks = false;
    update();
    search.focus();
  }
  search.addEventListener("input", update);
  area.addEventListener("change", update);
  for (const button of buttons) button.addEventListener("click", () => {
    type = button.dataset.filter;
    update();
  });
  savedOnly.addEventListener("click", () => { bookmarks = !bookmarks; update(); });
  reset.addEventListener("click", resetResults);
  one("[data-browse-all]").addEventListener("click", resetResults);
  tools.hidden = false;
  restore();
  window.addEventListener("popstate", restore);
  window.addEventListener("pageshow", restore);
  return showResults;
}

navigation();
if (one(".finder")) finder(one(".finder"));
if (one(".scene-switch")) landscapes(one(".scene-switch"));
const refreshRoutes = one("[data-route-tools]") ? directory(one("[data-route-tools]")) : () => {};
function sync() {
  showSaved();
  refreshRoutes();
}
window.addEventListener("storage", sync);
window.addEventListener("pageshow", sync);

function openLinkedAnswer() {
  const answer = document.getElementById(location.hash.slice(1));
  if (answer instanceof HTMLDetailsElement) answer.open = true;
}
openLinkedAnswer();
window.addEventListener("hashchange", openLinkedAnswer);

const chapters = all(".on-this-page a").map(link => ({link, section: document.getElementById(link.hash.slice(1))}));
if (chapters.length) {
  function trackChapter() {
    const active = chapters.filter(({section}) => section && section.getBoundingClientRect().top < innerHeight * 0.28).pop();
    for (const entry of chapters) {
      if (entry === active) entry.link.setAttribute("aria-current", "location");
      else entry.link.removeAttribute("aria-current");
    }
  }
  trackChapter();
  window.addEventListener("scroll", trackChapter, {passive: true});
  window.addEventListener("resize", trackChapter);
}

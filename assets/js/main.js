// The full route table is visible with JavaScript disabled.
const filters = document.querySelector("[data-filters]");
if (filters) {
  const rows = [...document.querySelectorAll("[data-route]")];
  const buttons = [...filters.querySelectorAll("button[data-filter]")];
  const status = filters.querySelector("[data-count]");
  function showRoutes(value) {
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.filter === value)));
    let count = 0;
    for (const row of rows) {
      row.hidden = value !== "all" && !row.dataset.route.split(" ").includes(value);
      if (!row.hidden) count++;
    }
    status.textContent = `${count} ${count === 1 ? "route" : "routes"}`;
  }
  for (const button of buttons) button.addEventListener("click", () => showRoutes(button.dataset.filter));
  showRoutes("all");
  filters.hidden = false;
}

// Opening a linked FAQ answer also works when the fragment changes on this page.
function openLinkedAnswer() {
  const answer = document.getElementById(location.hash.slice(1));
  if (answer instanceof HTMLDetailsElement) answer.open = true;
}
openLinkedAnswer();
window.addEventListener("hashchange", openLinkedAnswer);

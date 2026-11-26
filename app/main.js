// Router and interaction wiring. State lives here; views.js renders it.
import { VIEWS } from "./views.js";
const state = {
  year: 2024,
  popTab: "age",
  tradeMetric: "total",
  regionSort: "gdp",
  regionDir: -1,
  regionFilter: "",
};
function route() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  return hash.split("?")[0];
}
function render() {
  const r = route();
  const view = VIEWS[r] || VIEWS[""];
  document.getElementById("view").innerHTML = view(state);
  document.querySelectorAll(".main-nav a").forEach((a) => {
    a.classList.toggle("active", a.dataset.route === r);
  });
  window.__shotReady = true;
}
document.getElementById("view").addEventListener("click", (e) => {
  const yearBtn = e.target.closest("[data-year]");
  if (yearBtn) {
    state.year = Number(yearBtn.dataset.year);
    render();
    return;
  }
  const tabBtn = e.target.closest("[data-poptab]");
  if (tabBtn) {
    state.popTab = tabBtn.dataset.poptab;
    render();
    return;
  }
  const tradeBtn = e.target.closest("[data-trademetric]");
  if (tradeBtn) {
    state.tradeMetric = tradeBtn.dataset.trademetric;
    render();
    return;
  }
  const sortTh = e.target.closest("th.sortable");
  if (sortTh) {
    const key = sortTh.dataset.sort;
    if (state.regionSort === key) {
      state.regionDir = -state.regionDir;
    } else {
      state.regionSort = key;
      state.regionDir = key === "name" ? 1 : -1;
    }
    render();
  }
});
document.getElementById("view").addEventListener("input", (e) => {
  if (e.target.id === "region-search") {
    state.regionFilter = e.target.value;
    const view = VIEWS.regions(state);
    const tmp = document.createElement("div");
    tmp.innerHTML = view;
    const newTable = tmp.querySelector("#region-table");
    const newCount = tmp.querySelector("#region-count");
    document.getElementById("region-table").replaceWith(newTable);
    document.getElementById("region-count").replaceWith(newCount);
    const box = document.getElementById("region-search");
    box.focus();
    box.setSelectionRange(box.value.length, box.value.length);
  }
});
window.addEventListener("hashchange", render);
const params = new URLSearchParams(window.location.search);
const startView = params.get("view");
if (startView && VIEWS[startView] && !window.location.hash) {
  window.location.hash = `#/${startView}`;
}
render();


// Deal Beacon — the deal finder itself. Hash routes:
//
//   #/              the deal list, with search and filters
//   #/deal/<id>     one deal, with its verdict and evidence
//
// Search, category, store, discount, verdict and sort all live in the
// toolbar and re-render the list on every change. window.__shotReady is
// false while a page renders and true once it is on screen, so a screenshot
// script knows when to capture.

import { CATEGORIES, CHECKED_AT, STORES, deals } from "./deals.js";
import { DEFAULT_FILTERS, applyFilters, counts } from "./filters.js";
import { dealList, dealPage, footerHtml, missingPage } from "./render.js";

const app = document.getElementById("app");
const footer = document.getElementById("method");
const filters = { ...DEFAULT_FILTERS };

// A filtered list is shareable: #/?category=Audio&discount=40 sets the
// toolbar to that state on load (and on hash change). A plain #/ resets
// every filter, so a link to the front page always shows all deals.
function readFilterParams() {
  Object.assign(filters, DEFAULT_FILTERS);
  const hash = location.hash.replace(/^#\/?/, "");
  const qIndex = hash.indexOf("?");
  if (qIndex === -1) return;
  const params = new URLSearchParams(hash.slice(qIndex + 1));
  for (const key of ["query", "category", "store", "discount", "verdict", "sort"]) {
    const value = params.get(key);
    if (value !== null) filters[key] = value;
  }
}

function option(value, label, current) {
  return `<option value="${value}"${value === current ? " selected" : ""}>${label}</option>`;
}

function toolbar() {
  return `<div class="toolbar" role="search">
  <label class="search-label">Search deals
    <input id="q" type="search" placeholder="Try “airpods”, “TV” or “LEGO”" value="${filters.query.replace(/"/g, "&quot;")}">
  </label>
  <label>Category
    <select id="category">
      ${option("all", "All categories", filters.category)}
      ${CATEGORIES.map((c) => option(c, c, filters.category)).join("")}
    </select>
  </label>
  <label>Store
    <select id="store">
      ${option("all", "All stores", filters.store)}
      ${STORES.map((s) => option(s, s, filters.store)).join("")}
    </select>
  </label>
  <label>Min. discount
    <select id="discount">
      ${option("any", "Any discount", filters.discount)}
      ${option("30", "30% off or more", filters.discount)}
      ${option("40", "40% off or more", filters.discount)}
      ${option("50", "50% off or more", filters.discount)}
    </select>
  </label>
  <label>Verdict
    <select id="verdict">
      ${option("all", "Any verdict", filters.verdict)}
      ${option("new-low", "New lows only", filters.verdict)}
      ${option("strong", "Strong deals", filters.verdict)}
      ${option("routine", "Routine sales", filters.verdict)}
    </select>
  </label>
  <label>Sort by
    <select id="sort">
      ${option("discount", "Biggest % off", filters.sort)}
      ${option("saving", "Biggest $ saving", filters.sort)}
      ${option("new-low", "New lows first", filters.sort)}
      ${option("price-low", "Lowest price", filters.sort)}
      ${option("price-high", "Highest price", filters.sort)}
    </select>
  </label>
</div>`;
}

function statsLine() {
  const c = counts(deals);
  return `<p class="stats"><strong>${c.total} verified deals</strong> · ${c.newLow} new lows · ${c.strong} strong deals · ${c.routine} routine sales · biggest saving $${c.biggestSaving.toLocaleString("en-US")}</p>`;
}

function renderList() {
  const shown = applyFilters(deals, filters);
  document.title = "Deal Beacon — Black Friday 2026 deal finder";
  app.innerHTML = `<h1>Black Friday deals worth your money</h1>
<p class="lede">37 deals, each read at its store or in a deals source that names the store, on 28 November 2026 — with an honest verdict on whether each one is really a deal.</p>
${statsLine()}
${toolbar()}
${dealList(shown, deals.length)}`;
  wireToolbar();
}

function wireToolbar() {
  const q = document.getElementById("q");
  const category = document.getElementById("category");
  const store = document.getElementById("store");
  const discount = document.getElementById("discount");
  const verdict = document.getElementById("verdict");
  const sort = document.getElementById("sort");
  const rerender = () => {
    filters.query = q.value;
    filters.category = category.value;
    filters.store = store.value;
    filters.discount = discount.value;
    filters.verdict = verdict.value;
    filters.sort = sort.value;
    // Write the filters back into the address bar, so the filtered view
    // itself is shareable: copy the URL and the same list comes back.
    // Only non-default values are kept, so a plain #/ stays plain.
    // replaceState (not a hash assignment) so this does not fire
    // hashchange and re-render the page a second time.
    const params = new URLSearchParams();
    for (const key of ["query", "category", "store", "discount", "verdict", "sort"]) {
      if (filters[key] !== DEFAULT_FILTERS[key]) params.set(key, filters[key]);
    }
    const qs = params.toString();
    history.replaceState(null, "", qs ? `#/?${qs}` : "#/");
    const shown = applyFilters(deals, filters);
    const holder = document.createElement("div");
    holder.innerHTML = dealList(shown, deals.length);
    // Replace everything after the toolbar with the fresh list.
    const toolbarEl = app.querySelector(".toolbar");
    let next = toolbarEl.nextSibling;
    while (next) {
      const n = next.nextSibling;
      next.remove();
      next = n;
    }
    app.append(...holder.childNodes);
  };
  q.addEventListener("input", rerender);
  for (const el of [category, store, discount, verdict, sort]) {
    el.addEventListener("change", rerender);
  }
  q.focus();
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Deal Beacon`;
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    readFilterParams();
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

footer.innerHTML = footerHtml(CHECKED_AT);
window.addEventListener("hashchange", render);
render();

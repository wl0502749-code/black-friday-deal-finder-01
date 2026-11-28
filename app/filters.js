// Filtering and sorting for the deal finder. Pure functions over the deal
// list, so the list view and the result count always agree.

import { percentOff, saved } from "./deals.js";

export const DEFAULT_FILTERS = {
  query: "",
  category: "all",
  store: "all",
  discount: "any",
  verdict: "all",
  sort: "discount",
};

export function applyFilters(deals, f) {
  const q = f.query.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (f.category !== "all" && d.category !== f.category) return false;
    if (f.store !== "all" && d.store !== f.store) return false;
    if (f.verdict !== "all" && d.verdict !== f.verdict) return false;
    if (f.discount !== "any" && percentOff(d) < Number(f.discount)) return false;
    return true;
  });
  return sortDeals(out, f.sort);
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  if (sort === "discount") list.sort((a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a));
  else if (sort === "saving") list.sort((a, b) => saved(b) - saved(a));
  else if (sort === "price-low") list.sort((a, b) => a.price - b.price);
  else if (sort === "price-high") list.sort((a, b) => b.price - a.price);
  else if (sort === "new-low") {
    const rank = { "new-low": 0, strong: 1, routine: 2 };
    list.sort((a, b) => rank[a.verdict] - rank[b.verdict] || percentOff(b) - percentOff(a));
  }
  return list;
}

export function counts(deals) {
  return {
    total: deals.length,
    newLow: deals.filter((d) => d.verdict === "new-low").length,
    strong: deals.filter((d) => d.verdict === "strong").length,
    routine: deals.filter((d) => d.verdict === "routine").length,
    biggestSaving: deals.reduce((m, d) => Math.max(m, saved(d)), 0),
  };
}

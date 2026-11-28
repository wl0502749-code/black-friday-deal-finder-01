// HTML for the deal list and the single-deal page. Every value that comes
// from the deal data is escaped before it reaches the page.

import { CHECKED_AT, VERDICTS, percentOff, saved } from "./deals.js";

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const usd = (n) =>
  `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

const checkedDay = (iso) =>
  new Date(iso).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }) + " UTC";

export function verdictBadge(d) {
  const v = VERDICTS[d.verdict];
  return `<span class="verdict verdict-${d.verdict}" title="${escape(v.hint)}">${escape(v.label)}</span>`;
}

export function dealCard(d) {
  return `<article class="card">
  <div class="card-top">
    <span class="store">${escape(d.store)}</span>
    <span class="category">${escape(d.category)}</span>
  </div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="prices"><span class="price">${usd(d.price)}</span> <s class="was">${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save-line">You save ${usd(saved(d))}</p>
  <p class="verdict-line">${verdictBadge(d)}</p>
  <p class="checked">Price checked ${checkedDay(d.checked)}</p>
  <p class="store-link"><a href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a></p>
</article>`;
}

export function dealList(shown, total) {
  if (shown.length === 0) {
    // A plain #/ resets every filter (see main.js), so this link is a
    // real reset — the empty message used to tell shoppers to clear the
    // filters by hand, one control at a time.
    return `<p class="empty">No deal matches those filters. <a href="#/">Clear all filters and see all ${total} deals</a></p>`;
  }
  return `<p class="count">Showing <strong>${shown.length}</strong> of ${total} verified deals, sorted as chosen.</p>
<div class="grid">${shown.map(dealCard).join("")}</div>`;
}

export function dealPage(d) {
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top">
    <span class="store">${escape(d.store)}</span>
    <span class="category">${escape(d.category)}</span>
  </div>
  <h1>${escape(d.title)}</h1>
  <p class="prices big"><span class="price">${usd(d.price)}</span> <s class="was">${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save-line">You save ${usd(saved(d))} — ${percentOff(d)}% off the usual price.</p>
  <p class="verdict-line">${verdictBadge(d)} <span class="verdict-hint">${escape(VERDICTS[d.verdict].hint)}</span></p>
  <dl class="facts">
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off, ${usd(saved(d))} saved</dd>
    <dt>Price checked</dt><dd>${checkedDay(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <h2>Is it really a deal?</h2>
  <p>${escape(d.note)}</p>
  <p class="store-link big"><a href="${escape(d.url)}" target="_blank" rel="noopener">Find it at ${escape(d.store)} &rarr;</a></p>
  <p class="fineprint">Prices change and stock sells out. This price was read at the time above; check the store page before you buy.</p>
</article>`;
}

export function missingPage() {
  return `<h1>Deal not found</h1>
<p>There is no deal at this address.</p>
<p><a href="#/">See all deals</a></p>`;
}

export function footerHtml(checkedAt) {
  return `<h2>How these deals were checked</h2>
<p>Every price on this page was read by the maker of this finder on ${checkedDay(checkedAt)}, from a deals source that names the store and the price — 9to5Toys' Amazon Black Friday Last Call (published 2026-11-28 01:00 UTC), Hunt4Freebies' live Black Friday list (updated 2026-11-27 18:11 ET), and Slickdeals' Black Friday TV deals. No price, store or link here comes from a source that did not show it. Prices change and stock sells out, so always confirm on the store page.</p>
<p><strong>What the verdict means.</strong> NEW LOW: the source itself calls the price an all-time low, the lowest it has tracked. STRONG DEAL: at least 30% off, or $100+ saved. ROUTINE SALE: a real cut, but modest, with no record-low claim behind it.</p>
<p>Deal Beacon is an independent finder. It is not Amazon, Target, Walmart or Best Buy, and it is not affiliated with any store or deals site named here.</p>`;
}

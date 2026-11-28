// The deal grid. Every card carries the seven things a shopper needs to judge a price without
// leaving the page: product, store, sale price, usual price, discount, the verdict, and when and
// where the price was read.

import { esc, money, saving, shortCheckedAt } from './format.js';

export function dealCard(deal) {
  const rival = cheapestLine(deal);
  return `<article class="card tone-${deal.verdict.key}">
  <a class="card-open" href="#/deal/${esc(deal.id)}" aria-label="${esc(deal.name)} at ${esc(deal.storeName)}, full price check"></a>
  <div class="card-top">
    <span class="store">${esc(deal.storeName)}</span>
    <span class="pill pill-${deal.verdict.key}">${esc(deal.verdict.label)}</span>
    <span class="off">−${deal.pct}%</span>
  </div>
  <h3 class="card-name">${esc(deal.name)}</h3>
  <p class="card-prices">
    <span class="now">${money(deal.price)}</span>
    <s class="was">${money(deal.was)}</s>
    <span class="save">save ${saving(deal.price, deal.was)}</span>
  </p>
  <p class="card-check">${esc(deal.catLabel)} · price read ${esc(shortCheckedAt(deal.checked))} · ${esc(deal.source.desk)}${deal.condition ? ' · <span class="cond-tag">condition applies</span>' : ''}${rival}</p>
  <p class="card-links">
    <a class="go" href="${esc(deal.url)}" target="_blank" rel="noopener noreferrer">Open at ${esc(deal.storeName)} ↗</a>
    <a class="why" href="#/deal/${esc(deal.id)}">Price check</a>
  </p>
</article>`;
}

function cheapestLine(deal) {
  if (deal.rivals.length === 0) return '';
  if (deal.cheapest) return `<br><span class="rival win">Cheapest of ${deal.rivals.length + 1} stores we checked</span>`;
  const best = deal.rivals[0];
  return `<br><span class="rival lose">${esc(best.storeName)} has it for ${money(best.price)}</span>`;
}

export function renderGrid(deals) {
  if (deals.length === 0) return emptyGrid();
  return `<div class="grid">${deals.map(dealCard).join('')}</div>`;
}

function emptyGrid() {
  return `<div class="nothing">
  <h2>No deal matches that yet</h2>
  <p>Every price here was read at a store on 28 November 2026 — Pricefinch never pads the list to fill a page. Widen the discount, pick another aisle, or clear the filters.</p>
  <p><a class="btn" href="#/">Clear all filters</a></p>
</div>`;
}

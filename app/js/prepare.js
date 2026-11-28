// Turns the raw price rows into the records the site renders: one id per deal, the store and aisle
// spelled out, the verdict graded, the search text flattened once, and every product that more than
// one store sells linked to its rivals so a shopper can see who is actually cheapest.

import { CATEGORIES, SOURCES, STORES } from '../data/catalog.js';
import { slug } from './format.js';
import { gradeDeal, savedAmount } from './verdict.js';

export function prepareDeals(rows) {
  const deals = rows.map((row) => {
    const store = STORES[row.s] ?? { name: row.s, host: '' };
    const source = SOURCES[row.src] ?? { desk: 'unrecorded', title: '', url: '', read: '' };
    const { verdict, pct, evidence } = gradeDeal(row, store.name);
    const productKey = slug(row.n);

    return {
      id: `${productKey}-${row.s}`,
      productKey,
      name: row.n,
      store: row.s,
      storeName: store.name,
      storeHost: store.host,
      storeSale: store.sale ?? '',
      cat: row.c,
      catLabel: CATEGORIES[row.c] ?? row.c,
      price: row.p,
      was: row.w,
      pct,
      saved: savedAmount(row),
      url: row.u,
      source,
      checked: source.read,
      verdict,
      evidence,
      condition: row.cond ?? '',
      rivals: [],
      cheapest: true,
      search: `${row.n} ${store.name} ${CATEGORIES[row.c] ?? ''} ${verdict.label}`.toLowerCase(),
    };
  });

  linkRivals(deals);
  return deals;
}

// Same product name, different store: each deal learns about the others, and the lowest cash price
// in the group keeps the `cheapest` flag. Ties (Amazon and Best Buy both at $419) both keep it.
function linkRivals(deals) {
  const groups = new Map();
  for (const deal of deals) {
    const group = groups.get(deal.productKey);
    if (group) group.push(deal);
    else groups.set(deal.productKey, [deal]);
  }

  for (const group of groups.values()) {
    if (group.length < 2) continue;
    const best = Math.min(...group.map((deal) => deal.price));
    for (const deal of group) {
      deal.cheapest = deal.price === best;
      deal.rivals = group.filter((other) => other !== deal).sort((a, b) => a.price - b.price);
    }
  }
}

// The numbers in the masthead strip, counted from the data rather than written down.
export function summarise(deals) {
  const stores = new Set();
  const cats = new Set();
  const byVerdict = { low: 0, strong: 0, routine: 0, inflated: 0 };
  let latest = '';
  let deepest = 0;

  for (const deal of deals) {
    stores.add(deal.store);
    cats.add(deal.cat);
    byVerdict[deal.verdict.key] += 1;
    if (deal.checked > latest) latest = deal.checked;
    if (deal.pct > deepest) deepest = deal.pct;
  }

  return { deals: deals.length, stores: stores.size, cats: cats.size, byVerdict, latest, deepest };
}

// Filter menus, built from what the data actually holds so a menu never offers an empty result.
export function menuOptions(deals) {
  const stores = new Map();
  const cats = new Map();

  for (const deal of deals) {
    stores.set(deal.store, { value: deal.store, label: deal.storeName, count: (stores.get(deal.store)?.count ?? 0) + 1 });
    cats.set(deal.cat, { value: deal.cat, label: deal.catLabel, count: (cats.get(deal.cat)?.count ?? 0) + 1 });
  }

  const byLabel = (a, b) => a.label.localeCompare(b.label);
  return { stores: [...stores.values()].sort(byLabel), cats: [...cats.values()].sort(byLabel) };
}

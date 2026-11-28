// The one place a shopper's search box, menus and sort turn into a list of deals.
// Pure: it takes the prepared deals and the query, and returns a new array.

import { VERDICTS } from './verdict.js';

export const EMPTY_QUERY = { text: '', store: 'all', cat: 'all', minOff: 0, verdict: 'all', sort: 'best' };

export const SORTS = [
  { value: 'best', label: 'Best deals first' },
  { value: 'off', label: 'Biggest discount %' },
  { value: 'saved', label: 'Biggest cash saving' },
  { value: 'cheap', label: 'Lowest price' },
  { value: 'dear', label: 'Highest price' },
];

export const MIN_OFF_STEPS = [
  { value: 0, label: 'Any discount' },
  { value: 20, label: '20% off or more' },
  { value: 30, label: '30% off or more' },
  { value: 40, label: '40% off or more' },
  { value: 50, label: '50% off or more' },
];

const comparators = {
  best: (a, b) => b.verdict.rank - a.verdict.rank || b.pct - a.pct || a.price - b.price,
  off: (a, b) => b.pct - a.pct || b.saved - a.saved,
  saved: (a, b) => b.saved - a.saved || b.pct - a.pct,
  cheap: (a, b) => a.price - b.price || b.pct - a.pct,
  dear: (a, b) => b.price - a.price || b.pct - a.pct,
};

// 'airpods pro' matches a deal only when every word is in its text, so two words narrow the list.
export function matchesText(deal, text) {
  const words = text.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  return words.every((word) => deal.search.includes(word));
}

export function runQuery(deals, query) {
  const found = deals.filter(
    (deal) =>
      (query.store === 'all' || deal.store === query.store) &&
      (query.cat === 'all' || deal.cat === query.cat) &&
      (query.verdict === 'all' || deal.verdict.key === query.verdict) &&
      deal.pct >= query.minOff &&
      matchesText(deal, query.text),
  );

  return found.sort(comparators[query.sort] ?? comparators.best);
}

export function isFiltered(query) {
  return (
    query.text.trim() !== '' ||
    query.store !== 'all' ||
    query.cat !== 'all' ||
    query.verdict !== 'all' ||
    query.minOff > 0
  );
}

// A line a shopper can read back: "12 deals · "airpods" · Best Buy · 40% off or more".
export function describeQuery(query, stores, cats) {
  const parts = [];
  if (query.text.trim()) parts.push(`“${query.text.trim()}”`);
  if (query.cat !== 'all') parts.push(cats.find((c) => c.value === query.cat)?.label ?? query.cat);
  if (query.store !== 'all') parts.push(stores.find((s) => s.value === query.store)?.label ?? query.store);
  if (query.minOff > 0) parts.push(`${query.minOff}% off or more`);
  if (query.verdict !== 'all') parts.push(`graded ${VERDICTS[query.verdict]?.label ?? query.verdict}`);
  return parts;
}

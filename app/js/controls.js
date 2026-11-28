// The search-and-filter bar, and the line under it that says what the shopper is looking at.
// Markup only: app.js owns the state and listens for events.

import { esc, money, plural } from './format.js';
import { MIN_OFF_STEPS, SORTS, describeQuery, isFiltered } from './query.js';
import { VERDICTS } from './verdict.js';

function options(list, selected) {
  return list
    .map((item) => `<option value="${esc(item.value)}"${String(item.value) === String(selected) ? ' selected' : ''}>${esc(item.label)}</option>`)
    .join('');
}

export function renderControls(query, menus, summary) {
  const storeOptions = [{ value: 'all', label: `All ${menus.stores.length} stores` }, ...menus.stores.map((s) => ({ value: s.value, label: `${s.label} (${s.count})` }))];
  const catOptions = [{ value: 'all', label: `All ${menus.cats.length} aisles` }, ...menus.cats.map((c) => ({ value: c.value, label: `${c.label} (${c.count})` }))];

  return `<form class="controls" id="controls" role="search" autocomplete="off">
  <div class="search-row">
    <label class="field search-field">
      <span class="label">Search ${summary.deals} checked deals</span>
      <input type="search" id="q" name="q" value="${esc(query.text)}" placeholder="airpods, dyson, lego, kindle…" spellcheck="false">
    </label>
    <label class="field">
      <span class="label">Aisle</span>
      <select id="cat" name="cat">${options(catOptions, query.cat)}</select>
    </label>
    <label class="field">
      <span class="label">Store</span>
      <select id="store" name="store">${options(storeOptions, query.store)}</select>
    </label>
    <label class="field">
      <span class="label">Discount</span>
      <select id="minOff" name="minOff">${options(MIN_OFF_STEPS, query.minOff)}</select>
    </label>
    <label class="field">
      <span class="label">Sort by</span>
      <select id="sort" name="sort">${options(SORTS, query.sort)}</select>
    </label>
  </div>
  <div class="chip-row" id="verdictChips">
    <span class="chip-label">Honesty grade</span>
    ${chip('all', 'Everything', summary.deals, query.verdict)}
    ${Object.values(VERDICTS)
      .sort((a, b) => b.rank - a.rank)
      .map((v) => chip(v.key, v.label, summary.byVerdict[v.key], query.verdict))
      .join('')}
    <button type="button" class="reset" id="reset"${isFiltered(query) ? '' : ' hidden'}>Clear filters</button>
  </div>
</form>`;
}

function chip(value, label, count, selected) {
  const on = value === selected ? ' aria-pressed="true"' : ' aria-pressed="false"';
  return `<button type="button" class="chip chip-${esc(value)}" data-verdict="${esc(value)}"${on}>${esc(label)} <span class="chip-n">${count}</span></button>`;
}

// "28 deals · "dyson" · Target — sorted by biggest discount"
export function renderResultLine(found, query, menus, total) {
  const bits = describeQuery(query, menus.stores, menus.cats);
  const sortLabel = SORTS.find((s) => s.value === query.sort)?.label ?? '';
  const trail = bits.length ? ` matching ${bits.map((b) => `<b>${esc(b)}</b>`).join(' · ')}` : ' — the whole checked list';
  const cheapest = found.length ? ` Cheapest here: ${money(Math.min(...found.map((d) => d.price)))}.` : '';

  return `<p class="result-line" id="resultLine" role="status">
    <strong>${plural(found.length, 'deal', 'deals')}</strong>${trail}, sorted by ${esc(sortLabel.toLowerCase())}.
    <span class="muted">${found.length === total ? '' : `${total} checked in all.`}${cheapest}</span>
  </p>`;
}

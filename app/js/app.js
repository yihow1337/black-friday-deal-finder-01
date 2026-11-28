// Pricefinch boot, state and routing.
//
// The price data is fetched with a literal import() after the shell paints, so the first load stays
// to the shell: index.html, one stylesheet and these small modules. Everything else is derived.
//
// Routes (hash only — this site is plain files and makes no network request):
//   #/                      the grid, with the query in the hash so a filtered view can be shared
//   #/?q=dyson&cat=vacuums  the same grid, filtered
//   #/deal/<id>             one deal's price check

import { renderGrid } from './cards.js';
import { renderControls, renderResultLine } from './controls.js';
import { renderDetail, renderMissing } from './detail.js';
import { checkedAt, esc } from './format.js';
import { menuOptions, prepareDeals, summarise } from './prepare.js';
import { EMPTY_QUERY, isFiltered, runQuery } from './query.js';

const app = document.getElementById('app');
const statsHost = document.getElementById('stats');

const state = {
  deals: [],
  byId: new Map(),
  menus: { stores: [], cats: [] },
  summary: null,
  query: { ...EMPTY_QUERY },
};

async function boot() {
  const { DEALS } = await import('../data/deals.js');
  state.deals = prepareDeals(DEALS);
  state.byId = new Map(state.deals.map((deal) => [deal.id, deal]));
  state.menus = menuOptions(state.deals);
  state.summary = summarise(state.deals);

  statsHost.innerHTML = renderStats(state.summary);
  wire();
  window.addEventListener('hashchange', route);
  route();
}

function renderStats(summary) {
  return `<ul class="stats">
    <li><b>${summary.deals}</b> deals checked</li>
    <li><b>${summary.stores}</b> stores</li>
    <li><b>${summary.cats}</b> aisles</li>
    <li><b>${summary.byVerdict.low}</b> at a new low</li>
    <li><b>${summary.byVerdict.inflated}</b> called out as inflated</li>
    <li>deepest cut <b>−${summary.deepest}%</b></li>
    <li class="stamp">prices read ${esc(checkedAt(summary.latest))}</li>
  </ul>`;
}

// --- routing -----------------------------------------------------------------------------------

function route() {
  const hash = window.location.hash.replace(/^#/, '');
  const dealMatch = hash.match(/^\/deal\/([A-Za-z0-9._-]+)$/);

  if (dealMatch) {
    const deal = state.byId.get(dealMatch[1]);
    app.innerHTML = deal ? renderDetail(deal) : renderMissing(dealMatch[1]);
    document.title = deal ? `${deal.name} at ${deal.storeName} · Pricefinch` : 'Deal not found · Pricefinch';
    window.scrollTo(0, 0);
    return;
  }

  state.query = queryFromHash(hash);
  paintList();
  document.title = 'Pricefinch · Black Friday 2026 deals, price-checked';
}

function queryFromHash(hash) {
  const params = new URLSearchParams(hash.includes('?') ? hash.slice(hash.indexOf('?') + 1) : '');
  const minOff = Number.parseInt(params.get('off') ?? '0', 10);
  return {
    text: params.get('q') ?? '',
    store: params.get('store') ?? 'all',
    cat: params.get('cat') ?? 'all',
    verdict: params.get('grade') ?? 'all',
    minOff: Number.isFinite(minOff) ? minOff : 0,
    sort: params.get('sort') ?? 'best',
  };
}

function hashFromQuery(query) {
  const params = new URLSearchParams();
  if (query.text.trim()) params.set('q', query.text.trim());
  if (query.cat !== 'all') params.set('cat', query.cat);
  if (query.store !== 'all') params.set('store', query.store);
  if (query.verdict !== 'all') params.set('grade', query.verdict);
  if (query.minOff > 0) params.set('off', String(query.minOff));
  if (query.sort !== 'best') params.set('sort', query.sort);
  const tail = params.toString();
  return tail ? `#/?${tail}` : '#/';
}

// --- views -------------------------------------------------------------------------------------

function paintList() {
  app.innerHTML = `<section class="shop">
    <div id="controlsHost">${renderControls(state.query, state.menus, state.summary)}</div>
    <div id="results">${renderResults()}</div>
  </section>`;
}

function renderResults() {
  const found = runQuery(state.deals, state.query);
  return renderResultLine(found, state.query, state.menus, state.summary.deals) + renderGrid(found);
}

function refreshResults() {
  const results = document.getElementById('results');
  if (results) results.innerHTML = renderResults();
  const reset = document.getElementById('reset');
  if (reset) reset.hidden = !isFiltered(state.query);
  history.replaceState(null, '', hashFromQuery(state.query));
}

function refreshAll() {
  const host = document.getElementById('controlsHost');
  if (!host) {
    paintList();
  } else {
    host.innerHTML = renderControls(state.query, state.menus, state.summary);
    const results = document.getElementById('results');
    if (results) results.innerHTML = renderResults();
  }
  history.replaceState(null, '', hashFromQuery(state.query));
}

// --- events ------------------------------------------------------------------------------------

function wire() {
  app.addEventListener('input', (event) => {
    if (event.target.id !== 'q') return;
    state.query = { ...state.query, text: event.target.value };
    refreshResults();
  });

  app.addEventListener('change', (event) => {
    const field = event.target.id;
    if (field === 'cat') state.query = { ...state.query, cat: event.target.value };
    else if (field === 'store') state.query = { ...state.query, store: event.target.value };
    else if (field === 'sort') state.query = { ...state.query, sort: event.target.value };
    else if (field === 'minOff') state.query = { ...state.query, minOff: Number(event.target.value) };
    else return;
    refreshResults();
  });

  app.addEventListener('click', (event) => {
    const chip = event.target.closest('.chip');
    if (chip) {
      state.query = { ...state.query, verdict: chip.dataset.verdict };
      refreshAll();
      return;
    }
    if (event.target.closest('#reset')) {
      state.query = { ...EMPTY_QUERY };
      refreshAll();
    }
  });

  // The search box is a form field; Enter must not try to submit anywhere.
  app.addEventListener('submit', (event) => event.preventDefault());
}

boot();

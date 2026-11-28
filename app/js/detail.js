// One deal, in full: the price, the arithmetic behind the discount, the verdict with the evidence
// that produced it, the receipt (which desk published the price and when Pricefinch read it), and
// the same product at every other store we checked.

import { checkedAt, esc, money, saving } from './format.js';
import { VERDICTS } from './verdict.js';

export function renderDetail(deal) {
  return `<article class="detail tone-${deal.verdict.key}">
  <p class="crumbs"><a href="#/">← All deals</a> <span>/</span> <a href="#/?cat=${esc(deal.cat)}">${esc(deal.catLabel)}</a></p>
  <header class="detail-head">
    <p class="detail-store">${esc(deal.storeName)} · ${esc(deal.storeHost)}</p>
    <h2>${esc(deal.name)}</h2>
    <p class="detail-prices">
      <span class="now">${money(deal.price)}</span>
      <s class="was">${money(deal.was)}</s>
      <span class="off-big">−${deal.pct}%</span>
    </p>
    <p class="detail-sum">You keep ${saving(deal.price, deal.was)} against the ${money(deal.was)} ${esc(deal.storeName)} shows as the usual price.</p>
    ${deal.condition ? `<p class="condition"><b>Before you buy:</b> ${esc(deal.condition)}</p>` : ''}
    <p><a class="btn go-big" href="${esc(deal.url)}" target="_blank" rel="noopener noreferrer">Open this product at ${esc(deal.storeName)} ↗</a></p>
  </header>

  <div class="panels">
  <section class="panel verdict-panel">
    <h3><span class="pill pill-${deal.verdict.key}">${esc(deal.verdict.label)}</span> Is it really a deal?</h3>
    <p class="evidence">${esc(deal.evidence)}</p>
    <p class="gist">${esc(deal.verdict.gist)}</p>
  </section>

  ${rivalPanel(deal)}

  <section class="panel">
    <h3>The receipt</h3>
    <dl class="receipt">
      <dt>Store</dt><dd>${esc(deal.storeName)}</dd>
      <dt>Sale price</dt><dd>${money(deal.price)}</dd>
      <dt>Usual price shown</dt><dd>${money(deal.was)}</dd>
      <dt>Discount</dt><dd>${deal.pct}% (${money(deal.was)} − ${money(deal.price)} = ${saving(deal.price, deal.was)})</dd>
      <dt>Aisle</dt><dd>${esc(deal.catLabel)}</dd>
      <dt>Price read at</dt><dd>${esc(checkedAt(deal.checked))}</dd>
      ${deal.storeSale ? `<dt>Sale window</dt><dd>${esc(deal.storeSale)} <span class="muted-note">(the store's announced dates, not a price)</span></dd>` : ''}
      <dt>Read where</dt><dd>${esc(deal.source.desk)} — “${esc(deal.source.title)}”<br><a href="${esc(deal.source.url)}" target="_blank" rel="noopener noreferrer">${esc(deal.source.url)} ↗</a></dd>
    </dl>
    <p class="fineprint">Prices move during Cyber Week. Pricefinch shows the price as it stood when it was read, never a guess at today's — check the store page before you pay.</p>
  </section>

  <section class="panel">
    <h3>How this grade is worked out</h3>
    <ul class="grades">
      ${Object.values(VERDICTS)
        .sort((a, b) => b.rank - a.rank)
        .map(
          (v) =>
            `<li${v.key === deal.verdict.key ? ' class="here"' : ''}><span class="pill pill-${v.key}">${esc(v.label)}</span> ${esc(v.gist)}</li>`,
        )
        .join('')}
    </ul>
  </section>
  </div>
</article>`;
}

function rivalPanel(deal) {
  if (deal.rivals.length === 0) return '';
  const rows = [deal, ...deal.rivals]
    .sort((a, b) => a.price - b.price)
    .map(
      (row) => `<tr${row.id === deal.id ? ' class="this-one"' : ''}>
      <td>${esc(row.storeName)}${row.id === deal.id ? ' <em>(this page)</em>' : ''}</td>
      <td class="num">${money(row.price)}</td>
      <td class="num">${money(row.was)}</td>
      <td class="num">−${row.pct}%</td>
      <td><span class="pill pill-${row.verdict.key}">${esc(row.verdict.short)}</span></td>
      <td>${row.id === deal.id ? '—' : `<a href="#/deal/${esc(row.id)}">see check</a>`}</td>
    </tr>`,
    )
    .join('');

  return `<section class="panel">
    <h3>The same product at ${deal.rivals.length + 1} stores</h3>
    <table class="rivals">
      <thead><tr><th>Store</th><th class="num">Now</th><th class="num">Usual</th><th class="num">Off</th><th>Verdict</th><th></th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </section>`;
}

export function renderMissing(id) {
  return `<div class="nothing">
  <h2>No deal with that address</h2>
  <p>Pricefinch has no deal filed under <code>${esc(id)}</code>. It may have been dropped when its price could not be checked twice.</p>
  <p><a class="btn" href="#/">Back to all deals</a></p>
</div>`;
}

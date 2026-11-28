// Small pure formatters shared by the grid and the detail page. No DOM, no state.

const USD = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const USD_WHOLE = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

// $1,049 for a round price, $84.99 when the cents matter.
export function money(amount) {
  return Number.isInteger(amount) ? USD_WHOLE.format(amount) : USD.format(amount);
}

export function saving(sale, usual) {
  return money(Math.round((usual - sale) * 100) / 100);
}

// '2026-11-28T01:49Z' -> 'Sat 28 Nov, 01:49 UTC'
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function checkedAt(stamp) {
  const at = new Date(stamp);
  if (Number.isNaN(at.getTime())) return stamp;
  const day = DAYS[at.getUTCDay()];
  const date = at.getUTCDate();
  const month = MONTHS[at.getUTCMonth()];
  const hh = String(at.getUTCHours()).padStart(2, '0');
  const mm = String(at.getUTCMinutes()).padStart(2, '0');
  return `${day} ${date} ${month}, ${hh}:${mm} UTC`;
}

export function shortCheckedAt(stamp) {
  const at = new Date(stamp);
  if (Number.isNaN(at.getTime())) return stamp;
  const hh = String(at.getUTCHours()).padStart(2, '0');
  const mm = String(at.getUTCMinutes()).padStart(2, '0');
  return `${at.getUTCDate()} ${MONTHS[at.getUTCMonth()]} ${hh}:${mm} UTC`;
}

export function plural(count, one, many) {
  return `${count} ${count === 1 ? one : many}`;
}

// Every string from the data files goes through this before it reaches innerHTML.
export function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// 'Apple AirPods Pro 3' + 'amazon' -> 'apple-airpods-pro-3-amazon', the hash-route id.
export function slug(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

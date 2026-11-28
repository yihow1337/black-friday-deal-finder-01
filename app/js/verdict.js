// Is it really a deal? One place decides, from the two prices and the evidence flag the research
// carried — never from a grade typed into the data. Four verdicts, worst to best when sorting.

import { money, saving } from './format.js';

export const VERDICTS = {
  low: {
    key: 'low',
    label: 'New low',
    short: 'New low',
    rank: 3,
    gist: 'A deals desk recorded this as the lowest price it has seen. Buying now is as good as this gets.',
  },
  strong: {
    key: 'strong',
    label: 'Strong price',
    short: 'Strong',
    rank: 2,
    gist: 'A deep cut off the price the store itself shows as usual, though nobody has called it a record.',
  },
  routine: {
    key: 'routine',
    label: 'Routine sale',
    short: 'Routine',
    rank: 1,
    gist: 'A real markdown at the ordinary depth of this season — fine if you want the thing, not a reason to hurry.',
  },
  inflated: {
    key: 'inflated',
    label: 'Inflated "was"',
    short: 'Inflated',
    rank: 0,
    gist: 'The discount is doing more work than the price. Either the "was" figure is padded or the cut is tiny.',
  },
};

// The share off the usual price, rounded the way a price tag rounds it.
export function discountPct(sale, usual) {
  if (!(usual > 0) || !(sale >= 0)) return 0;
  return Math.round((1 - sale / usual) * 100);
}

const THIN_CUT = 15; // under this, a "sale" barely moves the price
const DEEP_CUT = 40; // at or over this, the cut is deeper than this season's average

// Returns the verdict and the one-line evidence a shopper can check for themselves.
export function gradeDeal(deal, storeName) {
  const pct = discountPct(deal.p, deal.w);

  if (deal.f === 'low') return { verdict: VERDICTS.low, pct, evidence: deal.e };
  if (deal.f === 'padded') return { verdict: VERDICTS.inflated, pct, evidence: deal.e };

  if (pct < THIN_CUT) {
    return {
      verdict: VERDICTS.inflated,
      pct,
      evidence: `Only ${pct}% off: ${saving(deal.p, deal.w)} below the ${money(deal.w)} ${storeName} shows as usual. That is a price change, not a Black Friday deal.`,
    };
  }

  if (pct >= DEEP_CUT) {
    return {
      verdict: VERDICTS.strong,
      pct,
      evidence: `${pct}% off — ${saving(deal.p, deal.w)} below the ${money(deal.w)} ${storeName} lists as usual, well past the ~30% average Adobe measured for this season. No desk has called it an all-time low, so it may still slip by Cyber Monday.`,
    };
  }

  return {
    verdict: VERDICTS.routine,
    pct,
    evidence: `${pct}% off the ${money(deal.w)} usual price at ${storeName} — about the depth of the average Black Friday markdown this season (~30%, per Adobe), so there is no rush premium here.`,
  };
}

// How much a shopper actually keeps, used by the "biggest saving" sort.
export function savedAmount(deal) {
  return Math.round((deal.w - deal.p) * 100) / 100;
}

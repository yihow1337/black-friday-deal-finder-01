// Lookup tables for deals.js: the stores a deal can sit at, the aisles it can sit in, and the
// deals desks Pricefinch read the prices from, each with the moment it was read (UTC).

export const STORES = {
  amazon: { name: 'Amazon', host: 'amazon.com' },
  walmart: { name: 'Walmart', host: 'walmart.com' },
  target: { name: 'Target', host: 'target.com' },
  bestbuy: { name: 'Best Buy', host: 'bestbuy.com' },
  bhphoto: { name: 'B&H Photo', host: 'bhphotovideo.com' },
  newegg: { name: 'Newegg', host: 'newegg.com' },
  dell: { name: 'Dell', host: 'dell.com' },
  ulta: { name: 'Ulta Beauty', host: 'ulta.com' },
  ugg: { name: 'Ugg', host: 'ugg.com' },
  alo: { name: 'Alo Yoga', host: 'aloyoga.com' },
  bombas: { name: 'Bombas', host: 'bombas.com' },
  baggu: { name: 'Baggu', host: 'baggu.com' },
  landsend: { name: "Lands' End", host: 'landsend.com' },
  lola: { name: 'Lola Blankets', host: 'lolablankets.com' },
};

export const CATEGORIES = {
  audio: 'Headphones & Speakers',
  watches: 'Watches & Rings',
  charging: 'Phone & Charging',
  computers: 'Computers & Phones',
  storage: 'SSDs & Memory Cards',
  tv: 'TVs & Soundbars',
  streaming: 'Streaming & E-readers',
  smarthome: 'Smart Home',
  kitchen: 'Kitchen',
  vacuums: 'Vacuums & Floor Care',
  home: 'Home & Bedding',
  beauty: 'Beauty & Health',
  fashion: 'Shoes & Clothing',
  bags: 'Bags & Luggage',
  toys: 'Toys & LEGO',
  outdoors: 'Fitness & Outdoors',
  everyday: 'Everyday Essentials',
};

// read: the moment Pricefinch read the page, UTC, Saturday 28 November 2026 — the morning after
// Black Friday and two days before Cyber Monday.
export const SOURCES = {
  S1: {
    desk: 'NBC Select',
    title: '169+ best Black Friday deals worth shopping from Amazon, Walmart, Target and more',
    url: 'https://www.nbcnews.com/select/shopping/best-black-friday-deals-11-27-2026-rcna611358',
    read: '2026-11-28T01:41Z',
  },
  S2: {
    desk: 'Engadget',
    title: "We reviewed these 10 gadgets, and they're now on sale for Black Friday",
    url: 'https://www.engadget.com/2328876/black-friday-2026-deals-on-reviewed-gadgets/',
    read: '2026-11-28T01:44Z',
  },
  S3: {
    desk: 'Engadget',
    title: 'The best Black Friday deals for $100 or less are still on sale',
    url: 'https://www.engadget.com/deals/the-best-black-friday-deals-on-tech-for-100-or-less-081912662.html',
    read: '2026-11-28T01:44Z',
  },
  S4: {
    desk: 'Engadget',
    title: '5 TVs with deep discounts before Black Friday even started',
    url: 'https://www.engadget.com/2316107/deep-discounts-tvs-before-black-friday-deals/',
    read: '2026-11-28T01:45Z',
  },
  S5: {
    desk: 'Engadget',
    title: 'Black Friday SSD deals include up to $250 off recommended internal and portable SSDs',
    url: 'https://www.engadget.com/deals/black-friday-ssd-deals-include-up-to-250-off-recommended-internal-and-portable-ssds-microsd-cards-and-more-175429476.html',
    read: '2026-11-28T01:45Z',
  },
  S6: {
    desk: 'NBC Select',
    title: 'Walmart Black Friday 2026 Deals Are Here: 19+ Best Sales Right Now',
    url: 'https://www.nbcnews.com/select/shopping/walmart-black-friday-deals-2026-rcna610982',
    read: '2026-11-28T01:47Z',
  },
  S7: {
    desk: 'NBC Select',
    title: 'Target Black Friday Deals Are Still Going: 51+ Best Sales I Would Actually Shop',
    url: 'https://www.nbcnews.com/select/shopping/target-black-friday-deals-2026-rcna611469',
    read: '2026-11-28T01:47Z',
  },
  S8: {
    desk: 'NBC Select',
    title: 'These Black Friday deals have never been lower — shop Ugg, Apple, Yeti and more',
    url: 'https://www.nbcnews.com/select/shopping/black-friday-2026-lowest-prices-ever-rcna610918',
    read: '2026-11-28T01:49Z',
  },
  S9: {
    desk: 'NBC Select',
    title: 'Black Friday Tech Deals Are Live: Save Up to 60% on Apple, Samsung, Sony and More',
    url: 'https://www.nbcnews.com/select/shopping/black-friday-tech-deals-2026-rcna610952',
    read: '2026-11-28T01:49Z',
  },
  S10: {
    desk: 'NBC Select',
    title: "61+ Deals Under $50 We're Adding to Cart for Black Friday 2026",
    url: 'https://www.nbcnews.com/select/shopping/black-friday-2026-deals-under-50-rcna611475',
    read: '2026-11-28T01:50Z',
  },
};

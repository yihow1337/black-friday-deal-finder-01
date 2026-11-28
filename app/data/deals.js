// Every price in this file was read by Pricefinch's research agent on 2026-11-28 (UTC) from the
// deals desk named in `src`, which published both the sale price and the store's usual price for a
// product page at that store. Nothing here is estimated: a listing whose two sources disagreed was
// dropped instead of averaged (RESEARCH.md keeps the drop list).
//
// Record shape:
//   n   product name, as the store lists it
//   s   store id            -> STORES in catalog.js
//   c   category id         -> CATEGORIES in catalog.js
//   p   sale price, USD
//   w   usual / list price the store showed, USD
//   u   the store's own product URL (affiliate redirects decoded, tracking tags stripped)
//   src source id           -> SOURCES in catalog.js, which carries the read time
//   cond a condition a shopper must meet to pay the sale price (a checkout discount, a code),
//        recorded only where a source or the store's own page states one
//   f   evidence flag, only where a source said so or a cross-store check proved it:
//         'low'    the source states this is the lowest price it has recorded
//         'padded' the "usual" price does not hold up (another store shows a lower one)
//   e   the evidence itself, quoted or stated, for every flagged record
//
// The discount and the verdict are never typed in here: verdict.js derives both from p and w and
// the flag, so the grade a shopper reads cannot drift from the two prices next to it.

export const DEALS = [
  // --- Headphones & speakers -------------------------------------------------------------------
  { n: 'Apple AirPods Pro 3', s: 'amazon', c: 'audio', p: 149, w: 249, u: 'https://www.amazon.com/dp/B0FQFB8FMG', src: 'S9' },
  { n: 'Apple AirPods Pro 3', s: 'bestbuy', c: 'audio', p: 149.99, w: 249.99, u: 'https://www.bestbuy.com/product/apple-airpods-pro-3-wireless-active-noise-cancelling-earbuds-with-heart-rate-sensing-feature-white/JJGCQLYK5F/sku/6376563', src: 'S9' },
  { n: 'Apple AirPods Pro 3', s: 'target', c: 'audio', p: 149.99, w: 249.99, u: 'https://www.target.com/p/ap2022-true-wireless-bluetooth-headphones/-/A-85978609', src: 'S9' },
  { n: 'Apple AirPods 4', s: 'amazon', c: 'audio', p: 69, w: 129, u: 'https://www.amazon.com/dp/B0DGHMNQ5Z', src: 'S3' },
  { n: 'Apple AirPods Max 2', s: 'amazon', c: 'audio', p: 419, w: 549, u: 'https://www.amazon.com/dp/B0GSS4SGZR', src: 'S9' },
  { n: 'Apple AirPods Max 2', s: 'bestbuy', c: 'audio', p: 419, w: 549, u: 'https://www.bestbuy.com/product/apple-airpods-max-2-usb-c-starlight/JJGCQYH9TL/sku/6550081', src: 'S9' },
  { n: 'Bose QuietComfort Headphones', s: 'amazon', c: 'audio', p: 169, w: 359, u: 'https://www.amazon.com/dp/B0CCZ1SQ8G', src: 'S8' },
  { n: 'Beats Solo 4', s: 'target', c: 'audio', p: 79.99, w: 199.99, u: 'https://www.target.com/p/beats-solo-4-bluetooth-wireless-on-ear-headphones-warm-white/-/A-93124207', src: 'S6' },
  { n: 'Beats Solo 4', s: 'amazon', c: 'audio', p: 99, w: 199.95, u: 'https://www.amazon.com/dp/B0CZPLV566', src: 'S6' },
  { n: 'Beats Solo 4', s: 'walmart', c: 'audio', p: 99.95, w: 199.95, u: 'https://www.walmart.com/ip/Beats-by-Dr-Dre-Solo4-On-Ear-Wireless-Bluetooth-Headphones-Drenched-Gray/5321127915', src: 'S6' },
  { n: 'Samsung Galaxy Buds 4 Pro', s: 'amazon', c: 'audio', p: 169.99, w: 249.99, u: 'https://www.amazon.com/dp/B0G1PJLWLZ', src: 'S8', f: 'low', e: 'NBC Select filed it under deals that "have never been lower" — the lowest price it has recorded for the Buds 4 Pro.' },
  { n: 'Samsung Galaxy Buds 3 Pro', s: 'amazon', c: 'audio', p: 99.99, w: 149.99, u: 'https://www.amazon.com/dp/B0FGYJ4GS6', src: 'S9' },
  { n: 'Samsung Galaxy Buds 3 Pro', s: 'bestbuy', c: 'audio', p: 139.99, w: 249.99, u: 'https://www.bestbuy.com/product/samsung-galaxy-buds3-pro-wireless-earbud-headphones-silver/J3ZYG2KRJL', src: 'S9', f: 'padded', e: 'Best Buy calls the usual price $249.99; the same earbuds are listed at $149.99 usual on Amazon in the same roundup, and Amazon is selling them for $40 less today.' },
  { n: 'Soundcore Liberty 4 Pro', s: 'amazon', c: 'audio', p: 89.99, w: 149.99, u: 'https://www.amazon.com/dp/B0DBHPZLCC', src: 'S9' },
  { n: 'Soundcore Liberty 4 Pro', s: 'bestbuy', c: 'audio', p: 89.99, w: 149.99, u: 'https://www.bestbuy.com/product/soundcore-by-anker-liberty-4-pro-true-wireless-noise-cancelling-headphones-glossy-black/JJ858RP7R9/sku/6606545', src: 'S9' },
  { n: 'JBL Charge 6', s: 'amazon', c: 'audio', p: 139.95, w: 199.95, u: 'https://www.amazon.com/dp/B0DN2ZCZX6', src: 'S8', f: 'low', e: 'NBC Select marks this one "lowest price ever" on its never-been-lower list.' },
  { n: 'Ultimate Ears Wonderboom 4', s: 'amazon', c: 'audio', p: 59.99, w: 79.99, u: 'https://www.amazon.com/dp/B0H1PZ6JCQ', src: 'S1' },

  // --- Watches & rings -------------------------------------------------------------------------
  { n: 'Apple Watch Series 12', s: 'amazon', c: 'watches', p: 299, w: 399, u: 'https://www.amazon.com/dp/B0HJ9ZXCSD', src: 'S2' },
  { n: 'Apple Watch SE 3', s: 'amazon', c: 'watches', p: 179, w: 249, u: 'https://www.amazon.com/dp/B0HJB1CGR3', src: 'S8', f: 'low', e: 'Listed as a lowest-price-ever deal by NBC Select; Target matches the same $179.99 today, which is the floor this watch has held all week.' },
  { n: 'Apple Watch SE 3', s: 'target', c: 'watches', p: 179.99, w: 249.99, u: 'https://www.target.com/p/apple-watch-se-3-gps-40mm-starlight-aluminum-case-with-sand-sport-band-s-m/-/A-91122503', src: 'S9' },
  { n: 'Samsung Galaxy Watch 8', s: 'amazon', c: 'watches', p: 199.99, w: 299.99, u: 'https://www.amazon.com/dp/B0F7QD4HSD', src: 'S9' },
  { n: 'Samsung Galaxy Watch 8', s: 'bestbuy', c: 'watches', p: 199.99, w: 299.99, u: 'https://www.bestbuy.com/product/samsung-galaxy-watch8-aluminum-smartwatch-40mm-bt-silver-2025/JJGRF3X43F', src: 'S9' },
  { n: 'Google Pixel Watch 5', s: 'amazon', c: 'watches', p: 330, w: 430, u: 'https://www.amazon.com/dp/B0H7WXSZ5G', src: 'S2' },
  { n: 'Fitbit Inspire 3', s: 'amazon', c: 'watches', p: 68.95, w: 99.95, u: 'https://www.amazon.com/dp/B0B5F9SZW7', src: 'S9' },
  { n: 'Oura Ring 5', s: 'amazon', c: 'watches', p: 299, w: 399, u: 'https://www.amazon.com/dp/B0GRK1N94H', src: 'S9', f: 'low', e: 'Engadget calls $299 the Oura Ring 5’s lowest price yet; Amazon and Target both sit on it, and the $100 cut runs to Nov 30.' },
  { n: 'Oura Ring 5', s: 'target', c: 'watches', p: 299, w: 399, u: 'https://www.target.com/p/oura-ring-5/-/A-1011018295', src: 'S9', f: 'low', e: 'Same $299 floor Engadget records as the ring’s lowest yet, matched at Target.' },

  // --- Phone & charging ------------------------------------------------------------------------
  { n: 'Apple AirTag (2nd gen)', s: 'amazon', c: 'charging', p: 18, w: 29, u: 'https://www.amazon.com/dp/B0GJTFXNRX', src: 'S1' },
  { n: 'Apple AirTag 4-Pack', s: 'amazon', c: 'charging', p: 63, w: 99, u: 'https://www.amazon.com/dp/B0D54JZTHY', src: 'S3' },
  { n: 'Life360 Tile Sticker (2-pack)', s: 'amazon', c: 'charging', p: 26.99, w: 44.99, u: 'https://www.amazon.com/dp/B0D636SL59', src: 'S10' },
  { n: 'Twelve South AirFly Pro 2', s: 'amazon', c: 'charging', p: 41.99, w: 59.99, u: 'https://www.amazon.com/dp/B0DWT9FM4J', src: 'S1' },
  { n: 'Twelve South AirFly SE', s: 'amazon', c: 'charging', p: 26, w: 40, u: 'https://www.amazon.com/dp/B0BQZBMXD4', src: 'S3' },
  { n: 'Belkin 2-in-1 Qi2 Charging Dock', s: 'amazon', c: 'charging', p: 59.99, w: 119.99, u: 'https://www.amazon.com/dp/B0FQS1T3SK', src: 'S9' },
  { n: 'Anker 100W USB-C Charger', s: 'amazon', c: 'charging', p: 45.99, w: 69.99, u: 'https://www.amazon.com/dp/B0FB8QB54F', src: 'S9' },
  { n: 'Anker Zolo Magnetic Wireless Charger', s: 'amazon', c: 'charging', p: 15.39, w: 27.99, u: 'https://www.amazon.com/dp/B0DRC7PPFZ', src: 'S9' },
  { n: 'Anker Nano Power Bank', s: 'amazon', c: 'charging', p: 21.99, w: 29.99, u: 'https://www.amazon.com/dp/B0C6XLMQNZ', src: 'S10' },
  { n: 'Anker Laptop Power Bank (25K)', s: 'amazon', c: 'charging', p: 88, w: 135, u: 'https://www.amazon.com/dp/B0DCBB2YTR', src: 'S3' },
  { n: 'UGREEN Uno 65W Charger', s: 'amazon', c: 'charging', p: 32.48, w: 49.99, u: 'https://www.amazon.com/dp/B0C6DX66TN', src: 'S3' },
  { n: 'Octobuddy Classic Phone Mount', s: 'amazon', c: 'charging', p: 10.49, w: 14.99, u: 'https://www.amazon.com/dp/B0C8DJ6HPT', src: 'S10' },
  { n: 'Perilogics In-Flight Phone Mount', s: 'amazon', c: 'charging', p: 9.99, w: 12.99, u: 'https://www.amazon.com/dp/B07T8KL6C6', src: 'S1' },

  // --- Computers & phones ----------------------------------------------------------------------
  { n: 'Apple MacBook Air M5 (13-inch)', s: 'amazon', c: 'computers', p: 1049, w: 1299, u: 'https://www.amazon.com/dp/B0GR1JTFP8', src: 'S2' },
  { n: 'Apple MacBook Neo (13-inch)', s: 'amazon', c: 'computers', p: 649, w: 699, u: 'https://www.amazon.com/dp/B0GR6FHGXX', src: 'S2' },
  { n: 'Google Pixel 11', s: 'amazon', c: 'computers', p: 699, w: 899, u: 'https://www.amazon.com/dp/B0H82Z7G4C', src: 'S2' },
  { n: 'Google Pixel 11 Pro', s: 'amazon', c: 'computers', p: 749, w: 1099, u: 'https://www.amazon.com/dp/B0H832JH4Z', src: 'S2' },
  { n: 'Google Pixel 11 Pro Fold', s: 'amazon', c: 'computers', p: 1649, w: 1899, u: 'https://www.amazon.com/dp/B0H6QSPYKW', src: 'S2' },
  { n: 'Samsung Galaxy Z Fold 8', s: 'amazon', c: 'computers', p: 1550, w: 1900, u: 'https://www.amazon.com/dp/B0H126B3KV', src: 'S2' },
  { n: 'Alienware 39 5K OLED Gaming Monitor', s: 'dell', c: 'computers', p: 1000, w: 1100, u: 'https://www.dell.com/en-us/shop/monitors/apd/alienware-39-5k-oled-gaming-monitor-aw3926qw/aw3926qw/', src: 'S2' },

  // --- SSDs & cards ----------------------------------------------------------------------------
  { n: 'Crucial T710 2TB PCIe 5.0 SSD', s: 'bhphoto', c: 'storage', p: 190, w: 320, u: 'https://www.bhphotovideo.com/c/product/1901049-REG/crucial_ct2000t710ssd5_2tb_t710_nvme_pcie.html', src: 'S5' },
  { n: 'Crucial T705 2TB PCIe 5.0 SSD', s: 'bhphoto', c: 'storage', p: 160, w: 199, u: 'https://www.bhphotovideo.com/c/product/1810943-REG/crucial_ct2000t705ssd3_2tb_t705_nvme_pcie.html', src: 'S5' },
  { n: 'Samsung SSD 9100 Pro 8TB', s: 'bhphoto', c: 'storage', p: 750, w: 1020, u: 'https://www.bhphotovideo.com/c/product/1878205-REG/samsung_mz_vap8t0cw_8tb_9100_pro_pcie.html', src: 'S5' },
  { n: 'SK hynix Platinum P51 1TB SSD', s: 'newegg', c: 'storage', p: 110, w: 170, u: 'https://www.newegg.com/sk-hynix-1tb-nvme/p/N82E16820329025', src: 'S5' },
  { n: 'Crucial P310 2TB (M.2 2230)', s: 'amazon', c: 'storage', p: 130, w: 241, u: 'https://www.amazon.com/dp/B0D61SDZD2', src: 'S5' },
  { n: 'Crucial X10 1TB Portable SSD', s: 'amazon', c: 'storage', p: 84.99, w: 98.2, u: 'https://www.amazon.com/dp/B0F3377JBN', src: 'S5' },
  { n: 'Samsung Pro Plus 1TB microSD (2-pack)', s: 'bestbuy', c: 'storage', p: 136, w: 240, u: 'https://www.bestbuy.com/product/samsung-pro-plus-1-tb-microsdxc-memory-card/J3ZYG2H8KR/sku/6588058', src: 'S5' },
  { n: 'Samsung P9 Express 512GB microSD', s: 'amazon', c: 'storage', p: 74.99, w: 99.99, u: 'https://www.amazon.com/dp/B0FT995SPF', src: 'S5', f: 'low', e: 'Engadget records $74.99 as a "new low" for the 512GB P9 Express.' },
  { n: 'Samsung Evo Select 512GB microSD', s: 'amazon', c: 'storage', p: 33, w: 46.99, u: 'https://www.amazon.com/dp/B0CWPPMD8W', src: 'S5' },
  { n: 'Lexar Play Pro 256GB microSD Express', s: 'amazon', c: 'storage', p: 49, w: 60, u: 'https://www.amazon.com/dp/B0DYB7ZGR3', src: 'S5' },
  { n: 'SanDisk microSD Express 256GB', s: 'amazon', c: 'storage', p: 60, w: 68.4, u: 'https://www.amazon.com/dp/B0DFQGVLYF', src: 'S5' },
  { n: 'Seagate Xbox Storage Expansion 2TB', s: 'amazon', c: 'storage', p: 200, w: 230, u: 'https://www.amazon.com/dp/B09BJYXMDW', src: 'S5' },

  // --- TVs & soundbars -------------------------------------------------------------------------
  { n: 'LG OLED evo AI C6 (42-inch)', s: 'amazon', c: 'tv', p: 890, w: 1410, u: 'https://www.amazon.com/dp/B0GRKCVS98', src: 'S4', f: 'low', e: 'Engadget: this 42-inch C6 is "cheaper than it’s ever been" at about $890, roughly $520 under MSRP.' },
  { n: 'Sony Bravia 6 (65-inch)', s: 'amazon', c: 'tv', p: 1198, w: 2000, u: 'https://www.amazon.com/dp/B0HB8PKJG4', src: 'S4', f: 'low', e: 'Engadget: "more affordable than it’s ever been" after the drop from $2,000.' },
  { n: 'Samsung S90H OLED (65-inch)', s: 'amazon', c: 'tv', p: 1398, w: 1898, u: 'https://www.amazon.com/dp/B0GPY4Y2VF', src: 'S4', f: 'low', e: 'Engadget: "the best price we’ve seen for this model so far."' },
  { n: 'Samsung Class S85H (77-inch)', s: 'amazon', c: 'tv', p: 1798, w: 2197, u: 'https://www.amazon.com/dp/B0GQ63G5XT', src: 'S4' },
  { n: 'LG QNED AI (55-inch)', s: 'amazon', c: 'tv', p: 300, w: 500, u: 'https://www.amazon.com/dp/B0GRKY3WR4', src: 'S4' },
  { n: 'Samsung 65-inch 4K Crystal UN65U8000H', s: 'target', c: 'tv', p: 299.99, w: 399.99, u: 'https://www.target.com/p/samsung-65-34-4k-crystal-series-samsungvision-ai-companion-smart-tizen-os-tv-un65u8000h/-/A-95003227', src: 'S7' },
  { n: 'Roku 32-inch Select Series Smart TV', s: 'amazon', c: 'tv', p: 99.99, w: 179.99, u: 'https://www.amazon.com/dp/B0FV42FCHD', src: 'S9' },
  { n: 'Samsung B-Series 2.0ch Soundbar', s: 'bestbuy', c: 'tv', p: 69.99, w: 139.99, u: 'https://www.bestbuy.com/product/samsung-b-series-2-0-ch-soundbar-with-built-in-woofer-hw-b400f-za-2025-black/J3ZYG2V79Y/sku/6669810', src: 'S9' },
  { n: 'Samsung B-Series 2.0ch Soundbar', s: 'target', c: 'tv', p: 69.99, w: 139.99, u: 'https://www.target.com/p/samsung-2-0ch-soundbar-with-built-in-woofer-titan-black-hw-b400f/-/A-94465171', src: 'S9' },
  { n: 'Vizio 4.1 Pro Soundbar', s: 'walmart', c: 'tv', p: 118.4, w: 148, u: 'https://www.walmart.com/ip/VIZIO-4-1-Pro-Soundbar-w-Dolby-Atmos-Wireless-Surround-Speakers-QuickFit-Compatible-NEW-2026-SV410YW-10/20104913010', src: 'S6' },

  // --- Streaming & e-readers -------------------------------------------------------------------
  { n: 'Amazon Fire TV Stick 4K Plus', s: 'amazon', c: 'streaming', p: 29.99, w: 69.99, u: 'https://www.amazon.com/dp/B0F7Z4QZTT', src: 'S9' },
  { n: 'Roku Streaming Stick Plus', s: 'amazon', c: 'streaming', p: 19, w: 39.99, u: 'https://www.amazon.com/dp/B0DXY833HV', src: 'S3' },
  { n: 'Google TV Streamer 4K', s: 'amazon', c: 'streaming', p: 75, w: 100, u: 'https://www.amazon.com/dp/B0D8WJYSF9', src: 'S3' },
  { n: 'Amazon Kindle Paperwhite 16GB', s: 'amazon', c: 'streaming', p: 129.99, w: 199.99, u: 'https://www.amazon.com/dp/B0CFPTK5JG', src: 'S9' },
  { n: 'Amazon Kindle (2024)', s: 'amazon', c: 'streaming', p: 80, w: 105, u: 'https://www.amazon.com/dp/B0CNV9F72P', src: 'S3' },
  { n: 'Kindle Scribe Colorsoft (2025)', s: 'amazon', c: 'streaming', p: 479.99, w: 679.99, u: 'https://www.amazon.com/dp/B0FC1VJJFP', src: 'S8', f: 'low', e: 'On NBC Select’s never-been-lower list: $200 off is the deepest cut recorded for the Scribe Colorsoft.' },

  // --- Smart home ------------------------------------------------------------------------------
  { n: 'Amazon Echo Spot (2024)', s: 'amazon', c: 'smarthome', p: 44.99, w: 109.99, u: 'https://www.amazon.com/dp/B0BFC7WQ6R', src: 'S9' },
  { n: 'Amazon Smart Plug', s: 'amazon', c: 'smarthome', p: 14.99, w: 24.99, u: 'https://www.amazon.com/dp/B089DR29T6', src: 'S10' },
  { n: 'Blink Outdoor 4', s: 'amazon', c: 'smarthome', p: 27.99, w: 79.99, u: 'https://www.amazon.com/dp/B0DHLSZXQD', src: 'S9' },
  { n: 'Ring Battery Doorbell 2K', s: 'amazon', c: 'smarthome', p: 77.59, w: 199.99, u: 'https://www.amazon.com/dp/B0FHJ7TKZM', src: 'S8' },
  { n: 'Ring Wired Doorbell 4K Pro', s: 'amazon', c: 'smarthome', p: 99.99, w: 166.49, u: 'https://www.amazon.com/dp/B0F151GFYR', src: 'S8' },
  { n: 'Ring Outdoor Cam', s: 'amazon', c: 'smarthome', p: 48.99, w: 99.99, u: 'https://www.amazon.com/dp/B0C5QRZ47P', src: 'S9' },
  { n: 'Eufy Security SoloCam', s: 'amazon', c: 'smarthome', p: 99.99, w: 199.99, u: 'https://www.amazon.com/dp/B0CCYP6KFM', src: 'S8' },
  { n: 'Govee Smart LED Light Bars', s: 'amazon', c: 'smarthome', p: 30, w: 50, u: 'https://www.amazon.com/dp/B096WZXKZP', src: 'S3' },
  { n: 'Govee Permanent Outdoor Lights 2', s: 'amazon', c: 'smarthome', p: 89.99, w: 139.99, u: 'https://www.amazon.com/dp/B0D14WP9TB', src: 'S8' },
  { n: 'Hatch Sleep Clock', s: 'amazon', c: 'smarthome', p: 187.49, w: 249.99, u: 'https://www.amazon.com/dp/B0GV4YDWM5', src: 'S1' },

  // --- Kitchen ---------------------------------------------------------------------------------
  { n: 'KitchenAid 4.5qt Stand Mixer', s: 'amazon', c: 'kitchen', p: 279.99, w: 399.99, u: 'https://www.amazon.com/dp/B00004SGFW', src: 'S1' },
  { n: 'KitchenAid 5qt Stand Mixer (copper bowl)', s: 'target', c: 'kitchen', p: 349.99, w: 499.99, u: 'https://www.target.com/p/kitchenaid-5qt-10-speed-stand-mixer-with-copper-bowl-french-linen-hearth-38-hand-8482-with-magnolia/-/A-90064793', src: 'S7' },
  { n: 'Vitamix 5200 Blender', s: 'amazon', c: 'kitchen', p: 299.95, w: 499.95, u: 'https://www.amazon.com/dp/B008H4SLV6', src: 'S1' },
  { n: "De'Longhi Espresso Machine", s: 'amazon', c: 'kitchen', p: 149.95, w: 229.95, u: 'https://www.amazon.com/dp/B0DQWC47JN', src: 'S1' },
  { n: 'Nespresso Vertuo Pop', s: 'walmart', c: 'kitchen', p: 59, w: 119, u: 'https://www.walmart.com/ip/Nespresso-Vertuo-Pop-by-De-Longhi-Coffee-and-Espresso-Maker-with-Coffee-Tasting-Set-Black/2258193826', src: 'S6' },
  { n: 'Keurig K-Duo Coffee Maker', s: 'target', c: 'kitchen', p: 129.99, w: 189.99, u: 'https://www.target.com/p/keurig-k-duo-hot-38-iced-single-serve-38-carafe-coffee-maker-black/-/A-92038440', src: 'S7' },
  { n: 'Cuisinart ClearView Air Fryer', s: 'amazon', c: 'kitchen', p: 83.99, w: 139.95, u: 'https://www.amazon.com/dp/B0GVPBSXXF', src: 'S1' },
  { n: 'Cuisinart 7-in-1 Air Fryer Toaster Oven', s: 'target', c: 'kitchen', p: 99.99, w: 229.99, u: 'https://www.target.com/p/cuisinart-1800w-air-fryer-toaster-oven-stainless-steel-finish/-/A-92969684', src: 'S7' },
  { n: 'Instant Pot 6qt 9-in-1 Bundle', s: 'target', c: 'kitchen', p: 59.99, w: 139.99, u: 'https://www.target.com/p/instant-pot-6qt-9-in-1-pressure-cooker-bundle/-/A-90571185', src: 'S7' },
  { n: 'Carote 21-Piece Cookware Set', s: 'amazon', c: 'kitchen', p: 69.99, w: 159.99, u: 'https://www.amazon.com/dp/B0H3ZC19SP', src: 'S8', f: 'low', e: 'NBC Select lists the 21-piece Carote set at its lowest price ever.' },
  { n: 'HexClad 6-Piece Hybrid Pans', s: 'amazon', c: 'kitchen', p: 299.99, w: 449.99, u: 'https://www.amazon.com/dp/B09ZBF3856', src: 'S8' },
  { n: 'Rachael Ray 12-Piece Cookware Set', s: 'amazon', c: 'kitchen', p: 63.99, w: 159.99, u: 'https://www.amazon.com/dp/B00J9FFP98', src: 'S8' },
  { n: 'Astercook 20-Piece Cookware Set', s: 'amazon', c: 'kitchen', p: 56.98, w: 99.98, u: 'https://www.amazon.com/dp/B0F2937DQQ', src: 'S6' },
  { n: 'Astercook 20-Piece Cookware Set', s: 'walmart', c: 'kitchen', p: 54.99, w: 139.98, u: 'https://www.walmart.com/ip/Astercook-20-Piece-Ceramic-Pots-Pans-Set-Non-Stick-Cookware-Set-Detachable-Handle-Oven-Safe-Induction-Ready-Stackable-RV-Kitchen-Cooking-Set-Removabl/15657666039', src: 'S6', f: 'padded', e: 'Walmart calls the usual price $139.98. Amazon shows $99.98 usual for the same 20-piece set, so the 61% headline rests on a $40 cushion; the cash price is only $1.99 below Amazon’s.' },
  { n: 'KitchenAid Silicone Oven Mitt (2-pack)', s: 'amazon', c: 'kitchen', p: 11.49, w: 34.99, u: 'https://www.amazon.com/dp/B08J8GZXKZ', src: 'S8', f: 'low', e: 'NBC Select records $11.49 as the lowest price ever for the ribbed silicone mitts.' },
  { n: 'Vesteel Mixing Bowls (set of 5)', s: 'walmart', c: 'kitchen', p: 16.89, w: 34.99, u: 'https://www.walmart.com/ip/Mixing-Bowls-Lids-Set-5-Vesteel-Stainless-Steel-Mixing-Bowls-Metal-Nesting-Salad-Bowls-Size-4-5-3-1-5-1-0-7-QT-Great-Cooking-Baking-Serving-Multi-Col/139490120', src: 'S6' },
  { n: 'Rubbermaid Brilliance Glass Set (9-pc)', s: 'amazon', c: 'kitchen', p: 49.99, w: 79.99, u: 'https://www.amazon.com/dp/B08BR9HBZ3', src: 'S10' },
  { n: 'Rubbermaid 30-Piece Easy Store Set', s: 'target', c: 'kitchen', p: 9.99, w: 19.98, u: 'https://www.target.com/p/rubbermaid-30pc-easy-store-food-storage-container-set-moss-green/-/A-1011280320', src: 'S7' },
  { n: 'Fullstar Pro 4-in-1 Vegetable Chopper', s: 'amazon', c: 'kitchen', p: 23.74, w: 49.99, u: 'https://www.amazon.com/dp/B0764HS4SL', src: 'S10' },
  { n: 'Kitchen Mama Electric Can Opener', s: 'amazon', c: 'kitchen', p: 19.99, w: 29.99, u: 'https://www.amazon.com/dp/B07FVQLBL3', src: 'S10' },
  { n: 'Ninja SLUSHi 72oz', s: 'walmart', c: 'kitchen', p: 199, w: 249, u: 'https://www.walmart.com/ip/Ninja-SLUSHi-72-Oz-Frozen-Drink-Machine-with-RapidChill-Technology-3-Presets-Dishwasher-Safe-FS300-Gray/5321127922', src: 'S6' },
  { n: 'Simzlife Nugget Ice Maker', s: 'target', c: 'kitchen', p: 172.49, w: 249.99, u: 'https://www.target.com/p/simzlife-nugget-ice-maker-countertop-44lbs-24h-pebble-ice-maker-machine/-/A-1001257826', src: 'S6' },
  { n: 'Simzlife Nugget Ice Maker', s: 'walmart', c: 'kitchen', p: 159.99, w: 329.99, u: 'https://www.walmart.com/ip/Simzlife-Nugget-Ice-Maker-Countertop-44lbs-24H-Self-Cleaning-Soft-Chewable-Pellet-Ice-Pebble-Ice-Maker-Machine-for-Home-Kitchen-Party/6130916832', src: 'S6', f: 'padded', e: 'Walmart’s "was" is $329.99 while Target lists the same machine at $249.99 usual. Walmart is still $12.50 cheaper in cash, but the 52% headline is not real.' },
  { n: 'Beautiful by Drew 6qt Slow Cooker', s: 'walmart', c: 'kitchen', p: 48.82, w: 64.38, u: 'https://www.walmart.com/ip/BTFL-6Q-SLW-CKR-WH/15805068489', src: 'S6' },

  // --- Vacuums & floor care --------------------------------------------------------------------
  { n: 'Dyson V9 Motorbar Cordless Vacuum', s: 'target', c: 'vacuums', p: 269.99, w: 599.99, u: 'https://www.target.com/p/dyson-v9-motorbar-cordless-vacuum-9-8-34-cleaning-path-nickel/-/A-1011912746', src: 'S7' },
  { n: 'Dyson Ball Animal 2', s: 'amazon', c: 'vacuums', p: 279.99, w: 450, u: 'https://www.amazon.com/dp/B0GTBQQ9YK', src: 'S8' },
  { n: 'Shark Rocket Pet Stick Vacuum', s: 'target', c: 'vacuums', p: 99.99, w: 199.99, u: 'https://www.target.com/p/shark-rocket-ultra-light-corded-stick-vacuum/-/A-95006512', src: 'S7' },
  { n: 'Shark Navigator Lift-Away', s: 'amazon', c: 'vacuums', p: 119.99, w: 199.99, u: 'https://www.amazon.com/dp/B005KMDV9A', src: 'S1' },
  { n: 'iRobot Roomba 105', s: 'amazon', c: 'vacuums', p: 139, w: 299.99, u: 'https://www.amazon.com/dp/B0DX6KZR9T', src: 'S1' },
  { n: 'Bissell PowerForce Helix Upright', s: 'walmart', c: 'vacuums', p: 59.76, w: 109.99, u: 'https://www.walmart.com/ip/BISSELL-PowerForce-Helix-Bagless-Upright-Vacuum-Pet-Friendly-Scatter-Free-Technology-Helix-Dirt-Separation-System-Lightweight-3313-Blue-Black/1107918809', src: 'S6' },
  { n: 'Bissell Little Green Mini', s: 'amazon', c: 'vacuums', p: 79.99, w: 99.99, u: 'https://www.amazon.com/dp/B0DJMP6T3N', src: 'S1' },

  // --- Home & bedding --------------------------------------------------------------------------
  { n: 'Bare Home Faux Shearling Blanket', s: 'amazon', c: 'home', p: 23.49, w: 59.99, u: 'https://www.amazon.com/dp/B0DRZ7DFLJ', src: 'S8' },
  { n: 'Becky Cameron Waffle Comforter Set', s: 'target', c: 'home', p: 60.34, w: 102.27, u: 'https://www.target.com/p/waffle-textured-comforter-set-all-season-down-alternative-ultra-soft-bedding-becky-cameron/-/A-90848106', src: 'S7' },
  { n: 'Becky Cameron Cooling Gel Pillows (2)', s: 'target', c: 'home', p: 49.48, w: 96.93, u: 'https://www.target.com/p/set-of-2-cooling-gel-fiber-bed-pillows-with-100-cotton-cover-becky-cameron/-/A-87062784', src: 'S7' },
  { n: 'ViscoSoft 3-Inch Mattress Topper', s: 'target', c: 'home', p: 113.01, w: 214.22, u: 'https://www.target.com/p/mattress-topper-3-inch-breathable-memory-foam-select-high-density-by-viscosoft/-/A-93375295', src: 'S7' },
  { n: 'Threshold Oversized Primalush Throw', s: 'target', c: 'home', p: 7.5, w: 15, u: 'https://www.target.com/p/oversized-primalush-throw-blanket-threshold/-/A-80814044', src: 'S7' },
  { n: "Lola Caramel N' Cream Pillow", s: 'lola', c: 'home', p: 47.5, w: 95, u: 'https://lolablankets.com/products/caramel-n-cream-ruched-pillow', src: 'S10' },
  { n: 'Lola Original Blanket', s: 'lola', c: 'home', p: 275, w: 325, u: 'https://lolablankets.com/products/creamy-cloud', src: 'S1' },
  { n: 'Pura Plus Smart Fragrance Diffuser', s: 'target', c: 'home', p: 55.99, w: 79.98, u: 'https://www.target.com/p/pura-plus-smart-fragrance-diffuser/-/A-94414315', src: 'S7' },
  { n: 'Daybetter Candle Warmer Lamp', s: 'walmart', c: 'home', p: 18.99, w: 39.99, u: 'https://www.walmart.com/ip/DAYBETTER-Candle-Warmer-Lamp-Adjustable-Height-Timer-Gifts-Wax-Warmer-Lamp-Wax-Melt-Lights-for-New-Home-Decor-2-50W-Bulbs/6389461731', src: 'S6' },
  { n: 'Brightroom 5-Tier Wire Shelving', s: 'target', c: 'home', p: 59.5, w: 85, u: 'https://www.target.com/p/5-tier-wide-wire-shelving-brightroom/-/A-83961121', src: 'S7' },
  { n: 'Best Choice 6.5ft Pre-Lit Aspen Tree', s: 'walmart', c: 'home', p: 119.99, w: 257.99, u: 'https://www.walmart.com/ip/Best-Choice-Products-SMU-2-6-5ft-Pre-Lit-Artificial-Slim-Aspen-Noble-Fir-Christmas-Tree-w-1-350-Branch-Tips-300-LED-Lights-Remote/20292471769', src: 'S6' },

  // --- Beauty & health -------------------------------------------------------------------------
  { n: 'Oral-B iO3 Electric Toothbrush', s: 'amazon', c: 'beauty', p: 59.99, w: 109.99, u: 'https://www.amazon.com/dp/B0B5HQZ4QB', src: 'S1' },
  { n: 'Waterpik Aquarius Water Flosser', s: 'amazon', c: 'beauty', p: 49.99, w: 99.99, u: 'https://www.amazon.com/dp/B00HFQQ0VU', src: 'S10' },
  { n: 'Crest 3D Whitestrips Professional', s: 'amazon', c: 'beauty', p: 29.99, w: 45.99, u: 'https://www.amazon.com/dp/B00AHAWWO0', src: 'S10' },
  { n: 'Shark Glossi 2-in-1 Styling Tool', s: 'walmart', c: 'beauty', p: 108, w: 179.99, u: 'https://www.walmart.com/ip/Shark-Glossi-2-in-1-Hair-Styling-Tool-Air-Glosser-Hot-Tool-Heat-Controlled-Blow-Dryer-HT302GD-Gold/20077312959', src: 'S6' },
  { n: 'Olaplex No.7 Bonding Oil', s: 'amazon', c: 'beauty', p: 22.4, w: 32, u: 'https://www.amazon.com/dp/B07VR1NDSQ', src: 'S1' },
  { n: 'Olaplex No.4 + No.5 Combo Pack', s: 'walmart', c: 'beauty', p: 41.99, w: 54.95, u: 'https://www.walmart.com/ip/Olaplex-No-4-Bond-Maintenance-Shampoo-8-5-oz-No-5-Conditioner-8-5-oz-Combo-Pack/843001761', src: 'S6' },
  { n: 'Color Wow Dream Coat Spray', s: 'amazon', c: 'beauty', p: 21, w: 30, u: 'https://www.amazon.com/dp/B073CWSQ51', src: 'S10' },
  { n: 'Laneige Lip Sleeping Mask', s: 'amazon', c: 'beauty', p: 12, w: 24, u: 'https://www.amazon.com/dp/B07XXPHQZK', src: 'S10' },
  { n: 'Biodance Bio-Collagen Real Deep Mask', s: 'amazon', c: 'beauty', p: 13.99, w: 19, u: 'https://www.amazon.com/dp/B0B2RM68G2', src: 'S10' },
  { n: 'Medicube Zero Pore Pad 2.0', s: 'amazon', c: 'beauty', p: 13.23, w: 18.9, u: 'https://www.amazon.com/dp/B09V7Z4TJG', src: 'S10' },
  { n: 'Medicube Booster Pro X2', s: 'amazon', c: 'beauty', p: 63.99, w: 106.65, u: 'https://www.amazon.com/dp/B0GS8YKMN3', src: 'S8' },
  { n: 'Medicube PDRN Balm Stick', s: 'amazon', c: 'beauty', p: 23.59, w: 39.99, u: 'https://www.amazon.com/dp/B0GHMZXX8Y', src: 'S8' },
  { n: 'Anua Azelaic Acid 10 Serum', s: 'amazon', c: 'beauty', p: 15.29, w: 23.9, u: 'https://www.amazon.com/dp/B0DG1DQ2S7', src: 'S8' },
  { n: 'Topicals Faded Under-Eye Masks', s: 'amazon', c: 'beauty', p: 17.6, w: 22, u: 'https://www.amazon.com/dp/B0C3SB2P5G', src: 'S10' },
  { n: 'Grace & Stella Under-Eye Masks', s: 'amazon', c: 'beauty', p: 18.95, w: 27.95, u: 'https://www.amazon.com/dp/B014E2D6BY', src: 'S10' },
  { n: 'Skin1004 Hyalu-Cica Sun Serum SPF50+', s: 'amazon', c: 'beauty', p: 12.99, w: 17.89, u: 'https://www.amazon.com/dp/B0FXH5LHN8', src: 'S6' },
  { n: 'Skin1004 Hyalu-Cica Sun Serum SPF50+', s: 'ulta', c: 'beauty', p: 15.6, w: 26, u: 'https://www.ulta.com/p/madagascar-centella-hyalu-cica-water-fit-sun-serum-uv-spf50-pimprod2055614', src: 'S6', f: 'padded', e: 'Ulta’s usual price is $26.00; Amazon lists the same serum at $17.89 usual and sells it for $12.99 right now. The 40% sign is doing the work, not the price.' },
  { n: 'La Roche-Posay Lipikar AP+ Cream', s: 'walmart', c: 'beauty', p: 17.23, w: 21.99, u: 'https://www.walmart.com/ip/La-Roche-Posay-Lipikar-AP-Triple-Repair-Moisturizing-Cream-13-52-fl-oz/958394588', src: 'S6' },
  { n: 'La Roche-Posay Lipikar AP+ Cream', s: 'amazon', c: 'beauty', p: 20.99, w: 22.99, u: 'https://www.amazon.com/dp/B003QXZWYW', src: 'S6', f: 'padded', e: '$2 off a $22.99 cream is not a Black Friday price, and Walmart has the same 13.52oz tube for $17.23 today.' },
  { n: 'Charlotte Tilbury Lip Cheat Liner', s: 'amazon', c: 'beauty', p: 19.6, w: 28, u: 'https://www.amazon.com/dp/B0DL3JFSG8', src: 'S1' },
  { n: 'Salt & Stone Body Wash', s: 'amazon', c: 'beauty', p: 28.8, w: 36, u: 'https://www.amazon.com/dp/B0C23Q2H61', src: 'S10' },
  { n: 'Touchland Hand Sanitizer (5-set)', s: 'amazon', c: 'beauty', p: 36, w: 45, u: 'https://www.amazon.com/dp/B09YSYB2XW', src: 'S10' },

  // --- Shoes & clothing ------------------------------------------------------------------------
  { n: 'Ugg Classic Micro', s: 'amazon', c: 'fashion', p: 97.99, w: 139.95, u: 'https://www.amazon.com/dp/B0DPRGB27N', src: 'S8' },
  { n: 'Ugg Tasman II Slippers', s: 'amazon', c: 'fashion', p: 101.95, w: 135, u: 'https://www.amazon.com/dp/B0DPJHRYZ9', src: 'S8' },
  { n: 'Ugg Tazz II', s: 'ugg', c: 'fashion', p: 99.99, w: 150, u: 'https://www.ugg.com/women-slippers/tazz-ii/1174471.html', src: 'S6' },
  { n: 'Alo Accolade Crew Neck Pullover', s: 'alo', c: 'fashion', p: 96, w: 138, u: 'https://www.aloyoga.com/products/u3031rg-accolade-crew-neck-pullover', src: 'S1' },
  { n: 'Bombas Solid Ankle Socks (4-pack)', s: 'bombas', c: 'fashion', p: 37.8, w: 56, u: 'https://bombas.com/products/women-s-solid-ankle-four-pack', src: 'S10' },

  // --- Bags & luggage --------------------------------------------------------------------------
  { n: 'Samsonite Freeform 2-Piece Luggage', s: 'amazon', c: 'bags', p: 199.99, w: 279.99, u: 'https://www.amazon.com/dp/B01N2R4JIU', src: 'S1' },
  { n: 'Travelhouse 4-Piece Hardshell Set', s: 'walmart', c: 'bags', p: 89.99, w: 188.98, u: 'https://www.walmart.com/ip/Travelhouse-4-Piece-Hardshell-Luggage-Set-Hardside-Lightweight-Suitcase-with-TSA-Lock-Spinner-Wheels-Blue/5316659104', src: 'S6' },
  { n: 'Brooklyn Home Foldable Rolling Tote', s: 'walmart', c: 'bags', p: 19, w: 49.99, u: 'https://www.walmart.com/ip/Brooklyn-Home-Goods-Foldable-Rolling-Tote-with-Durable-Frame-and-Smooth-Wheels-Metallic-Black/19984901162', src: 'S6' },
  { n: 'Hulken Original Rolling Tote (medium)', s: 'target', c: 'bags', p: 88, w: 110, u: 'https://www.target.com/p/hulken-original-rolling-tote-bag-medium/-/A-1011789305', src: 'S7' },
  { n: 'Bagsmart Expandable Puffy Tote', s: 'amazon', c: 'bags', p: 22.6, w: 29.99, u: 'https://www.amazon.com/dp/B0DHYZ2GFK', src: 'S8' },
  { n: "Lands' End Canvas Pocket Tote", s: 'landsend', c: 'bags', p: 29.56, w: 39.95, u: 'https://www.landsend.com/products/canvas-pocket-tote/id_299717', src: 'S10' },
  { n: 'Baggu Standard Reusable Bag', s: 'baggu', c: 'bags', p: 12, w: 16, u: 'https://baggu.com/products/standard-baggu-mercado', src: 'S10', cond: 'The bag still lists at $16: the 25% is a sitewide discount applied at checkout, so $12 only appears in the basket. Confirmed on Baggu’s own product page.' },

  // --- Toys & LEGO -----------------------------------------------------------------------------
  { n: 'LEGO Botanicals Succulents', s: 'amazon', c: 'toys', p: 27.99, w: 49.99, u: 'https://www.amazon.com/dp/B09Q4GWMZQ', src: 'S1' },
  { n: 'LEGO Botanicals Mini Bonsai Trees', s: 'amazon', c: 'toys', p: 44.99, w: 64.99, u: 'https://www.amazon.com/dp/B0DRW8G3WK', src: 'S10' },
  { n: 'LEGO Botanicals Happy Plants', s: 'amazon', c: 'toys', p: 18, w: 22.5, u: 'https://www.amazon.com/dp/B0DRW6C2RF', src: 'S3' },
  { n: 'LEGO Star Wars Millennium Falcon', s: 'amazon', c: 'toys', p: 68, w: 85, u: 'https://www.amazon.com/dp/B0CGY3ZB24', src: 'S3' },
  { n: 'Magna-Tiles Classic 32-Piece Set', s: 'amazon', c: 'toys', p: 34.99, w: 49.99, u: 'https://www.amazon.com/dp/B000CBSNKQ', src: 'S1' },
  { n: 'Toniebox 2 Pokémon Starter Set', s: 'target', c: 'toys', p: 99, w: 149.99, u: 'https://www.target.com/p/tonies-pokemon-toniebox-2-starter-set-yellow/-/A-95042799', src: 'S7' },
  { n: '3Doodler Start+ Essentials 3D Pen', s: 'amazon', c: 'toys', p: 39.99, w: 52.81, u: 'https://www.amazon.com/dp/B086JQQHPK', src: 'S10' },

  // --- Fitness & outdoors ----------------------------------------------------------------------
  { n: 'Yeti M20 Hopper Backpack Cooler', s: 'amazon', c: 'outdoors', p: 211.25, w: 325, u: 'https://www.amazon.com/dp/B0F9ZYRBFN', src: 'S8', f: 'low', e: 'On NBC Select’s never-been-lower list: the M20 Hopper has not been cheaper than $211.25.' },
  { n: 'Stanley Quencher H2.0 Tumbler', s: 'amazon', c: 'outdoors', p: 22.5, w: 45, u: 'https://www.amazon.com/dp/B0CP9Z56SW', src: 'S10' },
  { n: 'Owala FreeSip 24oz Bottle', s: 'amazon', c: 'outdoors', p: 22.79, w: 29.99, u: 'https://www.amazon.com/dp/B085DV8T75', src: 'S10' },
  { n: 'Fit & Fresh Insulated Lunch Bag', s: 'amazon', c: 'outdoors', p: 12.99, w: 35.99, u: 'https://www.amazon.com/dp/B0G53L6KQ6', src: 'S8' },
  { n: 'Therabody Theragun Mini (3rd gen)', s: 'target', c: 'outdoors', p: 154.99, w: 219.99, u: 'https://www.target.com/p/therabody-theragun-mini-3rd-generation/-/A-1003878584', src: 'S7' },
  { n: 'Liquid I.V. Sugar-Free Packets', s: 'amazon', c: 'outdoors', p: 16.6, w: 23.72, u: 'https://www.amazon.com/dp/B0CSQWZPBX', src: 'S10' },
  { n: 'Vital Proteins Collagen Peptides', s: 'amazon', c: 'outdoors', p: 30.09, w: 38.99, u: 'https://www.amazon.com/dp/B00K6JUG4K', src: 'S10' },
  { n: 'Nodpod Gentle Pressure Sleep Mask', s: 'amazon', c: 'outdoors', p: 28.5, w: 38, u: 'https://www.amazon.com/dp/B01E7YKAL8', src: 'S10' },

  // --- Everyday essentials ---------------------------------------------------------------------
  { n: 'AncestryDNA Genetic Test Kit', s: 'amazon', c: 'everyday', p: 29, w: 99, u: 'https://www.amazon.com/dp/B00TRLVKW0', src: 'S10' },
  { n: "She's Birdie 3.0 Safety Alarm", s: 'amazon', c: 'everyday', p: 22.46, w: 29.94, u: 'https://www.amazon.com/dp/B0F5K3B4Q7', src: 'S10' },
  { n: 'Energizer AA Batteries (32-count)', s: 'amazon', c: 'everyday', p: 14.99, w: 19.99, u: 'https://www.amazon.com/dp/B09RTVD1GF', src: 'S10' },
];

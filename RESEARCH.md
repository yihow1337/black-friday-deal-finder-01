# Pricefinch — deal research record

Every deal shipped in `app/data/deals.js` is listed below with the price I read, where I read it,
and when. All checks were made in this build session on **2026-11-28** (UTC), the day after Black
Friday 2026 (Fri 27 Nov) and two days before Cyber Monday 2026 (Mon 30 Nov).

Rule I held myself to: **if a product, store, price or link was not shown by a source when I
checked it, it is not in the site.** Where two sources disagreed on the price of the same listing I
dropped the deal instead of guessing (see "Dropped" at the bottom).

## Sources (deals desks that name the store and both prices)

| key | source | URL | read at (UTC) |
|-----|--------|-----|---------------|
| S1 | NBC Select — "169+ best Black Friday deals worth shopping from Amazon, Walmart, Target and more" | https://www.nbcnews.com/select/shopping/best-black-friday-deals-11-27-2026-rcna611358 | 2026-11-28T01:41Z |
| S2 | Engadget — "We reviewed these 10 gadgets, and they're now on sale for Black Friday" | https://www.engadget.com/2328876/black-friday-2026-deals-on-reviewed-gadgets/ | 2026-11-28T01:44Z |
| S3 | Engadget — "The best Black Friday deals for $100 or less are still on sale" | https://www.engadget.com/deals/the-best-black-friday-deals-on-tech-for-100-or-less-081912662.html | 2026-11-28T01:44Z |
| S4 | Engadget — "5 TVs with deep discounts before Black Friday even started" | https://www.engadget.com/2316107/deep-discounts-tvs-before-black-friday-deals/ | 2026-11-28T01:45Z |
| S5 | Engadget — "Black Friday SSD deals include up to $250 off recommended internal and portable SSDs, microSD cards and more" | https://www.engadget.com/deals/black-friday-ssd-deals-include-up-to-250-off-recommended-internal-and-portable-ssds-microsd-cards-and-more-175429476.html | 2026-11-28T01:45Z |
| S6 | NBC Select — "Walmart Black Friday 2026 Deals Are Here: 19+ Best Sales Right Now" | https://www.nbcnews.com/select/shopping/walmart-black-friday-deals-2026-rcna610982 | 2026-11-28T01:47Z |
| S7 | NBC Select — "Target Black Friday Deals Are Still Going: 51+ Best Sales I Would Actually Shop" | https://www.nbcnews.com/select/shopping/target-black-friday-deals-2026-rcna611469 | 2026-11-28T01:47Z |
| S8 | NBC Select — "These Black Friday deals have never been lower — shop Ugg, Apple, Yeti and more" | https://www.nbcnews.com/select/shopping/black-friday-2026-lowest-prices-ever-rcna610918 | 2026-11-28T01:49Z |
| S9 | NBC Select — "Black Friday Tech Deals Are Live: Save Up to 60% on Apple, Samsung, Sony and More" | https://www.nbcnews.com/select/shopping/black-friday-tech-deals-2026-rcna610952 | 2026-11-28T01:49Z |
| S10 | NBC Select — "61+ Deals Under $50 We're Adding to Cart for Black Friday 2026" | https://www.nbcnews.com/select/shopping/black-friday-2026-deals-under-50-rcna611475 | 2026-11-28T01:50Z |

Store links: each source published the retailer's own product page (often behind an affiliate
redirect such as `goto.target.com/...?u=<encoded target.com URL>`). I decoded the destination and
ship the clean retailer URL — `amazon.com/dp/<ASIN>`, `walmart.com/ip/<slug>/<id>`,
`target.com/p/<slug>/-/A-<id>`, `bestbuy.com/product/...` — with no affiliate tag.

## Checking a price at the store itself

The bounty allows a price read either at the store or in a deals source that names the store. I
tried the store pages directly first. The big retailers refuse an automated read: Amazon, Walmart,
Target, Best Buy, B&H Photo and Newegg all answered 403 Forbidden, so for those the price on this
site is the one a named deals desk published for that store's product page, and each deal says
which desk and when.

One store page did answer, and it confirmed both the product and the price mechanism:

- **Baggu Standard Reusable Bag** — read directly at https://baggu.com/products/standard-baggu-mercado
  on 2026-11-28 (17:0xZ): the bag lists at **$16**, with a **25% sitewide discount applied at
  checkout**. That matches the $12 / $16 figures S10 published, and it adds a condition S10 did not
  mention: the $12 only appears in the basket. The site now carries that condition on the deal.

That check is also why the site has a `cond` field at all: where a sale price depends on a code or
a checkout discount rather than a marked-down tag, a shopper needs to know before they click.

## Store sale windows (S11 — dates, not prices)

A shopper needs to know how long a price has left, so each deal page shows its store's announced
Black Friday window. These are dates, never prices, and only the five stores that published one
carry it; the other nine show no window rather than have the site invent a deadline.

Read 2026-11-28T17:04Z from the published store sale calendars
(https://www.digitalcitizen.life/black-friday-2026-sale-dates-end-times-amazon-walmart-best-buy-target-steam-playstation/,
corroborated by shopping.yahoo.com's "When do Black Friday sales end?"):

| store | announced window |
|-------|------------------|
| Amazon | Black Friday Week 19–30 Nov, running straight into Cyber Monday |
| Walmart | 23–29 Nov, then an online-only Cyber Monday event 30 Nov–2 Dec |
| Target | 22–29 Nov, then Target price-matches its own prices through 24 Dec |
| Best Buy | main sale 19–28 Nov; Cyber Sunday/Monday 29–30 Nov; Cyber Week 1–6 Dec |
| Newegg | Black November through 30 Nov |

## How I grade "is it really a deal"

Four verdicts, each with the evidence that produced it. Nothing is graded by vibe.

- **new low** — the deals desk that published the price states it is the lowest ever / all-time low /
  best seen for that model. Only used where that claim is in the source text.
- **strong** — 40% or more off the usual price shown by the store, with no record claim.
- **routine** — 15%–39% off: the ordinary depth of a Black Friday markdown (Adobe put this season's
  average at ~30%, per S1), so it is a real but unremarkable cut.
- **inflated** — the *usual* price does not hold up. Either (a) another store's listing of the same
  item shows a materially lower everyday/list price, so the "was" figure is padded, or (b) the cut is
  under 15% and is a sale in name only.

Cross-store padding I found myself while collating (these drive the (a) cases):

- Simzlife nugget ice maker — Walmart's "was" $329.99 (S6) vs Target's "was" $249.99 (S6) for the same machine.
- Astercook 20-pc cookware — Walmart's "was" $139.98 (S6) vs Amazon's "was" $99.98 (S6).
- Samsung Galaxy Buds 3 Pro — Best Buy's "was" $249.99 (S9) vs Amazon's "was" $149.99 (S9), and Amazon's sale price is $40 lower.
- Skin1004 Hyalu-Cica sun serum — Ulta's "was" $26.00 (S6) vs Amazon's "was" $17.89 (S6).
- La Roche-Posay Lipikar AP+ — Amazon $20.99 off $22.99 (9%) while Walmart sells it at $17.23 (S6).

## Deals shipped

`product | store | sale | usual | off | category | verdict | source | checked (UTC)`

Numbered as researched. Two entries (151 and 167) are marked DROPPED: the only link their source
gave was not a resolvable product URL, so they were cut before shipping and are listed again under
"Dropped on purpose". The verdict column is the grading rule applied by hand while collating; the
site itself derives every verdict from the two prices in `app/js/verdict.js`, and that computation
is the one a shopper sees (13 new low, 65 strong, 89 routine, 11 inflated).

### Audio, wearables & phone gear
1. Apple AirPods Pro 3 | Amazon | $149.00 | $249.00 | 40% | Audio | strong | S1,S9 | 01:41Z
2. Apple AirPods Pro 3 | Best Buy | $149.99 | $249.99 | 40% | Audio | strong | S9 | 01:49Z
3. Apple AirPods Pro 3 | Target | $149.99 | $249.99 | 40% | Audio | strong | S9 | 01:49Z
4. Apple AirPods 4 | Amazon | $69.00 | $129.00 | 47% | Audio | strong | S3 | 01:44Z
5. Apple AirPods Max 2 | Amazon | $419.00 | $549.00 | 24% | Audio | routine | S9 | 01:49Z
6. Apple AirPods Max 2 | Best Buy | $419.00 | $549.00 | 24% | Audio | routine | S9 | 01:49Z
7. Bose QuietComfort Headphones | Amazon | $169.00 | $359.00 | 53% | Audio | strong | S8 | 01:49Z
8. Beats Solo 4 | Target | $79.99 | $199.99 | 60% | Audio | strong | S6 | 01:47Z
9. Beats Solo 4 | Amazon | $99.00 | $199.95 | 50% | Audio | strong | S6 | 01:47Z
10. Beats Solo 4 | Walmart | $99.95 | $199.95 | 50% | Audio | strong | S6 | 01:47Z
11. Samsung Galaxy Buds 4 Pro | Amazon | $169.99 | $249.99 | 32% | Audio | new low (S8: lowest price ever) | S8 | 01:49Z
12. Samsung Galaxy Buds 3 Pro | Amazon | $99.99 | $149.99 | 33% | Audio | routine | S9 | 01:49Z
13. Samsung Galaxy Buds 3 Pro | Best Buy | $139.99 | $249.99 | 44% | Audio | inflated (padded "was"; Amazon $40 less) | S9 | 01:49Z
14. Soundcore Liberty 4 Pro | Amazon | $89.99 | $149.99 | 40% | Audio | strong | S9 | 01:49Z
15. Soundcore Liberty 4 Pro | Best Buy | $89.99 | $149.99 | 40% | Audio | strong | S9 | 01:49Z
16. JBL Charge 6 | Amazon | $139.95 | $199.95 | 30% | Audio | new low (S8: lowest price ever) | S8 | 01:49Z
17. Ultimate Ears Wonderboom 4 | Amazon | $59.99 | $79.99 | 25% | Audio | routine | S1 | 01:41Z
18. Apple Watch Series 12 | Amazon | $299.00 | $399.00 | 25% | Wearables | routine | S2 | 01:44Z
19. Apple Watch SE 3 | Amazon | $179.00 | $249.00 | 28% | Wearables | new low (S8: lowest price ever) | S8 | 01:49Z
20. Apple Watch SE 3 (40mm) | Target | $179.99 | $249.99 | 28% | Wearables | strong (matches Amazon's record low) | S9 | 01:49Z
21. Samsung Galaxy Watch 8 | Amazon | $199.99 | $299.99 | 33% | Wearables | routine | S9 | 01:49Z
22. Samsung Galaxy Watch 8 | Best Buy | $199.99 | $299.99 | 33% | Wearables | routine | S9 | 01:49Z
23. Google Pixel Watch 5 | Amazon | $330.00 | $430.00 | 23% | Wearables | routine | S2 | 01:44Z
24. Fitbit Inspire 3 | Amazon | $68.95 | $99.95 | 31% | Wearables | routine | S9 | 01:49Z
25. Oura Ring 5 | Amazon | $299.00 | $399.00 | 25% | Wearables | new low (S9/Engadget: lowest yet) | S9 | 01:49Z
26. Oura Ring 5 | Target | $299.00 | $399.00 | 25% | Wearables | new low | S9 | 01:49Z
27. Apple AirTag (2nd gen) | Amazon | $18.00 | $29.00 | 38% | Phone gear | routine | S1 | 01:41Z
28. Apple AirTag 4-pack | Amazon | $63.00 | $99.00 | 36% | Phone gear | routine | S3 | 01:44Z
29. Life360 Tile Sticker (2-pack) | Amazon | $26.99 | $44.99 | 40% | Phone gear | strong | S10 | 01:50Z
30. Twelve South AirFly Pro 2 | Amazon | $41.99 | $59.99 | 30% | Phone gear | routine | S1 | 01:41Z
31. Twelve South AirFly SE | Amazon | $26.00 | $40.00 | 35% | Phone gear | routine | S3 | 01:44Z
32. Belkin 2-in-1 Qi2 Charging Dock | Amazon | $59.99 | $119.99 | 50% | Phone gear | strong | S9 | 01:49Z
33. Anker 100W USB-C Charger | Amazon | $45.99 | $69.99 | 34% | Phone gear | routine | S9 | 01:49Z
34. Anker Zolo Magnetic Wireless Charger | Amazon | $15.39 | $27.99 | 45% | Phone gear | strong | S9 | 01:49Z
35. Anker Nano Power Bank | Amazon | $21.99 | $29.99 | 27% | Phone gear | routine | S10 | 01:50Z
36. Anker Laptop Power Bank (25K) | Amazon | $88.00 | $135.00 | 35% | Phone gear | routine | S3 | 01:44Z
37. UGREEN Uno 65W Charger | Amazon | $32.48 | $49.99 | 35% | Phone gear | routine | S3 | 01:44Z
38. Octobuddy Classic Phone Mount | Amazon | $10.49 | $14.99 | 30% | Phone gear | routine | S10 | 01:50Z

### Computing & storage
39. Apple MacBook Neo 13-inch | Amazon | $649.00 | $699.00 | 7% | Computing | inflated (sale in name only) | S2 | 01:44Z
40. Apple MacBook Air M5 13-inch | Amazon | $1,049.00 | $1,299.00 | 19% | Computing | routine | S2 | 01:44Z
41. Google Pixel 11 | Amazon | $699.00 | $899.00 | 22% | Computing | routine | S2 | 01:44Z
42. Google Pixel 11 Pro | Amazon | $749.00 | $1,099.00 | 32% | Computing | routine | S2 | 01:44Z
43. Google Pixel 11 Pro Fold | Amazon | $1,649.00 | $1,899.00 | 13% | Computing | inflated (under 15% off) | S2 | 01:44Z
44. Samsung Galaxy Z Fold 8 | Amazon | $1,550.00 | $1,900.00 | 18% | Computing | routine | S2 | 01:44Z
45. Alienware 39 5K OLED Gaming Monitor | Dell | $1,000.00 | $1,100.00 | 9% | Computing | inflated (under 15% off) | S2 | 01:44Z
46. Crucial T710 2TB PCIe 5.0 SSD | B&H Photo | $190.00 | $320.00 | 41% | Storage | strong | S5 | 01:45Z
47. Crucial T705 2TB PCIe 5.0 SSD | B&H Photo | $160.00 | $199.00 | 20% | Storage | routine | S5 | 01:45Z
48. Samsung 9100 Pro 8TB PCIe 5.0 SSD | B&H Photo | $750.00 | $1,020.00 | 26% | Storage | routine | S5 | 01:45Z
49. SK hynix Platinum P51 1TB SSD | Newegg | $110.00 | $170.00 | 35% | Storage | routine | S5 | 01:45Z
50. Crucial P310 2TB M.2 2230 SSD | Amazon | $130.00 | $241.00 | 46% | Storage | strong | S5 | 01:45Z
51. Crucial X10 1TB Portable SSD | Amazon | $84.99 | $98.20 | 13% | Storage | inflated (under 15% off) | S5 | 01:45Z
52. Samsung Pro Plus 1TB microSD (2-pack) | Best Buy | $136.00 | $240.00 | 43% | Storage | strong | S5 | 01:45Z
53. Samsung P9 Express 512GB microSD | Amazon | $74.99 | $99.99 | 25% | Storage | new low (S5: "new low") | S5 | 01:45Z
54. Samsung Evo Select 512GB microSD | Amazon | $33.00 | $46.99 | 30% | Storage | routine | S5 | 01:45Z
55. Lexar Play Pro 256GB microSD Express | Amazon | $49.00 | $60.00 | 18% | Storage | routine | S5 | 01:45Z
56. SanDisk microSD Express 256GB | Amazon | $60.00 | $68.40 | 12% | Storage | inflated (under 15% off) | S3,S5 | 01:45Z
57. Seagate Xbox Storage Expansion 2TB | Amazon | $200.00 | $230.00 | 13% | Storage | inflated (under 15% off) | S5 | 01:45Z

### TV & streaming
58. LG OLED evo AI C6 42-inch | Amazon | $890.00 | $1,410.00 | 37% | TV | new low (S4: "cheaper than it's ever been") | S4 | 01:45Z
59. Sony Bravia 6 65-inch | Amazon | $1,198.00 | $2,000.00 | 40% | TV | new low (S4: "more affordable than it's ever been") | S4 | 01:45Z
60. Samsung S90H 65-inch OLED | Amazon | $1,398.00 | $1,898.00 | 26% | TV | new low (S4: "best price we've seen") | S4 | 01:45Z
61. Samsung S85H 77-inch | Amazon | $1,798.00 | $2,197.00 | 18% | TV | routine | S4 | 01:45Z
62. LG QNED AI 55-inch | Amazon | $300.00 | $500.00 | 40% | TV | strong | S4 | 01:45Z
63. Samsung 65-inch 4K Crystal U8000H | Target | $299.99 | $399.99 | 25% | TV | routine | S7 | 01:47Z
64. Roku 32-inch Select Series Smart TV | Amazon | $99.99 | $179.99 | 44% | TV | strong | S9 | 01:49Z
65. Samsung B-Series 2.0ch Soundbar | Best Buy | $69.99 | $139.99 | 50% | TV | strong | S9 | 01:49Z
66. Samsung B-Series 2.0ch Soundbar | Target | $69.99 | $139.99 | 50% | TV | strong | S9 | 01:49Z
67. Vizio 4.1 Pro Soundbar | Walmart | $118.40 | $148.00 | 20% | TV | routine | S6 | 01:47Z
68. Amazon Fire TV Stick 4K Plus | Amazon | $29.99 | $69.99 | 57% | Streaming | strong | S9,S10 | 01:49Z
69. Roku Streaming Stick Plus | Amazon | $19.00 | $39.99 | 52% | Streaming | strong | S3 | 01:44Z
70. Google TV Streamer 4K | Amazon | $75.00 | $100.00 | 25% | Streaming | routine | S3 | 01:44Z
71. Amazon Kindle Paperwhite 16GB | Amazon | $129.99 | $199.99 | 35% | Streaming | routine | S9 | 01:49Z
72. Amazon Kindle (2024) | Amazon | $80.00 | $105.00 | 24% | Streaming | routine | S3 | 01:44Z
73. Kindle Scribe Colorsoft (2025) | Amazon | $479.99 | $679.99 | 29% | Streaming | new low (S8: lowest price ever) | S8 | 01:49Z
74. Amazon Echo Spot (2024) | Amazon | $44.99 | $109.99 | 59% | Smart home | strong | S9 | 01:49Z

### Smart home & security
75. Amazon Smart Plug | Amazon | $14.99 | $24.99 | 40% | Smart home | strong | S10 | 01:50Z
76. Blink Outdoor 4 | Amazon | $27.99 | $79.99 | 65% | Smart home | strong | S9 | 01:49Z
77. Ring Battery Doorbell 2K | Amazon | $77.59 | $199.99 | 61% | Smart home | strong | S8 | 01:49Z
78. Ring Wired Doorbell 4K Pro | Amazon | $99.99 | $166.49 | 40% | Smart home | strong | S8 | 01:49Z
79. Ring Outdoor Cam | Amazon | $48.99 | $99.99 | 51% | Smart home | strong | S9 | 01:49Z
80. Eufy Security SoloCam | Amazon | $99.99 | $199.99 | 50% | Smart home | strong | S8 | 01:49Z
81. Govee Smart LED Light Bars | Amazon | $30.00 | $50.00 | 40% | Smart home | strong | S3 | 01:44Z
82. Govee Permanent Outdoor Lights 2 | Amazon | $89.99 | $139.99 | 36% | Smart home | routine | S8 | 01:49Z
83. Hatch Sleep Clock | Amazon | $187.49 | $249.99 | 25% | Smart home | routine | S1 | 01:41Z

### Home & kitchen
84. KitchenAid 4.5qt Stand Mixer | Amazon | $279.99 | $399.99 | 30% | Kitchen | routine | S1 | 01:41Z
85. KitchenAid 5qt Stand Mixer (copper bowl) | Target | $349.99 | $499.99 | 30% | Kitchen | routine | S7 | 01:47Z
86. Vitamix 5200 Blender | Amazon | $299.95 | $499.95 | 40% | Kitchen | strong | S1 | 01:41Z
87. De'Longhi Espresso Machine | Amazon | $149.95 | $229.95 | 35% | Kitchen | routine | S1 | 01:41Z
88. Nespresso Vertuo Pop | Walmart | $59.00 | $119.00 | 50% | Kitchen | strong | S6 | 01:47Z
89. Keurig K-Duo Coffee Maker | Target | $129.99 | $189.99 | 32% | Kitchen | routine | S7 | 01:47Z
90. Cuisinart ClearView Air Fryer | Amazon | $83.99 | $139.95 | 40% | Kitchen | strong | S1 | 01:41Z
91. Cuisinart 7-in-1 Air Fryer Toaster Oven | Target | $99.99 | $229.99 | 57% | Kitchen | strong | S7 | 01:47Z
92. Instant Pot 6qt 9-in-1 Bundle | Target | $59.99 | $139.99 | 57% | Kitchen | strong | S7 | 01:47Z
93. Carote 21-Piece Cookware Set | Amazon | $69.99 | $159.99 | 56% | Kitchen | new low (S8: lowest price ever) | S8 | 01:49Z
94. HexClad 6-Piece Hybrid Pans | Amazon | $299.99 | $449.99 | 33% | Kitchen | routine | S8 | 01:49Z
95. Rachael Ray 12-Piece Cookware Set | Amazon | $63.99 | $159.99 | 60% | Kitchen | strong | S8 | 01:49Z
96. Astercook 20-Piece Cookware Set | Amazon | $56.98 | $99.98 | 43% | Kitchen | strong | S6 | 01:47Z
97. Astercook 20-Piece Cookware Set | Walmart | $54.99 | $139.98 | 61% | Kitchen | inflated (padded "was" vs Amazon's $99.98) | S6 | 01:47Z
98. KitchenAid Silicone Oven Mitt 2-Pack | Amazon | $11.49 | $34.99 | 67% | Kitchen | new low (S8: lowest price ever) | S1,S8 | 01:49Z
99. Vesteel Mixing Bowls (set of 5) | Walmart | $16.89 | $34.99 | 52% | Kitchen | strong | S6 | 01:47Z
100. Rubbermaid Brilliance Glass Set (9-pc) | Amazon | $49.99 | $79.99 | 38% | Kitchen | routine | S10 | 01:50Z
101. Rubbermaid 30-Piece Easy Store Set | Target | $9.99 | $19.98 | 50% | Kitchen | strong | S7 | 01:47Z
102. Fullstar Pro 4-in-1 Vegetable Chopper | Amazon | $23.74 | $49.99 | 53% | Kitchen | strong | S1,S10 | 01:50Z
103. Kitchen Mama Electric Can Opener | Amazon | $19.99 | $29.99 | 33% | Kitchen | routine | S10 | 01:50Z
104. Ninja SLUSHi 72oz | Walmart | $199.00 | $249.00 | 20% | Kitchen | routine | S6 | 01:47Z
105. Simzlife Nugget Ice Maker | Target | $172.49 | $249.99 | 31% | Kitchen | routine | S6 | 01:47Z
106. Simzlife Nugget Ice Maker | Walmart | $159.99 | $329.99 | 52% | Kitchen | inflated (padded "was" vs Target's $249.99) | S6 | 01:47Z
107. Dyson V9 Motorbar Cordless Vacuum | Target | $269.99 | $599.99 | 55% | Floor care | strong | S7 | 01:47Z
108. Dyson Ball Animal 2 | Amazon | $279.99 | $450.00 | 38% | Floor care | routine | S8 | 01:49Z
109. Shark Rocket Pet Stick Vacuum | Target | $99.99 | $199.99 | 50% | Floor care | strong | S7 | 01:47Z
110. Shark Navigator Lift-Away | Amazon | $119.99 | $199.99 | 40% | Floor care | strong | S1 | 01:41Z
111. iRobot Roomba 105 | Amazon | $139.00 | $299.99 | 54% | Floor care | strong | S1 | 01:41Z
112. Bissell PowerForce Helix Upright | Walmart | $59.76 | $109.99 | 46% | Floor care | strong | S6 | 01:47Z
113. Bissell Little Green Mini | Amazon | $79.99 | $99.99 | 20% | Floor care | routine | S1 | 01:41Z
114. Beautiful by Drew 6qt Slow Cooker | Walmart | $48.82 | $64.38 | 24% | Kitchen | routine | S6 | 01:47Z
115. Bare Home Faux Shearling Blanket | Amazon | $23.49 | $59.99 | 61% | Bedding | strong | S8 | 01:49Z
116. Becky Cameron Waffle Comforter Set | Target | $60.34 | $102.27 | 41% | Bedding | strong | S7 | 01:47Z
117. Becky Cameron Cooling Pillows (2) | Target | $49.48 | $96.93 | 49% | Bedding | strong | S7 | 01:47Z
118. ViscoSoft 3-Inch Mattress Topper | Target | $113.01 | $214.22 | 47% | Bedding | strong | S7 | 01:47Z
119. Threshold Oversized Primalush Throw | Target | $7.50 | $15.00 | 50% | Bedding | strong | S7 | 01:47Z
120. Lola Caramel N' Cream Pillow | Lola Blankets | $47.50 | $95.00 | 50% | Bedding | strong | S10 | 01:50Z
121. Lola Original Blanket | Lola Blankets | $275.00 | $325.00 | 15% | Bedding | inflated (barely a markdown) | S1 | 01:41Z
122. Pura Plus Smart Diffuser | Target | $55.99 | $79.98 | 30% | Home | routine | S7 | 01:47Z
123. Daybetter Candle Warmer Lamp | Walmart | $18.99 | $39.99 | 53% | Home | strong | S6 | 01:47Z
124. Brightroom 5-Tier Wire Shelving | Target | $59.50 | $85.00 | 30% | Home | routine | S7 | 01:47Z
125. Best Choice 6.5ft Pre-Lit Aspen Tree | Walmart | $119.99 | $257.99 | 53% | Holiday | strong | S6 | 01:47Z

### Beauty & personal care
126. Oral-B iO3 Electric Toothbrush | Amazon | $59.99 | $109.99 | 45% | Beauty | strong | S1 | 01:41Z
127. Waterpik Aquarius Water Flosser | Amazon | $49.99 | $99.99 | 50% | Beauty | strong | S10 | 01:50Z
128. Crest 3D Whitestrips Professional | Amazon | $29.99 | $45.99 | 35% | Beauty | routine | S1,S10 | 01:50Z
129. Shark Glossi 2-in-1 Styling Tool | Walmart | $108.00 | $179.99 | 40% | Beauty | strong | S6 | 01:47Z
130. Olaplex No.7 Bonding Oil | Amazon | $22.40 | $32.00 | 30% | Beauty | routine | S1 | 01:41Z
131. Olaplex No.4 + No.5 Combo | Walmart | $41.99 | $54.95 | 24% | Beauty | routine | S6 | 01:47Z
132. Color Wow Dream Coat Spray | Amazon | $21.00 | $30.00 | 30% | Beauty | routine | S1,S10 | 01:50Z
133. Laneige Lip Sleeping Mask | Amazon | $12.00 | $24.00 | 50% | Beauty | strong | S10 | 01:50Z
134. Biodance Bio-Collagen Mask | Amazon | $13.99 | $19.00 | 26% | Beauty | routine | S8,S10 | 01:49Z
135. Medicube Zero Pore Pad 2.0 | Amazon | $13.23 | $18.90 | 30% | Beauty | routine | S1,S10 | 01:50Z
136. Medicube Booster Pro X2 | Amazon | $63.99 | $106.65 | 40% | Beauty | strong | S8 | 01:49Z
137. Medicube PDRN Balm Stick | Amazon | $23.59 | $39.99 | 41% | Beauty | strong | S8 | 01:49Z
138. Anua Azelaic Acid 10 Serum | Amazon | $15.29 | $23.90 | 36% | Beauty | routine | S8 | 01:49Z
139. Topicals Faded Under-Eye Masks | Amazon | $17.60 | $22.00 | 20% | Beauty | routine | S10 | 01:50Z
140. Grace & Stella Under-Eye Masks | Amazon | $18.95 | $27.95 | 32% | Beauty | routine | S10 | 01:50Z
141. Skin1004 Hyalu-Cica Sun Serum | Amazon | $12.99 | $17.89 | 27% | Beauty | routine | S6 | 01:47Z
142. Skin1004 Hyalu-Cica Sun Serum | Ulta | $15.60 | $26.00 | 40% | Beauty | inflated (padded "was" vs Amazon's $17.89) | S6 | 01:47Z
143. La Roche-Posay Lipikar AP+ Cream | Walmart | $17.23 | $21.99 | 22% | Beauty | routine | S6 | 01:47Z
144. La Roche-Posay Lipikar AP+ Cream | Amazon | $20.99 | $22.99 | 9% | Beauty | inflated (9% off, and $3.76 more than Walmart) | S6 | 01:47Z
145. Charlotte Tilbury Lip Cheat Liner | Amazon | $19.60 | $28.00 | 30% | Beauty | routine | S1 | 01:41Z
146. Salt & Stone Body Wash | Amazon | $28.80 | $36.00 | 20% | Beauty | routine | S10 | 01:50Z
147. Touchland Hand Sanitizer (5-set) | Amazon | $36.00 | $45.00 | 20% | Beauty | routine | S10 | 01:50Z

### Fashion, bags & luggage
148. Ugg Classic Micro | Amazon | $97.99 | $139.95 | 30% | Fashion | routine | S1,S8 | 01:41Z
149. Ugg Tasman II Slippers | Amazon | $101.95 | $135.00 | 24% | Fashion | routine | S8 | 01:49Z
150. Ugg Tazz II | Ugg | $99.99 | $150.00 | 33% | Fashion | routine | S6 | 01:47Z
151. **DROPPED** — Hoka Arahi 8 (women's) | Zappos | $97.50 | $150.00 | 35% | Fashion | S1 | 01:41Z
152. Alo Accolade Crew Neck Pullover | Alo Yoga | $96.00 | $138.00 | 30% | Fashion | routine | S1 | 01:41Z
153. Bombas Solid Ankle Socks (4-pack) | Bombas | $37.80 | $56.00 | 33% | Fashion | routine | S10 | 01:50Z
154. Baggu Standard Reusable Bag | Baggu | $12.00 | $16.00 | 25% | Bags | routine | S10 | 01:50Z
155. Lands' End Canvas Pocket Tote | Lands' End | $29.56 | $39.95 | 26% | Bags | routine | S10 | 01:50Z
156. Bagsmart Expandable Puffy Tote | Amazon | $22.60 | $29.99 | 25% | Bags | routine | S8 | 01:49Z
157. Samsonite Freeform 2-Piece Luggage | Amazon | $199.99 | $279.99 | 29% | Bags | routine | S1 | 01:41Z
158. Travelhouse 4-Piece Hardshell Set | Walmart | $89.99 | $188.98 | 52% | Bags | strong | S6 | 01:47Z
159. Brooklyn Home Foldable Rolling Tote | Walmart | $19.00 | $49.99 | 62% | Bags | strong | S6 | 01:47Z
160. Hulken Original Rolling Tote (medium) | Target | $88.00 | $110.00 | 20% | Bags | routine | S7 | 01:47Z

### Toys & kids
161. LEGO Botanicals Succulents | Amazon | $27.99 | $49.99 | 44% | Toys | strong | S1 | 01:41Z
162. LEGO Botanicals Mini Bonsai Trees | Amazon | $44.99 | $64.99 | 31% | Toys | routine | S10 | 01:50Z
163. LEGO Botanicals Happy Plants | Amazon | $18.00 | $22.50 | 20% | Toys | routine | S3 | 01:44Z
164. LEGO Star Wars Millennium Falcon | Amazon | $68.00 | $85.00 | 20% | Toys | routine | S3 | 01:44Z
165. Magna-Tiles Classic 32-Piece Set | Amazon | $34.99 | $49.99 | 30% | Toys | routine | S1 | 01:41Z
166. Toniebox 2 Pokémon Starter Set | Target | $99.00 | $149.99 | 34% | Toys | routine | S7 | 01:47Z
167. **DROPPED** — Toniebox 2 Bluey Starter Set | Target | $99.00 | $149.99 | 34% | Toys | S1 | 01:41Z
168. 3Doodler Start+ Essentials 3D Pen | Amazon | $39.99 | $52.81 | 24% | Toys | routine | S10 | 01:50Z

### Outdoors, fitness & everyday
169. Yeti M20 Hopper Backpack Cooler | Amazon | $211.25 | $325.00 | 35% | Outdoors | new low (S8: lowest price ever) | S8 | 01:49Z
170. Stanley Quencher H2.0 Tumbler | Amazon | $22.50 | $45.00 | 50% | Outdoors | strong | S10 | 01:50Z
171. Owala FreeSip 24oz Bottle | Amazon | $22.79 | $29.99 | 24% | Outdoors | routine | S1,S10 | 01:50Z
172. Fit & Fresh Insulated Lunch Bag | Amazon | $12.99 | $35.99 | 64% | Outdoors | strong | S8 | 01:49Z
173. Therabody Theragun Mini (3rd gen) | Target | $154.99 | $219.99 | 30% | Fitness | routine | S7 | 01:47Z
174. Liquid I.V. Sugar-Free Packets | Amazon | $16.60 | $23.72 | 30% | Fitness | routine | S10 | 01:50Z
175. Vital Proteins Collagen Peptides | Amazon | $30.09 | $38.99 | 23% | Fitness | routine | S10 | 01:50Z
176. Nodpod Gentle Pressure Sleep Mask | Amazon | $28.50 | $38.00 | 25% | Fitness | routine | S10 | 01:50Z
177. AncestryDNA Genetic Test Kit | Amazon | $29.00 | $99.00 | 71% | Everyday | strong | S1,S10 | 01:50Z
178. She's Birdie 3.0 Safety Alarm | Amazon | $22.46 | $29.94 | 25% | Everyday | routine | S1,S10 | 01:50Z
179. Energizer AA Batteries (32-count) | Amazon | $14.99 | $19.99 | 25% | Everyday | routine | S1,S10 | 01:50Z
180. Perilogics In-Flight Phone Mount | Amazon | $9.99 | $12.99 | 23% | Everyday | routine | S1 | 01:41Z

## Dropped on purpose (uncertain → left out)

- **PicassoTiles 100-Piece Magnetic Tiles** — S8 read $34.99 off $49.99, S10 read $27.99 off $39.99
  for the same ASIN within minutes. Two prices for one listing is not a checked price.
- **Ring Battery Doorbell 2K at $38.99 off $99.99** (S1) — a different listing from the $77.59 off
  $199.99 one (S8) that I did ship; I could not tell which SKU each referred to, so only the S8 read
  is on the site.
- **Apple Watch SE 3 at $213 off $298** (S9, a second ASIN) — contradicts the $179/$249 read I
  shipped; dropped rather than show a shopper two Amazon prices for one watch.
- **Ninja SLUSHi at $169 off $319**, **Beats Studio Pro $99**, **Hisense 65" $228**, **Crock-Pot
  7qt $31**, **Shark Detect Lift-Away $144**, **Gourmia 8qt $39**, **PS5 DualSense $54**, **Xbox
  controller $49**, **Crocs Cozzzy $25**, **Costco Switch 2 / Sonos Arc Ultra / Dyson HushJet**,
  **Anker SOLIX C1000**, **EcoFlow DELTA 3800**, **HP OMEN 35L**, **Lenovo Legion Pro 7i**,
  **ABS Cyclone M**, **Razer Iskur V2 X**, **Hot Wheels / Barbie / Monster Jam Target toys**,
  **Dash Cotton Candy Maker** — read in a search-result summary with a price but **no product URL**
  I could verify, so they are not on the site.
- **Kasa Smart Plug Mini** — the only link the source gave was a brand-store (`/clp/`) page, not a
  product page.
- **Streaming subscription offers** (HBO Max, Disney+/Hulu, Apple TV+, Starz, AMC+) — these are
  service promos without a product list price that adds up to a percentage; out of scope for a
  product deal grid.
- **Hbezon 64-inch floor lamp ($249.99 off $555.99, Target, S7)** — the "usual" price looked padded
  but I had no second source to prove it, and I would not ship it graded as honest either way.

## Totals

**178 shipped deals · 14 stores · 17 aisles.** Stores: Amazon, Walmart, Target, Best Buy, B&H Photo,
Newegg, Dell, Ulta Beauty, Ugg, Alo Yoga, Bombas, Baggu, Lands' End, Lola Blankets.

Verdict mix as the site computes it: **13 new low, 65 strong, 89 routine, 11 inflated.**
Thirteen products are sold by more than one of these stores, so the site links those listings and
marks which store is actually cheapest — three of the eleven "inflated" calls come out of exactly
that comparison.

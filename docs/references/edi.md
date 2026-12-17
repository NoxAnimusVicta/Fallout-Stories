# Fallout EDI and transactions — P151

**P805** · [Current economy and price rules](economy.md) · Use accepted local quotes once. Historical values remain evidence only.

SGR governs economic procedures. Caps remain the currency. Fallout game values and the 668-item roster provide anchors; no credit-to-cap conversion is assumed. Current item catalogue `shop` values are campaign baseline retail (three times source game value), not manufacturing cost. A quoted local price is not multiplied twice.

## Regional and location ratings

These are campaign economic assignments, not values claimed from OWB scripts. Greater Dayglow/NCR border economy: regional EDI5. TJ district locations: Zona Rio4, Centro5, Otay5, Zona Norte6, La Mesa6, Playas6, El Canal7. All satisfy ±3. Rating describes infrastructure and supply access, not how nice or lawful a district is. Existing district housing quotes incorporate their local quality, claim and location; retain them as final quotes.

Normal imports: manufactured guns, ammunition, chems, cigarette packs and replacement components unless an actual producer has been established. Local-source categories: Playas landed catch, La Mesa locally raised produce/feed, Otay locally recovered scrap/reconditioned components. Reselling imports in a local shop is not local production. No blanket ×0.5 for everything in a workshop. TJ has no blanket major-import category: establish all three tests (cannot produce, essential, no substitute) for a specific good and location before applying ×2.

| Category | Market formula |
|---|---|
| Ordinary imported goods, rarity0–3 | Baseline retail × EDI/5 |
| Rare goods, rarity4+ | Baseline retail × (EDI+5)/10 |
| Produced at source | Baseline retail × .5 instead of import multiplier |
| Essential major import | Applicable import price ×2 |
| Property | Baseline × (11−EDI)/5; baseline EDI6 |

Condition then applies once, followed by seller disposition for a purchase. See condition.md. At sale, do not discount the market ceiling for friendship and then negotiate it again; use the market value and selling rules. Rare status requires an actual rarity assignment, not price alone. Round the final total to nearest cap, halves up. Quote quantity and condition before commitment.

Historical receipts and already-posted bounties remain fixed. A pre-existing local quote can be transported between markets only after recording its source location, category and condition and reversing its original multiplier. Vehicle Serviceable values and district home prices are local finished quotes, not raw catalogue bases. No additional military retail markup is added to them. For a new vehicle quote use the source local price × destination/source EDI factor for the same category/condition.

## Selling

Local market value is the ceiling before negotiation. EDI1–2:2 Difficulty; 3–4:1 Challenge+1 Difficulty; 5–6:2 Challenge; 7–8:2 Challenge+1 Difficulty; 9–10:3 Challenge.

| Net result | Fraction of local market value |
|---|---|
| 3+ Success | 100% |
| 2 Success | 85% |
| 1 Success | 70% |
| No Success/Failure | 55% |
| 1 Failure | 40% |
| 2 Failure | 30% |
| 3+ Failure | 20% |

Chosen Advantage may add 5 percentage points each; otherwise the player's outside-combat recovery default applies. Threat may reduce price 5 points each, with floor50% for successful sales and20% for failed sales. Record other chosen narrative spends instead of applying both. Triumph may exceed ordinary ceiling or create a useful contact; Despair gives no offer and produces an active adverse event, not a completed lowball sale. A failed offer can be refused; no goods or caps change until accepted. Buyer disposition modifies the check with appropriate Boost/Setback. Do not silently auto-spend the player's symbols. Old flat half-game-value resale is superseded for new sales.

Disposition purchase multipliers, using SGR's dedicated social table: Champion .7; Honored .8; Friendly .8; Warm .9; Neutral1; Cool1.1; Unfriendly1.2; Hostile1.5; Nemesis2 or more with an actual quote. Relationship is not automatic access to restricted stock.

Restricted acquisition uses Streetwise with location modification: EDI1–2 upgrade twice,3–4 once,5–6 unchanged,7–8 downgrade once,9–10 twice. Downgrading is red-to-purple, not removing dice. The check cannot create stock that does not exist. Military availability also depends on faction, model, surplus status and actual contacts.

## Repairs and services

Use Fallout cap inputs with SGR materials, skill and EDI procedures. When a service already has a final local tariff, retain that provenance and do not apply EDI again. At a new location apply the ratio of destination/source multipliers. Condition materials use the intact New-equivalent base and the item's import/local category; labor uses standard-import EDI and the quoted craftsman's rate. Do not charge both a flat job labor tariff and hourly labor for the same work.

Operations founding costs and ordinary supplies use import EDI; property/leases use inverse property EDI. Criminal operation revenue uses import EDI; applicable legitimate location-based revenue uses property EDI. Each project must identify its baseline and whether quoted NET already includes staff, supplies and manager costs. Unconverted Star Wars fees are not cap quotes.

## P153 — Player approval

Player explicitly approved TJ general EDI5 and district values: Zona Río4; Centro5; Otay5; Zona Norte6; La Mesa6; Playas6; El Canal7. These are now established campaign ratings. Use the district rating when the location is known and general5 otherwise. The published 3.3.0 reference already contains these numerical values; this entry records subsequent approval, not a price or resource change. No time advanced.


## Current Last Resort tariffs — Centro, EDI 5

| Purchase | Caps |
|---|---:|
| Room, one night | 12 |
| Beer | 15 |
| Grilled radroach meal | 21 |
| Purified water, 250 mL glass | 20 |
| Packaged purified water | 60 |
| Cigarettes, pack of 20 | 36 |
| Vodka bottle | 15 |

These are final local prices; do not apply EDI twice. Lodging uses the property formula: 10 × (11−5)/5 = 12. The room correction applies after the already-paid 8 January night; historical 10-cap receipts remain unchanged. Other listed retail prices use Centro’s import factor of 1.

The glass price is the agreed bulk-water tariff, not a measurement of a Fallout tin. Estimated delivered bulk supply costs 1,200 caps per 20 L: 15 caps of water per 250 mL serving, sold for 20. The 5-cap difference is gross margin before other overheads, not guaranteed net profit. This is a campaign estimate with EDI already included; the withdrawn 10-cap glass is not an active price.

One meal, five beers, one glass of purified water and one room night cost 128 caps per day. Three days cost 384; one cigarette pack adds 36, for 420 total. No new purchase occurs merely by consulting this table.


## P805 retail with P326 source anchors

The economy PDF pages1 and8 expressly establish Fallout4 as common baseline, not raw mixed-game prices or NewVegas retail. Pages6-8 require at least two comparable Fallout4 anchors for missing items, with estimates labelled. This supersedes the erroneous P322 mechanical-tier and P324 NewVegas price amendments; historical transcripts remain unchanged.

Current ordinary unmodified handgun values: see [handgun prices](handgun-prices.json) for complete estimate rationale and source provenance.

| Gun | FO4 base or estimated equivalent | New retail | Good / Used, Centro, Neutral | Status |
|---|---:|---:|---:|---|
| 9mm pistol | 35 | 210 | 158 | Estimate: FO4 pipe pistol20 and base10mm45 |
| .357 Magnum revolver | 40 | 150 | 113 | Estimate: FO4 pipe revolver25 and plain .4499 |
| 10mm pistol | 45 | 270 | 203 | Catalogue I301 base profile |
| .44 revolver | 99 | 371 | 278 | Verified plain FO4 .44 profile |

Estimate placement reflects specified ordinary weapon designs; exact35/40 are GM judgments, not lore-confirmed values or calculated manufacturing costs. Do not invent shortages to justify them. New retail already includes the P805 adjustment to the former tripled price. Apply EDI, SGR condition and disposition once; final total half-up. Existing PDF bargaining, old condition discounts and per-shot expenditure remain superseded by laterSGR/accepted ammo rules. Keep other goods on their existing documented prices, not a blanket new normalization. No resource change or purchase occurred.

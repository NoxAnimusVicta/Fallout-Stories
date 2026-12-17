# Sources and conversion boundaries

**P805** · [Current economy and price rules](docs/references/economy.md) · Use accepted local quotes once. Historical values remain evidence only.

[Current checkpoint and references](README.md). Earlier release notes below document their own dates and balances.

## Campaign rules

Explicit Fallout amendments take precedence, followed by the supplied Standard Galactica Ruleset, then unchanged EotE. The older conversion PDF is superseded where current rules differ. The Fallout Campaign Economy retains price-anchor provenance; SGR EDI governs new transactions. Current accepted amendments are consolidated in docs/references/current-rules.md and docs/references/special.md and take precedence over older PDF wording. These are original conversion documents, not copies of the EotE sourcebook. The user's Edge of the Empire core rulebook supplies the underlying game engine; it is not distributed here.

The app uses the approved silhouette 2 wearable-vehicle approach, integer round-up hull damage after Armour, suit Brawn/Agility replacement and training override. Removing the Force does not remove the six EotE characteristics. SPECIAL is a doubled display of retained ratings, with the separately approved Blade Technique damage and Perception-based Piloting amendments.

## Economic dataset

`docs/catalogue.json` contains 668 selected Fallout 4 / add-on records: 483 corroborated across two references, 184 checked in one reference and one selected base profile. Each includes a stable ID, game, source URL, item URL when available, evidence code and cross-reference when available. Source values are game base values; the campaign's 3× shop multiplier is homebrew. It is not a claim about every in-game vendor quote.

Primary reference compilation: [Independent Fallout Wiki](https://fallout.wiki/). Cross-check compilation: [Gamer Guides Fallout 4 database](https://www.gamerguides.com/fallout-4/database). Exact item/table links remain on every record; consult those rather than interpreting these home pages as item citations. Services, wages and unconfirmed estimates are in the separate economy PDF, clearly distinguished from confirmed item values.

No Fallout 4 combat stats are automatically converted into EotE weapon profiles. The radiation icon is original SVG artwork with PNG derivatives. Ling’s supplied aviator portrait is retained unchanged. No other campaign’s character or private content is bundled. UI structure was informed by [Cyberpunk Stories](https://github.com/NoxAnimusVicta/Cyberpunk-Stories); its private campaign content and character were not copied.


## Interface palette

The Pip-Boy phosphor accent is RGB (20, 255, 23), #14ff17, obtained by rounding Fallout 4's documented normalized defaults (0.08, 1.0, 0.09) to 8-bit RGB. See [STEP's Pipboy INI reference](https://stepmodifications.org/wiki/Guide:Fallout4Prefs_INI/Pipboy). The lighter green glass, border and secondary-text shades are an adaptation for a readable web companion, informed by [this Fallout 4 screenshot](https://cdn.supersoluce.com/file/docs/docid_5289d3278f152fc42c00002b/elemid_4ee9faa20a2fe93d0e000010/fallout-4-023.jpg). Reference artwork is not bundled. The phone icon uses an original simple radiation trefoil in yellow (#f6cf45) on blue (#164b7a).

## Session 1 advancement and state

The supplied Standard_Galactica_Ruleset.md, XP Allocation → Session XP (lines3221–3223), establishes 5 /10–15 /20–25 XP bands and 25 maximum. Session 1 awarded 10 unrestricted XP, spent in Session 2 on Grit and Rapid Reaction. Session 2 awards another 10 for a major objective achieved through investigation and deception. Session 3 awards 10 for the Pacheco combat and completed bounty; downtime is included, not a separate award. The source ruleset is not redistributed. At the end of Session 3: 110 starting + 30 earned = 140, all spent. Session 4 adds 25: 165 total, 140 spent, 25 available. Danny and Vincent each earn and spend 20, reaching 130 total. See the Session 4 ledger for career-skill purchases. The SGR triggered Obligation reset takes Old Life from 15 to 5; no next-session Destiny refresh.

The crew’s pipe pistols use the EotE slugthrower profile. Ling and Vincent’s 10mm pistols now use the standard blaster-pistol combat profile, reskinned as ballistic weapons without a stun setting, with campaign-specific calibre/capacity. They are not claimed Fallout game damage conversions. Ordinary firearm supply now uses Stocked/Low/Critical/Empty. Magazine capacity sets replenishment cost, not a per-attack expenditure. Played sales and expenses are itemized in the dated session ledgers; the Session 5 ledger controls current balances.

Public summaries contain played events and disclosed information only. Private narrator plans, full transcripts and raw source documents remain local.

## Ling — release 3.0.0

Human creation: EotE core pp.48,80,92–94. Gunslinger career skills and talents: Fly Casual pp.30–33. Published row/column placement retained; campaign vertical prerequisites replace connections. Core pp.210–211 govern two-weapon attacks. P172 supersedes the historical per-pistol round expenditure with abstract supply; both declared firing weapons count as used. The primary sourcebooks are not redistributed.

Pistols use the core slugthrower pistol combat profile (p.160), with a campaign .38 configuration. P092 supersedes the original 12-round capacity: semiautomatic, five-round fixed internal magazines, stripper-clip or loose-round loading. Equipment and 20 caps were the starting allocation, not currency conversion. Historical release 3.3.0 recorded 1,019 caps and 26 total rounds. Release 3.6.0 records 27 caps and both pistols Stocked. P199 retired the old spare credit; it is not an additional reserve. Old Life: Denver Triad replaces the abstract Loyalty baseline and is 15 after Session 3 growth. No extra XP from backstory or Obligation.

## Session 2 and TJ references

See the public Session 2 ledger for exact played transactions and advancement. The favour is a campaign agreement, not a purchasable game item. The TJ guide distinguishes installed base OWB ownership from campaign districts, criminal influence and estimated housing prices. No private faction plans, NPC mechanics, observer saves or exact transcripts are included. Cigarettes use the existing catalogue; a working used flip lighter uses the Fallout 4 base-value comparison of 12 caps, with campaign retail 36: [Flip lighter](https://fallout.fandom.com/wiki/Flip_lighter_%28Fallout_4%29).

P151: Complete supplied SGR review is documented in [SGR Audit](docs/references/sgr-audit.md). Explicit Fallout amendments > SGR > unchanged EotE. EDI governs future quotes and selling; historical receipts are preserved. Monthly stimpak recovery replaces the old daily window. Improved Quick Draw D2 has been purchased. Source catalogue values are retained; its legacy fixed resale shortcut is superseded.

Session 3 receipts, current tariffs and played-event summary are in the separate public references. Current reloads are narrative/free or one maneuver per pistol when mechanically forced. Weather consistency and radiation-storm handling are campaign adaptations; hidden forecasts, observer saves and exact transcripts remain local.


## Session 4 equipment and art

Current handgun profiles use EotE Core Table 5-5, printed page 160 (PDF page 169), with descriptions on pages 161–162. Economic prices use the established Fallout 4 baseline, never EotE credit-price ratios or raw New Vegas values multiplied by the Fallout 4 markup. The 9mm and .357 prices are explicit estimates; see handguns.md and handgun-prices.json for anchors. Older played receipts remain historical.

The new supplied Ling and Vincent 10mm portraits, Taller Moreno exterior and Otay weighbridge illustration are retained byte-for-byte. Artwork is not evidence of additional owned equipment. Unmet characters and private observer records are excluded.


## Session 5 closure and reference additions

Release 3.11.0 closes Session 5 at 16 January 2275 06:50. SGR Session XP (lines 3221–3223) supports Ling25 and Danny/Vincent15 each, unspent. Ling190 total/165 spent/25 available; companions145/130/15. Old Life triggered and resets to5 under lines3016–3035; its narrative source persists. No new session/Destiny refresh. Historical award-time totals above are not current balances.

The broad armoury preserves its proposed/established distinctions and per-item source register. The robot and Pip-Boy prices are adopted campaign estimates derived from Fallout4 anchors, with EDI and condition applied once. They are not asserted canonical vendor quotes or current local stock. The source catalogue remains unchanged. VATS-assisted Aim was adopted separately; no device is added to inventory. Private records and forecasts remain excluded.

## Session 6 · Release 3.12.0

The SGR Session XP section (lines 3221–3223) places significant combat or objectives in the 10–15 band. Ling earned 10 for the two contracts. The player chose a separate 5 XP support award for each companion. The SGR growth table (lines 3016–3035) adds 5 after a clean roll. No new session roll or Destiny refresh is included.

The travel estimates, draw timing and operating expenses are campaign rulings. The armory revisions and fictional ordnance table use the adopted Session 6 references. The user supplied the pipe yard exterior and crew photograph. Both JPEGs are reproduced unchanged. Historical ledger entries describe conditions when recorded.

## Release 3.12.1

The player supplied the portrait of Amalia and the exterior of Foto Iris. Both are available offline in World. The three prints are still awaiting collection.

## Release 3.13.0

Session 7 · 18 January 2275, 12:12 PM. Ling manages operating funds. Current cash is 8,458 caps including the 94 previously listed separately. Danny has 2,131 and Vincent has 2,194. The rest of the sheet is the Session 6 snapshot.

Current Centro prices · Fusion Core 6,000 · Missile 250 · Splattercannon 2,025. The current campaign prices override older reference values. P663, P768 and P783 retain the original game values as provenance. P798 updates campaign magazine sizes. Earlier session logs reflect the recorded balances at the time.

# Fallout armoury — broad catalogue v1.1

Prepared for Ling's TJ campaign, P336. Started during Session 5 and revised during Session 6. No equipment acquired, stock created, prices retroactively charged or time advanced.

**Existing profiles remain established. New profiles, ammunition estimates and recharge conventions below are proposed campaign specifications.** P526 adopts W026 and the handling corrections documented below. This is a reference catalogue, not today's shop inventory. No unique/legendary weapons are treated as ordinary retail stock.

## Governing documentation

1. **[Current rules](current-rules.md)**: accepted ammunition, two-weapon/Auto-fire, personal/vehicle scale and SGR precedence. It supersedes old conversion and economy mechanics.
2. **[Campaign economy](economy.pdf)**, pp1,6–8 and item/source roster: Fallout4 common price baseline; normal retail =3× source value; at least two comparable FO4 anchors for estimates. The existing668-record roster is the foundation, not newly claimed research.
3. **[EDI](edi.md)** and **[Condition](condition.md)**: current regional/district multipliers, condition, disposition and SGR sales. Do not use the economy PDF's superseded barter, condition or per-shot rules.
4. **[Handgun prices](handgun-prices.json) and [profiles](handguns.md)**: preserve P326 pistol prices and P320 mechanics. **The custom equipment section** preserves the Desert Eagles separately below.
5. Supplied **EotE Core Rulebook**, printed160–164 (PDF169–173): weapon templates; qualities checked against the preceding gear section. **Standard_Galactica_Ruleset.md**: skill classification, attachments, condition, counted thrown explosives and explicit Multi-Scale. Fallout's accepted counted limited ordnance overrides SGR's narrative missile supply.

## Reading the catalogue

Damage is base personal-scale damage, plus net Successes; subtract soak separately for each hit. Every range below is **personal scale**, including Extreme. Heavy appearance does not grant vehicle-scale damage. No listed firearm has Multi-Scale. Breach1 on launchers and the anti-materiel rifle is explicit; Pierce ratings below 10 do not reduce vehicle Armour.

L=Ranged Light, H=Ranged Heavy, G=Gunnery. Qualities are EotE/SGR qualities, not Fallout videogame perks. Cumbersome compares against underlying Brawn (half displayed Strength): each missing point **increases difficulty**, not upgrades it. HP is unused attachment capacity in this offered configuration; included benefits are not a second free attachment. Weapon weights are campaign SGR carry kilograms, not extracted Fallout pounds or precise real-world measurements.

New and Good/Used prices assume **Centro EDI5, neutral seller**, weapon only, no ammunition. Good/Used is mechanically Undamaged. For a new market: ordinary rarity0–3 price×EDI/5; rare rarity4+ price×(EDI+5)/10; then condition and disposition once. Rarity assignments here are campaign estimates. Military access is separate; there is no invented blanket military markup.

Condition factors: Pristine1.2; New1; Good/Used.75; Fair.5; Poor.30 default; Scrap.125 default. Round only the final total half-up. Fair adds1Setback; Poor upgrades once; Scrap upgrades once plus1Setback and risks permanent jam on Despair. Selling uses the SGR table in [EDI](edi.md), never a guaranteed fraction of these asking prices.

## Ammunition and reloads

For ordinary firearms, one fight costs **one supply step per gun fired**, regardless of attacks or number of hits. Replenish one step with one listed magazine-equivalent. Empty→Stocked costs three steps; Low→Stocked one. The table's restock amount is neither ammunition included in the gun price nor a per-attack charge. A carried magazine's capacity is an accounting specification, not a new bullet counter.

Stocked ammunition complications cost Despair; Low2Threat/Despair; Critical1Threat/Despair. Spend symbols deliberately. Apply the accepted shared-calibre exhaustion exception on Despair when already Low/Critical. Ordinary narrative reloads are free; forced ordinary reloads cost one maneuver per gun. Smaller magazines are cheaper under this already-approved abstraction; do not invent per-shot tracking to compensate.

Launchers use **counted projectiles** and Limited Ammo1; their ammunition column is per projectile, not per-fight supply. Grenades are also individually counted: frag I334150caps, plasma I373405caps, pulse I381300caps, Molotov I35960caps atCentro, not extra free Blast ammunition. Their separate attack profiles are outside this firearm catalogue.

Gatling laser:500charges =one core, so one restored step costs600caps, not300,000. A core cannot simultaneously power armour and a weapon. This extends the accepted magazine-equivalent convention to cores. Recharger rifle's proposed exception costs no consumable, but requires Prepare1 before each attack, representing recharge; no additional supply ladder. Its seven-charge specification is descriptive, not seven free actions.

## Combat use and balance

Auto-fire increases difficulty once and activates extra hits at2Advantage each. For two eligible one-handed automatic weapons, apply the accepted paired rule from Current Rules: pay for the secondary hit first; subsequent2Advantage Auto-fire activations yield the approved pair of hits. Guns Blazing only removes the dual-weapon increase. None of the new guns grants that talent, Paired Weapons, Jury Rigged, Superior or installed attachment mods for free.

Two-handed SMGs use Ranged Heavy and cannot be freely dual-wielded. The compact10mm SMG and Type80 are explicitly one-handed options. Prepare1 costs a preparation maneuver before every attack, including subsequent rounds; ordinary bolt/lever cycling is otherwise narrative. Blast on shotguns is a purchased effect, not extra pellet hits: use ordinary Blast activation and eligible nearby targets, no automatic cone, cover negation or automatic second-barrel hit. Successful Blast normally costs2Advantage; the missed-attack option costs3 and uses Blast base damage. Do not claim individual pellets bypass soak.

Laser/plasma weapons have no imported stun setting, automatic disintegration, energy-specific soak bypass or damage added twice. Heavy repeaters use portable Fallout power/fuel assemblies; the E-Web's external generator and three-action tripod setup are not inherited. Listed Cumbersome still applies. Ordinary guns, rifles and automatics have no Breach, except the explicitly adopted W026 anti-materiel rifle with Breach1. No calibre automatically grants Pierce or Vicious.

All new numeric profiles are explicit reskins/adjustments. At one net Success against soak4, ordinary pistols cause2–5 wounds, standard rifles4–6, and the heavy support tiers substantially more; Auto-fire still needs its harder check and symbol expenditure. The diagnostics in the companion JSON are arithmetic checks, **not a claim of exhaustive simulation or equal-cost optimization**. The prior attachment-aware Auto-fire study remains relevant: automatic Advantage and multiple hits can be powerful.

## Sidearms

| Weapon | Skill | D / Crit | Range | Qualities | HP / kg | Capacity / ammo | New / Good caps | Restock caps |
|---|---|---|---|---|---|---|---|---|
| W001 Pipe pistol (Denver pattern) | L | 4 / 5 | Short | — | 0 / 1 | 5 / .38 | 60 / 45 | 15 |
| W002 Pipe revolver | L | 5 / 4 | Short | — | 1 / 2 | 6 / .45 | 75 / 56 | 36 |
| W003 9mm pistol | L | 5 / 4 | Medium | — | 2 / 1 | 13 / 9mm | 105 / 79 | 39 |
| W004 10mm pistol | L | 6 / 3 | Medium | — | 3 / 1 | 12 / 10mm | 135 / 101 | 72 |
| W005 .357 Magnum revolver | L | 6 / 3 | Medium | — | 3 / 1 | 6 / .357 | 120 / 90 | 36 |
| W006 .44 revolver | L | 7 / 3 | Medium | — | 3 / 2 | 6 / .44 | 297 / 223 | 54 |
| W007 .45 Auto pistol | L | 6 / 3 | Medium | — | 3 / 1 | 7 / .45 | 180 / 135 | 42 |
| W008 Hunting revolver | L | 8 / 3 | Medium | Cumbersome 3 | 2 / 2 | 5 / .45-70 | 450 / 338 | 45 |
| W009 12.7mm pistol | L | 8 / 3 | Medium | Cumbersome 3 | 2 / 2 | 7 / 12.7mm | 420 / 315 | 84 |
| W010 Type 80 automatic pistol | L | 5 / 3 | Medium | Auto-fire; Inaccurate 1 | 2 / 1.16 | 20 / 7.62x25 | 300 / 225 | 120 |

## SMGs

| Weapon | Skill | D / Crit | Range | Qualities | HP / kg | Capacity / ammo | New / Good caps | Restock caps |
|---|---|---|---|---|---|---|---|---|
| W011 Improvised .38 SMG | H | 5 / 4 | Short | Auto-fire; Inaccurate 1 | 2 / 3 | 24 / .38 | 135 / 101 | 72 |
| W012 9mm SMG | H | 5 / 3 | Medium | Auto-fire | 3 / 3 | 30 / 9mm | 240 / 180 | 90 |
| W013 10mm SMG (compact) | L | 6 / 3 | Short | Auto-fire; Inaccurate 1 | 2 / 2 | 30 / 10mm | 300 / 225 | 180 |
| W014 .45 submachine gun | H | 6 / 3 | Medium | Auto-fire | 3 / 4 | 50 / .45 | 327 / 245 | 300 |

## Rifles

| Weapon | Skill | D / Crit | Range | Qualities | HP / kg | Capacity / ammo | New / Good caps | Restock caps |
|---|---|---|---|---|---|---|---|---|
| W015 Pipe rifle | H | 7 / 5 | Medium | Cumbersome 2 | 1 / 5 | 12 / .38 | 90 / 68 | 36 |
| W016 Varmint rifle | H | 7 / 4 | Long | — | 3 / 3 | 5 / 5.56 | 135 / 101 | 30 |
| W017 Hunting rifle | H | 8 / 3 | Long | — | 3 / 4 | 5 / .308 | 165 / 124 | 45 |
| W018 Service rifle | H | 9 / 3 | Long | — | 4 / 4 | 20 / 5.56 | 300 / 225 | 120 |
| W019 Combat rifle (.45 semiauto) | H | 9 / 3 | Long | — | 4 / 4 | 20 / .45 | 351 / 263 | 120 |
| W020 Assault carbine (5mm) | H | 8 / 3 | Medium | Auto-fire | 3 / 3 | 24 / 5mm | 450 / 338 | 72 |
| W021 Assault rifle (5.56 automatic) | H | 9 / 3 | Long | Auto-fire; Cumbersome 3 | 4 / 6 | 30 / 5.56 | 600 / 450 | 180 |
| W022 Handmade rifle (semiauto) | H | 9 / 3 | Long | — | 4 / 4 | 10 / 7.62 rifle | 408 / 306 | 60 |
| W023 Lever-action rifle | H | 9 / 3 | Long | — | 3 / 4 | 5 / .45-70 | 603 / 452 | 45 |
| W024 Marksman carbine | H | 9 / 3 | Long | Accurate 1 | 3 / 4 | 20 / 5.56 | 570 / 428 | 120 |
| W025 Sniper rifle (.308) | H | 10 / 3 | Extreme | Cumbersome 2; Prepare 1 | 3 / 5 | 5 / .308 | 660 / 495 | 45 |
| W026 Anti-materiel rifle | H | 12 / 2 | Extreme | Cumbersome 3; Breach 1; Prepare 1 | 3 / 8 | 8 / .50 rifle | 1050 / 788 | 96 |

## Shotguns

| Weapon | Skill | D / Crit | Range | Qualities | HP / kg | Capacity / ammo | New / Good caps | Restock caps |
|---|---|---|---|---|---|---|---|---|
| W027 Single-barrel shotgun | H | 7 / 3 | Short | Blast 3 | 1 / 3 | 1 / 12 gauge | 75 / 56 | 9 |
| W028 Double-barrel caravan shotgun | H | 8 / 3 | Short | Blast 4 | 2 / 4 | 2 / 12 gauge | 117 / 88 | 18 |
| W029 Lever-action shotgun | H | 8 / 3 | Short | Blast 4 | 2 / 4 | 5 / 20 gauge | 210 / 158 | 30 |
| W030 Hunting shotgun | H | 8 / 3 | Short | Blast 4 | 3 / 4 | 5 / 12 gauge | 255 / 191 | 45 |
| W031 Combat shotgun | H | 8 / 3 | Short | Blast 4 | 3 / 4 | 8 / 12 gauge | 270 / 203 | 72 |
| W032 Riot shotgun | H | 8 / 3 | Short | Blast 4 | 3 / 5 | 12 / 12 gauge | 450 / 338 | 108 |

## Support

| Weapon | Skill | D / Crit | Range | Qualities | HP / kg | Capacity / ammo | New / Good caps | Restock caps |
|---|---|---|---|---|---|---|---|---|
| W033 Light machine gun (5.56) | H | 11 / 3 | Long | Auto-fire; Cumbersome 3; Pierce 1 | 4 / 7 | 90 / 5.56 | 900 / 675 | 540 |
| W034 Minigun | G | 15 / 2 | Long | Auto-fire; Cumbersome 4; Pierce 2; Vicious 1 | 4 / 9 | 500 / 5mm | 1146 / 860 | 1500 |
| W035 Flamer | H | 8 / 2 | Short | Burn 3; Blast 8 | 2 / 6 | 100 / fuel | 411 / 308 | 300 |

## Energy

| Weapon | Skill | D / Crit | Range | Qualities | HP / kg | Capacity / ammo | New / Good caps | Restock caps |
|---|---|---|---|---|---|---|---|---|
| W036 Laser pistol | L | 6 / 3 | Medium | — | 3 / 1 | 30 / fusion cell | 207 / 155 | 270 |
| W037 Short laser rifle | H | 9 / 3 | Medium | — | 4 / 3 | 30 / fusion cell | 231 / 173 | 270 |
| W038 Plasma pistol | L | 7 / 3 | Medium | — | 3 / 2 | 30 / plasma | 369 / 277 | 450 |
| W039 Short plasma rifle | H | 10 / 3 | Medium | Cumbersome 2 | 4 / 5 | 30 / plasma | 462 / 347 | 450 |
| W040 Gauss rifle | H | 12 / 2 | Long | Pierce 2; Cumbersome 3; Prepare 1 | 3 / 6 | 7 / 2mm | 684 / 513 | 210 |
| W041 Gatling laser | G | 15 / 2 | Long | Auto-fire; Cumbersome 4; Pierce 2; Vicious 1 | 4 / 9 | 500 / core charge | 1500 / 1125 | 600 |
| W042 Recharger rifle | H | 6 / 4 | Medium | Prepare 1 | 2 / 3 | 7 / recharge | 360 / 270 | 0 |

## Launchers

| Weapon | Skill | D / Crit | Range | Qualities | HP / kg | Capacity / ammo | New / Good caps | Restock caps |
|---|---|---|---|---|---|---|---|---|
| W043 Grenade rifle (40mm) | H | 8 / 4 | Long | Blast 6; Limited Ammo 1 | 2 / 4 | 1 / 40mm | 540 / 405 | 60 / projectile |
| W044 Missile launcher | G | 20 / 2 | Extreme | Blast 10; Cumbersome 3; Breach 1; Prepare 1; Limited Ammo 1 | 4 / 7 | 1 / missile | 942 / 707 | 75 / projectile |
| W045 Fat Man | G | 20 / 2 | Long | Blast 15; Breach 1; Cumbersome 4; Prepare 1; Limited Ammo 1 | 2 / 9 | 1 / mini nuke | 1500 / 1125 | 300 / projectile |

## Item-by-item provenance and adjustments

C/S/B refer to the existing roster evidence grades; none establishes regional availability. Selected-profile references describe the specified configuration only. Every Estimate states its two FO4 comparison anchors and judgment; no New Vegas price is multiplied into this economy.

**W001 Pipe pistol (Denver pattern) — Source value with campaign configuration; base 20.** Anchors: FO4 pipe pistol20; I301. Existing five-round semiautomatic campaign pattern; not the twelve-round FO4 receiver. Mechanical basis: Slugthrower pistol, unchanged. Existing.

**W002 Pipe revolver — Source-checked selected profile; base 25.** Anchors: FO4 pipe revolver25. Plain FO4 revolver price; additional damage and better crit over crude pipe pistol are adaptation. Mechanical basis: Slugthrower pistol: +1 damage, crit4, HP1. Proposed campaign adaptation.

**W003 9mm pistol — Estimate; base 35.** Anchors: FO4 pipe pistol20; I301. P326 approved estimate between pipe20 and10mm45; preserve existing price. Mechanical basis: Light blaster pistol, no stun. Existing.

**W004 10mm pistol — Roster B; base 45.** Anchors: I301. Selected45 base profile, not equipped50; P320 profile retained. Mechanical basis: Blaster pistol, no stun. Existing.

**W005 .357 Magnum revolver — Estimate; base 40.** Anchors: FO4 pipe revolver25; FO4 plain .4499. P326 approved estimate; ordinary civilian revolver, below premium .44. Mechanical basis: Blaster pistol, no stun. Existing.

**W006 .44 revolver — Source-checked selected profile; base 99.** Anchors: FO4 plain .4499. P326 source-checked plain .44; not Kellogg's named pistol. Mechanical basis: Heavy blaster pistol, no stun. Existing.

**W007 .45 Auto pistol — Estimate; base 60.** Anchors: I301; FO4 plain .4499. Estimate between ordinary10mm45 and heavy .4499; exact60 is judgment, not a New Vegas conversion. Mechanical basis: Blaster pistol, no stun. Proposed campaign adaptation.

**W008 Hunting revolver — Estimate; base 150.** Anchors: FO4 plain .4499; I353. Estimate between .4499 and .45-70 lever rifle201; large-frame hunting sidearm. No free scope bonus. Mechanical basis: Heavy blaster pistol: +1 damage, Cumbersome3, HP2. Proposed campaign adaptation.

**W009 12.7mm pistol — Estimate; base 140.** Anchors: FO4 plain .4499; I307. Estimate above heavy revolver99 and below assault rifle182; uncommon heavy semiauto. Mechanical basis: Heavy blaster pistol: +1 damage, Cumbersome3, HP2. Proposed campaign adaptation.

**W010 Type 80 automatic pistol — Estimate; base 100.** Anchors: FO4 plain .4499; I398. Revised FO4-based estimate near .4499 and SMG109; replaces no accepted purchase. Previous675 Good quote used FO3 anchors and remains a withdrawn proposal. Mechanical basis: IR-5 Intimidator, Dangerous Covenants41-42. Proposed campaign adaptation.

**W011 Improvised .38 SMG — Estimate; base 45.** Anchors: FO4 pipe pistol20; I398. Estimate above crude pistol20, below manufactured SMG109; stocked two-hand workshop pattern. Mechanical basis: IR-5: Heavy skill, shorter range, crit4, heavier. Proposed campaign adaptation.

**W012 9mm SMG — Estimate; base 80.** Anchors: I301; I398. Estimate between factory sidearm45 and .45 SMG109; basic stocked9mm automatic. Mechanical basis: IR-5: remove Inaccurate, Heavy skill, HP3. Proposed campaign adaptation.

**W013 10mm SMG (compact) — Estimate; base 100.** Anchors: I301; I398. Estimate between10mm45 and .45 SMG109; compact one-hand profile trades reach/accuracy for portability. Mechanical basis: SE-14r: Short, Inaccurate1, no stun. Proposed campaign adaptation.

**W014 .45 submachine gun — Roster C; base 109.** Anchors: I398. FO4 ordinary drum-fed SMG109, not unique Spray n Pray. Mechanical basis: SE-14r: Heavy skill, HP3, weight4, no stun. Proposed campaign adaptation.

**W015 Pipe rifle — Estimate; base 30.** Anchors: FO4 pipe pistol20; I345. Estimate for a stocked improvised weapon between pistol20 and hunting rifle55; not Danny's pistol. Mechanical basis: Slugthrower rifle, unchanged. Proposed campaign adaptation.

**W016 Varmint rifle — Estimate; base 45.** Anchors: FO4 pipe pistol20; I345. Estimate below hunting rifle55 and above improvised pistol20; small bolt-action utility rifle. Mechanical basis: Slugthrower rifle: crit4, Long, remove Cumbersome, HP3. Proposed campaign adaptation.

**W017 Hunting rifle — Roster C; base 55.** Anchors: I345. FO4 hunting rifle55. Scoped/advanced receivers are not included. Mechanical basis: Blaster rifle: damage8, HP3, no stun. Proposed campaign adaptation.

**W018 Service rifle — Estimate; base 100.** Anchors: I345; I320. Estimate between hunting55 and combat117; standard semiautomatic infantry rifle. Mechanical basis: Blaster rifle, no stun. Proposed campaign adaptation.

**W019 Combat rifle (.45 semiauto) — Roster C; base 117.** Anchors: I320. FO4 ordinary combat rifle117. Automatic receiver is a separate configuration. Mechanical basis: Blaster rifle, no stun. Proposed campaign adaptation.

**W020 Assault carbine (5mm) — Estimate; base 150.** Anchors: I320; I307. Estimate between combat117 and assault182 for compact military automatic. Mechanical basis: Heavy blaster rifle: damage8, Medium, no Cumbersome, HP3. Proposed campaign adaptation.

**W021 Assault rifle (5.56 automatic) — Estimate; base 200.** Anchors: I307; I342. Estimate: FO4 assault182 and handmade136 anchor military rifle price; automatic configuration premium18 above182 is explicit estimate. Mechanical basis: Heavy blaster rifle: damage9. Proposed campaign adaptation.

**W022 Handmade rifle (semiauto) — Roster C; base 136.** Anchors: I342. FO4 handmade136; generic western example is a campaign availability decision, not a Nuka-World plot import. Mechanical basis: Blaster rifle, no stun. Proposed campaign adaptation.

**W023 Lever-action rifle — Roster C; base 201.** Anchors: I353. FO4 lever-action201 retained even where cheaper rifles have similar combat stats. Mechanical basis: Blaster rifle: HP3, no stun. Proposed campaign adaptation.

**W024 Marksman carbine — Estimate; base 190.** Anchors: I320; I307. Estimate190 above combat117/assault182 for selected precision configuration; includes sight benefit once. Mechanical basis: Blaster rifle: Accurate1, HP3, no stun. Proposed campaign adaptation.

**W025 Sniper rifle (.308) — Estimate; base 220.** Anchors: I345; I339. Estimate220 near Gauss228, above basic hunting55, for precision rifle/optic package. Mechanical basis: Heavy blaster rifle: no Auto-fire, Extreme, Prepare1, HP3. Proposed campaign adaptation. P526 handling correction adopted: Cumbersome2.

**W026 Anti-materiel rifle — Estimate; base 350.** Anchors: I339; I357. Estimate between Gauss228 and minigun382 for a specialist heavy precision weapon; ordinary ball ammunition, no explosive effect. Mechanical basis: Light repeater: +1 damage, crit2, Breach1, Extreme, no Auto-fire, Cumbersome3, Prepare1. Full combat profile adopted P526; personal-scale damage retained. P526 handling correction adopted: Cumbersome3.

**W027 Single-barrel shotgun — Estimate; base 25.** Anchors: Double-barrel39; I345. Estimate below double-barrel39 and hunting55; simple one-barrel field gun. Mechanical basis: Slugthrower rifle: crit3, Short, Blast3, no Cumbersome. Proposed campaign adaptation.

**W028 Double-barrel caravan shotgun — Source-checked selected profile; base 39.** Anchors: Double-barrel39. Selected ordinary FO4 short double-barrel39; caravan styling is adaptation. No free Linked attack. Mechanical basis: Flame projector: crit3, Blast4, no Burn, weight4. Proposed campaign adaptation.

**W029 Lever-action shotgun — Estimate; base 70.** Anchors: Double-barrel39; I320. Estimate between double39 and combat rifle117 for manually repeating shotgun. Mechanical basis: Flame projector: crit3, Blast4, no Burn, weight4. Proposed campaign adaptation.

**W030 Hunting shotgun — Estimate; base 85.** Anchors: Double-barrel39; I320. Estimate between double39 and combat117; pump-action, unmodified tube. Mechanical basis: Flame projector: crit3, Blast4, no Burn, HP3. Proposed campaign adaptation.

**W031 Combat shotgun — Estimate; base 90.** Anchors: Double-barrel39; I320. Estimate90 between39/117; disputed FO4 values65/94/87 are NOT averaged or marked confirmed. Mechanical basis: Flame projector: crit3, Blast4, no Burn, HP3. Proposed campaign adaptation.

**W032 Riot shotgun — Estimate; base 150.** Anchors: I320; I307. Estimate between combat117 and assault182; specialised semiautomatic drum-fed shotgun. Greater price does not imply greater per-hit damage. Mechanical basis: Combat-shotgun adaptation: capacity12, weight5; no Auto-fire. Proposed campaign adaptation.

**W033 Light machine gun (5.56) — Estimate; base 300.** Anchors: I307; I357. Estimate between assault182 and minigun382 for belt/drum support gun. Mechanical basis: Light repeating blaster with Cumbersome reduced to3. Proposed campaign adaptation. P526 handling correction adopted: Cumbersome3.

**W034 Minigun — Roster C; base 382.** Anchors: I357. FO4 minigun382. Price does not grant access or make its ammunition cheap. Mechanical basis: Heavy repeating blaster; portable Fallout assembly replaces external generator/tripod setup. Proposed campaign adaptation. P526 handling correction adopted: Cumbersome4.

**W035 Flamer — Roster C; base 137.** Anchors: I332. FO4 flamer137; fuel units are economic inventory units, not litres. Mechanical basis: Flame projector, unchanged. Proposed campaign adaptation.

**W036 Laser pistol — Source-checked selected profile; base 69.** Anchors: Laser gun69. Selected FO4 pistol configuration69; not every laser configuration uses this price. Mechanical basis: Blaster pistol, no stun. Proposed campaign adaptation.

**W037 Short laser rifle — Source-checked selected profile; base 77.** Anchors: Prima short laser rifle77. Primary-guide configuration: standard capacitor, short barrel/stock, standard sights, no muzzle. Mechanical basis: Blaster carbine, no stun. Proposed campaign adaptation.

**W038 Plasma pistol — Source-checked selected profile; base 123.** Anchors: Plasma gun123. Selected plain pistol configuration123; no automatic disintegration or armour bypass. Mechanical basis: Heavy blaster pistol, no stun. Proposed campaign adaptation.

**W039 Short plasma rifle — Source-checked selected profile; base 154.** Anchors: Prima short plasma rifle154. Primary-guide configuration: standard capacitor, short barrel/stock and sights. Mechanical basis: Bowcaster damage/range: no Knockdown or cocking maneuver, HP4. Proposed campaign adaptation. P526 handling correction adopted: Cumbersome2.

**W040 Gauss rifle — Roster C; base 228.** Anchors: I339. FO4 Gauss228; charging becomes Prepare1, not free rifle damage plus extra attack. Mechanical basis: Heavy blaster rifle: damage12/crit2, Pierce2, Prepare1, no Auto-fire. Proposed campaign adaptation.

**W041 Gatling laser — Estimate; base 500.** Anchors: I357; I339. Estimate500 above minigun382/Gauss228 for sustained energy support. Disputed332/750/804 values not confirmed or averaged. Mechanical basis: Heavy repeating blaster; portable integrated core replaces external generator setup. Proposed campaign adaptation. P526 handling correction adopted: Cumbersome4.

**W042 Recharger rifle — Estimate; base 120.** Anchors: Laser gun69; I339. Estimate between laser69 and Gauss228 for integral recharge equipment; weaker output pays for zero ammunition bill. Mechanical basis: Light blaster pistol: Heavy skill, damage6, Prepare1; recharge convention below. Proposed campaign adaptation.

**W043 Grenade rifle (40mm) — Estimate; base 180.** Anchors: I334; I358. Estimate180 between a frag50 and missile launcher314; reusable grenade delivery system. Mechanical basis: Frag grenade payload, rifle skill/range, reloadable launcher. Proposed campaign adaptation.

**W044 Missile launcher — Roster C; base 314.** Anchors: I358. FO4 single-tube launcher314, dumbfire round; no lock-on receiver included. Mechanical basis: Missile tube: remove Guided3, LimitedAmmo1 not6. Proposed campaign adaptation.

**W045 Fat Man — Roster C; base 500.** Anchors: I330. FO4 standard Fat Man500; no MIRV or legendary multiplier. Mechanical basis: Thermal detonator payload: crit2, no Vicious4, launcher handling/range. Proposed campaign adaptation. P526 handling correction adopted: Cumbersome4.

## Ammunition anchors

| Ammunition | Base / unit | Centro retail / unit | Evidence |
|---|---:|---:|---|
| .38 | 1 | 3 | Roster C: I002. Existing catalogue ammunition value. |
| .45 | 2 | 6 | Roster C: I004. Existing catalogue ammunition value. |
| 10mm | 2 | 6 | Roster C: I007. Existing catalogue ammunition value. |
| .44 | 3 | 9 | Roster C: I003. Existing catalogue ammunition value. |
| .45-70 | 3 | 9 | Roster C: I005. Existing catalogue ammunition value. |
| 5.56 | 2 | 6 | Roster C: I009. Existing catalogue ammunition value. |
| .308 | 3 | 9 | Roster C: I001. Existing catalogue ammunition value. |
| 5mm | 1 | 3 | Roster C: I010. Existing catalogue ammunition value. |
| 7.62 rifle | 2 | 6 | Roster C: I011. Existing catalogue ammunition value. |
| .50 rifle | 4 | 12 | Roster C: I006. Existing catalogue ammunition value. |
| 12 gauge | 3 | 9 | Roster C: I027. Existing catalogue ammunition value. |
| fuel | 1 | 3 | Roster C: I014. Existing catalogue ammunition value. |
| fusion cell | 3 | 9 | Roster C: I016. Existing catalogue ammunition value. |
| plasma | 5 | 15 | Roster C: I025. Existing catalogue ammunition value. |
| 2mm | 10 | 30 | Roster C: I008. Existing catalogue ammunition value. |
| missile | 25 | 75 | Roster C: I021. Existing catalogue ammunition value. |
| mini nuke | 100 | 300 | Roster C: I020. Existing catalogue ammunition value. |
| 9mm | 1 | 3 | Estimate: .38 I002=1;10mm I007=2. Estimate: economical common pistol cartridge, same tier as .38. |
| .357 | 2 | 6 | Estimate: 10mm I007=2;.44 I003=3. Estimate: intermediate revolver cartridge below .44. |
| 12.7mm | 4 | 12 | Estimate: .44 I003=3;.50 rifle I006=4. Estimate: heavy pistol ammunition; same price does not mean interchangeable with .50 rifle. |
| 7.62x25 | 2 | 6 | Estimate: 10mm I007=2;.308 I001=3. Estimate: manufactured high-velocity pistol round, not FO4 7.62 rifle ammunition. |
| 20 gauge | 2 | 6 | Estimate: 10mm I007=2;shotgun I027=3. Estimate: smaller shotshell; cannot feed12-gauge guns. |
| 40mm | 20 | 60 | Estimate: frag grenade I334=50;missile I021=25. Estimate: smaller explosive cartridge below missile25 and hand grenade50. |
| core charge | 0.4 | 1.2 | Derived: Fusion Core I017=200 for500charges. Derived economic division only; 500charges use one600-cap core, never500cores. |
| recharge | 0 | 0 | Special: Integral recharger. No external consumable. Prepare1 between attacks represents recharge; power-system failures remain repair events. |

Common/rare ammunition assignments for EDI are in the JSON. Rarity6: plasma,2mm,missiles,mini-nukes,cores and40mm. Others rarity3 for quoting this catalogue; these are proposed market assignments. No weapon-condition discount applies to fresh ammunition. .50 rifle,12.7mm pistol,.50AE,7.62 rifle and7.62×25 are distinct supplies even when prices coincide.

## Preserved custom weapons and unresolved older proposals

- **Desert Eagle .44** is already adopted: L,D7,Crit3,Medium,Cumbersome2,HP2,approx2kg,8rounds .44. Its explicitly adopted old quote remains **2,400 New /1,800 Good**,72caps per supply step. That price is a legacy exception, not a FO4-normalized anchor. Do not use it to price ordinary .44 revolvers or silently change an accepted price. A normalised replacement would need a separate explicit correction.
- **Desert Eagle .50 AE** uses Ranged Light, Damage 8, Crit 3, Medium range, Cumbersome 3, **Pierce 3** (adopted P535), two hard points and a capacity of seven. New proposed FO4-equivalent value150 gives450New/338Good; anchors ordinary .4499 and assault rifle182, estimate for heavy semiautomatic construction. Proposed .50AE ammunition base4/retail12, anchored .443 and .50 rifle4, gives84caps/step. This ammunition is not .50BMG.
- **Hellsing firearms — adopted P529:** Casull D10/Crit2/Medium/Cumbersome4/Breach1/Vicious1, HP2,6rounds,6kg. Breach replaces Pierce. Jackal D12/Crit2/Breach1/Vicious2; remaining Jackal specifications and both commission/ammunition prices are not yet established. Both use signature fictional ammunition and personal-scale damage, without Multi-Scale. Current owner: [Hellsing Firearms.json](Hellsing%20Firearms.json), superseding the old P288 proposal. No acquisition or shop availability is implied.
- Type80's old675Good price was a proposal based on FO3 values. The225Good FO4-normalized estimate above is a revised proposal, not a retroactive transaction. Its actual base mechanics are the IR-5 comparison; the accepted paired-Auto-fire rule does not itself prove the old Type80 price was adopted.
- Combat shotgun and Gatling laser were expressly excluded from the668 confirmed-value benchmark because profiles disagreed. They remain **estimates with independent anchors** here, not new confirmed records. New energy entries explicitly select pistol/short-rifle configurations rather than reuse named legendary equipment values.

## Source register

- [Riot shotgun](https://fallout.fandom.com/wiki/Riot_shotgun): semiautomatic, 12-round drum; no Auto-fire quality.

- Local economic owner: [Campaign economy](economy.pdf) pp1,6–8; original668-record catalogue retained unchanged in docs/catalogue.json. Individual item URLs and both reference sites retained in the companion JSON for roster-derived entries.
- Local rules: [Current rules](current-rules.md); [EDI](edi.md); [Condition](condition.md); Handgun Prices.json; Handgun Profiles P320.json; The custom equipment section; Type80 proposal.md; Dual Auto-fire Attachment Balance.md. Earlier superseded mechanical/economic paragraphs are historical.
- EotE Core Rulebook supplied PDF: Table5-5 printed160/PDF169, gear qualities and descriptions160–164. New profiles list every material template adjustment; EotE credit costs do not determine caps.
- [Dangerous Covenants](https://www.imadeyoursite.com/Edge/Dangerous%20Covenants.pdf), printed41–42, IR-5/SE-14r: previously inspected campaign research, not a newly claimed full-book review.
- [Fallout4 rifles table](https://www.gamerguides.com/fallout-4/database/weapons/rifles): configuration/capacity and roster cross-check.
- [Fallout4 pistols table](https://www.gamerguides.com/fallout-4/database/weapons/pistols): plain .4499, pipe20/revolver25, capacities. Equipped10mm50 does not replace chosen base45.
- [Prima official-guide rifle configurations](https://primagames.com/eguides/fallout-4-eguide/inv/guns/non-automatic-rifles): short laser rifle77 and short plasma rifle154 with named parts.
- [Laser gun](https://fallout.fandom.com/wiki/Laser_gun_%28Fallout_4%29), [plasma gun](https://fallout.fandom.com/wiki/Plasma_gun_%28Fallout_4%29), [Fallout4 weapon table](https://fallout.fandom.com/wiki/Fallout_4_weapons): selected pistol identities/capacities. Repeated conflicting entries are not averaged.
- [Gatling laser](https://fallout.fandom.com/wiki/Gatling_laser_%28Fallout_4%29) and [Gamer Guides entry](https://www.gamerguides.com/fallout-4/database/weapons/energy/gatling-laser):500charges/core, conflicting332/804 price evidence; estimate retained.
- [Shotgun reference](https://wiki.eso-ui.com/index.php/Category%3AFallout_4_-_Weapons): double-barrel39/two-shell and combat8-shell examples; does not resolve combat price conflict.
- [New Vegas weapon table](https://fallout.fandom.com/wiki/Fallout%3A_New_Vegas_weapons), [10mmSMG](https://fallout.fandom.com/wiki/10mm_submachine_gun_%28Fallout%3A_New_Vegas%29), [hunting revolver](https://fallout-archive.fandom.com/wiki/Hunting_revolver): identities/calibres and example capacities only, not economic conversions. Where a precise capacity is not independently verified, the listed capacity is the chosen campaign configuration.
- [Type80 physical specification](https://modernfirearms.net/en/handguns/handguns-en/china-semi-automatic-pistols/tip-80-eng/):20-round magazine,1.16kg as retained from prior research. A Fallout adaptation, not the Shanxi Type17.

## Validation and limits

45 firearm entries; unique IDs; integer final cap quotes; anchors required for every new estimated weapon price; all initial four pistol prices retained;10mm72caps/step and Gatling600caps/step asserted. Weapon damage, skill, qualities and weights are campaign conversions, not Fallout videogame statistics. Inventory, balances, health, XP, weather, world sim and session boundaries unchanged. The special weapons appendix is not included in the45 count.

## P526 adopted handling audit

The anti-materiel rifle is adopted at Damage12, Crit2, Extreme personal range, Breach1, Cumbersome3, Prepare1; personal damage scale, no Multi-Scale. Pierce is replaced, not stacked. Existing price, capacity, weight and hardpoints remain unchanged. Breach2 ammunition is not adopted.

Cumbersome still compares to underlying Brawn, half displayed Strength. Ratings2/3/4/5 therefore require Strength4/6/8/10 respectively to avoid increased difficulty. Cumbersome4 is the benchmark for portable miniguns, Gatling lasers and the Fat Man. Cumbersome5 is reserved for exceptionally large or unwieldy weapons beyond that group; no current catalogue firearm retains5. These are Fallout handling judgments, not revised printed EotE statistics.

Adopted corrections: .308 sniper3 to2; anti-materiel5 to3; light machine gun4 to3; minigun5 to4; short plasma rifle3 to2; Gatling laser5 to4; Fat Man5 to4. The sniper/plasma are shoulder weapons below the anti-materiel burden; the LMG is below rotary support guns. Fat Man remains demanding but does not require peak Strength merely to handle without penalty.

Reviewed and retained: pipe rifle2 (crude balance); bulky assault rifle3; Gauss rifle3; missile launcher3; hunting revolver3 and12.7mm pistol3 (large one-handed weapons); adopted Desert Eagle .44=2 and .50AE=3. The unapproved bespoke6kg Casull remains Cumbersome4 because controlling that mass as a one-handed pistol is unusually demanding; it remains a proposal, not a newly adopted weapon. Handling reflects grip, balance and bulk, not just weight or damage. Weapons with no Cumbersome remain unchanged. Attachments keep their stated effects; no free brace or harness is granted.

Scope: all45 catalogue firearms and the custom/adopted sidearm appendix audited. Historical transcripts, resolved encounters and archived Ronin records are not rewritten. No prices, ammunition costs, character resources, time or session status change. Catalogue JSON and Markdown are synchronized; this is reference maintenance, not an app deployment.

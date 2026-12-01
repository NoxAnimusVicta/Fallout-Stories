# Fallout Stories

[Open Ling’s companion](https://noxanimusvicta.github.io/Fallout-Stories/?release=3.10.0#character)

Release **3.10.0** is a compact, read-only character sheet: Character, Talents, Inventory, World, Assets and Journal. Health, injuries and active effects are in Character. World contains People grouped by faction, Places with expandable artwork, and Ongoing threads and favours; Assets holds property and vehicles. Tap talents for their full rules. Ling opens automatically, with his aviator portrait and blue radiation icon.

Current checkpoint: **14 January 2275, 7:30 AM**, Taller Moreno. **127 caps; 0/12 wounds; 0/13 strain; 25 available XP; 17 cigarettes.** Both 10mm pistols are Stocked. Session 4 is complete; Old Life: Denver Triad resets to 5. Danny and Vincent each earned and spent 20 XP; their sheets are under World → People → Denver Triad. New portraits show Ling and Vincent’s current guns. Shared stores are expandable under Assets; the garage remains an occupied claim, not registered ownership.

Narrator bookkeeping, award justifications, build audits and recovery-roll history are kept outside the character payload. Public rules and reference documents remain separate from the sheet.

GitHub Pages serves `main /docs`. Run `node --test tests/*.test.js`, `node build.mjs`, and `node server.mjs` for localhost:4173. In Safari: Share → Add to Home Screen. Open online once for updates before offline use.

## Campaign documentation

- [Current rules](docs/references/current-rules.md): active amendments, abstract ammunition, paired Auto-fire, training, injuries and recovery.
- [SGR audit](docs/references/sgr-audit.md), [SPECIAL and ranges](docs/references/special.md), [condition](docs/references/condition.md), [EDI](docs/references/edi.md).
- [TJ districts and housing](docs/references/tijuana.md), [civilian vehicles](docs/references/vehicle-prices.md), [military vehicles and aircraft](docs/references/military-vehicle-prices.md).
- [Session 1 history](docs/references/ling-session-01.md) and [Session 2 history](docs/references/ling-session-02.md) are dated receipts, not current balances. [Session 3](docs/references/ling-session-03.md) is historical. [Session 4](docs/references/ling-session-04.md) is the current closing ledger.

The bundled conversion/economy PDFs are baseline references. Current rules supersede conflicting ammunition and other mechanics; EDI and condition govern future quotes. The 668-item catalogue retains source values, not universal live vendor prices. Proposed Type 80 equipment has not been purchased or added to Ling's sheet. Private transcripts, migration ledgers and narrator/world intelligence are not published.

- [Current handgun profiles and pricing](docs/references/handguns.md): EotE reskins with the established Fallout 4 price baseline. Missing models are labelled estimates.

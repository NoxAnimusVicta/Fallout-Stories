import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {validateCharacter,skillPool} from '../docs/rules.js';
import {talentColumns} from '../docs/class-reference.js';
const load=async()=>JSON.parse(await readFile(new URL('../docs/character.json',import.meta.url),'utf8'));
test('current sheet preserves Ling build, talents and reconciled checkpoint',async()=>{
 const {character:c}=await load();validateCharacter(c);
 assert.equal(c.name,'Ling');assert.equal(c.career,'Smuggler');assert.equal(c.specialization,'Gunslinger');
 assert.equal(c.session.number,5);assert.equal(c.session.status,'complete');assert.equal(c.xp,5);assert.equal(c.totalXp,190);
 assert.equal(c.caps,2141);assert.equal(c.wounds,0);assert.equal(c.strain,0);assert.equal(c.strainThreshold,14);assert.equal(c.woundThreshold,12);
 assert.equal(c.obligation,5);assert.equal(c.obligationType,'Old Life: Denver Triad');assert.equal(c.spentXp+c.xp,c.totalXp);assert.equal(c.destinyRemaining,1);assert.equal(c.power.owned,false);
 assert.deepEqual(skillPool(c,'Ranged Light'),{ability:1,proficiency:3});
 assert.equal(Object.values(c.skills).reduce((n,s)=>n+s.rank,0),11);
 assert.deepEqual([...c.acquiredTalentNodes].sort(),['A1','B1','B2','C1','C2','D1','D2']);
 for(const node of c.acquiredTalentNodes){const col='ABCD'.indexOf(node[0]),row=Number(node[1])-1;if(row)assert.ok(c.acquiredTalentNodes.includes(node[0]+row));assert.ok(c.talents.some(t=>t.name===talentColumns[col][row].name));}
 assert.equal(c.favours.length,1);assert.equal(c.favours[0].status,'Fulfilled');
 assert.equal(c.inventory.find(i=>i.id==='ling-cigarettes').cigarettesRemaining,3);
 assert.equal(c.inventory.some(i=>i.id==='ling-beer'),false);
 assert.equal(c.weapons.length,2);for(const w of c.weapons){assert.equal(w.damage,6);assert.equal(w.capacity,12);assert.equal(w.auto,false);assert.equal(w.supply,'Stocked');assert.equal(w.ready,true);assert.equal(w.loadedOnly,false);assert.equal('loaded' in w,false);assert.equal('cost' in w,false);}
 assert.equal(c.portrait,'./assets/ling-10mm-p331.jpg');
});
test('player payload omits internal bookkeeping, and UI does not render it',async()=>{
 const record=await load();const c=record.character;const app=await readFile(new URL('../docs/app.js',import.meta.url),'utf8');
 assert.equal(record.release,'ling-3.11.2');
 for(const k of ['ammo','ammoMigration','creationLedger','xpLedger','advancementLedger','recoveryLog','trainingPools','weightNote','medicalTracking'])assert.equal(k in c,false,k);
 for(const term of ['xpView','recoveryView','Reference Notes','Rules & References','editCharacter','editSkills','localStorage','setItem('])assert.equal(app.includes(term),false,term);
 assert.equal(c.notes,'');
 const publicText=JSON.stringify({...c,portrait:''});
 for(const term of ['Ronin','Hamilton','Elena','private/','human rules','Awarded once','no automatic Boost'])assert.equal(publicText.includes(term),false,term);
 assert.ok(app.includes('modal(t.name'));assert.ok(talentColumns[2][0].text.includes('up to ranks'));
});

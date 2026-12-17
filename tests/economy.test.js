import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {quote} from '../docs/rules.js';
import {marketPrice,basketPrice,marketSubtotal} from '../docs/sgr.js';
const read=async path=>JSON.parse(await readFile(new URL('../docs/'+path,import.meta.url),'utf8'));
test('retail and estimates share half-up settlement',async()=>{
 const items=await read('catalogue.json');
 for(const x of items)if(x.shop!=null&&!x.referenceOnly){
  for(const edi of [4,5,6,7])assert.equal(quote(x,1,edi/5),marketPrice(x.shop,{edi}));
 }
 assert.equal(quote({shop:100},1,1,.3),70);
 assert.equal(quote({shop:9},1,.8),7);
 assert.equal(basketPrice([{base:9,category:'local'},{base:9,category:'local'}]),9);
 assert.equal(marketSubtotal(9,{category:'local'}),4.5);
 assert.throws(()=>quote(items.find(x=>x.id==='I053')));
 assert.throws(()=>quote({shop:123},0));
});
test('current prices and robot keys',async()=>{
 const items=await read('catalogue.json'),robots=(await read('references/robot-prices.json')).robots;
 assert.equal(robots.length,20);assert.equal(new Set(robots.map(x=>x.id)).size,20);
 assert.ok(robots.every(x=>/^BOT\d{3}$/.test(x.id)));
 const core=await read('references/armoury.json');
 assert.ok(!core.weapons.some(x=>x.id==='W021'));
 assert.equal(core.weapons.find(x=>x.id==='W004').newCentro,270);
 assert.equal(items.find(x=>x.id==='I141').shop,120);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {marketPrice,saleValue,trainingPool,upgradeDifficulty,componentDurability,stimpakHealing,conditionCrossings} from '../docs/sgr.js';
test('EDI commodity/property directions and local replacement',()=>{
 assert.equal(marketPrice(100,{edi:1}),20);assert.equal(marketPrice(100,{edi:10}),200);
 assert.equal(marketPrice(100,{edi:5,category:'property'}),120);
 assert.equal(marketPrice(100,{edi:6,category:'property'}),100);
 assert.equal(marketPrice(100,{edi:10,category:'local'}),50);
 assert.equal(marketPrice(100,{edi:1,category:'rare'}),60);
 assert.equal(marketPrice(100,{edi:5,majorImport:true,condition:.75}),150);
 assert.throws(()=>marketPrice(100,{edi:11}));
});
test('SGR sales use net outcome, deliberate spends and bounded price',()=>{
 assert.equal(saleValue(100,{successes:1}),70);assert.equal(saleValue(100,{}),55);
 assert.equal(saleValue(100,{successes:1,priceThreat:10}),50);
 assert.equal(saleValue(100,{failures:3,priceThreat:2}),20);
 assert.equal(saleValue(100,{successes:3,priceAdvantage:2}),100);
 assert.throws(()=>saleValue(100,{successes:1,failures:1}));
});
test('training tables and upgrades beyond purple pool',()=>{
 assert.deepEqual(trainingPool(1,'holistic'),{difficulty:0,challenge:0});
 assert.deepEqual(trainingPool(5,'dangerous'),{difficulty:3,challenge:3});
 assert.deepEqual(trainingPool(4,'focused',{characteristic:true}),{difficulty:4,challenge:0});
 assert.deepEqual(trainingPool(4,'dangerous',{characteristic:true}),{difficulty:0,challenge:4});
 assert.deepEqual(upgradeDifficulty(3,4),{difficulty:1,challenge:3});
 assert.throws(()=>trainingPool(3,'holistic',{characteristic:true}));
});
test('component ceil, monthly dose schedule and threshold-crossing boundaries',()=>{
 assert.equal(componentDurability(22),3);assert.equal(componentDurability(22,true),6);
 assert.deepEqual([0,1,2,3,4,5,6].map(stimpakHealing),[5,4,3,2,1,0,0]);
 assert.equal(conditionCrossings(21,22,22),1);assert.equal(conditionCrossings(22,23,22),0);
});

test('round whole cap quotes at exact halves',()=>{
 assert.equal(marketPrice(45,{edi:7,condition:.5}),32)
 assert.equal(saleValue(45,{successes:1}),32)
})

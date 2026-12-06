import test from 'node:test';
import assert from 'node:assert/strict';
import {assertCleanText,validateText} from '../validate-text.mjs';
test('published text sources contain valid, correctly decoded UTF-8',async()=>assert.ok(await validateText()>30));
test('encoding guard catches separators, punctuation and escaped corruption',()=>{
  for(const s of ['Smuggler \u00C2\u00B7 Gunslinger','\u00E2\u20AC\u201D','Armer\u00C3\u00ADa','bad\uFFFD','bad\u0081',String.raw`Smuggler \u00c2\u00b7`]) assert.throws(()=>assertCleanText(s));
});
test('encoding guard preserves Spanish names and intended punctuation',()=>{
  assert.doesNotThrow(()=>assertCleanText('Smuggler \u00B7 Gunslinger; Armer\u00EDa Duarte; Ofelia Barrag\u00E1n; 10\u201315; Ling\u2019s'));
});

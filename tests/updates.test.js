import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const source=(await readFile(new URL('../docs/updates.js',import.meta.url),'utf8')).replace('export function','function');
async function run(latest,href='https://example.test/app/#social',offline=false){
 const moves=[],events={};
 const context={URL,Date,AbortSignal,document:{visibilityState:'visible',addEventListener:(n,f)=>events[n]=f,querySelector:()=>null},window:{addEventListener:(n,f)=>events[n]=f},navigator:{serviceWorker:{addEventListener:(n,f)=>events[n]=f}},location:{href,replace:u=>moves.push(u)},fetch:async(u,o)=>{assert.equal(o.cache,'no-store');if(offline)throw Error('offline');return {ok:true,json:async()=>({version:latest})};}};
 vm.runInNewContext(source+";watchUpdates('3.7.1');",context);
 await new Promise(r=>setImmediate(r));return {moves,events};
}
test('new releases refresh once and preserve current tab',async()=>{const {moves,events}=await run('3.7.2');assert.equal(moves.length,1);assert.equal(new URL(moves[0]).hash,'#social');await events.controllerchange();assert.equal(moves.length,1);});
test('current release and offline reopening do not reload',async()=>{assert.equal((await run('3.7.1')).moves.length,0);assert.equal((await run('3.7.2',undefined,true)).moves.length,0);});
test('stale deployment cannot cause reload loop',async()=>{assert.equal((await run('3.7.2','https://example.test/app/?updated=3.7.2#character')).moves.length,0);});

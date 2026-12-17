// Pure rule calculations. These never mutate the published character record.
const finite=(n,min=0)=>{if(!Number.isFinite(n)||n<min)throw Error('Invalid rule input');return n;};
export function ediFactor(edi,category='standard'){
 if(!Number.isInteger(edi)||edi<1||edi>10)throw Error('EDI must be 1–10');
 const factors={standard:edi/5,rare:(edi+5)/10,local:.5,property:(11-edi)/5};
 if(!Object.hasOwn(factors,category))throw Error('Unknown market category');return factors[category];
}

export const roundCaps=n=>Math.round(finite(n)+Number.EPSILON*n*4);
export function marketSubtotal(base,{edi=5,category='standard',condition=1,majorImport=false,disposition=1,quantity=1}={}){
 finite(base);finite(condition);finite(disposition);
 if(!Number.isSafeInteger(quantity)||quantity<1)throw Error('Quantity must be a positive whole number');
 if(majorImport&&!['standard','rare'].includes(category))throw Error('Major import requires an import category');
 return finite(base*ediFactor(edi,category)*condition*(majorImport?2:1)*disposition*quantity);
}
export function marketPrice(base,options={}){return roundCaps(marketSubtotal(base,options));}
export function basketPrice(lines){
 let total=0,correction=0;
 for(const line of lines){
  const next=marketSubtotal(line.base,line)-correction,sum=total+next;
  correction=(sum-total)-next;total=sum;
 }
 return roundCaps(total);
}
export function saleValue(market,{successes=0,failures=0,priceAdvantage=0,priceThreat=0}={}){
 for(const n of [market,successes,failures,priceAdvantage,priceThreat])finite(n);
 if(successes&&failures)throw Error('Use net results');
 const rate=successes>=3?1:successes===2?.85:successes===1?.7:failures>=3?.2:failures===2?.3:failures===1?.4:.55;
 const pct=Math.min(100,Math.max(successes?50:20,Math.round(rate*100)+5*(priceAdvantage-priceThreat)));
 const total=market*pct/100;
 return roundCaps(total);
}
export function upgradeDifficulty(purple,upgrades){
 let red=0;for(let i=0;i<upgrades;i++){if(purple){purple--;red++;}else purple++;}return {difficulty:purple,challenge:red};
}
export function trainingPool(target,tier,{characteristic=false}={}){
 if(!Number.isInteger(target)||target<1||target>(characteristic?6:5)||!['holistic','focused','dangerous'].includes(tier))throw Error('Invalid training');
 if(characteristic){if(tier==='holistic')throw Error('No holistic characteristic training');return {difficulty:tier==='focused'?target:0,challenge:tier==='dangerous'?target:0};}
 return upgradeDifficulty(target+(tier==='dangerous'?1:tier==='holistic'?-1:0),Math.max(0,target-2));
}
export function componentDurability(threshold,major=false){return Math.max(major?2:1,Math.ceil(finite(threshold)*(major?.25:.1)));}
export function stimpakHealing(used){if(!Number.isInteger(used)||used<0)throw Error('Invalid monthly dose count');return Math.max(0,5-used);}
export function conditionCrossings(before,after,threshold){return before<threshold&&after>=threshold?1:0;}

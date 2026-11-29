// Player-known contacts only. Unrevealed NPC profiles stay outside the companion.
const contacts = [
 {name:'Emilio Vargas', faction:'Bishop family', role:'Collections representative', location:'TJ branch', preview:'Your contact from the Rivas handover.', detail:'Accepted the 800-cap settlement in exchange for a comparable future service from the TJ branch, arranged through Vern.'},
 {name:'Vern', art:'./assets/vern.jpg', role:'Broker', location:'The Last Resort · Centro', preview:'Owner of The Last Resort and your contact for the Bishop favour.', detail:'Handled the Bishop business after you delivered Esteban Rivas. The favour is arranged through him.'},
 {name:'Marta', role:'Local contact', location:'Cockfighting yard · La Mesa', preview:'Provided the lead that took you to Pacheco.', detail:'You left Pacheco’s watch with her for Beto to cover the damage, along with 10 caps for delivery.'},
 {name:'Armería Duarte', role:'Weapons dealer', location:'Centro', preview:'A local shop for selling weapons and replenishing ammunition.', detail:'Bought the recovered 10mm pistol and ammunition. You restocked both pipe pistols here.'}
];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function record({name,role,location,preview,detail,label,art}) {
 return `<details class="social-record"><summary class="social-summary"><span class="social-role">${esc(role)}</span><h3>${esc(name)}</h3>${location?`<span class="social-context">${esc(location)}</span>`:''}<span class="social-preview">${esc(preview)}</span><span class="social-chevron" aria-hidden="true"></span></summary><div class="social-detail">${art?`<figure class="social-portrait"><img src="${esc(art)}" alt="${esc(name)} at The Last Resort" loading="lazy" width="853" height="1280"></figure>`:''}<h4>${esc(label||'Your history')}</h4><p>${esc(detail)}</p></div></details>`;
}
export function socialRecords(favours=[]) {
 const groups=new Map();
 for(const person of contacts){const faction=person.faction||'Independent';if(!groups.has(faction))groups.set(faction,{people:[],favours:[]});groups.get(faction).people.push(person);}
 for(const favour of favours){const faction=favour.owedBy.split(' · ')[0];if(!groups.has(faction))groups.set(faction,{people:[],favours:[]});groups.get(faction).favours.push(favour);}
 const ordered=[...groups].sort(([a],[b])=>a==='Independent'?-1:b==='Independent'?1:a.localeCompare(b));
 return `<div class="social-groups"><section class="social-group" aria-label="Contacts by faction">${ordered.map(([name,group])=>`<details class="social-faction"><summary class="faction-heading"><h2>${esc(name)}</h2><span class="faction-count">${group.people.length} ${group.people.length===1?'contact':'contacts'}${group.favours.length?` · ${group.favours.length} ${group.favours.length===1?'favour':'favours'}`:''}</span><span class="faction-chevron" aria-hidden="true"></span></summary><div class="faction-body">${group.people.map(record).join('')}${group.favours.map(f=>record({name:'Favour owed',role:f.status,preview:'One service from '+f.owedBy+'.',detail:f.terms,label:'Agreed terms'})).join('')}</div></details>`).join('')}</section></div>`;
}

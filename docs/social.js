// Player-known contacts only. Unrevealed NPC profiles stay outside the companion.
const contacts = [
 {name:'Vern', role:'Broker', location:'The Last Resort · Centro', preview:'Owner of The Last Resort and your contact for the Bishop favour.', detail:'Handled the Bishop business after you delivered Esteban Rivas. The favour is arranged through him.'},
 {name:'Marta', role:'Local contact', location:'Cockfighting yard · La Mesa', preview:'Provided the lead that took you to Pacheco.', detail:'You left Pacheco’s watch with her for Beto to cover the damage, along with 10 caps for delivery.'},
 {name:'Armería Duarte', role:'Weapons dealer', location:'Centro', preview:'A local shop for selling weapons and replenishing ammunition.', detail:'Bought the recovered 10mm pistol and ammunition. You restocked both pipe pistols here.'}
];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function record({name,role,location,preview,detail,label}) {
 return `<details class="social-record"><summary class="social-summary"><span class="social-role">${esc(role)}</span><h3>${esc(name)}</h3>${location?`<span class="social-context">${esc(location)}</span>`:''}<span class="social-preview">${esc(preview)}</span><span class="social-chevron" aria-hidden="true"></span></summary><div class="social-detail"><h4>${esc(label||'Your history')}</h4><p>${esc(detail)}</p></div></details>`;
}
export function socialRecords(favours=[]) {
 return `<div class="social-groups"><section class="social-group" aria-labelledby="social-contacts"><header class="social-group-heading"><h2 id="social-contacts">Contacts</h2><span>${contacts.length} known</span></header>${contacts.map(record).join('')}</section><section class="social-group" aria-labelledby="social-favours"><header class="social-group-heading"><h2 id="social-favours">Favours</h2><span>${favours.length} held</span></header>${favours.map(f=>record({name:f.owedBy,role:f.status,preview:'One service owed to you.',detail:f.terms,label:'Agreed terms'})).join('')||'<p class="social-empty">No favours held.</p>'}</section></div>`;
}

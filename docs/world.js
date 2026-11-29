// Deliberate player-known projection; narrator dossiers are never bundled here.
const people = [
 {name:'Vern',art:'./assets/vern.jpg',role:'Broker',location:'The Last Resort · Centro',preview:'Owner of The Last Resort. Handles your Bishop favour.',detail:'Handled the Bishop business after you delivered Esteban Rivas. The favour is arranged through him.'},
 {name:'Marta Cuevas',art:'./assets/marta-cuevas.jpg',role:'Bookmaker',location:'Cockfighting yard · La Mesa',preview:'Provided the lead that took you to Pacheco.',detail:'You left Pacheco’s watch with her for Beto to cover the damage, along with 10 caps for delivery.'},
 {name:'Óscar Duarte',art:'./assets/oscar-duarte.jpg',role:'Weapons dealer',location:'Armería Duarte · Centro',preview:'Buys recovered weapons and supplies ammunition.',detail:'Bought the recovered 10mm pistol and ammunition. You restocked both pipe pistols at his shop.'},
 {name:'The Last Resort’s bartender',art:'./assets/bartender.jpg',role:'Bartender',location:'The Last Resort · Centro',preview:'Your regular contact behind the bar.',detail:'Serves drinks, shares bounty leads and arranges routine bounty verification. Vern handles sensitive faction business.'},
 {name:'Memo',art:'./assets/memo.jpg',role:'Pool hall contact',location:'El Rey · Zona Norte',preview:'Pointed you towards Esteban’s hiding place.',detail:'You bought cigarettes and a lighter here while tracking Esteban Rivas.'},
 {name:'Emilio Vargas',art:'./assets/emilio-vargas.jpg',faction:'Bishop family',role:'Collections representative',location:'TJ branch',preview:'Your contact from the Rivas handover.',detail:'Accepted the 800-cap settlement in exchange for a comparable future service from the TJ branch, arranged through Vern.'}
];
const places = [
 {name:'Tijuana',role:'City · NCR territory',location:'TJ · Baja border',art:'./assets/tijuana.jpg',landscape:true,preview:'Your current base: a border city of syndicates, mercenaries and bought officials.',detail:'NCR sovereignty sits above overlapping Cartel, Yakuza, Bishop and Red Dragon interests. The Last Resort is in Centro. Local telephone lines connect some established businesses; others use radio relays.'},
 {name:'The Last Resort',role:'Bar & lodging',location:'Centro',preview:'Vern’s bar, your rented room and the local bounty board.',detail:'A meeting place for criminals and mercenaries. Public notices offer work against outsiders and smaller crews; sensitive faction business goes through Vern.'},
 {name:'Armería Duarte',role:'Weapons shop',location:'Centro · Near The Last Resort',preview:'Your local stop for weapons sales and ammunition.',detail:'A small shop with barred windows and a repair bench. You sold Pacheco’s pistol here and replenished your pipe-pistol ammunition.'},
 {name:'El Rey',role:'Pool hall',location:'Zona Norte',preview:'Memo’s counter and your lead on the Rivas job.',detail:'You came here for cigarettes, a lighter and information before finding the upholstery shop.'},
 {name:'La Mesa cockfighting yard',role:'Betting venue',location:'Behind the feed market · La Mesa',preview:'Marta’s table and the lead to Pacheco’s room.',detail:'The old icehouse across the back lane was where Pacheco stayed. You left his watch with Marta for Beto after the job.'}
];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function record({name,role,location,preview,detail,label='Your history',art,landscape=false}){
 return `<details class="social-record"><summary class="social-summary"><span class="social-role">${esc(role)}</span><h3>${esc(name)}</h3>${location?`<span class="social-context">${esc(location)}</span>`:''}<span class="social-preview">${esc(preview)}</span><span class="social-chevron" aria-hidden="true"></span></summary><div class="social-detail">${art?`<figure class="social-portrait ${landscape?'world-landscape':''}"><button class="world-art" data-action="world-art" data-src="${esc(art)}" data-title="${esc(name)}" aria-label="View ${esc(name)} artwork"><img src="${esc(art)}" alt="${esc(name)}" loading="lazy" width="${landscape?1280:853}" height="${landscape?720:1280}"></button><figcaption>Tap artwork to enlarge</figcaption></figure>`:''}<h4>${esc(label)}</h4><p>${esc(detail)}</p></div></details>`;
}
function peopleView(){
 const groups=new Map();for(const p of people){const key=p.faction||'Independent';if(!groups.has(key))groups.set(key,[]);groups.get(key).push(p);}
 return [...groups].map(([name,members])=>`<details class="social-faction"><summary class="faction-heading"><h2>${esc(name)}</h2><span class="faction-count">${members.length} ${members.length===1?'contact':'contacts'}</span><span class="faction-chevron" aria-hidden="true"></span></summary><div class="faction-body">${members.map(record).join('')}</div></details>`).join('');
}
export function worldRecords(character,section='people'){
 const sections=[['people','People'],['places','Places'],['ongoing','Ongoing']];if(!sections.some(([id])=>id===section))section='people';
 const ongoing=(character.favours||[]).map(f=>({name:'Bishop favour',role:f.status,location:f.owedBy,preview:'One comparable service, arranged through Vern.',detail:f.terms,label:'Agreed terms'}));
 if(character.obligationNotes)ongoing.push({name:'Old Life: Denver Triad',role:'Personal thread',preview:'The family you left behind in Denver.',detail:character.obligationNotes,label:'Background'});
 const content=section==='people'?peopleView():section==='places'?places.map(p=>record({...p,label:'Place notes'})).join(''):ongoing.map(record).join('')||'<p class="social-empty">No ongoing threads recorded.</p>';
 return `<div class="world-view"><div class="world-tabs" role="navigation" aria-label="World sections">${sections.map(([id,label])=>`<a href="#world/${id}" ${id===section?'aria-current="page"':''}>${label}</a>`).join('')}</div><section class="social-group" aria-label="${section==='people'?'People by faction':section==='places'?'Known places':'Ongoing threads'}">${content}</section></div>`;
}

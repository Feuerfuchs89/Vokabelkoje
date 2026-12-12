// Vokabelkoje – kacheln
/* ---------- Buchstaben-Kacheln für andere Schriften ---------- */
// Für Anfänger in Russisch, Ukrainisch, Griechisch usw.: Statt auf der fremden Tastatur zu suchen, liegen die Buchstaben
// des gesuchten Wortes gemischt als Kacheln unter dem Antwortfeld. Antippen setzt den Buchstaben ein, ⌫ nimmt ihn zurück.
// Stufen je Sprache: einfach (nur die Buchstaben des Wortes) → mit Ablenkern (ähnliche Buchstaben dazu) → Tastatur.
// Lange Sätze (Hördiktat) bekommen statt Kacheln eine Buchstabentafel mit dem ganzen Alphabet.
const TILE_SCRIPT=/[Ͱ-ϿЀ-ӿ԰-֏֐-׿؀-ۿऀ-ॿ฀-๿Ⴀ-ჿ぀-ヿ㐀-鿿가-힯]/;
// Lautschrift auf Deutsch gedacht (z wie in „Zahn“, s wie in „Sonne“, ss wie in „Tasse“)
const TILE_TL={
 ru:{а:'a',б:'b',в:'w',г:'g',д:'d',е:'je',ё:'jo',ж:'zh',з:'s',и:'i',й:'j',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'ss',т:'t',у:'u',ф:'f',х:'ch',ц:'z',ч:'tsch',ш:'sch',щ:'schtsch',ъ:'hart',ы:'y',ь:'weich',э:'e',ю:'ju',я:'ja'},
 uk:{а:'a',б:'b',в:'w',г:'h',ґ:'g',д:'d',е:'e',є:'je',ж:'zh',з:'s',и:'y',і:'i',ї:'ji',й:'j',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'ss',т:'t',у:'u',ф:'f',х:'ch',ц:'z',ч:'tsch',ш:'sch',щ:'schtsch',ь:'weich',ю:'ju',я:'ja'},
 el:{α:'a',β:'w',γ:'g',δ:'dh',ε:'e',ζ:'s',η:'i',θ:'th',ι:'i',κ:'k',λ:'l',μ:'m',ν:'n',ξ:'ks',ο:'o',π:'p',ρ:'r',σ:'s',ς:'s',τ:'t',υ:'i',φ:'f',χ:'ch',ψ:'ps',ω:'o'}};
TILE_TL.bg=TILE_TL.ru;
// Ähnlich aussehende oder klingende Buchstaben als Ablenker
const TILE_LOOK={ru:{и:'й',й:'и',ш:'щ',щ:'ш',е:'ё',ё:'е',э:'е',ь:'ъ',ъ:'ь',б:'в',в:'б',з:'с',с:'з',п:'н',н:'п',р:'г',ц:'щ',х:'ж',ж:'х',т:'ш',л:'д',д:'л',у:'ч',ч:'у',ы:'ь',ю:'я',я:'ю',к:'х',о:'а',а:'о',м:'н'},
 uk:{и:'і',і:'ї',ї:'і',й:'и',ш:'щ',щ:'ш',е:'є',є:'е',г:'ґ',ґ:'г',б:'в',в:'б',з:'с',с:'з',п:'н',н:'п',ц:'щ',х:'ж',ж:'х',л:'д',д:'л',ю:'я',я:'ю',о:'а',а:'о'},
 el:{ο:'ω',ω:'ο',ε:'η',η:'ι',ι:'υ',υ:'ι',σ:'ς',ς:'σ',ν:'υ',ρ:'π',π:'ρ',θ:'φ',φ:'ψ',χ:'κ',κ:'χ',ζ:'ξ',ξ:'ζ',α:'λ',λ:'α'}};
TILE_LOOK.bg=TILE_LOOK.ru;
const tileBase=l=>short(String(l||'')).toLowerCase();
const tileHint=(b,ch)=>{const T=TILE_TL[b];if(!T)return '';return T[ch]||T[ch.normalize('NFD')[0]]||''};
const tileMode=b=>{prefs.tiles=prefs.tiles||{};return prefs.tiles[b]||'plain'};
const tileCnt=b=>((prefs.tileCount||{})[b]||0);
function tileTarget(exp,whole){const first=whole?String(exp||''):String(exp||'').split(/\s*[\/;]\s*|,\s+/)[0];return norm(first).replace(/[–—…]/g,'').trim()}
// Kacheln bleiben beim Neuzeichnen in derselben Reihenfolge
const TILE_CACHE=new Map();
function tileSet(id,b,target,mode){const key=id+'|'+mode+'|'+target;if(TILE_CACHE.has(key))return TILE_CACHE.get(key);
 const chars=[...target];let tiles=chars.map(ch=>({ch}));
 if(mode==='mix'){const letters=chars.filter(ch=>ch.trim()),want=Math.min(6,Math.max(2,Math.ceil(letters.length/3))),pool=[],have=new Set(letters);
  const look=TILE_LOOK[b]||{},alpha=Object.keys(TILE_TL[b]||{});
  shuffle(letters.slice()).forEach(ch=>{const x=look[ch];if(x&&!have.has(x)&&!pool.includes(x))pool.push(x)});
  shuffle(alpha.slice()).forEach(ch=>{if(!have.has(ch)&&!pool.includes(ch))pool.push(ch)});
  pool.slice(0,want).forEach(ch=>tiles.push({ch,extra:true}))}
 tiles=shuffle(tiles);if(TILE_CACHE.size>60)TILE_CACHE.clear();TILE_CACHE.set(key,tiles);return tiles}
// Welche Kacheln sind schon im Feld? (auch wenn per Tastatur getippt oder gelöscht wurde)
function tileUsed(tiles,val){const used=new Array(tiles.length).fill(false);
 [...String(val||'').toLowerCase()].forEach(ch=>{const k=tiles.findIndex((t,i)=>!used[i]&&t.ch===ch);if(k>=0)used[k]=true});return used}
const TILE_IDS=/^(q-in|dr-in|dc-in|dlg-in|tq\d+)$/;
function tileExpected(id){if(id==='dc-in'&&view.X&&view.X.items){const it=view.X.items[view.X.i];return it&&it.text}
 if(id==='dlg-in'&&view.G&&typeof dlgCur==='function'){const d=dlgCur(),box=view.G.turn||view.G.echo;return d&&box?d.lines[box.i].t:null}
 try{return expectedFor(id)}catch(e){return null}}
function tileInfo(el){if(!el||!TILE_IDS.test(el.id)||el.disabled)return null;const exp=tileExpected(el.id);if(!exp)return null;
 const target=tileTarget(exp,el.id==='dc-in'||el.id==='dlg-in');if(!target||!TILE_SCRIPT.test(target))return null;
 const b=tileBase(el.getAttribute('lang')||''),letters=[...target].filter(ch=>ch.trim()).length;
 return {el,b,target,pad:letters>24&&!!TILE_TL[b],mode:tileMode(b)}}

function tileHtml(I){const {el,b,target,mode}=I,hint=prefs.tileHint!==false,name=langName(LANGS.find(l=>tileBase(l[0])===b)?.[0]||b);
 if(mode==='off')return `<div class="tiles tiles-off" data-for="${el.id}"><button type="button" class="tile-ctl" data-tl="on" aria-label="Buchstaben-Kacheln einschalten">▦ Kacheln</button></div>`;
 let keys;
 if(I.pad){const used=null;keys=Object.keys(TILE_TL[b]).map(ch=>`<button type="button" class="tile" data-ch="${esc(ch)}">${esc(ch)}${hint?`<small>${esc(tileHint(b,ch))}</small>`:''}</button>`).join('')+`<button type="button" class="tile tile-sp" data-ch=" ">Leer</button>`}
 else{const tiles=tileSet(el.id,b,target,mode),used=tileUsed(tiles,el.value);
  keys=tiles.map((t,k)=>`<button type="button" class="tile${t.ch===' '?' tile-sp':''}" data-k="${k}" ${used[k]?'disabled':''} aria-label="${t.ch===' '?'Leerzeichen':esc(t.ch)}">${t.ch===' '?'␣':esc(t.ch)}${hint&&t.ch!==' '?`<small>${esc(tileHint(b,t.ch))}</small>`:''}</button>`).join('')}
 const n=tileCnt(b),tip=mode==='plain'&&n>=30?`Schon ${n} Wörter gelegt – Zeit für Ablenker?`:mode==='mix'&&n>=80?`Schon ${n} Wörter – bereit für die Tastatur? ⌨`:'';
 return `<div class="tiles${I.pad?' tiles-pad':''}" data-for="${el.id}" role="group" aria-label="Buchstaben auf ${esc(name)}">
  <div class="tiles-bank">${keys}</div>
  <div class="tiles-bar"><button type="button" class="tile-ctl" data-tl="back" aria-label="Letzten Buchstaben löschen">⌫</button><button type="button" class="tile-ctl" data-tl="clear">Leeren</button><span class="tiles-sp"></span>
   ${TILE_TL[b]?`<button type="button" class="tile-ctl ${hint?'on':''}" data-tl="hint" aria-pressed="${hint}" title="Lautschrift unter den Buchstaben">Aa</button>`:''}
   ${I.pad?'':`<button type="button" class="tile-ctl ${mode==='mix'?'on':''}" data-tl="mix" aria-pressed="${mode==='mix'}" title="Ähnliche Buchstaben als Ablenker dazu">+ Ablenker</button>`}
   <button type="button" class="tile-ctl" data-tl="kbd" title="Kacheln aus, echte Tastatur benutzen">⌨</button></div>
  ${tip?`<p class="hint">${tip}</p>`:''}</div>`}

// Kacheln unter das Feld hängen: bei einzelnen Feldern sofort, im Test nur beim Feld, das gerade dran ist
function tileMount(el,force){const I=tileInfo(el);document.querySelectorAll('.tiles').forEach(x=>{if(x.dataset.for!==(el&&el.id))x.remove()});
 if(!I)return;el.inputMode=I.mode==='off'?'text':'none';
 const host=el.closest('form')||el.closest('.write')||el;let box=document.querySelector(`.tiles[data-for="${el.id}"]`);
 const html=tileHtml(I);if(box){box.outerHTML=html}else host.insertAdjacentHTML('afterend',html)}
function tilesAfterRender(){const one=['q-in','dr-in','dc-in','dlg-in'].map(id=>document.getElementById(id)).find(e=>e&&!e.disabled);
 if(one)return tileMount(one);
 const tq=[...document.querySelectorAll('input[id^="tq"]')].filter(e=>!e.disabled&&tileInfo(e));
 tq.forEach(e=>{const I=tileInfo(e);if(I)e.inputMode=I.mode==='off'?'text':'none'});
 const act=document.activeElement;if(act&&tq.includes(act))tileMount(act)}
function tilePut(el,ch){if(ch===' '&&/\s$/.test(el.value))return;el.value+=ch;el.dispatchEvent(new Event('input',{bubbles:true}));tileMount(el)}

const _render0=render;render=function(){_render0.apply(this,arguments);try{tilesAfterRender()}catch(e){console.warn('Kacheln',e)}};
document.addEventListener('focusin',e=>{const el=e.target;if(el&&el.id&&/^tq\d+$/.test(el.id)&&tileInfo(el))tileMount(el)});
document.addEventListener('input',e=>{const el=e.target;if(el&&el.id&&TILE_IDS.test(el.id)&&e.isTrusted){const box=document.querySelector(`.tiles[data-for="${el.id}"]`);if(box&&!box.classList.contains('tiles-off'))tileMount(el)}});
document.addEventListener('click',e=>{const t=e.target.closest('.tiles .tile, .tiles .tile-ctl');if(!t)return;const box=t.closest('.tiles'),el=document.getElementById(box.dataset.for);if(!el)return;
 e.preventDefault();const I=tileInfo(el);if(!I)return;const b=I.b;prefs.tiles=prefs.tiles||{};
 if(t.classList.contains('tile')){if(t.dataset.ch!=null)return tilePut(el,t.dataset.ch);const tiles=tileSet(el.id,b,I.target,I.mode),tl=tiles[+t.dataset.k];if(tl)tilePut(el,tl.ch);return}
 const a=t.dataset.tl;
 if(a==='back'){el.value=[...el.value].slice(0,-1).join('');el.dispatchEvent(new Event('input',{bubbles:true}));return tileMount(el)}
 if(a==='clear'){el.value='';el.dispatchEvent(new Event('input',{bubbles:true}));return tileMount(el)}
 if(a==='hint'){prefs.tileHint=prefs.tileHint===false;savePrefs();return tileMount(el)}
 if(a==='mix'){prefs.tiles[b]=I.mode==='mix'?'plain':'mix';savePrefs();return tileMount(el)}
 if(a==='kbd'){prefs.tiles[b]='off';savePrefs();tileMount(el);el.inputMode='text';el.blur();setTimeout(()=>{try{el.focus()}catch(x){}},30);toast('Tastatur an. Die Kacheln holst du über ▦ zurück.');return}
 if(a==='on'){prefs.tiles[b]='plain';savePrefs();el.blur();tileMount(el);return}});
// Gelegte Wörter zählen (für den Tipp, wann es Zeit für die nächste Stufe ist)
document.addEventListener('submit',e=>{const el=e.target.querySelector&&e.target.querySelector('input[id]');if(!el)return;const I=tileInfo(el);
 if(I&&I.mode!=='off'&&!I.pad&&norm(el.value)===I.target){prefs.tileCount=prefs.tileCount||{};prefs.tileCount[I.b]=(prefs.tileCount[I.b]||0)+1;savePrefs()}},true);

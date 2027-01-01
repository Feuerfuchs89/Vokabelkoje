// Vokabelkoje – lektionen
/* ---------- Lektions-Sets und „Schwächste üben“ ---------- */
// Die Wörter eines Lernpfads liegen in den Sets der einzelnen Etappen. Hier werden sie zusätzlich als Set je Lektion
// (Buchkurs) bzw. je Lernpfad angezeigt. Das Set ist nur eine Ansicht: Die Karten sind dieselben wie in den Etappen,
// Fortschritt zählt also überall gleich und wird nicht doppelt gespeichert.
const GRP='grp:';
function grpChapters(c){const units=(c.units||[]).filter(u=>u.kind!=='exam'&&u.setId&&db.sets.some(s=>s.id===u.setId));
 if(!c.book)return units.length?[{key:'all',title:'Lernpfad: '+c.title,units}]:[];
 const order=[];units.forEach(u=>{const ch=u.chapter||'Lektion';let g=order.find(x=>x.title===ch);if(!g){g={key:String(order.length),title:ch,units:[]};order.push(g)}g.units.push(u)});return order}
function groupSet(id){const [cid,key]=String(id).slice(GRP.length).split(':');const c=(db.courses||[]).find(x=>x.id===cid);if(!c)return null;
 const g=grpChapters(c).find(x=>x.key===key);if(!g)return null;const seen=new Set(),cards=[];
 g.units.forEach(u=>{const s=db.sets.find(x=>x.id===u.setId);(s?s.cards:[]).forEach(k=>{if(!seen.has(k.id)){seen.add(k.id);cards.push(k)}})});
 return {id,title:g.title,l1:c.lang,l2:'de-DE',best:null,upd:0,cards,group:true,groupCourse:c.id}}
function groupSets(L){const out=[];(db.courses||[]).filter(c=>!L||c.lang===L).forEach(c=>grpChapters(c).forEach(g=>{const s=groupSet(GRP+c.id+':'+g.key);if(s&&s.cards.length)out.push(s)}));return out}
// Schwäche einer Karte: wackelig zählt am meisten, dann frisch gelernt (Fach 1–2), fällig, andersrum noch unsicher
function weakScore(c){if(!(c.lv>=1))return 0;return (c.wob||0)*2+(c.lv===1?3:c.lv===2?1:0)+(isDue(c)?1:0)+(c.r&&c.r.lv===1?1:0)}
function weakItems(sets,n=10){const all=[];sets.forEach(s=>s.cards.forEach(c=>{const w=weakScore(c);if(w>0)all.push({sid:s.id,cid:c.id,w,r:Math.random()})}));
 const seen=new Set();return all.sort((a,b)=>b.w-a.w||a.r-b.r).filter(x=>{if(seen.has(x.cid))return false;seen.add(x.cid);return true}).slice(0,n).map(({sid,cid})=>({sid,cid}))}
function startWeak(items,back,id){if(!items.length)return toast('Keine schwachen Wörter – alles sitzt. Stark!');startReview(items,back,id);view.Q.weak=true;render()}
const allLangSets=()=>db.sets.filter(s=>inLang(s)&&s.cards.length);
function weakAllBtn(){const n=weakItems(allLangSets(),99).length;if(!n)return '';
 return `<button class="btn wide weak-btn" data-act="weak-all"><span aria-hidden="true">🎯</span> Schwächste aus allen Sets üben <span class="due-chip">${Math.min(n,10)}</span></button>`}
function groupSetList(L){const gs=groupSets(L);if(!gs.length)return '';
 return `<section class="sets"><h2>Lektionen &amp; Lernpfade${L?' · '+langName(L):''}</h2><p class="hint">Die Wörter deiner Lernpfade, je Lektion als Set. Fortschritt zählt hier und in der Etappe gleich.</p>${gs.map(s=>{const d=dueCount(s),w=s.cards.filter(isWob).length,neu=s.cards.filter(c=>!(c.lv>=1)).length;
  return `<button class="set-row" data-act="open" data-id="${esc(s.id)}"><div class="set-top"><div><div class="set-title">${esc(s.title)}</div><div class="set-meta">${s.cards.length} Begriffe${neu?` · ${neu} neu`:''}${w?` · ${w} wackelig`:''}</div></div>${d?`<span class="due-chip">${d} fällig</span>`:''}</div>${faecher(s)}</button>`}).join('')}</section>`}

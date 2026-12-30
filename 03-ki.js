// Vokabelkoje – ki
/* ---------- KI: Gemini (GitHub-Version) oder Claude (in Claude) ---------- */
// Kostenlose Stufe (Stand Okt. 2026): 3.8 Flash, 3.6 Flash, 3.5 Flash-Lite, 3.1 Flash-Lite. Bei 404/429 wird das nächste probiert.
const GEM_MODELS=['gemini-3.8-flash','gemini-3.6-flash','gemini-3.5-flash-lite','gemini-3.1-flash-lite'];
// Modelle direkt bei Google nachschlagen (einmal pro Woche), damit neue Namen ohne App-Update funktionieren
async function gemModelList(){if(prefs.gemList&&prefs.gemListAt>Date.now()-7*864e5)return prefs.gemList;
 try{const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200',{headers:{'x-goog-api-key':(prefs.gemKey||'').trim()}});if(!r.ok)return prefs.gemList||[];
  const j=await r.json();const ver=n=>+((/(\d+(?:\.\d+)?)/.exec(n)||[])[1]||0);
  const all=(j.models||[]).filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')).map(m=>String(m.name||'').replace(/^models\//,''));
  prefs.gemList=all.sort((a,b)=>ver(b)-ver(a)||(/lite/.test(a)?1:0)-(/lite/.test(b)?1:0)||(/preview/.test(a)?1:0)-(/preview/.test(b)?1:0));prefs.gemListAt=Date.now();savePrefs();return prefs.gemList}
 catch(e){return prefs.gemList||[]}}
const textModels=async()=>(await gemModelList()).filter(n=>/flash/.test(n)&&!/tts|image|live|embed|audio|transcribe|translate|thinking-exp/.test(n));
const ttsModels=async()=>(await gemModelList()).filter(n=>/tts/.test(n));
class AIError extends Error{}
let claudeSample;
if(!STANDALONE){try{if(window.claude&&window.claude.use)window.claude.use('sample').then(s=>{claudeSample=s}).catch(()=>{claudeSample=null});else claudeSample=null}catch(e){claudeSample=null}}
// KI-Antworten sind nicht immer sauber: Text davor/danach, ```-Blöcke, mehrere JSON-Blöcke, Steuerzeichen,
// echte Zeilenumbrüche in Texten oder Kommas vor } bzw. ]. Alles der Reihe nach probieren, der erste gültige Block gewinnt.
function jsonBlocks(t){const out=[];
 for(let i=0;i<t.length&&out.length<6;i++){const ch=t[i];if(ch!=='{'&&ch!=='[')continue;let depth=0,inS=false,bs=false,end=-1;
  for(let j=i;j<t.length;j++){const c=t[j];if(inS){if(bs)bs=false;else if(c==='\\')bs=true;else if(c==='"')inS=false;continue}
   if(c==='"')inS=true;else if(c==='{'||c==='[')depth++;else if(c==='}'||c===']'){depth--;if(depth===0){end=j;break}}}
  if(end>0){out.push(t.slice(i,end+1));i=end}}
 return out}
function fixJSON(t){let out='',inS=false,bs=false;
 for(const c of t){if(inS){if(bs){bs=false;out+=c;continue}if(c==='\\'){bs=true;out+=c;continue}if(c==='"'){inS=false;out+=c;continue}
   out+=c==='\n'?'\\n':c==='\t'?'\\t':c==='\r'?'':c;continue}
  if(c==='"')inS=true;out+=c}
 return out.replace(/,\s*([}\]])/g,'$1')}
function parseJSON(t){t=String(t||'').replace(/^\uFEFF/,'').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u2028\u2029]/g,' ').trim();
 const cands=[t,...[...t.matchAll(/```(?:json|JSON)?\s*([\s\S]*?)```/g)].map(m=>m[1].trim()),...jsonBlocks(t)];
 for(const c of cands){for(const v of [c,fixJSON(c)]){try{return JSON.parse(v)}catch(e){}}}
 throw new AIError('Die KI-Antwort war unvollständig. Versuch es nochmal.')}
const JSON_FIX='Die Antwort war kein gültiges JSON. Bitte antworte ausschließlich mit dem reinen JSON in der verlangten Form, ohne Text davor oder danach und ohne ```.';
// Gespeicherte KI-Inhalte (Übungen, Checks, Einstufungstests, Startpakete): online gibt es frische Aufgaben,
// offline oder bei Limit/Netzfehler springt die zuletzt erzeugte Fassung ein.
const AIC_KEY='vokabelkoje.aicache';let aiFromCache=false;
function aicAll(){try{return JSON.parse(localStorage.getItem(AIC_KEY)||'{}')||{}}catch(e){return {}}}
function aicGet(k){const e=aicAll()[k];return e?e.v:null}
function aicSet(k,v){try{const c=aicAll();c[k]={v,t:Date.now()};const ks=Object.keys(c).sort((a,b)=>c[a].t-c[b].t);while(ks.length>60)delete c[ks.shift()];localStorage.setItem(AIC_KEY,JSON.stringify(c))}catch(e){}}
function fromCache(k,why){const v=k&&aicGet(k);if(v==null)return null;aiFromCache=true;toast(why==='offline'?'Offline: gespeicherte Fassung von früher geladen':'KI gerade nicht erreichbar: gespeicherte Fassung geladen');return v}
const blobToB64=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]);r.onerror=rej;r.readAsDataURL(b)});
async function shrink(file){try{const bmp=await createImageBitmap(file);const k=Math.min(1,1600/Math.max(bmp.width,bmp.height));const c=document.createElement('canvas');c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(b=>r(b||file),'image/jpeg',.85))}catch(e){return file}}
// Tempo: Die großen Flash-Modelle „denken“ standardmäßig mittel lang – für Vokabel-Aufgaben reicht „low“ und spart Sekunden.
// Lite-Modelle denken von Haus aus kaum. Lehnt ein Modell die Einstellung ab, merkt sich die App das und lässt sie weg.
const isLite=m=>/lite/.test(m);
function genCfg(m,json,fresh){const g=json?{responseMimeType:'application/json',temperature:fresh?.8:.4}:{temperature:.8};
 if(!(prefs.noThink||{})[m]&&!isLite(m)){if(/gemini-[3-9]/.test(m))g.thinkingConfig={thinkingLevel:'low'};else if(/gemini-2\.5-flash/.test(m))g.thinkingConfig={thinkingBudget:0}}
 return g}
// Ein Versuch bei einem Modell. Ergebnis: {txt} | {skip:Meldung} | {fatal:AIError}
async function gemTry(m,contents,json,fresh,ms,ext){
 const ac=typeof AbortController!=='undefined'?new AbortController():null,tm=ac?setTimeout(()=>ac.abort(),ms):null;if(ext)ext.push(ac);
 const send=cfg=>fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(m)}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':prefs.gemKey},signal:ac?ac.signal:undefined,body:JSON.stringify({contents,generationConfig:cfg})});
 let r,data={};
 try{r=await send(genCfg(m,json,fresh));try{data=await r.json()}catch(e){}
  if(r.status===400&&/think/i.test((data.error&&data.error.message)||'')){prefs.noThink={...(prefs.noThink||{}),[m]:true};savePrefs();r=await send(genCfg(m,json,fresh));data={};try{data=await r.json()}catch(e){}}}
 catch(e){clearTimeout(tm);if(e&&e.name==='AbortError')return {skip:'Gemini antwortet gerade sehr langsam. Versuch es gleich nochmal.',abort:true};return {fatal:new AIError('Keine Verbindung zu Gemini. Bist du online?')}}
 clearTimeout(tm);
 if(r.ok){const c=data.candidates&&data.candidates[0];const txt=c&&c.content&&c.content.parts?c.content.parts.filter(p=>!p.thought).map(p=>p.text||'').join(''):'';
  if(txt.trim())return {txt};
  if((data.promptFeedback&&data.promptFeedback.blockReason)||(c&&c.finishReason==='SAFETY'))return {fatal:new AIError('Gemini hat die Anfrage abgelehnt. Formulier sie etwas anders.')};
  return {skip:'Gemini hat nichts geantwortet. Versuch es nochmal.'}}
 const msg=(data.error&&data.error.message)||'';
 if(/api.?key/i.test(msg)||r.status===401)return {fatal:new AIError('Der Gemini-Schlüssel ist ungültig. Prüf ihn in den Einstellungen.')};
 if(r.status===429)return {skip:'Das kostenlose Gemini-Kontingent ist gerade ausgeschöpft. Warte eine Minute oder versuch es morgen wieder.',limit:true};
 if(r.status===404||r.status>=500)return {skip:'Gemini ist gerade überlastet. Versuch es gleich nochmal.'};
 if(r.status===403)return {fatal:new AIError('Gemini erlaubt diesen Zugriff nicht. Prüf den Schlüssel in den Einstellungen.')};
 return {fatal:new AIError('Gemini meldet einen Fehler: '+(msg||r.status))}}
// Wie lange auf das Hauptmodell gewartet wird, bevor parallel ein schnelles Lite-Modell mitläuft
const GEM_HEDGE=7000,GEM_FASTMODE=45*60*1000;
async function gemini(turns,{json,image,fresh,timeout}){
 if(!prefs.gemKey)throw new AIError('NOKEY');
 const contents=[];turns.forEach(t=>{const role=t.role==='assistant'?'model':'user';const last=contents[contents.length-1];if(last&&last.role===role)last.parts[0].text+='\n\n'+t.content;else contents.push({role,parts:[{text:t.content}]})});
 if(image)contents[contents.length-1].parts.push({inline_data:{mime_type:image.type||'image/jpeg',data:await blobToB64(image)}});
 let models=[...new Set([prefs.gemModel.trim(),prefs.gemOk||'',...GEM_MODELS].filter(Boolean))];
 // An langsamen Tagen: eine Weile gleich mit dem Modell starten, das zuletzt schneller war
 const fast=prefs.gemFast&&prefs.gemFastUntil>Date.now()&&!prefs.gemModel.trim()?prefs.gemFast:'';if(fast)models=[fast,...models.filter(x=>x!==fast)];
 let last='Gemini ist gerade nicht erreichbar. Versuch es gleich nochmal.',found=false,limited=0;const tried=new Set();
 const ms=timeout||45000;
 for(let mi=0;mi<models.length;mi++){const m=models[mi];if(tried.has(m))continue;tried.add(m);
  if(mi===models.length-1&&!found){found=true;const more=(await textModels()).filter(x=>!models.includes(x)).slice(0,4);models.push(...more)}
  const t0=Date.now(),acs=[];
  const hedgeM=!image&&!isLite(m)?models.find(x=>isLite(x)&&!tried.has(x)):null;
  const p1=gemTry(m,contents,json,fresh,ms,acs).then(r=>({...r,m}));
  let res;
  if(hedgeM){let timer;const wait=new Promise(r=>{timer=setTimeout(()=>r({hedge:true}),GEM_HEDGE)});
   res=await Promise.race([p1,wait]);clearTimeout(timer);
   if(res.hedge){tried.add(hedgeM);const p2=gemTry(hedgeM,contents,json,fresh,ms,acs).then(r=>({...r,m:hedgeM}));
    // wer zuerst eine brauchbare Antwort liefert, gewinnt; der andere wird abgebrochen
    res=await new Promise(done=>{let n=0,firstBad=null;const on=r=>{if(r.txt||r.fatal)return done(r);n++;firstBad=firstBad||r;if(n===2)done(firstBad)};p1.then(on);p2.then(on)})}}
  else res=await p1;
  acs.forEach(a=>{try{a&&a.abort()}catch(e){}});
  if(res.txt){if(res.m===m&&m!==fast&&prefs.gemOk!==m)prefs.gemOk=m;
   if(res.m!==m){prefs.gemFast=res.m;prefs.gemFastUntil=Date.now()+GEM_FASTMODE}
   savePrefs();return res.txt}
  if(res.fatal)throw res.fatal;
  if(res.limit)limited++;last=res.skip||last}
 if(limited)last='Das kostenlose Gemini-Kontingent ist gerade ausgeschöpft. Warte eine Minute oder versuch es morgen wieder.';
 throw new AIError(last)}
const CLAUDE_ERR={not_granted:'Du hast der App die KI-Nutzung nicht erlaubt.',sampling_disabled:'Claude ist für dieses Konto nicht verfügbar.',rate_limited:'Gerade zu viele Anfragen. Versuch es gleich nochmal.',refused:'Die KI hat die Anfrage abgelehnt. Formulier sie etwas anders.',image_rejected:'Das Bild konnte nicht gelesen werden. Nimm ein anderes.',images_unavailable:'Fotos gehen in dieser Ansicht nicht.',invalid_json:'Die KI-Antwort war unvollständig. Versuch es nochmal.',session_expired:'Bitte melde dich neu bei Claude an.',empty_completion:'Die KI hat nichts geantwortet. Versuch es nochmal.'};
let aiBusy=0;
async function ai(turns,o={}){aiBusy++;try{return await ai0(turns,o)}finally{aiBusy--}}
// Für den Vorrat im Hintergrund: keine Meldungen, kein Rückgriff auf alte Fassungen
async function aiQuiet(turns,o={}){if(!aiOK()||learnOffline())throw new AIError('offline');if(typeof turns==='string')turns=[{role:'user',content:turns}];
 const v=await aiCall(turns,o);if(o.cacheKey&&v!=null)aicSet(o.cacheKey,v);return v}
async function ai0(turns,o={}){aiFromCache=false;
 if(!aiOK())throw new AIError('Für dieses Profil sind die KI-Funktionen ausgeschaltet. Das lässt sich unter Profile ändern.');
 if(learnOffline()){const c=fromCache(o.cacheKey,'offline');if(c!=null)return c;throw new AIError(offlineMsg())}
 if(typeof turns==='string')turns=[{role:'user',content:turns}];
 try{const v=await aiCall(turns,o);if(o.cacheKey&&v!=null)aicSet(o.cacheKey,v);return v}
 catch(e){if(e&&e.message&&e.message!=='NOKEY'){const c=fromCache(o.cacheKey,'error');if(c!=null)return c}throw e}}
async function aiCall(turns,o){
 if(STANDALONE){const t=await gemini(turns,o);if(!o.json)return t;
  try{return parseJSON(t)}catch(e){// einmal nachfragen
   const t2=await gemini([...turns,{role:'assistant',content:String(t).slice(0,6000)},{role:'user',content:JSON_FIX}],{...o,fresh:true});return parseJSON(t2)}}
 let s=claudeSample;if(s===undefined){try{s=window.claude?await window.claude.use('sample'):null}catch(e){s=null}claudeSample=s}
 if(!s)throw new AIError('KI ist in dieser Ansicht nicht verfügbar.');
 const opt={};if(o.image)opt.images=o.image;if(o.fresh)opt.cache=false;if(o.quick)opt.modelTier='quick';
 try{return o.json?await s.json(turns,opt):(await s(turns,opt)).text}
 catch(e){if(e&&e.code==='cancelled')throw new AIError('');
  // JSON kaputt: einmal als Text holen und selbst reparieren
  if(o.json&&!['rate_limited','not_granted','unavailable','sampling_disabled','refused'].includes(e&&e.code)){try{const r=await s([...turns,{role:'user',content:JSON_FIX}],{...opt,cache:false});return parseJSON(r.text||'')}catch(e2){}}
  throw new AIError(CLAUDE_ERR[e&&e.code]||'Die KI ist gerade nicht erreichbar. Versuch es nochmal.')}}
function errHtml(m){if(!m)return '';
 if(m==='NOKEY')return `<div class="fb no"><strong>Gemini ist noch nicht eingerichtet</strong><span>Trag einmal deinen kostenlosen Gemini-Schlüssel ein, dann klappt es.</span><button class="btn sm" data-act="settings">Zu den Einstellungen</button></div>`;
 return `<p class="bad-text">${esc(m)}</p>`}
const aiName=()=>STANDALONE?'Gemini':'Claude';
const levelSel=()=>`<label class="fld"><span>Niveau</span><select id="lvl" data-pref="level">${[['A1','A1 · Anfänger'],['A2','A2 · Grundlagen'],['B1','B1 · Mittelstufe'],['B2','B2 · gut'],['C1','C1 · sehr gut']].map(([v,l])=>`<option value="${v}" ${prefs.level===v?'selected':''}>${l}</option>`).join('')}</select></label>`;
const targetLang=s=>s.l1!=='de-DE'?s.l1:s.l2;
const nativeLang=s=>targetLang(s)===s.l1?s.l2:s.l1;
function addCards(s,list,mark){const fwd=targetLang(s)===s.l1;const key=c=>plain(norm(c.t))+'|'+plain(norm(c.d));const have=new Set(s.cards.map(key));let n=0;
 list.forEach(x=>{if(!x||!x.t||!x.d)return;const c={...blank(),t:String(fwd?x.t:x.d).trim(),d:String(fwd?x.d:x.t).trim(),ex:String(x.ex||'').trim()};if(mark)c.got=now();const k=key(c);if(have.has(k))return;have.add(k);s.cards.push(c);n++});
 if(n){s.upd=now();db.fresh=false;save()}return n}

/* ---------- Niveau-Profil je Sprache ---------- */
const LEVELS=['A1','A2','B1','B2','C1','C2'];
const lvlName=x=>x==null?'–':LEVELS[Math.min(5,Math.max(0,Math.floor(x)))];
const clampLv=x=>x==null||x===''||isNaN(+x)?null:Math.max(0,Math.min(5.99,+x));
function prof(lang){return db.prof[lang]||(db.prof[lang]={pts:[],weak:{}})}
// Glättung: Tests und Gespräche zählen halb, Etappen-Checks nur ein Viertel (sie prüfen nur den Stoff einer Etappe)
const PT_W={unit:.25,gull:.25};
function series(lang,k){let e=null;return prof(lang).pts.filter(p=>p[k]!=null).map(p=>{const w=PT_W[p.src]||.5;e=e==null?p[k]:e*(1-w)+p[k]*w;return {t:p.t,y:e,raw:p[k],src:p.src}})}
function curLevel(lang,k){const s=series(lang,k);return s.length?s[s.length-1].y:null}
function measuredLevel(lang){const m=[curLevel(lang,'g'),curLevel(lang,'v')].filter(x=>x!=null);return m.length?lvlName(m.reduce((a,b)=>a+b)/m.length):null}
function addPoint(lang,g,v,src){g=clampLv(g);v=clampLv(v);if(g==null&&v==null)return;const P=prof(lang);P.pts.push({t:now(),g,v,src});P.pts=P.pts.slice(-200);save()}
const wkey=t=>plain(norm(t)).slice(0,60);
function addWeak(lang,list){const P=prof(lang);
 (list||[]).forEach(w=>{if(!w||!w.thema)return;const k=wkey(w.thema);if(!k)return;const o=P.weak[k]||{topic:String(w.thema).trim(),n:0,ok:0,tries:0};
  o.n++;o.last=now();o.fixed=false;o.cat=/wort/i.test(w.art||'')?'v':'g';if(w.erklaerung)o.desc=String(w.erklaerung).trim();if(w.beispiel)o.ex=String(w.beispiel).trim();P.weak[k]=o});save()}
const openWeak=lang=>Object.entries(prof(lang).weak).filter(([,w])=>!w.fixed).map(([k,w])=>({k,...w})).sort((a,b)=>(b.n-(b.ok||0))-(a.n-(a.ok||0))||(b.last||0)-(a.last||0));
// Deine heutige Übung: pro Tag und Sprache ein Schwerpunkt aus den offenen Baustellen
function dailyFocus(lang){if(!lang)return null;const ws=openWeak(lang);if(!ws.length)return null;db.focus=db.focus||{};const d=dayKey();let f=db.focus[lang];const P=prof(lang);
 if(!f||f.day!==d||!P.weak[f.k]||P.weak[f.k].fixed&&!f.rounds){const pick=ws.slice(0,3).sort((a,b)=>(a.tried||0)-(b.tried||0))[0];f=db.focus[lang]={day:d,k:pick.k,rounds:0};save()}
 return {...f,w:P.weak[f.k]}}
function focusNext(lang){const f=dailyFocus(lang);const ws=openWeak(lang).filter(w=>w.k!==(f&&f.k));if(!ws.length)return toast('Keine weitere Baustelle offen. Stark!');
 const pick=ws.sort((a,b)=>(a.tried||0)-(b.tried||0))[0];db.focus[lang]={day:dayKey(),k:pick.k,rounds:0};save();startFocus(lang)}
function startFocus(lang){const f=dailyFocus(lang);if(!f)return;go('drill',{lang,focus:true,D:{k:f.k,stage:'load',data:null,i:0,res:null,ok:0,err:''}});drillLoad()}
function focusCard(){const L=activeLang();if(!L||!aiOK())return '';const f=dailyFocus(L);if(!f)return '';const w=f.w,done=f.rounds>0;
 return `<section class="panel focus ${done?'done':''}"><div class="row-between"><span class="label">Deine heutige Übung</span>${done?`<span class="pill ok">✓ ${f.rounds}× geübt</span>`:''}</div>
  <h2>${esc(w.topic)}<span class="cat ${w.cat||'g'}">${w.cat==='v'?'Wortschatz':'Grammatik'}</span></h2>
  <p class="hint">${w.n}× bei dir aufgefallen${w.ok?`, ${w.ok}× gut geübt`:''}${w.fixed?' · inzwischen gefestigt':''}. Kurze Regel und 8 Aufgaben, ca. 3 Minuten.</p>
  <div class="btn-row"><button class="btn ${done?'':'primary'}" data-act="focus-go">${done?'Weiter am Schwerpunkt':'Jetzt üben'}</button>${done&&openWeak(L).length>1?'<button class="btn" data-act="focus-next">Anderes Thema</button>':''}</div></section>`}
const weakHint=lang=>openWeak(lang).slice(0,4).map(w=>w.topic).join('; ');
const studyLangs=()=>[...new Set([...(db.courses||[]).map(c=>c.lang),...db.sets.map(targetLang)])];
function adoptLevel(lang){const m=measuredLevel(lang);if(m){prefs.level=m==='C2'?'C1':m;savePrefs()}}

/* ---------- Antworten prüfen ---------- */
function norm(s){return String(s).toLowerCase().replace(/\(.*?\)/g,'').replace(/[.,!?¿¡;:"“”„'’«»]/g,'').replace(/\s+/g,' ').trim()}
const plain=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ß/g,'ss');
const ART=/^(der|die|das|den|dem|ein|eine|the|a|an|to|el|la|los|las|un|una|le|les|l|il|lo|gli|i|de|het|en|ett)\s+/;
function check(input,answer){const a=norm(input);if(!a)return 0;
 const alts=[answer,...answer.split(/\s*[\/;]\s*|,\s+/)].map(norm).filter(Boolean);
 if(alts.includes(a))return 2;
 if(alts.map(plain).includes(plain(a)))return 1;
 if(alts.map(x=>plain(x.replace(ART,''))).includes(plain(a.replace(ART,''))))return 1;
 return 0}
// Spracheingabe: Die Erkennung verhört sich gern ein bisschen (Endungen, Artikel, ähnlich klingende Wörter).
// Daher alle Alternativen prüfen und kleine Abweichungen verzeihen. Geschrieben wird weiter streng geprüft.
function lev(a,b){if(a===b)return 0;const m=a.length,n=b.length;if(!m||!n)return m||n;let p=Array.from({length:n+1},(_,j)=>j);
 for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const spk=s=>plain(norm(s).replace(ART,'')).replace(/[-'’]/g,' ').replace(/\s+/g,' ').trim();
const simil=(a,b)=>{a=spk(a);b=spk(b);if(!a||!b)return 0;return 1-lev(a,b)/Math.max(a.length,b.length)};
function speechJudge(alts,answer){const forms=[answer,...String(answer).split(/\s*[\/;]\s*|,\s+/)].map(x=>String(x).trim()).filter(Boolean);
 let best={ok:false,close:false,score:0,said:alts[0]||'',form:forms[forms.length>1?1:0]||answer};
 for(const a of alts){if(check(a,answer)>0)return {ok:true,close:true,score:1,said:a,form:a,exact:true};
  for(const f of forms){const sc=simil(a,f);if(sc>best.score)best={ok:false,close:false,score:sc,said:a,form:f}}}
 const len=spk(best.form).length;best.ok=best.score>=(len>=8?.8:len>=4?.85:1);best.close=!best.ok&&best.score>=.6;return best}
// „Weiß ich nicht“ nur, wenn das wirklich alles ist, was gesagt wurde (nicht bei „Kompass“ oder „Skipper“)
const IDK_RE=/^(ich )?wei(ß|ss) (ich |es )*nicht$|^keine ahnung$|^(überspringen|weiter|nächste)$|^i (don'?t|do not) know$|^(skip|pass|next)$|^no (lo )?s[eé]$|^je ne sais pas$|^non lo so$/i;
const isIdk=a=>IDK_RE.test(norm(a));
function options(s,c,dir){const k=dir==='t'?'t':'d';const others=shuffle([...new Set(s.cards.filter(x=>x.id!==c.id&&x[k]!==c[k]).map(x=>x[k]))]).slice(0,3);return shuffle([c[k],...others])}
const flipDir=d=>d==='t'?'d':'t',itDir=it=>it&&it.rev?flipDir(prefs.dir):prefs.dir;
function dirOf(s,c,dir=prefs.dir){return dir==='t'?{prompt:c.d,answer:c.t,askLang:s.l2,ansLang:s.l1}:{prompt:c.t,answer:c.d,askLang:s.l1,ansLang:s.l2}}

// Lückensatz: Den Beispielsatz nehmen und das gesuchte Wort (auch gebeugt: flytta → flyttade) durch eine Lücke ersetzen
function clozeOf(s,c){const tl=targetLang(s),term=String((tl===s.l1?c.t:c.d)||''),ex=String(c.ex||'').trim();if(!ex||ex.length>160)return null;
 const base=term.replace(/\([^)]*\)/g,'').split(/\s*[\/;,]\s*/)[0].trim().toLowerCase().replace(ART,'').replace(/^(att|zu|å|to|om|sich|se|si)\s+/,'').trim();if(!base||base.length<2||base.split(/\s+/).length>3)return null;
 const P=x=>plain(x.toLowerCase());let hit=null;
 const one=w=>{const re=/[\p{L}\p{M}][\p{L}\p{M}'’\-]*/gu;let m,stem=P(w).slice(0,Math.max(4,w.length-2));
  while((m=re.exec(ex))){const t=P(m[0]);if(t===P(w)||(w.length>=4&&t.startsWith(stem)&&t.length<=w.length+5))return {i:m.index,w:m[0]}}return null};
 if(base.includes(' ')){const i=P(ex).indexOf(P(base));if(i>=0)hit={i,w:ex.slice(i,i+base.length)}}else hit=one(base);
 if(!hit)return null;return {word:hit.w,sent:ex.slice(0,hit.i)+'___'+ex.slice(hit.i+hit.w.length),full:ex,base:term}}

/* ---------- Bausteine ---------- */
function faecher(s){const st=[0,0,0];s.cards.forEach(c=>st[stageOf(c)]++);const n=s.cards.length||1;
 return `<div class="faecher"><div class="fbar" role="img" aria-label="${st[2]} sitzen, ${st[1]} geübt, ${st[0]} neu"><i class="f2" style="width:${st[2]/n*100}%"></i><i class="f1" style="width:${st[1]/n*100}%"></i></div>
 <div class="flegend"><span><i class="dot f2"></i><b>${st[2]}</b> sitzen</span><span><i class="dot f1"></i><b>${st[1]}</b> geübt</span><span><i class="dot f0"></i><b>${st[0]}</b> neu</span></div></div>`}
function pill(c){if(isWob(c))return '<span class="pill wob" title="Klappt oft nur knapp – kommt öfter dran">wackelig</span>';if(isDue(c)||isDueR(c))return '<span class="pill due">fällig</span>';if(c.lv>=1)return `<span class="pill m2" title="Nächste Wiederholung ${relDay(c.due)}">Fach ${c.lv}</span>`;return c.m>=1?'<span class="pill m1">geübt</span>':'<span class="pill">neu</span>'}
const starBtn=(c,act='star')=>`<button class="starbtn ${c.star?'on':''}" data-act="${act}" data-cid="${c.id}" aria-pressed="${c.star}" aria-label="${c.star?'Markierung entfernen':'Markieren'}">${ICON.star}</button>`;
const bar=(to,title='')=>`<header class="bar"><button class="back" data-act="back" data-to="${to}"><span aria-hidden="true">←</span> ${({home:'Startseite',unit:'Zur Etappe',course:'Zum Lernpfad',backup:'Einstellungen'})[to]||'Zum Set'}</button><div class="bar-title">${esc(title)}</div></header>`;
const canSync=()=>STANDALONE&&!!prefs.ghToken;

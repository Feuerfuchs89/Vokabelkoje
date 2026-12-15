// Vokabelkoje – aussprache
/* ---------- Aussprachetrainer ---------- */
// Wörter, Sätze oder Problemwörter: Vorlage hören, nachsprechen, sich selbst hören und vergleichen.
// Die Spracherkennung zeigt, welche Wörter verständlich waren; rote Wörter lassen sich einzeln üben.
// Was nicht klappt, landet in der Problemwörter-Liste. Optional bewertet Gemini die Aufnahme und gibt Lauttipps.
const PRON_N=10;
const canRecPron=()=>{try{return !!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder)}catch(e){return false}};
const pronOK=()=>MIC_OK||canRecPron();

/* Problemwörter je Sprache (bleiben auf dem Gerät) */
const pronStore=L=>{db.pron=db.pron||{};const k=short(L);return db.pron[k]||(db.pron[k]={})};
const pronKey=t=>plain(norm(t));
function pronNote(L,t,de,ok){const P=pronStore(L),k=pronKey(t);if(!k)return;let e=P[k];if(!e){if(ok)return;e=P[k]={t,de:de||'',miss:0,ok:0}}
 if(de&&!e.de)e.de=de;if(ok)e.ok++;else e.miss++;e.at=now();if(e.ok>=e.miss+2)delete P[k]}
const pronHard=L=>Object.values(pronStore(L)).filter(e=>e.miss>e.ok-2&&e.miss>0).sort((a,b)=>(b.miss-b.ok)-(a.miss-a.ok)||b.at-a.at);

function pronItems(s,kind){const L=targetLang(s),fwd=L===s.l1;
 if(kind==='hard')return pronHard(L).slice(0,PRON_N).map(e=>({text:e.t,de:e.de}));
 const cards=shuffle(s.cards.slice());
 if(kind==='sent'){const out=[],seen=new Set(),add=(t,de)=>{const k=pronKey(t);if(!k||seen.has(k))return;seen.add(k);out.push({text:t,de:de||''})};
  if(fwd)cards.forEach(c=>{const ex=(c.ex||'').trim(),n=ex.split(/\s+/).length;if(ex&&ex.length<=140&&n>=3)add(ex,'')});
  // Zu wenig Beispielsätze? Dann Zeilen aus Dialogen derselben Sprache dazunehmen
  if(out.length<PRON_N)shuffle((db.dialogs||[]).filter(d=>d.lang===L).flatMap(d=>d.lines)).forEach(l=>{const n=l.t.split(/\s+/).length;if(out.length<PRON_N&&n>=3&&n<=14)add(l.t,l.de)});
  return shuffle(out).slice(0,PRON_N)}
 return cards.map(c=>({text:fwd?c.t:c.d,de:fwd?c.d:c.t})).filter(x=>x.text&&x.text.length<=60).slice(0,PRON_N)}
function pronCounts(s){const L=targetLang(s),fwd=L===s.l1;
 const sent=(fwd?s.cards.filter(c=>{const ex=(c.ex||'').trim();return ex&&ex.split(/\s+/).length>=3}).length:0)+(db.dialogs||[]).filter(d=>d.lang===L).reduce((a,d)=>a+d.lines.length,0);
 return {word:s.cards.length,sent,hard:pronHard(L).length}}

/* Aufnahme */
let PREC=null;
async function recStart(){const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});
 const mr=new MediaRecorder(stream),chunks=[];mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
 const done=new Promise(res=>{mr.onstop=()=>{stream.getTracks().forEach(t=>t.stop());res(new Blob(chunks,{type:mr.mimeType||'audio/webm'}))}});
 mr.start();PREC={mr,done,t0:Date.now()};return PREC}
async function recStop(){if(!PREC)return null;const P=PREC;PREC=null;try{if(P.mr.state!=='inactive')P.mr.stop()}catch(e){}const b=await P.done;return b&&b.size>800?b:null}
function recKill(){if(PREC){try{PREC.mr.stop()}catch(e){}PREC=null}}
// Für Gemini: Aufnahme als kleine WAV (16 kHz, höchstens 15 s)
async function recToWav(blob){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw new Error('Kein Audio');const ac=new AC();
 try{const buf=await ac.decodeAudioData(await blob.arrayBuffer());const ch=buf.getChannelData(0),max=Math.min(ch.length,buf.sampleRate*15),pcm=new Int16Array(max);
  for(let i=0;i<max;i++)pcm[i]=Math.max(-32768,Math.min(32767,Math.round(ch[i]*32767)));const d=pcmDown(pcm,buf.sampleRate,16000);return wavBlob(d.pcm,d.rate)}
 finally{try{ac.close()}catch(e){}}}
let pronAudio=null;
function playUrl(url){return new Promise(res=>{try{if(pronAudio)pronAudio.pause();const a=new Audio(url);pronAudio=a;a.onended=()=>res();a.onerror=()=>res();a.play().catch(()=>res())}catch(e){res()}})}
const sayP=(t,L,slow)=>new Promise(res=>{let done=false;const fin=()=>{if(!done){done=true;res()}};speak(t,L,fin,slow);setTimeout(fin,Math.min(20000,3000+t.length*160))});

function startPron(s){if(!pronOK())return toast('Mikrofon gibt es in diesem Browser nicht');go('pron',{id:s.id,X:{stage:'setup'}})}
function pronBegin(kind){const s=getSet(view.id),items=pronItems(s,kind);
 if(!items.length)return toast(kind==='hard'?'Noch keine Problemwörter – sehr gut!':kind==='sent'?'Keine Beispielsätze gefunden – nimm Wörter':'Dieses Set hat noch keine Karten');
 go('pron',{id:s.id,X:{stage:'run',kind,items,i:0,res:null,ok:0,results:[],rec:null,recBlob:null,listening:false,recording:false,word:null,fb:null,fbBusy:false,miss:0}});
 setTimeout(()=>pronModel(false),300)}

function pronModel(slow){const X=view.X,s=getSet(view.id);const it=X&&X.items&&X.items[X.i];if(it)speak(it.text,targetLang(s),null,slow)}
// Ein Versuch: aufnehmen (falls an) und gleichzeitig erkennen lassen
async function pronGo(){const X=view.X,s=getSet(view.id),L=targetLang(s),it=X.items[X.i];if(!it||X.listening||X.recording)return;
 stopSpeak();if(pronAudio)pronAudio.pause();X.fb=null;X.word=null;
 let recOk=false;if(canRecPron()&&prefs.pronRec!==false){try{await recStart();recOk=true}catch(e){}}
 const fin=async(alts)=>{if(view.X!==X)return recKill();X.listening=false;
  await new Promise(r=>setTimeout(r,recOk?350:0));const blob=recOk?await recStop():null;X.recording=false;
  if(blob){if(X.rec)URL.revokeObjectURL(X.rec);X.recBlob=blob;X.rec=URL.createObjectURL(blob)}
  if(alts){X.miss=0;const best=alts.map(a=>({a,M:wordMatch(it.text,a)})).sort((x,y)=>y.M.score-x.M.score)[0];const ok=best.M.score>=.8;
   const prev=X.results[X.i];X.res={M:best.M,ok,heard:best.a};X.results[X.i]={score:Math.max(best.M.score,prev?prev.score:0),ok:ok||!!(prev&&prev.ok)};
   if(ok&&!(prev&&prev.ok))X.ok++;pronNote(L,it.text,it.de,ok);if(it.text.split(/\s+/).length>1)best.M.words.forEach(w=>{if(!w.ok)pronNote(L,w.w.replace(/[.,!?;:"“”„«»()…–]/g,''),'',false)});
   logAnswer();save()}
  else if(recOk){X.miss++;if(X.miss>=2&&MIC_OK){prefs.pronRec=false;savePrefs();toast('Auf diesem Gerät gehen Aufnahme und Erkennung nicht gleichzeitig – die Aufnahme ist jetzt aus.');X.miss=0}}
  render()};
 if(MIC_OK){X.listening=true;X.recording=recOk;render();listen(L,{quiet:true,onFinal:alts=>fin(alts),onNone:()=>fin(null)})}
 else if(recOk){X.recording=true;render();X.autoStop=setTimeout(()=>{if(view.X===X&&X.recording)pronStop()},Math.min(15000,4000+it.text.length*120))}
 else toast('Mikrofon nicht verfügbar')}
// Nur-Aufnahme (ohne Spracherkennung): Stopp
async function pronStop(){const X=view.X;clearTimeout(X.autoStop);const blob=await recStop();X.recording=false;
 if(blob){if(X.rec)URL.revokeObjectURL(X.rec);X.recBlob=blob;X.rec=URL.createObjectURL(blob)}render()}
async function pronCompare(){const X=view.X,s=getSet(view.id),L=targetLang(s),it=X.items[X.i];if(!X.rec)return;X.playing=true;render();
 await sayP(it.text,L);if(view.X!==X)return;await new Promise(r=>setTimeout(r,250));await playUrl(X.rec);if(view.X!==X)return;await new Promise(r=>setTimeout(r,250));await sayP(it.text,L);
 X.playing=false;if(view.X===X)render()}
// Einzelnes Wort üben
function pronWord(w){const X=view.X,s=getSet(view.id);X.word={w,res:null,listening:false};render();speak(w,targetLang(s),null,true)}
function pronWordGo(){const X=view.X,W=X.word,s=getSet(view.id),L=targetLang(s);if(!W||W.listening||!MIC_OK)return;W.listening=true;render();
 listen(L,{quiet:true,onFinal:alts=>{if(view.X!==X||X.word!==W)return;const best=alts.map(a=>({a,M:wordMatch(W.w,a)})).sort((x,y)=>y.M.score-x.M.score)[0];
   W.res={ok:best.M.score>=.99,heard:best.a};W.listening=false;pronNote(L,W.w,'',W.res.ok);save();render()},
  onNone:()=>{if(X.word===W){W.listening=false;render()}}})}
// Lautcheck durch Gemini
async function pronFeedback(){const X=view.X,s=getSet(view.id),L=targetLang(s),it=X.items[X.i];if(!X.recBlob||X.fbBusy)return;if(learnOffline())return toast(offlineMsg());
 X.fbBusy=true;X.fb=null;render();
 try{const wav=await recToWav(X.recBlob);
  const txt=await gemini([{role:'user',content:`Du bist ein freundlicher, ehrlicher Aussprachetrainer für ${langName(L)}. Ein deutschsprachiger Anfänger sollte sagen: „${it.text}“.
In der Audiodatei hörst du seinen Versuch. Bewerte nur die Aussprache (Laute, Betonung, Satzmelodie), nicht Stimme oder Tonqualität.
Ist kaum etwas zu hören oder wird etwas ganz anderes gesagt, sag das ehrlich mit note 1.
Antworte nur mit JSON: {"note":1-5 (5 = klingt fast muttersprachlich),"gesagt":"was du verstanden hast","lob":"ein kurzer Satz, was gut war","tipps":[{"wort":"betroffenes Wort aus dem Zielsatz","problem":"was falsch klang","tipp":"konkreter Tipp, gern mit deutschem Vergleichslaut"}]}
Höchstens 3 Tipps, nur echte Probleme, alles auf Deutsch.`}],{json:true,image:wav,timeout:45000});
  const j=JSON.parse(String(txt).replace(/^```(json)?|```$/g,'').trim());
  if(view.X!==X)return;X.fb={note:Math.max(1,Math.min(5,Math.round(+j.note||1))),gesagt:String(j.gesagt||''),lob:String(j.lob||''),tipps:(Array.isArray(j.tipps)?j.tipps:[]).slice(0,3).map(t=>({wort:String(t.wort||''),problem:String(t.problem||''),tipp:String(t.tipp||'')}))};
  (X.fb.tipps||[]).forEach(t=>{if(t.wort)pronNote(L,t.wort,'',false)});save()}
 catch(e){toast((e&&e.message)||'Lautcheck hat nicht geklappt')}
 X.fbBusy=false;if(view.X===X)render()}

function vPron(){const s=getSet(view.id),X=view.X,L=targetLang(s);let h=bar('set','Aussprache');
 if(X.stage==='setup'){const C=pronCounts(s),rec=canRecPron();
  h+=`<h1>Aussprachetrainer</h1><p class="hint">Vorlage hören, nachsprechen, dich selbst hören und vergleichen. Rote Wörter kannst du einzeln üben, schwierige landen in deinen Problemwörtern.</p>
  <div class="modes">
   <button class="mode" data-act="pr-kind" data-k="word">${ICON.pron}<b>Wörter</b><span>${Math.min(PRON_N,C.word)} Wörter aus diesem Set</span></button>
   <button class="mode" data-act="pr-kind" data-k="sent" ${C.sent?'':'disabled'}>${ICON.dlg||ICON.pron}<b>Sätze</b><span>${C.sent?'Beispielsätze aus dem Set und Dialogzeilen':'Keine Beispielsätze in diesem Set'}</span></button>
   <button class="mode" data-act="pr-kind" data-k="hard" ${C.hard?'':'disabled'}>${ICON.pron}<b>Problemwörter${C.hard?` (${C.hard})`:''}</b><span>${C.hard?'Was dir bisher schwer fiel, in '+langName(L):'Noch keine – die sammeln sich beim Üben'}</span></button></div>
  <section class="panel"><h2>Einstellungen</h2>
   ${rec?`<label class="check"><input type="checkbox" id="pr-recopt" ${prefs.pronRec!==false?'checked':''}> Mich aufnehmen, damit ich mich selbst anhören kann</label>`:''}
   ${MIC_OK?'':`<p class="hint">Spracherkennung gibt es in diesem Browser nicht. Du kannst dich aufnehmen, anhören und selbst bewerten${cloudOK()?' oder Gemini bewerten lassen':''}.</p>`}
   ${cloudOK()?`<p class="hint">🧑‍🏫 Nach jedem Versuch kannst du einen <b>Lautcheck</b> von Gemini holen: konkrete Tipps zu einzelnen Lauten. Das braucht Internet und zählt zum Tageslimit.</p>`:''}</section>`;
  app.innerHTML=h;return}
 if(X.i>=X.items.length){const bad=X.items.map((it,i)=>({it,r:X.results[i]})).filter(x=>!x.r||!x.r.ok),hard=pronHard(L).length;
  h+=`<section class="summary"><span class="label">Ergebnis</span><div class="clock" style="font-size:3rem">${X.ok} / ${X.items.length}</div>
   <p class="muted">${X.ok/X.items.length>=.8?'Klingt richtig gut!':'Hör dir die Vorlage öfter an und sprich langsam nach – das wird.'}</p></section>
   ${bad.length?`<section class="panel"><h2>Noch üben</h2>${bad.map(x=>`<div class="dlg-rep-row"><div><p class="wm" lang="${short(L)}">${esc(x.it.text)}</p>${x.it.de?`<span class="hint">${esc(x.it.de)}</span>`:''}</div>${sayBtn(x.it.text,L)}</div>`).join('')}</section>`:''}
   <div class="stack">${hard?`<button class="btn primary wide" data-act="pr-kind" data-k="hard">Problemwörter üben (${hard})</button>`:''}<button class="btn ${hard?'':'primary'} wide" data-act="pr-kind" data-k="${X.kind}">Neue Runde</button><button class="btn wide" data-act="mode" data-m="pron">Andere Auswahl</button></div>`;
  app.innerHTML=h;return}
 const it=X.items[X.i],r=X.res,W=X.word,FB=X.fb;
 const wordsHtml=r?`<p class="wm" lang="${short(L)}">${r.M.words.map(x=>x.ok?`<span class="ok">${esc(x.w)}</span>`:`<button class="pr-bad" data-act="pr-word" data-w="${esc(x.w.replace(/[.,!?;:"“”„«»()…–]/g,''))}" aria-label="${esc(x.w)} einzeln üben">${esc(x.w)}</button>`).join(' ')}</p>`:`<div lang="${short(L)}">${esc(it.text)}</div>`;
 h+=`<div class="prog"><span>${X.i+1} / ${X.items.length}${X.kind==='hard'?' · Problemwörter':X.kind==='sent'?' · Sätze':''}</span><div class="pbar"><i style="width:${X.i/X.items.length*100}%"></i></div></div>
 <section class="q"><p class="label">Hör zu und sprich nach</p><div class="q-prompt">${wordsHtml}</div>${it.de?`<p class="hint">${esc(it.de)}</p>`:''}
  <div class="btn-row"><button class="btn" data-act="pr-model">${ICON.say} Vorlage</button><button class="btn" data-act="pr-slow">🐢 Langsam</button></div>
  <div class="pron-mic">${X.recording&&!X.listening?`<button class="btn primary big-mic listening" data-act="pr-stop" aria-label="Aufnahme beenden">⏹<span>Fertig</span></button>`
   :`<button class="btn primary big-mic ${X.listening?'listening':''}" data-act="pr-go" aria-label="Jetzt sprechen">${ICON.mic}<span>${X.listening?'Ich höre zu …':r||X.rec?'Nochmal sprechen':'Sprechen'}</span></button>`}</div>
  ${r?`<div class="fb ${r.ok?'ok':'no'}"><strong>${r.ok?'Sehr gut verstanden':Math.round(r.M.score*100)+' % verstanden'}</strong><span class="hint">Verstanden: „${esc(r.heard)}“</span>${r.ok?'':'<span class="hint">Tippe ein rotes Wort an, um es einzeln zu üben.</span>'}</div>`:''}
  ${X.rec&&!X.recording?`<div class="btn-row pr-cmp"><button class="btn sm" data-act="pr-me">▶ Ich</button><button class="btn sm" data-act="pr-cmp" ${X.playing?'disabled':''}>🔁 Vorlage · Ich · Vorlage</button>${cloudOK()?`<button class="btn sm" data-act="pr-fb" ${X.fbBusy||learnOffline()?'disabled':''}>🧑‍🏫 ${X.fbBusy?'Gemini hört zu …':'Lautcheck'}</button>`:''}</div>`:''}
  ${!MIC_OK&&X.rec&&!r?`<div class="btn-row"><button class="btn sm" data-act="pr-self" data-ok="1">👍 Klang gut</button><button class="btn sm" data-act="pr-self" data-ok="0">👎 Muss ich üben</button></div>`:''}
  ${W?`<div class="pr-word"><div class="row-between"><b lang="${short(L)}">${esc(W.w)}</b><button class="linkbtn" data-act="pr-wclose">Schließen</button></div>
   <div class="btn-row"><button class="btn sm" data-act="pr-wsay">${ICON.say} Langsam</button>${MIC_OK?`<button class="btn sm ${W.listening?'listening':''}" data-act="pr-wgo">${ICON.mic} ${W.listening?'Ich höre zu …':'Nur das Wort sprechen'}</button>`:''}</div>
   ${W.res?`<span class="hint ${W.res.ok?'good':''}">${W.res.ok?'✓ Passt!':'Verstanden: „'+esc(W.res.heard)+'“ – nochmal langsam anhören.'}</span>`:''}</div>`:''}
  ${FB?`<div class="pr-fb"><div class="row-between"><b>Lautcheck</b><span class="pr-stars" aria-label="${FB.note} von 5">${'★'.repeat(FB.note)}${'☆'.repeat(5-FB.note)}</span></div>
   ${FB.lob?`<p>${esc(FB.lob)}</p>`:''}${FB.tipps.map(t=>`<div class="pr-tip">${t.wort?`<button class="chip" data-act="pr-word" data-w="${esc(t.wort)}">${esc(t.wort)}</button>`:''}<span><b>${esc(t.problem)}</b> ${esc(t.tipp)}</span></div>`).join('')}
   ${FB.gesagt?`<span class="hint">Gemini hat verstanden: „${esc(FB.gesagt)}“</span>`:''}<span class="hint">Einschätzung der KI, keine Messung.</span></div>`:''}
  <div class="row-between"><button class="linkbtn" data-act="pr-end">Beenden</button><button class="btn ${r&&r.ok?'primary':''}" data-act="pr-next">${X.i+1<X.items.length?'Weiter':'Fertig'}</button></div></section>
 ${MIC_OK?'<p class="hint">Die Erkennung prüft, ob man dich versteht – nicht, ob es wie ein Muttersprachler klingt. Dafür gibt es den Vergleich mit deiner Aufnahme'+(cloudOK()?' und den Lautcheck':'')+'.</p>':''}`;
 app.innerHTML=h}

function pronLeave(){const X=view.X;stopListen();recKill();if(pronAudio)pronAudio.pause();if(X){clearTimeout(X.autoStop);if(X.rec)URL.revokeObjectURL(X.rec)}}
Object.assign(acts,{
 'pr-kind':b=>{pronLeave();pronBegin(b.dataset.k)},
 'pr-go':()=>pronGo(),'pr-rec':()=>pronGo(),'pr-stop':()=>pronStop(),
 'pr-model':()=>pronModel(false),'pr-slow':()=>pronModel(true),
 'pr-me':()=>{const X=view.X;if(X.rec)playUrl(X.rec)},
 'pr-cmp':()=>pronCompare(),'pr-fb':()=>pronFeedback(),
 'pr-word':b=>pronWord(b.dataset.w),'pr-wsay':()=>{const X=view.X;if(X.word)speak(X.word.w,targetLang(getSet(view.id)),null,true)},
 'pr-wgo':()=>pronWordGo(),'pr-wclose':()=>{stopListen();view.X.word=null;render()},
 'pr-self':b=>{const X=view.X,s=getSet(view.id),L=targetLang(s),it=X.items[X.i],ok=b.dataset.ok==='1';
  X.res={M:{words:it.text.split(/\s+/).map(w=>({w,ok})),score:ok?1:0},ok,heard:ok?'(selbst bewertet: klang gut)':'(selbst bewertet: üben)'};
  const prev=X.results[X.i];X.results[X.i]={score:ok?1:0,ok:ok||!!(prev&&prev.ok)};if(ok&&!(prev&&prev.ok))X.ok++;pronNote(L,it.text,it.de,ok);logAnswer();save();render()},
 'pr-next':()=>{const X=view.X;stopListen();recKill();if(pronAudio)pronAudio.pause();clearTimeout(X.autoStop);if(X.rec)URL.revokeObjectURL(X.rec);
  X.i++;X.res=null;X.listening=false;X.recording=false;X.rec=null;X.recBlob=null;X.word=null;X.fb=null;X.playing=false;render();if(X.i<X.items.length)setTimeout(()=>pronModel(false),250)},
 'pr-end':()=>{const X=view.X;pronLeave();X.items=X.items.slice(0,X.i+(X.res?1:0));X.i=X.items.length;render()}
});
app.addEventListener('change',e=>{if(e.target&&e.target.id==='pr-recopt'){prefs.pronRec=e.target.checked;savePrefs()}});
// Beim Verlassen: Mikrofon und Aufnahme sicher aus
const _goPron=go;go=function(){if(view.name==='pron')pronLeave();return _goPron.apply(this,arguments)};

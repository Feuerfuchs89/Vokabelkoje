// Vokabelkoje – dialog
/* ---------- Dialog vorlesen ---------- */
// Dialoge aus dem Lehrbuch (Foto oder eingefügt) mit einer eigenen Stimme pro Sprecher vorlesen, auch als Rollenspiel.
// Gemini: echte unterschiedliche Stimmen (bleiben gespeichert, klingen danach offline). Gerät: verschiedene Stimmen, sonst Tonhöhe.
const GEM_F=['Kore','Aoede','Leda','Zephyr','Despina','Callirrhoe','Erinome','Laomedeia'],GEM_M=['Puck','Charon','Orus','Fenrir','Iapetus','Enceladus','Algieba','Umbriel'],GEM_NARR='Schedar';
const dlgNarr=n=>/^(erzähler|berättare|berättaren|narrator)$/i.test(String(n).trim());
// „Frank och Johan“: gemeinsame Zeile mit der Stimme des ersten Sprechers
const dlgVoiceOf=(d,n)=>{const sp=d.sp||{};if(sp[n]&&!/\s(och|und)\s/i.test(n))return sp[n];const first=String(n).split(/\s+(?:och|und)\s+/i)[0].trim();return sp[first]||sp[n]||{}};
const DLG_HUE=[205,18,140,280,45,330,175,95];
const dlgCur=()=>view.G&&(db.dialogs||[]).find(x=>x.id===view.G.id);
const dlgSpeakers=d=>[...new Set(d.lines.map(l=>l.sp))];
// Name grob einordnen (nur Startwert, im Stimmen-Feld änderbar)
const dlgGuessG=n=>/^(servitris|kassörska|expedit|lärarinna|kvinna|flicka|mamma|mormor|farmor)$/i.test(String(n).trim())?'w':/^(erzähler|berättare|servitör|gäst|pappa)$/i.test(String(n).trim())?'m':/(a|ine|ie|elle|ette|e?y|in)$/i.test(String(n).trim())&&!/^(luca|andrea|nikita|sascha|joshua|kevin|martin|robin|erwin|edwin|björn|stefan|anton)$/i.test(String(n).trim())?'w':'m';

function dlgParse(txt){const out=[];
 String(txt||'').replace(/\r/g,'').split('\n').forEach(raw=>{const l=raw.trim();
  if(!l){if(out.length)out[out.length-1].br=true;return}
  const m=/^([^:：\n]{1,30}?)\s*[:：]\s*(.*)$/.exec(l);
  if(m&&!/[.!?,"„]/.test(m[1])&&m[1].trim().split(/\s+/).length<=3)out.push({sp:m[1].trim(),t:m[2].trim()});
  else if(out.length&&!out[out.length-1].br){const o=out[out.length-1];o.t+=(o.t?' ':'')+l}
  else out.push({sp:'Erzähler',t:l})});
 return out.filter(x=>x.t)}
const dlgText=d=>d.lines.map(l=>`${l.sp}: ${l.t}`+(l.br?'\n':'')).join('\n');

// Jedem Sprecher eine Stimme geben, die sich von den anderen abhebt
function dlgAssign(d){d.sp=d.sp||{};const names=dlgSpeakers(d),dev=ranked(d.lang);let nf=0,nm=0,nd=0,kf=0,km=0;
 names.forEach(n=>{const s=d.sp[n]||(d.sp[n]={});if(!s.g)s.g=dlgGuessG(n);
  if(s.g==='w')nf++;else nm++});
 names.forEach(n=>{const s=d.sp[n];
  if(dlgNarr(n)){if(!s.gv)s.gv=GEM_NARR;if(s.pitch==null){s.pitch=1;s.rate=.95}if(!s.dv&&dev.length)s.dv=dev[0].voiceURI;return}
  if(!s.gv){s.gv=s.g==='w'?GEM_F[kf++%GEM_F.length]:GEM_M[km++%GEM_M.length]}else{if(s.g==='w')kf++;else km++}
  if(s.pitch==null){const many=dev.length>=names.length,i=s.g==='w'?kf:km;
   s.pitch=s.g==='w'?(many?1.1:[1.2,1.45,1.05,1.6][(i-1)%4]):(many?.9:[.8,.6,.95,.7][(i-1)%4]);s.rate=many?1:[1,.93,1.07,.97][(i-1)%4]}
  if(!s.dv&&dev.length){s.dv=dev[nd++%dev.length].voiceURI}});
 if(!d.engine)d.engine=cloudOK()?'gemini':'device'}

function dlgSay(d,L,cb,slow){const s=dlgVoiceOf(d,L.sp);const o={dv:s.dv,pitch:s.pitch,rateF:s.rate};
 if(d.engine==='gemini'&&cloudOK())speak(L.t,d.lang,cb,slow,{...o,cloud:true,voice:s.gv});
 else speak(L.t,d.lang,cb,slow,hasTTS&&voicesFor(d.lang).length?{...o,device:true}:o)}
// Nächste Zeile schon holen, damit zwischen den Sprechern keine Pause entsteht
function dlgPrefetch(d,i){if(d.engine!=='gemini'||!cloudOK()||learnOffline())return;
 for(let k=i;k<Math.min(d.lines.length,i+2);k++){const L=d.lines[k],s=dlgVoiceOf(d,L.sp),t=speechText(L.t,d.lang);if(t)cloudAudio(t,d.lang,{voice:s.gv,stopOnLimit:true}).catch(()=>{})}}

function startDialog(){const L=activeLang();go('dialog',{G:{mode:'list',lang:L&&L!=='de-DE'?L:'sv-SE'}})}
// So antworte ich: speak (Mikrofon), write (tippen), quiet (leise, ohne Prüfung)
const dlgAnsDefault=()=>{const a=prefs.dlgAns||(prefs.shadowLoud===false?'quiet':'speak');return a==='speak'&&!MIC_OK?'write':a};
function dlgSetAns(G,a){G.ans=a;G.loud=a==='speak'&&MIC_OK}
function dlgFocusIn(){setTimeout(()=>{const i=document.getElementById('dlg-in');if(i&&!i.disabled)try{i.focus({preventScroll:true})}catch(e){}},80)}
function dlgOpen(id,ret,how){const d=(db.dialogs||[]).find(x=>x.id===id);if(!d)return;dlgAssign(d);go('dialog',{G:{mode:'play',how:how||'listen',ans:dlgAnsDefault(),loud:dlgAnsDefault()==='speak',echo:null,id,ret:ret||null,cur:-1,me:'',hide:false,showDe:false,slow:false,shown:{},vopen:false}})}
function dlgNew(){go('dialog',{G:{mode:'edit',id:null,lang:view.G&&view.G.lang||activeLang()||'sv-SE',title:'',text:'',extra:{},busy:false,err:''}})}
function dlgEdit(){const d=dlgCur();if(!d)return;stopDlg();view.G={mode:'edit',id:d.id,ret:view.G.ret,lang:d.lang,title:d.title,text:dlgText(d),extra:{},busy:false,err:''};render()}

function stopDlg(){const G=view.G;if(G){G.tok=(G.tok||0)+1;G.playing=false;G.turn=null;if(G.echo)clearTimeout(G.echo.timer);G.echo=null}stopSpeak();stopListen()}
function dlgPlay(from){const G=view.G,d=dlgCur();if(!d)return;stopDlg();G.playing=true;dlgStep(from||0,G.tok,G)}
/* Auswertung: pro Zeile bestes Ergebnis, Versuche, vorgesagt, übersprungen oder leise geübt */
const dlgLog=(G,i)=>(G.log=G.log||{})[i]||(G.log[i]={tries:0});
function dlgRec(G,i,M,heard){const r=dlgLog(G,i);r.tries++;if(r.score==null||M.score>=r.score){r.score=M.score;r.M=M;r.heard=heard}r.skipped=false;r.quiet=false}
function dlgSettle(G,i){const r=dlgLog(G,i);if(r.score!=null)return;if(G.ans==='quiet'||G.ans==='speak'&&!MIC_OK)r.quiet=true;else r.skipped=true}
function dlgReport(G,partial){const d=dlgCur(),rows=Object.keys(G.log||{}).map(Number).sort((a,b)=>a-b).map(i=>({i,...G.log[i]})),spoken=rows.filter(r=>r.score!=null);
 const avg=spoken.length?spoken.reduce((a,r)=>a+r.score,0)/spoken.length:null,miss={};
 spoken.forEach(r=>r.M.words.forEach(w=>{if(!w.ok){const k=plain(norm(w.w));if(k&&!miss[k])miss[k]=w.w.replace(/[.,!?;:"“”„«»()…–]/g,'')}}));
 const prevBest=d.stats&&d.stats.best!=null?d.stats.best:null;
 if(avg!=null&&!G.only&&!partial){d.stats={last:avg,best:Math.max(avg,prevBest||0),at:now(),how:G.how};d.upd=now();save()}
 return {partial,rows,avg,prevBest,good:spoken.filter(r=>r.score>=.7).length,spoken:spoken.length,skipped:rows.filter(r=>r.skipped).length,prompted:rows.filter(r=>r.prompted).length,
  quiet:rows.filter(r=>r.quiet).length,typed:rows.filter(r=>r.typed).length,words:Object.values(miss).filter(Boolean).slice(0,10),weak:rows.filter(r=>r.skipped||r.score!=null&&r.score<.7).map(r=>r.i)}}
function dlgReportHtml(R,d){const pct=x=>Math.round(x*100)+' %';
 const verdict=R.avg==null?`Leise geübt: ${R.quiet} ${R.quiet===1?'Satz':'Sätze'} nachgesprochen. Für eine Auswertung der Aussprache wähle beim nächsten Mal „Laut“ oder das Rollenspiel mit Mikrofon.`
  :R.avg>=.85?'Sehr gut – das sitzt!':R.avg>=.7?'Gut! Ein paar Wörter brauchen noch Übung.':R.avg>=.5?'Ordentlich. Nimm dir die markierten Sätze noch einmal vor.':'Dranbleiben! Hör dir die Sätze ein paar Mal an und sprich sie dann noch einmal.';
 const list=R.rows.filter(r=>r.skipped||r.score!=null&&r.score<1).sort((a,b)=>(a.score==null?-1:a.score)-(b.score==null?-1:b.score));
 const info=[R.avg!=null&&R.prevBest!=null?`Bisher bestes Ergebnis: ${pct(R.prevBest)}${R.avg>R.prevBest+.004?' – neuer Rekord! 🎉':''}`:'',R.skipped?`${R.skipped} übersprungen`:'',R.prompted?`${R.prompted}× vorgesagt`:'',R.typed?`${R.typed} geschrieben`:'',R.quiet&&R.avg!=null?`${R.quiet} leise geübt`:''].filter(Boolean).join(' · ');
 return `<section class="panel dlg-report" aria-live="polite"><div class="row-between"><h2>Auswertung${R.partial?' (abgebrochen)':''}</h2><button class="linkbtn" data-act="dlg-rep-close">Schließen</button></div>
 ${R.avg!=null?`<div class="dlg-score"><span class="clock">${pct(R.avg)}</span><span>${R.typed===R.spoken?'im Schnitt richtig':'im Schnitt verstanden'}<br><b>${R.good} von ${R.spoken}</b> ${R.spoken===1?'Satz':'Sätzen'} gut (ab 70 %)</span></div>`:''}
 <p>${verdict}</p>${info?`<p class="hint">${info}</p>`:''}
 ${list.length?`<h3>Diese Sätze nochmal üben</h3><div>${list.map(r=>`<div class="dlg-rep-row"><div>${r.M?wordLine(r.M,d.lang):`<p class="wm">${esc(d.lines[r.i].t)}</p>`}<span class="hint">${esc(d.lines[r.i].sp)} · ${r.score!=null?pct(r.score)+(r.tries>1?` · ${r.tries} Versuche`:''):'übersprungen'}${r.prompted?' · vorgesagt':''}</span></div><button class="say" data-act="dlg-rep-say" data-i="${r.i}" aria-label="Satz anhören">${ICON.say}</button></div>`).join('')}</div>`:''}
 ${R.words.length?`<h3>Wörter zum Üben</h3><div class="chips">${R.words.map(w=>`<button class="chip" data-act="dlg-rep-word" data-w="${esc(w)}">${esc(w)} 🔊</button>`).join('')}</div>`:''}
 <div class="btn-row">${R.weak.length?`<button class="btn primary" data-act="dlg-rep-weak">Schwache Sätze nachsprechen (${R.weak.length})</button>`:''}<button class="btn" data-act="dlg-play">Nochmal von vorn</button></div></section>`}
function dlgStep(i,tok,G){if(view.G!==G||G.tok!==tok)return;const d=dlgCur();
 if(G.only&&i<d.lines.length&&!G.only.includes(i))return dlgStep(i+1,tok,G);
 if(i>=d.lines.length){G.playing=false;G.cur=-1;G.turn=null;G.echo=null;dlgDone(G);render();return}
 G.cur=i;const L=d.lines[i];
 if(G.how==='role'&&G.me&&L.sp===G.me){G.turn={i,res:null,listening:false};render();dlgScroll();dlgPrefetch(d,i+1);if(G.ans==='speak'&&MIC_OK)dlgListen(tok,G);else if(G.ans==='write')dlgFocusIn();return}
 G.turn=null;G.echo=null;render();dlgScroll();dlgPrefetch(d,i+1);
 dlgSay(d,L,()=>{if(view.G!==G||G.tok!==tok)return;if(G.how==='shadow'&&!dlgNarr(L.sp))return dlgEcho(i,tok,G);setTimeout(()=>dlgStep(i+1,tok,G),L.br?900:350)},G.slow)}
/* Nachsprechen: nach jedem Satz eine Pause zum Wiederholen – laut mit Mikrofon oder leise ohne. Nie blockierend: „Weiter“ geht immer. */
function dlgEcho(i,tok,G){if(view.G!==G||G.tok!==tok)return;G.echo={i,res:null,listening:false,timer:null,ms:0};dlgEchoGo(tok,G)}
function dlgEchoGo(tok,G){if(G.ans==='speak'&&MIC_OK)dlgEchoListen(tok,G);else if(G.ans==='write'){render();dlgScroll();dlgFocusIn()}else dlgEchoWait(tok,G)}
function dlgEchoWait(tok,G){const E=G.echo;if(!E)return;const L=dlgCur().lines[E.i],n=(speechText(L.t,dlgCur().lang)||L.t).split(/\s+/).length;
 E.listening=false;E.ms=Math.round(Math.min(9000,Math.max(1800,n*600+800))*(G.slow?1.4:1));clearTimeout(E.timer);
 E.timer=setTimeout(()=>{if(view.G===G&&G.tok===tok&&G.echo===E)dlgEchoNext()},E.ms);render();dlgScroll()}
function dlgEchoListen(tok,G){const E=G.echo;if(!E)return;const d=dlgCur(),L=d.lines[E.i];clearTimeout(E.timer);stopListen();E.listening=true;E.res=null;render();dlgScroll();
 listen(d.lang,{quiet:true,onFinal:alts=>{if(view.G!==G||G.tok!==tok||G.echo!==E)return;
   const best=alts.map(a=>({a,M:wordMatch(L.t,a)})).sort((x,y)=>y.M.score-x.M.score)[0];E.res={M:best.M,heard:best.a,ok:best.M.score>=.7};dlgRec(G,E.i,best.M,best.a);E.listening=false;G.shown[E.i]=true;render();
   if(E.res.ok)E.timer=setTimeout(()=>{if(view.G===G&&G.tok===tok&&G.echo===E)dlgEchoNext()},1300)},
  onNone:fatal=>{if(view.G!==G||G.tok!==tok||G.echo!==E)return;E.listening=false;
   if(fatal){dlgSetAns(G,'write');toast('Mikrofon geht gerade nicht – du kannst die Sätze schreiben.');render();dlgFocusIn()}else render()}})}
function dlgEchoNext(){const G=view.G;if(!G||!G.echo)return;const i=G.echo.i,d=dlgCur();dlgSettle(G,i);clearTimeout(G.echo.timer);stopListen();G.shown[i]=true;G.echo=null;logAnswer();
 setTimeout(()=>dlgStep(i+1,G.tok,G),d.lines[i].br?700:250)}
// Ganzer Durchgang mit Nachsprechen oder Rollenspiel aus einer Etappe heraus = Schritt erledigt
function dlgDone(G){save();const practiced=G.how==='shadow'||G.how==='role'&&G.me;
 if(practiced&&G.log&&Object.keys(G.log).length){G.report=dlgReport(G,false);setTimeout(()=>{const el=document.querySelector('.dlg-report');if(el&&el.scrollIntoView)try{el.scrollIntoView({block:'start',behavior:'smooth'})}catch(e){}},60)}
 if(G.only)return;if(!G.ret||!practiced)return;const c=getCourse(G.ret.id),u=unitOf(c,G.ret.uid);
 if(u&&!u.shadowed){u.shadowed=true;c.upd=now();save();toast('Dialog geschafft – Schritt erledigt ✓')}else toast('Dialog geschafft ✓')}
function dlgNext(){const G=view.G;if(!G||!G.turn)return;const i=G.turn.i,d=dlgCur();dlgSettle(G,i);G.shown[i]=true;stopListen();G.turn=null;
 setTimeout(()=>dlgStep(i+1,G.tok,G),d.lines[i].br?700:250)}
function dlgListen(tok,G){const d=dlgCur(),L=d.lines[G.turn.i];G.turn.listening=true;render();
 listen(d.lang,{quiet:true,onFinal:alts=>{if(view.G!==G||G.tok!==tok||!G.turn)return;
   const best=alts.map(a=>({a,M:wordMatch(L.t,a)})).sort((x,y)=>y.M.score-x.M.score)[0];const ok=best.M.score>=.7;
   G.turn.res={M:best.M,heard:best.a,ok};dlgRec(G,G.turn.i,best.M,best.a);G.turn.listening=false;G.shown[G.turn.i]=true;logAnswer();save();render();
   if(ok)setTimeout(()=>{if(view.G===G&&G.tok===tok&&G.turn&&G.turn.res)dlgNext()},1500)},
  onNone:fatal=>{if(view.G!==G||G.tok!==tok||!G.turn)return;G.turn.listening=false;if(fatal){dlgSetAns(G,'write');toast('Mikrofon geht gerade nicht – schreib deine Zeile.');render();return dlgFocusIn()}render()}})}
function dlgScroll(){const el=document.querySelector('.dlg-line.cur');if(el&&el.scrollIntoView)try{el.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}}

/* Foto vom Buch: Gemini liest den Dialog ab, mehrere Seiten nacheinander */
async function dlgPhotos(files){const G=view.G;if(!G||G.mode!=='edit'||!files.length)return;
 const ta=$('#dlg-text');if(ta)G.text=ta.value;const ti=$('#dlg-title');if(ti)G.title=ti.value;
 G.busy=true;G.err='';let added=0;
 for(let k=0;k<files.length;k++){G.prog=`Seite ${k+1} von ${files.length} wird gelesen …`;render();
  try{const img=await shrink(files[k]);
   const r=await ai(`Auf dem Foto ist eine Seite aus einem Sprachlehrbuch. Schreib alle Dialoge darauf wortgetreu ab (Rechtschreibung und Satzzeichen genau wie im Buch).
Ignoriere Grammatiktabellen, Erklärtexte auf Deutsch, Seitenzahlen und Bildunterschriften. Zeilen, die im Buch umbrechen, gehören zur selben Äußerung.
Beginnt ein neues Gespräch (andere Personen, Leerzeile im Buch), setz bei dessen erster Zeile "neu":true.
Erzähltext oder Regieanweisungen ohne Sprecher (oft kursiv, z. B. „Frank träffar en vän.“ oder „På restaurangen.“) bekommen den Sprecher "Erzähler". Auslassungspunkte (…) zwischen Szenen weglassen. Sprechen zwei Personen gemeinsam (z. B. „Frank och Johan“), übernimm den Namen genau so.
Nebenrollen ohne Namen (z. B. Gäst, Servitris) behalten ihre Bezeichnung als Sprecher.
Antworte nur mit JSON: {"titel":"Überschrift des Dialogs, falls sichtbar, sonst leer","sprache":"Sprachcode wie sv-SE","zeilen":[{"s":"Sprecher","t":"Text","de":"deutsche Übersetzung","g":"w oder m (Geschlecht nach Name/Bild, sonst raten)","neu":false}]}
Wenn kein Dialog darauf ist: {"zeilen":[]}`,{json:true,image:img,fresh:true});
   const z=(r&&Array.isArray(r.zeilen)?r.zeilen:[]).filter(x=>x&&x.s&&x.t);
   if(!z.length){G.err=`Auf Seite ${k+1} habe ich keinen Dialog gefunden.`;continue}
   if(r.titel&&!G.title)G.title=String(r.titel).trim();
   const code=String(r.sprache||''),hit=LANGS.find(l=>l[0].toLowerCase()===code.toLowerCase())||LANGS.find(l=>short(l[0])===short(code.toLowerCase()));
   if(hit&&!G.text.trim()&&hit[0]!=='de-DE')G.lang=hit[0];
   let txt='';z.forEach((x,i)=>{const sp=String(x.s).trim().replace(/[:：]+$/,''),t=String(x.t).trim();if(x.neu&&i>0)txt+='\n';txt+=`${sp}: ${t}\n`;
    G.extra[sp+'|'+t]={de:String(x.de||'').trim()};if(/^[wf]/i.test(x.g||''))G.extra['g|'+sp]='w';else if(/^m/i.test(x.g||''))G.extra['g|'+sp]='m'});
   G.text=(G.text.trim()?G.text.trim()+'\n\n':'')+txt.trim();added+=z.length}
  catch(e){G.err=e.message||'Das Foto konnte nicht gelesen werden.';break}}
 G.busy=false;G.prog='';if(view.G===G){render();if(added)toast(`${added} Zeilen erkannt – kurz prüfen, dann „Dialog übernehmen“`)}}
function dlgSaveEdit(){const G=view.G;const ta=$('#dlg-text'),ti=$('#dlg-title'),ls=$('#dlg-lang');
 if(ta)G.text=ta.value;if(ti)G.title=ti.value.trim();if(ls)G.lang=ls.value;
 const lines=dlgParse(G.text);if(!lines.length){G.err='Da ist noch kein Dialog. Schreib je Zeile „Name: Text“ oder fotografier die Buchseite.';return render()}
 db.dialogs=db.dialogs||[];let d=G.id&&db.dialogs.find(x=>x.id===G.id);
 const old=d?new Map(d.lines.map(l=>[l.sp+'|'+l.t,l.de])):new Map();
 lines.forEach(l=>{const k=l.sp+'|'+l.t,x=G.extra[k];if(x&&x.de)l.de=x.de;else if(old.get(k))l.de=old.get(k)});
 if(!d){d={id:uid(),sp:{}};db.dialogs.unshift(d)}
 d.title=G.title||lines[0].t.slice(0,40);d.lang=G.lang;d.lines=lines;d.upd=now();
 dlgSpeakers(d).forEach(n=>{const g=G.extra['g|'+n];if(g&&!d.sp[n])d.sp[n]={g}});
 Object.keys(d.sp).forEach(n=>{if(!lines.some(l=>l.sp===n))delete d.sp[n]});
 d.edited=true;if(G.link){const c=getCourse(G.link.id),u=unitOf(c,G.link.uid);if(u){u.dlgBook=d.id;c.upd=now()}}
 dlgAssign(d);save();dlgOpen(d.id,G.ret)}
async function dlgTranslate(){const G=view.G,d=dlgCur();if(!d)return;if(learnOffline())return toast(offlineMsg());G.trBusy=true;render();
 try{const r=await ai(`Übersetze diese Dialogzeilen aus dem ${langName(d.lang)}en natürlich ins Deutsche, Zeile für Zeile.
${d.lines.map((l,i)=>`${i+1}. ${l.sp}: ${l.t}`).join('\n')}
Antworte nur mit einem JSON-Array mit genau ${d.lines.length} Strings (nur die Übersetzung, ohne Sprechernamen).`,{json:true,quick:true});
  if(Array.isArray(r))r.forEach((x,i)=>{if(d.lines[i]&&x)d.lines[i].de=String(x).trim()});d.upd=now();save();G.showDe=true}
 catch(e){toast(e.message||'Übersetzen hat nicht geklappt')}
 G.trBusy=false;if(view.G===G)render()}

function dlgVoicePanel(d,G){const names=dlgSpeakers(d),dev=ranked(d.lang),gem=d.engine==='gemini'&&cloudOK();
 const engine=cloudOK()?`<label class="fld"><span>Stimmen</span><select data-dlg="engine"><option value="gemini" ${gem?'selected':''}>Gemini – jede Rolle klingt anders (Internet, bleibt gespeichert)</option><option value="device" ${gem?'':'selected'} ${dev.length?'':'disabled'}>Gerätestimmen${dev.length?` (${dev.length} für ${langName(d.lang)})`:' – keine für diese Sprache'}</option></select></label>`:'';
 const hint=!gem?(dev.length===0?`<p class="note">${esc(noVoiceMsg(d.lang))}</p>`:dev.length<names.length?`<p class="hint">Dein Gerät hat für ${langName(d.lang)} ${dev.length===1?'nur eine Stimme':'nur '+dev.length+' Stimmen'}. Die Rollen unterscheiden sich deshalb über die Tonhöhe.${cloudOK()?'':' Mit Gemini-Schlüssel bekommt jede Rolle eine echte eigene Stimme.'}</p>`:''):'';
 return `<details class="panel dlg-voices" data-dlgd ${G.vopen?'open':''}><summary><b>Stimmen der Rollen</b> <span class="hint">${names.length} ${names.length===1?'Sprecher':'Sprecher'}</span></summary>
 ${engine}${hint}<div class="stack">${names.map((n,i)=>{const s=d.sp[n]||{};return `<div class="dlg-vrow" style="--sc:hsl(${DLG_HUE[i%DLG_HUE.length]} 60% 50%)">
  <div class="row-between" style="flex-wrap:nowrap;gap:8px"><b class="dlg-name">${esc(n)}</b><span style="display:flex;gap:6px;align-items:center">
   <button type="button" class="chip ${s.g==='w'?'on':''}" data-act="dlg-g" data-sp="${esc(n)}" data-g="w" aria-pressed="${s.g==='w'}" aria-label="weiblich">♀ w</button><button type="button" class="chip ${s.g==='m'?'on':''}" data-act="dlg-g" data-sp="${esc(n)}" data-g="m" aria-pressed="${s.g==='m'}" aria-label="männlich">♂ m</button>
   <button type="button" class="say" data-act="dlg-try" data-sp="${esc(n)}" aria-label="Stimme von ${esc(n)} anhören">${ICON.say}</button></span></div>
  ${gem?`<select data-dlg="gv" data-sp="${esc(n)}" aria-label="Gemini-Stimme für ${esc(n)}">${[...GEM_F.map(v=>[v,'weiblich']),...GEM_M.map(v=>[v,'männlich']),[GEM_NARR,'Erzähler']].map(([v,g])=>`<option value="${v}" ${s.gv===v?'selected':''}>${v} (${g})</option>`).join('')}</select>`
  :`${dev.length>1?`<select data-dlg="dv" data-sp="${esc(n)}" aria-label="Gerätestimme für ${esc(n)}">${dev.map(v=>`<option value="${esc(v.voiceURI)}" ${s.dv===v.voiceURI?'selected':''}>${esc(v.name)}</option>`).join('')}</select>`:''}
   <label class="dlg-pitch"><span>Tonhöhe</span><input type="range" min="0.5" max="1.8" step="0.05" value="${s.pitch||1}" data-dlg="pitch" data-sp="${esc(n)}"></label>`}</div>`}).join('')}</div>
 ${gem?`<p class="hint">Jede Zeile wird einmal von Gemini geholt und dann gespeichert – beim nächsten Abspielen geht es sofort und auch offline.</p>`:''}</details>`}

function vDialog(){const G=view.G;let h='';
 if(G.mode==='list'){const all=db.dialogs||[],mine=all.filter(d=>d.lang===G.lang),rest=all.filter(d=>d.lang!==G.lang);
  const row=d=>`<button class="set-row" data-act="dlg-open" data-id="${d.id}"><div class="set-top"><div><div class="set-title">${esc(d.title)}</div><div class="set-meta">${langName(d.lang)} · ${d.lines.length} Zeilen · ${esc(dlgSpeakers(d).join(', '))}</div></div></div></button>`;
  h=bar('home','Dialog vorlesen')+`<h1>Dialog vorlesen</h1><p class="hint">Dialog aus dem Lehrbuch abfotografieren oder einfügen. Jede Rolle bekommt ihre eigene Stimme. Im Rollenspiel übernimmst du eine Rolle selbst.</p>
  <button class="btn primary wide" data-act="dlg-new">Neuer Dialog</button>
  <section class="sets"><h2>Gespeicherte Dialoge</h2>${mine.map(row).join('')||`<p class="note">Noch keine Dialoge auf ${langName(G.lang)}.</p>`}${rest.length?`<h2>Andere Sprachen</h2>${rest.map(row).join('')}`:''}</section>`;
  app.innerHTML=h;return}
 if(G.mode==='edit'){const canPh=aiOK()&&!learnOffline();
  h=`<header class="bar"><button class="back" data-act="dlg-back"><span aria-hidden="true">←</span> ${G.id?'Zum Dialog':G.ret?'Zur Etappe':'Dialoge'}</button><div class="bar-title">${G.id?'Dialog bearbeiten':'Neuer Dialog'}</div></header>
  <div class="form">
   ${aiOK()?`<section class="panel"><h2>Foto vom Buch<span class="ai-tag">${aiName()}</span></h2><p class="hint">Mehrere Seiten gehen auch – sie werden hintereinander angehängt. Danach kurz prüfen.</p>
    <div class="btn-row"><button class="btn ${G.text.trim()?'':'primary'}" data-act="dlg-cam" ${canPh&&!G.busy?'':'disabled'}>${ICON.cam} Foto aufnehmen</button><button class="btn" data-act="dlg-pick" ${canPh&&!G.busy?'':'disabled'}>Fotos wählen</button></div>
    ${G.busy?`<p class="thinking">${esc(G.prog||'Lese …')}</p>`:''}${!canPh&&learnOffline()?'<p class="hint">Offline: Fotos lesen geht wieder, sobald du online bist. Einfügen geht immer.</p>':''}</section>`:''}
   <div class="two"><label class="fld"><span>Titel</span><input id="dlg-title" value="${esc(G.title||'')}" placeholder="z. B. En svenskkurs"></label>
   <label class="fld"><span>Sprache</span><select id="dlg-lang">${LANGS.filter(l=>l[0]!=='de-DE').map(l=>`<option value="${l[0]}" ${l[0]===G.lang?'selected':''}>${l[1]}</option>`).join('')}</select></label></div>
   <label class="fld"><span>Dialog – je Zeile „Name: Text“, Leerzeile = neues Gespräch</span><textarea id="dlg-text" rows="12" lang="${short(G.lang)}" placeholder="Frank: Hej!&#10;Svetlana: Hej!&#10;Frank: Vad heter du?">${esc(G.text||'')}</textarea></label>
   ${errHtml(G.err)}
   <button class="btn primary" data-act="dlg-save" ${G.busy?'disabled':''}>Dialog übernehmen</button>
   ${G.id?'<button class="linkbtn bad-text" data-act="dlg-del">Dialog löschen</button>':''}</div>`;
  app.innerHTML=h;return}
 const d=dlgCur();if(!d){G.mode='list';return vDialog()}
 const names=dlgSpeakers(d),col=n=>`hsl(${DLG_HUE[names.indexOf(n)%DLG_HUE.length]} 60% 50%)`,T=G.turn,hasDe=d.lines.some(l=>l.de);
 h=`<header class="bar"><button class="back" data-act="dlg-back"><span aria-hidden="true">←</span> ${G.ret?'Zur Etappe':'Dialoge'}</button><div class="bar-title">${esc(d.title)}</div></header>
 <div class="row-between"><h1>${esc(d.title)}</h1><button class="btn sm" data-act="dlg-edit">Bearbeiten</button></div>
 <div class="dlg-ctrl">${G.playing?`<button class="btn" data-act="dlg-stop">■ Stopp</button>`:`<button class="btn primary" data-act="dlg-play">▶ ${G.how==='shadow'?'Nachsprechen starten':G.how==='role'&&G.me?'Rollenspiel starten':'Alles abspielen'}</button>`}
  <button class="chip ${G.slow?'on':''}" data-act="dlg-slow" aria-pressed="${G.slow}">Langsam</button>
  ${hasDe?`<button class="chip ${G.showDe?'on':''}" data-act="dlg-de" aria-pressed="${G.showDe}">Deutsch</button>`:aiOK()?`<button class="chip" data-act="dlg-tr" ${G.trBusy||learnOffline()?'disabled':''}>${G.trBusy?'Übersetze …':'Übersetzen'}</button>`:''}</div>
 <div class="chips dlg-modes" role="group" aria-label="Übungsart">${[['listen','Zuhören'],['shadow','Nachsprechen'],['role','Rollenspiel']].map(([k,t])=>`<button class="chip ${G.how===k?'on':''}" data-act="dlg-how" data-m="${k}" aria-pressed="${G.how===k}">${t}</button>`).join('')}</div>
 ${G.how==='role'?`<div class="dlg-role"><label class="fld"><span>Ich spreche</span><select data-dlg="me"><option value="">– Rolle wählen –</option>${names.map(n=>`<option ${G.me===n?'selected':''}>${esc(n)}</option>`).join('')}</select></label></div>`:''}
 ${G.how!=='listen'?`<div class="dlg-role"><div class="chips" role="group" aria-label="So antworte ich">${[['speak','🎤 Sprechen'],['write','✍ Schreiben'],['quiet','🤫 Leise']].map(([k,t])=>`<button class="chip ${G.ans===k?'on':''}" data-act="dlg-ans" data-v="${k}" aria-pressed="${G.ans===k}" ${k==='speak'&&!MIC_OK?'disabled':''}>${t}</button>`).join('')}</div>
  ${G.ans==='write'?'':`<button class="chip ${G.hide?'on':''}" data-act="dlg-hide" aria-pressed="${G.hide}">${G.how==='role'?'Meinen Text verdecken':'Text verdecken'}</button>`}</div>
  <p class="hint">${G.ans==='speak'?(G.how==='role'?'Bei deinen Zeilen hört die App zu und zeigt, was sie verstanden hat.':'Nach jedem Satz hört die App zu und zeigt, was sie verstanden hat.')+' Klappt es nicht, geht es mit „Weiter“ trotzdem voran.'
   :G.ans==='write'?(G.how==='role'?'Schreib deine Zeilen. Der Text ist verdeckt, bis du ihn geprüft hast.':'Hör den Satz und schreib ihn auf – wie ein kleines Diktat.')+' Groß- und Kleinschreibung und Satzzeichen sind egal, a statt ä geht auch.'
   :(G.how==='role'?'Sprich deine Zeile leise oder im Kopf und tippe dann auf „Weiter“.':'Nach jedem Satz gibt es eine kurze Pause: leise mitsprechen oder im Kopf wiederholen – danach geht es von selbst weiter.')}${MIC_OK?'':' Sprechen geht in diesem Browser nicht.'}</p>`:''}
 ${G.report?dlgReportHtml(G.report,d):''}
 ${G.only&&G.playing?`<p class="hint">Du übst gerade nur die ${G.only.length} schwachen Sätze.</p>`:''}
 <div class="dlg" lang="${short(d.lang)}">${d.lines.map((l,i)=>{const mine=G.how==='role'&&G.me&&l.sp===G.me,EC=G.echo&&G.echo.i===i?G.echo:null,hid=(G.hide||G.ans==='write')&&(mine||G.how==='shadow'&&!dlgNarr(l.sp))&&!G.shown[i]&&!(T&&T.i===i&&T.res)&&!(EC&&EC.res);
  return `<div class="dlg-line${G.cur===i?' cur':''}${mine?' me':''}${l.br?' br':''}" style="--sc:${col(l.sp)}" data-act="dlg-line" data-i="${i}" role="button" tabindex="0" aria-label="${esc(l.sp)}: ${hid?'verdeckt':esc(l.t)}">
   <span class="dlg-name">${esc(l.sp)}${mine?' (du)':''}</span><span class="dlg-t${hid?' hid':''}">${T&&T.i===i&&T.res?wordLine(T.res.M,d.lang):EC&&EC.res?wordLine(EC.res.M,d.lang):esc(l.t)}</span>${G.showDe&&l.de?`<span class="dlg-de" lang="de">${esc(l.de)}</span>`:''}
   ${T&&T.i===i?`<div class="dlg-turn"><b>Du bist dran${T.listening?' – ich höre zu …':''}</b>${T.res?`<span class="hint">${T.res.ok?(T.res.typed?'Richtig geschrieben!':'Gut verstanden!'):Math.round(T.res.M.score*100)+(T.res.typed?' % richtig':' % verstanden')}${T.res.typed?'':` · „${esc(T.res.heard)}“`}</span>`:''}
    ${G.ans==='write'&&!T.res?`<form class="write dlg-write" id="dlg-form" autocomplete="off"><input id="dlg-in" lang="${short(d.lang)}" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Deine Zeile schreiben" aria-label="Deine Zeile schreiben"><button class="btn primary" data-act="dlg-submit">Prüfen</button></form>`:''}${T.res&&T.res.typed&&!T.res.ok?`<p class="hint">Richtig: <b lang="${short(d.lang)}">${esc(l.t)}</b></p>`:''}
    <div class="btn-row">${G.ans==='speak'&&MIC_OK&&!T.listening?`<button class="btn sm" data-act="dlg-mic">${ICON.mic} ${T.res?'Nochmal':'Sprechen'}</button>`:''}${G.ans==='write'&&T.res&&!T.res.ok?'<button class="btn sm" data-act="dlg-rewrite">✍ Nochmal</button>':''}<button class="btn sm" data-act="dlg-prompt">Vorsagen</button><button class="btn sm primary" data-act="dlg-next">Weiter</button></div></div>`:''}
   ${EC?`<div class="dlg-turn"><b>${EC.listening?'🎤 Sprich nach – ich höre zu …':EC.res?(EC.res.ok?(EC.res.typed?'Richtig geschrieben!':'Gut nachgesprochen!'):Math.round(EC.res.M.score*100)+(EC.res.typed?' % richtig':' % verstanden')):G.ans==='write'?'✍ Jetzt du: aufschreiben':'🤫 Jetzt du: nachsprechen'}</b>${EC.res&&!EC.res.typed?`<span class="hint">„${esc(EC.res.heard)}“</span>`:''}
    ${G.ans==='write'&&!EC.res?`<form class="write dlg-write" id="dlg-form" autocomplete="off"><input id="dlg-in" lang="${short(d.lang)}" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Was hast du gehört?" aria-label="Satz aufschreiben"><button class="btn primary" data-act="dlg-submit">Prüfen</button></form>`:''}${EC.res&&EC.res.typed&&!EC.res.ok?`<p class="hint">Richtig: <b lang="${short(d.lang)}">${esc(l.t)}</b></p>`:''}
    ${!EC.listening&&!EC.res&&EC.ms?`<span class="dlg-wait"><i style="animation-duration:${EC.ms}ms"></i></span>`:''}
    <div class="btn-row">${G.loud&&MIC_OK&&!EC.listening?`<button class="btn sm" data-act="dlg-echo-mic">${ICON.mic} ${EC.res?'Nochmal':'Sprechen'}</button>`:''}${G.ans==='write'&&EC.res&&!EC.res.ok?'<button class="btn sm" data-act="dlg-rewrite">✍ Nochmal</button>':''}<button class="btn sm" data-act="dlg-echo-again">${ICON.say} Nochmal hören</button><button class="btn sm primary" data-act="dlg-echo-next">Weiter</button></div></div>`:''}</div>`}).join('')}</div>
 <p class="hint">Zeile antippen: nur diese Zeile hören, zweimal kurz: langsam.</p>
 ${dlgVoicePanel(d,G)}`;
 app.innerHTML=h}

let dlgLastTap={i:-1,at:0};
Object.assign(acts,{
 dialog:()=>startDialog(),
 'dlg-new':()=>dlgNew(),
 'dlg-open':b=>dlgOpen(b.dataset.id),
 'dlg-back':()=>{const G=view.G;stopDlg();if(G.mode==='edit'&&G.id)return dlgOpen(G.id,G.ret);if(G.ret)return startUnit(G.ret.id,G.ret.uid);const d=dlgCur();go('dialog',{G:{mode:'list',lang:(d&&d.lang)||G.lang}})},
 'dlg-edit':()=>dlgEdit(),
 'dlg-save':()=>dlgSaveEdit(),
 'dlg-del':()=>{const G=view.G;if(!confirm('Diesen Dialog löschen?'))return;db.dialogs=(db.dialogs||[]).filter(x=>x.id!==G.id);db.deleted[G.id]=now();save();go('dialog',{G:{mode:'list',lang:G.lang}})},
 'dlg-cam':()=>dlgCam.click(),'dlg-pick':()=>dlgPick.click(),
 'dlg-play':()=>{const G=view.G;G.shown={};G.log={};G.report=null;G.only=null;dlgPlay(0)},
 'dlg-stop':()=>{const G=view.G;stopDlg();G.cur=-1;if(G.how!=='listen'&&G.log&&Object.values(G.log).some(r=>r.score!=null))G.report=dlgReport(G,true);render()},
 'dlg-rep-close':()=>{view.G.report=null;render()},
 'dlg-rep-say':b=>{const d=dlgCur();stopDlg();dlgSay(d,d.lines[+b.dataset.i],null,false)},
 'dlg-rep-word':b=>{const d=dlgCur();stopDlg();speak(b.dataset.w,d.lang,null,true)},
 'dlg-rep-weak':()=>{const G=view.G,R=G.report;if(!R||!R.weak.length)return;G.only=R.weak.slice();G.how='shadow';G.report=null;G.log={};G.shown={};dlgPlay(G.only[0])},
 'dlg-slow':()=>{view.G.slow=!view.G.slow;render()},
 'dlg-de':()=>{view.G.showDe=!view.G.showDe;render()},
 'dlg-tr':()=>dlgTranslate(),
 'dlg-hide':()=>{view.G.hide=!view.G.hide;view.G.shown={};render()},
 'dlg-line':(b,e)=>{const G=view.G,i=+b.dataset.i,d=dlgCur();if(e&&e.target.closest('.dlg-turn'))return;if(G.turn&&G.turn.i===i||G.echo&&G.echo.i===i)return;
  const t=Date.now(),slow=dlgLastTap.i===i&&t-dlgLastTap.at<1500;dlgLastTap={i,at:slow?0:t};
  stopDlg();G.cur=i;G.shown[i]=true;render();dlgSay(d,d.lines[i],()=>{if(view.G===G&&G.cur===i&&!G.playing){G.cur=-1;render()}},slow||G.slow);if(slow)toast('Langsam')},
 'dlg-next':()=>dlgNext(),
 'dlg-how':b=>{const G=view.G;stopDlg();G.how=b.dataset.m;G.cur=-1;G.shown={};if(G.how!=='role')G.me=G.me||'';render()},
 'dlg-ans':b=>{const G=view.G,v=b.dataset.v;if(v==='speak'&&!MIC_OK)return;dlgSetAns(G,v);prefs.dlgAns=v;savePrefs();const tok=G.tok;stopListen();
  if(G.echo){clearTimeout(G.echo.timer);G.echo.listening=false;G.echo.ms=0;if(!G.echo.res)return dlgEchoGo(tok,G)}
  if(G.turn&&!G.turn.res){G.turn.listening=false;if(v==='speak')return dlgListen(tok,G);render();if(v==='write')dlgFocusIn();return}render()},
 'dlg-echo-next':()=>dlgEchoNext(),
 'dlg-rewrite':()=>{const G=view.G,box=G.turn||G.echo;if(!box)return;clearTimeout(box.timer);box.res=null;G.shown[box.i]=false;render();dlgFocusIn()},
 'dlg-echo-mic':()=>{const G=view.G;if(G.echo)dlgEchoListen(G.tok,G)},
 'dlg-echo-again':()=>{const G=view.G,d=dlgCur(),E=G.echo;if(!E)return;clearTimeout(E.timer);stopListen();E.listening=false;E.ms=0;E.res=null;render();const tok=G.tok;
  dlgSay(d,d.lines[E.i],()=>{if(view.G===G&&G.tok===tok&&G.echo===E)dlgEchoGo(tok,G)},G.slow)},
 'dlg-mic':()=>{const G=view.G;if(G.turn){G.turn.res=null;dlgListen(G.tok,G)}},
 'dlg-prompt':()=>{const G=view.G,d=dlgCur();if(!G.turn)return;dlgLog(G,G.turn.i).prompted=true;stopListen();G.turn.listening=false;G.shown[G.turn.i]=true;render();
  const tok=G.tok;dlgSay(d,d.lines[G.turn.i],()=>{if(view.G===G&&G.tok===tok&&G.turn&&G.ans==='speak'&&MIC_OK&&!G.turn.res)dlgListen(tok,G)},G.slow)},
 'dlg-g':b=>{const d=dlgCur(),s=d.sp[b.dataset.sp];if(!s||s.g===b.dataset.g)return;s.g=b.dataset.g;
  const used=new Set(Object.entries(d.sp).filter(([n])=>n!==b.dataset.sp).map(([,x])=>x.gv)),pool=s.g==='w'?GEM_F:GEM_M;s.gv=pool.find(v=>!used.has(v))||pool[0];
  s.pitch=s.g==='w'?Math.max(1.05,s.pitch||1):Math.min(.95,s.pitch||1);d.upd=now();save();render()},
 'dlg-try':b=>{const d=dlgCur(),n=b.dataset.sp,L=d.lines.find(l=>l.sp===n);if(L){stopDlg();dlgSay(d,L,null,false)}}
});
app.addEventListener('change',e=>{const el=e.target;if(view.name!=='dialog'||!el.dataset||!el.dataset.dlg)return;const G=view.G,d=dlgCur(),k=el.dataset.dlg;
 if(k==='me'){stopDlg();G.me=el.value;G.how='role';G.cur=-1;G.shown={};return render()}
 if(!d)return;
 if(k==='engine'){stopDlg();d.engine=el.value}
 else{const s=d.sp[el.dataset.sp];if(!s)return;if(k==='gv')s.gv=el.value;else if(k==='dv')s.dv=el.value;else if(k==='pitch')s.pitch=+el.value;
  const L=d.lines.find(l=>l.sp===el.dataset.sp);if(L){stopDlg();dlgSay(d,L,null,false)}}
 d.upd=now();save();if(k!=='pitch')render()});
app.addEventListener('toggle',e=>{if(view.name==='dialog'&&e.target.matches&&e.target.matches('[data-dlgd]'))view.G.vopen=e.target.open},true);
// Zwei eigene Foto-Eingänge: Kamera direkt und mehrere Bilder aus der Galerie
const dlgMkIn=cap=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.hidden=true;if(cap)i.setAttribute('capture','environment');else i.multiple=true;
 i.addEventListener('change',()=>{const f=[...i.files];i.value='';if(f.length&&view.name==='dialog')dlgPhotos(f)});document.body.appendChild(i);return i};
const dlgCam=dlgMkIn(true),dlgPick=dlgMkIn(false);

// Geschriebene Zeile prüfen (Rollenspiel und Nachsprechen)
document.addEventListener('submit',e=>{if(!e.target||e.target.id!=='dlg-form')return;e.preventDefault();e.stopPropagation();dlgSubmitWrite()},true);
function dlgSubmitWrite(){const G=view.G,d=dlgCur();if(!G||!d)return;
 const box=G.turn||G.echo;if(!box||box.res)return;const v=(document.getElementById('dlg-in')||{}).value||'';if(!v.trim())return;
 const i=box.i,M=wordMatch(d.lines[i].t,v),ok=M.score>=.85;box.res={M,heard:v,ok,typed:true};dlgRec(G,i,M,v);dlgLog(G,i).typed=true;G.shown[i]=true;logAnswer();save();render();
 const tok=G.tok;if(ok)box.timer=setTimeout(()=>{if(view.G!==G||G.tok!==tok)return;if(G.turn===box)dlgNext();else if(G.echo===box)dlgEchoNext()},1300)}
acts['dlg-submit']=()=>dlgSubmitWrite();

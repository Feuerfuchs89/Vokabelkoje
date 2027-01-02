// Vokabelkoje – saetze
/* ---------- Satz-Training („Sätze zuerst“, wie bei Astrid in Birka) ---------- */
// Ganze Sätze statt Einzelwörter: hören und aus Bausteinen zusammensetzen, Bedeutung wählen, auf Deutsch gelesen
// selbst auf der Fremdsprache bauen. Sätze kommen aus den Beispielen der Lektion, den Buch-Dialogen und den
// Beispielsätzen der Karten. Stecken fällige Wörter im Satz, zählt ein richtiger Satz als Wiederholung dieser Wörter.
function satzPool(s){const out=[],seen=new Set();
 const add=(sv,de)=>{sv=String(sv||'').replace(/\s+/g,' ').trim();const k=sv.toLowerCase();if(!sv||seen.has(k)||sv.length>140)return;const n=sv.split(' ').length;if(n<2||n>14)return;seen.add(k);out.push({sv,de:String(de||'').trim()})};
 const units=[];
 if(s.group&&typeof grpChapters==='function'){const c=getCourse(s.groupCourse),key=String(s.id).split(':')[2],g=c&&grpChapters(c).find(x=>x.key===key);if(g)g.units.forEach(u=>units.push({c,u}))}
 else if(s.course){const c=getCourse(s.course),u=c&&unitOf(c,s.unit);if(u)units.push({c,u})}
 units.forEach(({c,u})=>{((u.lesson&&u.lesson.bsp)||[]).forEach(b=>add(b.b,b.de));
  if(c&&c.book&&typeof bookTpl==='function'){const t=bookTpl(u.id);((t&&t.dlg)||[]).forEach(id=>{const d=(db.dialogs||[]).find(x=>x.id===id);((d&&d.lines)||[]).forEach(l=>add(l.t,l.de))})}});
 const tl=targetLang(s);s.cards.forEach(c=>{if(c.ex)add(c.ex,'')});
 return {items:out,lang:tl}}
const szWords=sv=>sv.replace(/[.!?…]+$/,'').split(' ').filter(Boolean);
const szNorm=w=>plain(String(w).toLowerCase().replace(/[.,!?;:„“"»«()–—-]/g,''));
function satzModeBtn(s){const P=satzPool(s).items;if(P.length<3)return '';
 return `<button class="mode wide" data-act="satz-start">${ICON.dlg||ICON.reader}<b>Satz-Training</b><span>${P.length} Sätze aus ${s.group||s.course?'der Lektion und den Dialogen':'deinen Beispielsätzen'}: hören, zusammensetzen, verstehen.</span></button>`}
function startSatz(s){const {items,lang}=satzPool(s);if(items.length<3)return toast('Dafür braucht das Set mindestens 3 Beispielsätze');
 // Sätze mit fälligen oder wackeligen Wörtern zuerst
 const due=s.cards.filter(c=>isDue(c)||isWob(c)).map(c=>szNorm(termOf?termOf(s,c):c.t)).filter(Boolean);
 const score=it=>{const w=szWords(it.sv).map(szNorm);return due.some(d=>w.some(x=>x.startsWith(d.split(' ').pop().slice(0,Math.max(3,d.length-2)))))?1:0};
 const pick=shuffle(items.slice()).sort((a,b)=>score(b)-score(a)).slice(0,8);
 const types=['build','mc','say'];let k=0;
 const tasks=pick.map(it=>{let t=it.de?types[k++%3]:'build';if(t==='mc'&&items.filter(x=>x.de&&x.de!==it.de).length<2)t='build';return {...it,t}});
 go('satz',{id:s.id,S:{lang,items,tasks,i:0,ok:0,res:null,chosen:[],bank:null,showDe:false}})}
function szBank(S){const T=S.tasks[S.i];if(S.bank)return S.bank;const words=szWords(T.sv);
 const others=shuffle(S.items.filter(x=>x.sv!==T.sv).flatMap(x=>szWords(x.sv))).filter(w=>!words.some(v=>szNorm(v)===szNorm(w)));
 const extra=words.length<=7?others.slice(0,2):others.slice(0,1);
 S.bank=shuffle([...words,...extra].map((w,i)=>({w,i})));return S.bank}
function szMc(S){const T=S.tasks[S.i];if(T.opts)return T.opts;T.opts=shuffle([T.de,...shuffle(S.items.filter(x=>x.de&&x.de!==T.de).map(x=>x.de)).slice(0,2)]);return T.opts}
function vSatz(){const S=view.S,s=getSet(view.id);if(!S||!s)return go('home');const L=S.lang;
 if(S.i>=S.tasks.length){const n=S.tasks.length;app.innerHTML=bar('set',s.title)+`<section class="summary"><div class="victory">${gullSVG(S.ok/n>=.7?'cheer':'happy',96)}</div><h1>Satz-Training geschafft</h1><div class="big-nums"><div><b class="g">${S.ok}</b><span>richtig</span></div><div><b class="r">${n-S.ok}</b><span>noch nicht</span></div></div><p class="muted">${esc(gullName())}: „${S.ok/n>=.7?'Ganze Sätze – so redest du bald wie in Birka!':'Sätze sind schwerer als Wörter. Gleich nochmal, dann sitzt es.'}“</p><div class="stack"><button class="btn primary wide" data-act="satz-start">Neue Runde</button><button class="btn wide" data-act="open" data-id="${esc(s.id)}">Zum Set</button></div></section>`;return}
 const T=S.tasks[S.i],r=S.res,words=szWords(T.sv);
 let h=bar('set',s.title)+`<div class="prog"><span>${S.i+1} / ${S.tasks.length} · ${S.ok} richtig</span><div class="pbar"><i style="width:${S.i/S.tasks.length*100}%"></i></div></div><section class="q sz">`;
 if(T.t==='mc'){h+=`<p class="label">Was bedeutet der Satz?</p><div class="q-prompt" lang="${short(L)}"><div>${esc(T.sv)}</div>${sayBtn(T.sv,L)}</div><div class="opts">${szMc(S).map((o,i)=>{const cls=r?(o===T.de?'opt right':i===r.pick?'opt wrong':'opt'):'opt';return `<button class="${cls}" data-act="sz-mc" data-i="${i}" ${r?'disabled':''}>${esc(o)}</button>`}).join('')}</div>`}
 else{const bank=szBank(S),used=new Set(S.chosen);
  h+=T.t==='say'?`<p class="label">Sag es auf ${langName(L)}: Bau den Satz</p><div class="q-prompt"><div>${esc(T.de)}</div></div>`
   :`<p class="label">Hör zu und setz den Satz zusammen</p><div class="sz-listen">${sayBtn(T.sv,L)}<span class="hint">Zweimal tippen: langsam</span>${T.de?(S.showDe||r?`<span class="sz-de">„${esc(T.de)}“</span>`:`<button class="linkbtn" data-act="sz-de">Bedeutung zeigen</button>`):''}</div>`;
  h+=`<div class="sz-line ${r?(r.ok?'ok':'no'):''}" lang="${short(L)}" aria-label="Dein Satz">${S.chosen.map((bi,j)=>`<button class="sz-tile on" data-act="sz-undo" data-j="${j}" ${r?'disabled':''}>${esc(bank[bi].w)}</button>`).join('')||'<span class="hint">Tippe die Wörter in der richtigen Reihenfolge an.</span>'}</div>
  <div class="sz-bank" lang="${short(L)}">${bank.map((b,bi)=>`<button class="sz-tile" data-act="sz-tile" data-i="${bi}" ${used.has(bi)||r?'disabled':''}>${esc(b.w)}</button>`).join('')}</div>`;
  if(!r)h+=`<div class="row-between"><button class="linkbtn" data-act="sz-idk">Weiß ich nicht</button><button class="btn primary" data-act="sz-check" ${S.chosen.length?'':'disabled'}>Prüfen</button></div>`}
 if(r){h+=`<div class="fb ${r.ok?'ok':'no'}"><div class="row-between"><strong>${r.ok?pickDay(['Richtig!','Bra jobbat!','Genau so!']):'Richtig wäre:'}</strong>${sayBtn(T.sv,L)}</div><span class="ans" lang="${short(L)}">${esc(T.sv)}</span>${T.de?`<span class="muted">${esc(T.de)}</span>`:''}${r.words?`<span class="hint">Zählt auch als Wiederholung: ${esc(r.words)}</span>`:''}</div>
  <div class="row-between"><span></span><button class="btn primary" id="sz-next" data-act="sz-next">Weiter</button></div>`}
 app.innerHTML=h+`</section>`;
 if(!r&&T.t==='build'&&S.spoken!==S.i){S.spoken=S.i;setTimeout(()=>{try{speak(T.sv,L)}catch(e){}},250)}
 if(r){const b=$('#sz-next');if(b)b.focus()}}
// Ergebnis: Wörter des Satzes im Set mitzählen (richtig → fällige Wörter wiederholt, falsch → etwas wackeliger)
function szAnswer(ok,extra={}){const S=view.S,s=getSet(view.id),T=S.tasks[S.i];logAnswer();if(ok)S.ok++;
 const w=szWords(T.sv).map(szNorm),hit=[];
 s.cards.forEach(c=>{if(!(c.lv>=1))return;const base=szNorm(String(termOf(s,c)).replace(/\([^)]*\)/g,'').replace(ART,'').replace(/^(att|zu|to)\s+/,'')).split(' ').pop();if(!base||base.length<2)return;
  const stem=base.slice(0,Math.max(3,base.length-2));if(!w.some(x=>x===base||(base.length>=4&&x.startsWith(stem))))return;
  if(ok){if(isDue(c)){gradeReview(c,true,false,4);hit.push(termOf(s,c))}}else{c.wob=Math.min(6,(c.wob||0)+1);touch(c)}});
 S.res={ok,words:hit.slice(0,4).join(', '),...extra};save();render();
 if(typeof speak==='function')try{speak(T.sv,S.lang)}catch(e){}}
function szCheck(){const S=view.S,T=S.tasks[S.i],bank=szBank(S);const said=S.chosen.map(bi=>szNorm(bank[bi].w)).join(' '),want=szWords(T.sv).map(szNorm).join(' ');szAnswer(said===want)}

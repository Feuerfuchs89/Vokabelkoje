// Vokabelkoje – zeichen
/* ---------- Sonderzeichen-Leiste (å ä ö, é è, ñ …) ---------- */
// Am Rechner fehlen auf der deutschen Tastatur Buchstaben wie å. Unter jedem Eingabefeld in einer solchen Sprache
// erscheint eine kleine Leiste zum Anklicken. Der Fokus bleibt im Feld, der Buchstabe landet an der Schreibmarke.
// ⇧ (oder beim Klicken die Umschalttaste halten) setzt Großbuchstaben. Einstellung: automatisch (nur mit Maus) / immer / aus.
const CHAR_SETS={sv:'åäö',fi:'äöå',da:'æøå',no:'æøå',nb:'æøå',nn:'æøå',is:'áðéíóúýþæö',fr:'éèêàâçùûôîïëœ',es:'áéíóúñü¿¡',it:'àèéìòù',pt:'áâãàçéêíóôõú',
 pl:'ąćęłńóśźż',cs:'áčďéěíňóřšťúůýž',sk:'áäčďéíĺľňóôŕšťúýž',tr:'çğıİöşü',hr:'čćđšž',sl:'čšž',hu:'áéíóöőúüű',nl:'éëïóü',ro:'ăâîșț',et:'äöõüšž',lv:'āčēģīķļņšūž',lt:'ąčęėįšųūž',ca:'àçèéíïòóúü',de:'äöüß'};
const charBase=l=>String(l||'').toLowerCase().split(/[-_]/)[0];
function charBarOn(){const m=prefs.charBar||'auto';if(m==='off')return false;if(m==='on')return true;
 try{return matchMedia('(hover: hover) and (pointer: fine)').matches}catch(e){return false}}
function charLang(el){if(!el||!(el.tagName==='INPUT'||el.tagName==='TEXTAREA')||el.readOnly||el.disabled)return '';
 if(el.tagName==='INPUT'&&!/^(text|search|)$/i.test(el.getAttribute('type')||''))return '';
 const b=charBase(el.lang||'');if(!CHAR_SETS[b])return '';
 // Deutsch nur, wenn das Gerät nicht ohnehin deutsch eingestellt ist (Freunde mit anderer Tastatur)
 if(b==='de'){try{if(/^de/i.test(navigator.language||''))return ''}catch(e){return ''}}
 return b}
let charEl=null,charUp=false;
function charMount(el){const b=charLang(el),old=document.querySelector('.charbar');
 if(!b||!charBarOn()){if(old)old.remove();charEl=null;return}
 if(old&&old.dataset.for===(el.id||'')&&charEl===el&&old.dataset.up===String(charUp))return;
 if(old)old.remove();charEl=el;
 const bar=document.createElement('div');bar.className='charbar';bar.dataset.for=el.id||'';bar.dataset.up=String(charUp);bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','Sonderzeichen');
 const chars=[...CHAR_SETS[b]].filter(c=>c.length===1),up=c=>c==='ß'?'ẞ':c==='ı'?'I':c==='İ'?'i':c.toUpperCase();
 bar.innerHTML=chars.map(c=>{const ch=charUp&&/[\p{Ll}]/u.test(c)?up(c):c;return `<button type="button" class="charkey" data-ch="${ch}" tabindex="-1" aria-label="${ch} einsetzen">${ch}</button>`}).join('')
  +`<button type="button" class="charkey shift ${charUp?'on':''}" data-cs="up" tabindex="-1" aria-pressed="${charUp}" title="Großbuchstaben">⇧</button>`;
 const anchor=el.closest('form')||el.closest('.write')||el;anchor.insertAdjacentElement('afterend',bar)}
function charPut(el,ch){try{const s=el.selectionStart??el.value.length,e=el.selectionEnd??s;el.setRangeText(ch,s,e,'end')}catch(x){el.value+=ch}
 el.dispatchEvent(new Event('input',{bubbles:true}));try{el.focus()}catch(x){}}
document.addEventListener('focusin',e=>{const el=e.target;if(charLang(el))charMount(el);else if(!(el&&el.closest&&el.closest('.charbar'))){const o=document.querySelector('.charbar');if(o)o.remove();charEl=null}});
document.addEventListener('focusout',()=>setTimeout(()=>{const a=document.activeElement;if(!charLang(a)){const o=document.querySelector('.charbar');if(o)o.remove();charEl=null}},120));
// Klick soll den Fokus nicht aus dem Feld nehmen
document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('.charbar'))e.preventDefault()},true);
document.addEventListener('mousedown',e=>{if(e.target.closest&&e.target.closest('.charbar'))e.preventDefault()},true);
document.addEventListener('click',e=>{const k=e.target.closest&&e.target.closest('.charkey');if(!k)return;e.preventDefault();e.stopPropagation();
 const el=charEl&&document.contains(charEl)?charEl:null;if(!el)return;
 if(k.dataset.cs==='up'){charUp=!charUp;charMount(el);return}
 let ch=k.dataset.ch;if(e.shiftKey&&!charUp)ch=ch==='ß'?'ẞ':ch.toUpperCase();
 charPut(el,ch);if(charUp){charUp=false;charMount(el)}},true);

// Diccionario al tocar una palabra: qué significa aquí, en qué forma o tiempo está y cómo se pronuncia.
// Los datos salen de data/dict.json: l = significados, p = pronunciación británica, e = análisis, f = palabra -> análisis (con las palabras vecinas cuando hay más de uno).
import {old} from './antiguo.js';
import {S,put,iso} from './store.js';
import {$,esc,icon,btn,speak} from './ui.js';
import {guided,openPop,hidePop} from './help.js';
import {words,mock} from './learn.js';
import {FORMS} from './verbs.js';
import {lookup} from './lexicon.js';
import {rows} from './syn.js';

let D=null,wait=null;
export const loadDict=()=>D?Promise.resolve(D):wait??=fetch('data/dict.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(x=>D=x).catch(e=>{wait=null;throw e});
const TENSE={
 pr:['Presente simple','rutinas, hechos y estados'],pr3:['Presente simple, tercera persona','con he, she o it el verbo lleva -s'],pa:['Pasado simple','algo terminado en un momento del pasado'],
 prc:['Presente continuo','algo que pasa ahora o estos días'],pac:['Pasado continuo','algo que estaba en marcha en ese momento'],prp:['Present perfect','algo pasado que sigue conectado con el presente'],pap:['Past perfect','algo anterior a otro momento del pasado'],
 prpc:['Present perfect continuo','algo que empezó antes y sigue, con atención a la duración'],papc:['Past perfect continuo','algo que llevaba tiempo pasando antes de otro hecho'],
 fu:['Futuro con will','predicción, promesa o decisión del momento'],goi:['Be going to','plan o intención'],mo:['Verbo modal + verbo base','posibilidad, consejo, permiso o condición'],mop:['Modal perfecto','suposición o reproche sobre el pasado'],moc:['Modal con continuo','suposición sobre algo que está en marcha'],fup:['Futuro perfecto','algo que estará terminado antes de un momento futuro'],
 inf:['Infinitivo con to','finalidad, o verbo que depende de otro'],infp:['Infinitivo perfecto','algo anterior al verbo principal'],ba:['Forma base','sin to, tal como aparece en el diccionario'],imp:['Imperativo','instrucción, consejo o invitación'],
 ger:['Forma en -ing','funciona como sustantivo, o va detrás de una preposición o de otro verbo'],gerp:['Forma en -ing, perfecta','algo anterior al verbo principal'],par:['Participio en -ing','describe una acción que ocurre a la vez'],pp:['Participio pasado','describe un estado o el resultado de una acción'],
 ust:['Used to + verbo','algo que era habitual y ya no lo es'],mod:['Verbo modal','añade posibilidad, consejo o condición'],to:['Partícula to','marca el infinitivo del verbo que sigue']};
const NOUN={pl:'Sustantivo en plural',s:'Sustantivo en singular',pos:'Posesivo con ’s: indica de quién es algo'},POS={a:'Adjetivo',r:'Adverbio',N:'Nombre propio'},DEG={co:'comparativo',su:'superlativo'};
export function tense(c){if(!c)return null;const [a,x]=c.split('.'),t=TENSE[a];if(!t)return null;return x==='p'?[t[0]+', voz pasiva','importa lo que ocurre, no quién lo hace']:x==='s'?[t[0]+' de be + adjetivo en -ed','expresa cómo está alguien o algo']:t}
// Contexto: dos palabras a cada lado; los huecos cuentan como «_».
const RX=/[A-Za-zÀ-ÿ]+(?:['’][A-Za-z]+)*/g,low=s=>s.toLowerCase().replace(/’/g,"'");
function around(node,off){const b=node.parentElement.closest('p,li,legend,dd,h2,h3,label,div')||node.parentElement,w=[];let at=-1;
 (function walk(n){for(const c of n.childNodes){if(c.nodeType===3){for(const m of c.data.matchAll(RX)){if(c===node&&m.index<=off&&off<=m.index+m[0].length&&at<0)at=w.length;w.push([low(m[0]),c,m.index,m[0]])}}else if(c.nodeType===1){if(c.matches('.gap,.gapin,input,select,.hole')){w.push(['_'])}else if(!c.matches('.opt b,button,small,svg'))walk(c)}}})(b);
 if(at<0)return null;const g=i=>w[i]?w[i][0]:'';return{s:w[at][0],raw:w[at][3],node,start:w[at][2],key:[g(at-2),g(at-1),g(at+1),g(at+2)].join(' ')}}
const look=(s,key)=>{const f=D.f[s];return f===undefined?null:D.e[typeof f==='number'?f:f[1][key]??f[0]]};
// Lema de una palabra que no está analizada.
function guess(s){if(D.l[s])return s;for(const v of Object.values(FORMS))if(v.slice(1,3).some(x=>String(x).split(/[ ,/]+/).includes(s)))return v[0];
 for(const [r,t] of [[/ies$/,['y']],[/ied$/,['y']],[/(ch|sh|ss|x)es$/,['$1']],[/s$/,['']],[/ing$/,['','e']],[/ed$/,['','e']],[/(.)\1(ed|ing|er|est)$/,['$1']],[/ier$|iest$|ily$/,['y']],[/er$|est$/,['','e']],[/ly$/,['','le']]])if(r.test(s))for(const x of t){const q=s.replace(r,x);if(D.l[q]||W?.has(q))return q}
 return s}
let W=null;const big=async()=>W??=new Map((await words()).map(w=>[w[0].toLowerCase(),w]));
const senses=(l,p)=>{const o=D.l[l];if(!o)return null;const a=o.filter(x=>!x[0]||x[0]===p||p==='x'&&x[0]==='v'||p==='N'&&x[0]==='n');const m=a[0]||o[0];return{es:m[1],en:m[2]||'',also:o.filter(x=>x!==m).map(x=>x[1])}};
// Cómo suena la terminación, que es donde más se equivoca un hispanohablante.
function ending(s,l,c,p){if(!p)return'';if(/ed$/.test(s)&&s!==l&&/^(pa|pap|prp|pp|pr|mo|fu|inf|mop)/.test(c)){const e=p.at(-1);return/(t|d)e?$/.test(l)?'La -ed suena /ɪd/, una sílaba más.':e==='t'?'La -ed suena /t/, sin sílaba nueva.':e==='d'?'La -ed suena /d/, sin sílaba nueva.':''}
 if(/s$/.test(s)&&s!==l&&(c==='pl'||c==='pr3'))return/[szʃʒ][ɪə]z$/.test(p)?'La -s suena /ɪz/, una sílaba más.':p.at(-1)==='z'?'La -s suena /z/, como un zumbido.':'La -s suena /s/.';return''}
function form(s,e){const [l,p,c,ph,full]=e,o=[],irr=FORMS[l],t=tense(c);
 if(p==='c'&&full)o.push(`Contracción de <b lang="en">${esc(full)}</b>`);
 if(p==='x'&&t&&ph)o.push(`Verbo auxiliar en <b lang="en">${esc(ph)}</b>. ${t[0]}: ${t[1]}`);
 else if(t)o.push(`${ph&&ph!==s?`<b lang="en">${esc(ph)}</b>. `:''}${t[0]}: ${t[1]}`);
 else if(p==='n')o.push(NOUN[c]||'Sustantivo');else if(POS[p])o.push(POS[p]+(DEG[c]?' '+DEG[c]:''));else if(c==='pos')o.push(NOUN.pos);
 if(l!==s&&p!=='c'||irr&&/^[vxc]$/.test(p))o.push(irr&&/^[vxc]$/.test(p)?`Verbo irregular: <span lang="en">${esc(irr.slice(0,3).join(', '))}</span>`:`Viene de <b lang="en">${esc(l)}</b>`);
 return o}
// Resumen de la forma para la ventana de los phrasal verbs.
export async function formOf(el){try{await loadDict();const n=document.createTreeWalker(el,4).nextNode();if(!n||el.closest('.cons'))return'';for(const m of n.data.matchAll(RX)){const a=around(n,m.index+1),e=a&&look(a.s,a.key);if(e&&/^[vxc]$/.test(e[1])){const t=tense(e[2]);if(t)return`${t[0]}${e[3]?`: <span lang="en">${esc(e[3])}</span>`:''}`}}}catch{}return''}
const card=l=>'v'+l,has=l=>S.custom[card(l)]&&!S.custom[card(l)].del;let now=null;
async function show(a,r,quiet){if(a.node.parentElement?.closest('.bib,.olds')){const o=old(a.s);if(o){now={l:o.v||o.w,es:o.hoy||o.es,raw:a};return openPop(o.w,`<div class="poph"><b lang="en">${esc(o.w)}</b><button type="button" class="x" data-a="pvx" aria-label="Cerrar">×</button></div><p class="ty">${o.falso?'Cambió de significado':'Inglés antiguo'}</p><dl>${o.hoy?`<dt>Hoy</dt><dd lang="en">${esc(o.hoy)}</dd>`:''}${o.es?`<dt>Significa</dt><dd>${esc(o.es)}</dd>`:''}${o.nota?`<dt>Nota</dt><dd>${esc(o.nota)}</dd>`:''}</dl>${o.v?btn('Ver ficha de '+o.v,'dopen',{v:o.v}):''}`,r)}}try{await loadDict()}catch{openPop('Diccionario','<p>Conéctate una vez para descargar el diccionario.</p>',r);return}
 let e=look(a.s,a.key),l=e?e[0]:guess(a.s),se=e?senses(l,e[1]):senses(l,''),lv='',auto=0;
 const big1=await big().catch(()=>null),w=big1?.get(l)||big1?.get(a.s);if(w)lv=w[2];
 if(!e&&!D.l[l]){const q=big1&&guess(a.s);if(q&&big1.has(q)){l=q;const x=big1.get(q);se={es:x[3].join(', '),en:x[5],also:[]};lv=x[2];auto=1}}
 if(!e&&!D.l[l]||!se){const x=await lookup(a.s).catch(()=>null);if(x){l=x.w;se={es:x.e[3],en:x.e[10]||x.e[5][0]?.[1][0]?.[0]||'',also:[]};lv=x.e[2]||lv;auto=1}}
 if(!se&&quiet)return;const p=D.p[a.s]||(l===a.s?w?.[4]:'')||'',o=e?form(a.s,e):l!==a.s?[`Viene de <b lang="en">${esc(l)}</b>`,/ed$/.test(a.s)?'Puede ser pasado simple o participio.':/ing$/.test(a.s)?'Forma en -ing.':'']:[],en=e?ending(a.s,l,e[2],p):'',word=a.raw==='I'?'I':a.s;
 if(se&&!se.en&&!auto&&w&&w[1]&&!w[1].includes(',')&&(D.l[l]||[]).length<2)se.en=w[5]||'';
 const cat=e?{x:'',c:'',N:''}[e[1]]??e[1]:'?',sy=cat===''?'':await rows(l,cat==='?'?undefined:cat);
 now={l,es:se?.es||'',raw:a};
 openPop(word,`<div class="poph"><b lang="en">${esc(word)}</b><button type="button" class="ear" data-a="wdsay" data-v="${esc(word)}" aria-label="Escuchar">${icon('sound')}</button><button type="button" class="slow" data-a="wdslow" data-v="${esc(word)}">Lento</button><button type="button" class="x" data-a="pvx" aria-label="Cerrar">×</button></div>
 <p class="ty">${p?`<span class="ipa">/${esc(p)}/</span>`:''}${lv?` <span class="tag">${lv}</span>`:''}${en?`<br>${en}`:''}</p><dl>${se?.es?`<dt>Significa</dt><dd>${esc(se.es)}${auto?'<small>Significado general: puede no ser el de esta frase.</small>':''}</dd>`:'<dt>Significa</dt><dd>No está en el diccionario de la app.</dd>'}${se?.en?`<dt>In English</dt><dd lang="en">${esc(se.en)}</dd>`:''}${sy}${o.filter(Boolean).length?`<dt>Aquí es</dt><dd>${o.filter(Boolean).map(x=>`<span class="fl">${x}</span>`).join('')}</dd>`:''}${se?.also.length?`<dt>También</dt><dd>${esc(se.also.join('; '))}</dd>`:''}</dl>
 <div class="row">${se?.es?btn(has(l)?'Ya está en tu repaso':'Añadir a mi repaso','wdadd',{x:has(l)?'disabled':''}):''}${btn('Ver ficha','dopen',{v:l})}</div>`,r)}
const ZONE='.text p,.text h2,.script p,.qs legend,.q legend,.q p,.sents li,.ori,.model p,.task p,.ask,.say,.eg,#main [lang=en]',SKIP='a,button,input,select,textarea,label,summary,.phv,.gapin,.brief,.modebar,.hintbox,#pop,.poph',on=()=>document.body.dataset.space!=='kids'&&!mock()&&(guided()||!$('#ex .fin'));
const range=a=>{const r=document.createRange();r.setStart(a.node,a.start);r.setEnd(a.node,a.start+a.raw.length);return r};
function mark(a){try{CSS.highlights.set('word',new Highlight(range(a)))}catch{}}
export const unmark=()=>{try{CSS.highlights.delete('word')}catch{}};
document.addEventListener('click',e=>{if(e.target.closest(SKIP)||!e.target.closest(ZONE)||!on())return unmark();if(!getSelection().isCollapsed)return;
 const c=document.caretPositionFromPoint?.(e.clientX,e.clientY),k=c?null:document.caretRangeFromPoint?.(e.clientX,e.clientY),n=c?c.offsetNode:k?.startContainer,o=c?c.offset:k?.startOffset;if(n?.nodeType!==3)return unmark();
 const a=around(n,o);if(!a)return unmark();const r=[...range(a).getClientRects()].find(r=>e.clientX>=r.left-5&&e.clientX<=r.right+5&&e.clientY>=r.top-5&&e.clientY<=r.bottom+5);if(!r)return unmark();
 e.wd=1;hidePop();mark(a);show(a,r)},true);
// En las opciones, donde tocar significa elegir, basta con seleccionar la palabra: doble clic o pulsación larga.
let st=0;document.addEventListener('selectionchange',()=>{clearTimeout(st);st=setTimeout(()=>{const s=getSelection(),t=s.toString().trim();if(s.isCollapsed||!t||!new RegExp(`^${RX.source}$`).test(t)||!on())return;let n=s.anchorNode,o=Math.min(s.anchorOffset,s.focusOffset);if(n?.nodeType!==3)return;const z=n.parentElement;if(!z.closest(ZONE+',.opt')||z.closest('.phv,.gapin,.brief,.modebar,.hintbox,textarea'))return;if(s.anchorNode!==s.focusNode)o=s.anchorOffset;const a=around(n,Math.min(o+1,n.data.length));if(a)show(a,s.getRangeAt(0).getBoundingClientRect(),1)},350)});
export const actions={wdsay(v){speak(v,S.settings.voice)},wdslow(v){speak(v,S.settings.voice,.55)},
 wdadd(v,b){if(!now)return;const {l,es,raw}=now,p=raw.node.parentElement?.closest('p,li,legend'),x=(p&&!p.querySelector('input,select,.gap')?p.textContent.match(/[^.!?]+[.!?'’”]*/g)||[]:[]).find(x=>x.includes(raw.raw))?.trim()||'';put('custom',card(l),{deck:'voc',front:es,back:l,note:x.slice(0,280),date:iso()});b.textContent='Ya está en tu repaso';b.disabled=true}};

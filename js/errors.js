// Errores convertidos en tarjetas: en qué área se falló, qué se escribió, por qué no valía y qué hay que corregir.
import {S,all,iso,addDays} from './store.js';
import {$,esc,bar,btn,link,icon} from './ui.js';
import {GRAM} from './content-learn.js';
import {EV} from './content-help.js';
import {TYPE,partOf} from './results.js';
import {head} from './adult.js';

export const AREA={gra:['Gramática','Tiempos, artículos, preposiciones y forma de las palabras.'],sin:['Sintaxis','El orden y la construcción de la frase.'],voc:['Vocabulario','Qué palabra se combina con cuál y phrasal verbs.'],red:['Redacción','Ortografía y correcciones de tus textos.'],lec:['Lectura','Entender el detalle, la intención y cómo se conectan las ideas.'],esc:['Escucha','Lo que se dijo y lo que solo parecía.'],pro:['Pronunciación','Qué sílaba lleva el golpe.']};
const T2A={gram:'gra',form:'gra',rule:'gra',verb:'gra',col:'voc',voc:'voc',key:'sin',half:'sin',struct:'sin',order:'sin',spell:'red',detail:'lec',link:'lec',find:'lec',ear:'esc'};
const SYN=new Set(['questions','indirectq','tags','reported','repverbs','relative','passive','passive2','condlink','wish','so','linkers','emphasis','cond12','cond3']);
const rule=t=>GRAM.find(g=>g.id===t),partType=t=>{const m=/^Parte (\d)/.exec(t||'');return m?['','col','gram','form','struct','detail','link','find'][m[1]]:''};
// Las tarjetas anteriores a esta versión no guardaron el diagnóstico: se deduce de dónde salieron.
export function diag(c){const g=rule(c.tag),t=c.area==='pro'?'':c.t&&c.t!=='blank'?c.t:partType(c.tag)||(g?'rule':/irregular/i.test(c.tag||'')?'verb':c.tag?'voc':''),a=AREA[c.area]?c.area:g?(SYN.has(g.id)?'sin':'gra'):T2A[t]||'red';
 return{a,t,g,topic:g?g.t:t?TYPE[t][0]:c.tag||'Anotados por ti'}}
export const isErr=c=>c.deck==='err'&&!c.raw,mastered=c=>(S.cards[c.id]?.box||0)>=4;
export const errs=()=>all('custom').filter(isErr).map(c=>({...c,d:diag(c)}));
export const areaCards=a=>errs().filter(c=>!a||c.d.a===a);
export const isDue=c=>!S.cards[c.id]||S.cards[c.id].due<=iso();

// Tarjeta para preguntas de lectura y escucha, que necesitan llevar su propio contexto.
export function cardFor(ex,it,i,s){const p=partOf(ex),ev=EV[ex]?.[i],e=ev&&(Array.isArray(ev)?ev[0]:ev);
 if(p==='g5')return{front:it.ask,back:it.txt(it.key),x:e?{ctx:e}:{}};
 if(p==='g6'&&s){const q=s.text.replace(/\n/g,' ').split(`{${i+1}}`),cut=t=>t.replace(/\{\d+\}/g,'…'),a=cut(q[0]).match(/[^.!?]+[.!?'’”]*\s*$/)?.[0].trim()||'',b=cut(q[1]).match(/^\s*[^.!?]+[.!?'’”]*/)?.[0].trim()||'';return{front:`${a} ___ ${b}`,back:it.txt(it.key),x:{es:'¿Qué frase conecta las dos partes?'}}}
 if(p==='g7'&&e)return{front:it.ask,back:e,x:{es:'¿Con qué palabras puede decirlo el texto?'}};
 const n=ex.endsWith('b')?1:0;
 if(p==='l1')return{front:it.ask,back:it.txt(it.key),x:{snd:'l1-'+(i+1+n*8)}};
 if(p==='l3')return{front:it.ask,back:it.txt(it.key),x:{snd:'l3-'+(i+1+n*5),es:'¿Qué idea expresa?'}};
 if(p==='l2')return{front:it.front,back:it.right,x:{}};
 return null}

// ---------- Reverso: diagnóstico
export function why(c){if(!isErr(c))return'';const d=diag(c),t=TYPE[d.t],fix=d.g?`Repasa la regla «${d.g.t}» y escribe dos frases tuyas con ella.`:d.a==='pro'?'Di la palabra tres veces alargando la sílaba en mayúsculas y encogiendo las demás.':t?.[1]||'Di la forma correcta en voz alta y úsala hoy en una frase.';
 return`<div class="dx"><p class="dxa"><span class="tag">${AREA[d.a][0]}</span> ${esc(d.topic)}</p>${c.v!==undefined?`<p><b>${d.a==='pro'?'Marcaste':'Escribiste'}:</b> ${c.v?`<del lang="en">${esc(c.v)}</del>`:'nada'}${c.n>1?`. La has fallado ${c.n} veces.`:''}</p>`:''}${c.y?`<p><b>En qué fallaste:</b> ${esc(c.y)}</p>`:''}<p><b>Qué corregir:</b> ${esc(fix)}${d.g?` <a href="#/gramatica/${d.g.id}">Ver la regla</a>`:''}</p></div>`}

// ---------- Portada y áreas
export function areaRows(){const l=errs();return Object.entries(AREA).map(([k,[n]])=>{const c=l.filter(x=>x.d.a===k);if(!c.length)return'';const p=c.filter(x=>!mastered(x));return`<a class="lrow" href="#/repaso/errores/${k}"><span><b>${n}</b><small>${p.length?`${p.length} por corregir`:'Todo corregido'}</small></span>${bar((c.length-p.length)/c.length*100)}</a>`}).join('')}
export function vArea(k){if(!AREA[k])return'';const [n,s]=AREA[k],l=areaCards(k),p=l.filter(c=>!mastered(c)),ok=l.filter(mastered),G=new Map();for(const c of p.sort((a,b)=>b.u-a.u))G.set(c.d.topic,[...(G.get(c.d.topic)||[]),c]);
 const item=c=>`<li><div><p lang="en">${esc(c.front)}</p><p><b lang="en">${esc(c.back||'Sin corregir')}</b></p>${c.y?`<small>${esc(c.y)}</small>`:''}</div><button class="x" data-a="delcard" data-v="${c.id}" aria-label="Eliminar tarjeta">×</button></li>`,L=x=>`<ul class="ecl">${x.slice(0,6).map(item).join('')}</ul>${x.length>6?`<details class="dmore"><summary>Ver ${x.length-6} más</summary><ul class="ecl">${x.slice(6).map(item).join('')}</ul></details>`:''}`;
 return head(n,s,'#/repaso')+(l.length?`<section class="card big2"><div><strong>${p.length}</strong><span>por corregir</span></div>${p.length?link(p.some(isDue)?'Repasar ahora':'Practicar igual',`#/repaso/sesion/err-${k}`,'btn main big'):'<p>Ya las respondes bien. Volverán de vez en cuando.</p>'}</section>
 ${[...G].sort((a,b)=>b[1].length-a[1].length).map(([t,x])=>{const g=x[0].d.g;return`<details class="card etop"><summary><span><b>${esc(t)}</b><small>${x.length} ${x.length===1?'tarjeta':'tarjetas'}</small></span></summary>${g?`<p><a href="#/gramatica/${g.id}">Ver la regla y sus ejercicios</a></p>`:TYPE[x[0].d.t]?`<p>${TYPE[x[0].d.t][1]}</p>`:''}${L(x)}</details>`}).join('')}
 ${ok.length?`<details class="card etop"><summary><span><b>Ya corregidas</b><small>${ok.length}</small></span></summary>${L(ok)}</details>`:''}`:'<section class="card"><p>No tienes tarjetas en esta área.</p></section>')}

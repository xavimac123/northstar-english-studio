// Escritura guiada (#/escritura): preparar, leer un modelo, tres tareas y escribir el propio.
import {put,all,uid,iso} from './store.js';
import {$,esc,btn,link,copy,toast,shuffle} from './ui.js';
import {ESCR} from './content-escr.js';
import * as A from './adult.js';
import {brief} from './help.js';
import {bcBox,LVN,best as bst} from './lect.js';
const best=id=>bst('ew-'+id),mine=id=>all('writings').find(w=>w.task==='es-'+id);
export function vEscr(id){const x=ESCR.find(y=>y.id===id);if(x)return one(x);
 return A.head('Escritura guiada','Lees un modelo, ves cómo está hecho y haces tres tareas antes de escribir el tuyo. Ordenada por nivel.','#/aprender','esc')+['B1','B2','C1'].map(l=>`<section class="card list" style="--k:var(--w)"><h2>${LVN[l]}</h2>${ESCR.filter(y=>y.lv===l).map(y=>A.row('#/escritura/'+y.id,`${y.k}: ${y.t}`,y.es,best(y.id))).join('')}${bcBox('writing',l)}</section>`).join('')}
const words=t=>(t.trim().match(/\S+/g)||[]).length,cnt=(x,n)=>`${n} palabras. Objetivo: de ${x.n[0]} a ${x.n[1]}.`;
function one(x){A.start();const nx=ESCR[ESCR.indexOf(x)+1],w=mine(x.id);let n=0;const Q=[];
 // Con opciones propias se baraja el orden, siempre igual para la misma pregunta.
 const T=x.T.map((t,ti)=>({...t,q:t.q.map((q,qi)=>{const o=t.o||shuffle(q[1],x.id.length*7+ti*5+qi*3),r=t.o?t.o[q[1]]:q[1][q[2]],it={i:n++,ask:q[0],o,a:o.indexOf(r),why:q[t.o?2:3],sel:!!t.o};Q.push(it);return it})}));
 A.setCur({id:'ew-'+x.id,k:'',kind:'writing',mas:1,title:'Escritura: '+x.k,next:x.go?'#/escribir/'+x.go:nx?'#/escritura/'+nx.id:'#/escritura',items:Q.map(q=>({nocard:1,ask:q.ask,txt:v=>q.o[v],again:'Piensa en quién lee el texto y qué esperas que haga. ',ok:a=>+a===q.a,right:q.o[q.a],note:q.why}))});
 return A.head(esc(x.t),`${x.k}, nivel ${x.lv}. ${esc(x.goal)}`,'#/escritura')+brief('escr')+
 `<section class="card"><h2>1. Prepara</h2><p>Di qué significa cada expresión y después ábrela para comprobarlo.</p><div class="lprep">${x.prep.map(([a,m])=>`<details><summary lang="en">${esc(a)}</summary><p>${esc(m)}. ${/…/.test(a)?'':btn('Escuchar','say',{v:a,c:'mini',i:'sound'})}</p></details>`).join('')}</div></section>
 <form id="ex" style="--k:var(--w)"><h2>2. Lee el modelo</h2><div class="text" lang="en">${x.model.map((p,k)=>`<div class="lp">${x.T[0].q.some(q=>/^Párrafo/.test(q[0]))?`<small lang="es">Párrafo ${k+1}</small>`:''}${p.split('\n').map(y=>`<p>${esc(y)}</p>`).join('')}</div>`).join('')}</div>
 <section class="card"><h2>En qué fijarte</h2><ol>${x.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ol></section>
 ${T.map((t,k)=>`<h2>${k+3}. ${esc(t.t)}</h2><p>${esc(t.s)}</p>${t.q.map(q=>`<fieldset class="q card" id="q${q.i}"><legend>${q.i+1}. ${esc(q.ask)}</legend>${q.sel?A.sel(q.i,q.o):A.opts(q.i,q.o,0)}${A.why(q.i)}</fieldset>`).join('')}`).join('')}${A.tail()}
 <section class="card"><h2>6. Escribe el tuyo</h2>${x.go?`<p>Ahora una tarea del mismo tipo con formato de examen: cronómetro, plan, frases útiles y puntuación.</p>${link('Escribir mi '+x.k.toLowerCase(),'#/escribir/'+x.go,'btn main')}`:`<p class="ask" lang="en">${esc(x.own)}</p><textarea id="esct" data-id="${x.id}" rows="12" lang="en" spellcheck="false" aria-label="Tu texto" placeholder="Start here…">${esc(w?.text||'')}</textarea><p id="escn" class="fine">${cnt(x,words(w?.text||''))}</p>${btn('Copiar para corregir con Claude','escopy',{v:x.id,c:'main'})}`}</section>`}
export function input(t){if(t.id!=='esct')return;const x=ESCR.find(y=>y.id===t.dataset.id);put('writings',mine(x.id)?.id||uid(),{task:'es-'+x.id,text:t.value,date:iso()});$('#escn').textContent=cnt(x,words(t.value))}
export const actions={escopy(v){const x=ESCR.find(y=>y.id===v),t=$('#esct').value;if(!t.trim()){toast('Escribe tu texto primero');return}
 copy(`Actúa como profesor de inglés. Corrige mi texto de nivel ${x.lv} (${x.k}).\n\nTAREA:\n${x.own}\n\nMI TEXTO:\n${t}\n\nResponde en español con: 1) si cumple la tarea; 2) una tabla con lo que escribí, la corrección y la regla; 3) tres mejoras concretas para el nivel ${x.lv}. No reescribas el texto entero.`,'Copiado. Pégalo en Claude')}};

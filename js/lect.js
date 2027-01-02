// Lecturas guiadas (#/lecturas): preparar, leer, comprobar y usar. Incluye enlaces a las lecciones gratuitas del British Council.
import {S,all,setting} from './store.js';
import {esc,btn} from './ui.js';
import {LECT,TF,BC} from './content-lect.js';
import * as A from './adult.js';
import {brief} from './help.js';
const best=id=>{const l=all('attempts').filter(a=>a.ex==='le-'+id);return l.length?Math.round(Math.max(...l.map(a=>a.score/a.max))*100):null};
const done=()=>new Set(S.settings.bc||[]);
export const lectDone=()=>[LECT.filter(x=>best(x.id)>=80).length,LECT.length];
const bc=l=>{const d=done();return BC[l].map(([u,t,n])=>`<div class="lrow bcr"><span><a href="https://learnenglish.britishcouncil.org/free-resources/reading/${l}/${u}" target="_blank" rel="noopener" lang="en">${esc(t)}</a><small>${esc(n)}</small></span>${btn(d.has(u)?'Hecha':'Marcar','bcok',{v:u,c:d.has(u)?'mini on':'mini',x:`aria-pressed="${d.has(u)}" aria-label="${esc(t)}: ${d.has(u)?'hecha':'marcar como hecha'}"`})}</div>`).join('')};
export function vLect(id){const x=LECT.find(y=>y.id===id);if(x)return one(x);const d=done(),n=l=>BC[l].filter(y=>d.has(y[0])).length;
 return A.head('Lecturas guiadas','Seis textos de distinto tipo. Preparas el vocabulario, lees y haces dos tareas: una de comprensión y otra de destreza.','#/practicar')+
 `<section class="card list" style="--k:var(--r)">${LECT.map(y=>A.row('#/lecturas/'+y.id,`${y.k}: ${y.t}`,y.es+'. '+y.sub,best(y.id))).join('')}</section>
 <section class="card" style="--k:var(--r)"><h2>Lecciones gratuitas del British Council</h2><p>Se abren en su página, LearnEnglish, sin coste. Haz una por semana, en este orden: de lo informal a lo académico.</p><ol><li>Haz primero la tarea de preparación.</li><li>Lee una vez sin parar y di en una frase de qué trata.</li><li>Haz las dos tareas y vuelve aquí a marcarla.</li><li>Lleva tres palabras a tu repaso desde el <a href="#/diccionario">diccionario</a>.</li></ol><h3>B2: tu nivel objetivo (${n('b2')} de ${BC.b2.length})</h3>${bc('b2')}<details class="bcd"><summary>C1: para cuando las de B2 te resulten cómodas (${n('c1')} de ${BC.c1.length})</summary>${bc('c1')}</details><p class="fine">Los textos y ejercicios de esas lecciones son del British Council y no están copiados aquí. Northstar no tiene relación con esa institución.</p></section>`}
const para=(x,s)=>s.includes(' || ')?s.split(' || ').map(y=>`<p>${esc(y)}</p>`).join(''):`<p>${esc(s)}</p>`;
function one(x){A.start();const i=LECT.indexOf(x),nx=LECT[i+1],n=x.tf.length,B=x.b.map(q=>x.o?[q[0],x.o,q[1],q[2]]:q),hd=/p[aá]rrafo/i.test(x.b[0][0]);
 A.setCur({id:'le-'+x.id,k:'',kind:'reading',title:'Lectura: '+x.t,next:nx?'#/lecturas/'+nx.id:'#/lecturas',items:[...x.tf.map(q=>({nocard:1,ask:q[0],txt:v=>TF[v],again:'Busca en el texto la frase que habla de eso. ',ok:a=>+a===q[1],right:TF[q[1]],note:q[2]})),...B.map(q=>({nocard:1,ask:q[0],txt:v=>q[1][v],ok:a=>+a===q[2],right:q[1][q[2]],note:q[3]}))]});
 return A.head(esc(x.t),`${x.k}. ${esc(x.sub)}`,'#/lecturas')+brief('lect')+
 `<section class="card"><h2>1. Prepara</h2><p>Di qué significa cada palabra y después ábrela para comprobarlo.</p><div class="lprep">${x.prep.map(([w,m])=>`<details><summary lang="en">${esc(w)}</summary><p>${esc(m)}. ${btn('Escuchar','say',{v:w,c:'mini',i:'sound'})}</p></details>`).join('')}</div></section>
 <form id="ex" style="--k:var(--r)"><h2>2. Lee</h2><p class="fine">Una vez entera, sin parar. Luego toca una palabra si la necesitas.</p><div class="text" lang="en">${x.p.map((s,k)=>`<div class="lp">${hd?`<small lang="es">Párrafo ${k+1}</small>`:''}${para(x,s)}</div>`).join('')}</div>
 <h2>3. Comprueba</h2><p>«No se dice» significa que el texto no lo confirma ni lo niega, aunque te parezca probable.</p>${x.tf.map((q,k)=>`<fieldset class="q card" id="q${k}"><legend lang="en">${k+1}. ${esc(q[0])}</legend>${A.opts(k,TF,0)}${A.why(k)}</fieldset>`).join('')}
 <h2>4. ${x.bt}</h2><p>${x.bs}</p>${B.map((q,k)=>`<fieldset class="q card" id="q${n+k}"><legend>${n+k+1}. ${esc(q[0])}</legend>${x.o?A.sel(n+k,q[1]):A.opts(n+k,q[1],0)}${A.why(n+k)}</fieldset>`).join('')}${A.tail()}
 <section class="card"><h2>5. Úsalo</h2><p class="ask" lang="en">${esc(x.talk)}</p><p>Habla un minuto con tres palabras de la preparación. <a href="#/hablar">Grabarte en Speaking</a></p></section>`}
export const actions={bcok(v){const d=done();d.has(v)?d.delete(v):d.add(v);setting('bc',[...d]);return 1}};

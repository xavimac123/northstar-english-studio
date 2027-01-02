// Dilo en inglés (#/dilo): historias encadenadas. Ves la frase en español, la dices en inglés a tiempo y la comparas.
import {S,put,all,uid,iso,logTime} from './store.js';
import {$,esc,btn,link,toast,speak,icon} from './ui.js';
import {ended,hush} from './bank.js';
import {DILO} from './content-dilo.js';
import {head,row} from './adult.js';
import {accSeg} from './say.js';
import {brief} from './help.js';
import * as SC from './scorer.js';
const best=id=>{const l=all('attempts').filter(a=>a.ex==='di-'+id);return l.length?Math.round(Math.max(...l.map(a=>a.score/a.max))*100):null};
export const diloDone=()=>[DILO.filter(d=>best(d.id)>=80).length,DILO.length];
let d=null,ears=null,tm=0,pace=1,run=0;
// Segundos para pensar y decir la frase: tres para arrancar y unos 0,9 por palabra.
const secs=en=>Math.round((3+en.split(' ').length*.9)*pace);
export function stop(){clearTimeout(tm);run++;ears?.stop();ears=null}
const go=()=>{clearTimeout(tm);const e=$('#dt');if(!e||!pace)return;const s=secs(d.x.l[d.i][1]);e.style.animationDuration=s+'s';e.classList.add('on');const k=d.i;tm=setTimeout(()=>{const o=$('#dtm');if(o&&d?.i===k&&!d.open)o.textContent='Se acabó el tiempo. Di lo que tengas y mira la respuesta.'},s*1000)};
const paint=()=>{const m=$('#dilo');if(m){m.innerHTML=body();m.scrollIntoView({block:'nearest'})}};
function body(){const x=d.x,n=x.l.length;
 if(d.i<0)return`<section class="card"><h2>Antes de empezar</h2><p>Vas a contar esta historia en ${n} frases. Lee cada una en español y dila en inglés en voz alta antes de que se acabe el tiempo. No traduzcas palabra por palabra: busca cómo se dice la idea.</p><p><b>Lo que se practica:</b> ${esc(x.g.toLowerCase())}. <a href="#/gramatica/${x.r}">Ver la regla</a></p><p><b>Palabras que te harán falta:</b> <span lang="en">${esc(x.k.join(', '))}</span></p><fieldset class="f"><legend>Tiempo por frase</legend><div class="row">${[[1,'Normal'],[1.7,'Con más calma'],[0,'Sin tiempo']].map(([v,t])=>btn(t,'dipace',{v,c:pace===v?'mini on':'mini',x:`aria-pressed="${pace===v}"`})).join('')}</div></fieldset>${accSeg()}<div class="row">${btn('Empezar','dinext',{c:'main big'})}</div></section>`;
 if(d.i>=n){const ok=d.r.filter(v=>v===2).length,half=d.r.filter(v=>v===1).length;return`<section class="card res"><strong>${ok} de ${n}</strong><div><h2>${ok>=n-1?'La historia ya es tuya':'Vas por buen camino'}</h2><p>${half?`${half} casi bien. `:''}${d.r.some(v=>v<2)?'Las que fallaste vuelven en Repaso.':'Repítela mañana sin mirar el español.'}</p></div></section>
 <section class="card"><h2>Ahora cuéntala entera</h2><p>Un minuto, sin leer. Apóyate solo en estas palabras: <b lang="en">${esc(x.k.join(', '))}</b>.</p><div class="row">${btn('Oír la historia completa','diall',{i:'sound'})}${btn('Repetir','diagain')}${link('Otra historia','#/dilo','btn main')}</div><details><summary>Ver la historia en inglés</summary><div class="dist" lang="en">${x.l.map(l=>`<p>${esc(l[1])}</p>`).join('')}</div></details></section>`}
 const [es,en,alt,why]=x.l[d.i];
 return`<section class="card dlc"><p class="fine">Frase ${d.i+1} de ${n}</p><p class="ask">${esc(es)}</p>${d.open?`<p class="dien" lang="en">${esc(en)}</p>${alt?`<p class="fine">También vale: <span lang="en">${esc(alt)}</span></p>`:''}<p class="warn">${esc(why)}</p>${d.heard?`<p>${d.heard}</p>`:''}<div class="row">${btn('Escuchar','say',{v:en,i:'sound'})}${btn('Lento','sayslow',{v:en})}</div><h3>¿Cómo te salió?</h3><div class="row">${btn('Bien','dimark',{v:2,c:'main'})}${btn('Casi','dimark',{v:1})}${btn('No me salió','dimark',{v:0})}</div>`
 :`${pace?'<div class="ditm"><i id="dt"></i></div>':''}<p id="dtm" class="fine" aria-live="polite">Dila en voz alta.</p><div class="row">${btn('Ver la respuesta','diopen',{c:'main big'})}${SC.canHear()?btn('Hablar y comprobar','dihear',{i:'s'}):''}</div><details class="dh"><summary>Necesito una ayuda</summary><p>Empieza así: <b lang="en">${esc(en.split(' ').slice(0,2).join(' '))}…</b></p></details>`}</section>`}
export function vDilo(id){const x=DILO.find(y=>y.id===id);if(!x){d=null;return head('Dilo en inglés',`${DILO.length} historias cortas. Ves la frase en español, la dices en inglés a tiempo y la comparas. Cada historia trabaja una estructura.`,'#/practicar')+brief('dilo')+`<section class="card list" style="--k:var(--s)">${DILO.map(y=>row('#/dilo/'+y.id,y.t,y.g,best(y.id))).join('')}</section>`}
 if(d?.x!==x)d={x,i:-1,r:[],open:0,t:Date.now()};if(d.i>=0&&d.i<x.l.length&&!d.open)setTimeout(go);return head(esc(x.t),esc(x.g),'#/dilo')+`<div id="dilo" style="--k:var(--s)">${body()}</div>`}
function end(){const x=d.x,ok=d.r.filter(v=>v===2).length;put('attempts',uid(),{ex:'di-'+x.id,k:'',score:ok,max:x.l.length,date:iso()});logTime(Math.min(20,(Date.now()-d.t)/6e4),'speaking');
 d.r.forEach((v,i)=>{if(v===2)return;const cid=`di-${x.id}-${i}`,[es,en,,why]=x.l[i];put('custom',cid,{deck:'dec',front:es,back:en,note:why,date:iso()});if(S.cards[cid])put('cards',cid,{box:0,due:iso()})})}
const next=()=>{stop();d.i++;d.open=0;d.heard='';if(d.i>=d.x.l.length)end();paint();if(d.i<d.x.l.length)go()};
const open=()=>{stop();d.open=1;paint();speak(d.x.l[d.i][1],S.settings.voice)};
// Oye la frase completa y espera a que termine antes de pasar a la siguiente.
const turn=async(t,k)=>{await speak(t,S.settings.voice);if(!await ended())await new Promise(r=>setTimeout(r,t.split(' ').length*430));await new Promise(r=>setTimeout(r,500));return k===run};
export const actions={dinext:next,diopen:open,dipace(v){pace=+v;paint()},diagain(){d={x:d.x,i:-1,r:[],open:0,t:Date.now()};paint()},
 dimark(v){d.r[d.i]=+v;hush();next()},
 async diall(){const k=++run;for(const l of d.x.l)if(!await turn(l[1],k)||!$('#dilo'))return},
 async dihear(v,b){if(ears){ears.stop();return}clearTimeout(tm);$('#dt')?.classList.remove('on');const i=d.i,l=d.x.l[i];try{ears=SC.hear(S.settings.acc==='uk'?'en-GB':'en-US',()=>{b.textContent='Escuchando…'});const t=await ears.done;ears=null;if(!d||d.i!==i||d.open)return;if(!t){b.textContent='Hablar y comprobar';toast('No se reconoció nada. Prueba otra vez');return}
  const w=l[1].split(' '),alts=[l[1],...l[2].split(/(?<=[.?]) /).filter(Boolean)],bad=alts.map(a=>SC.missed(a.split(' '),t).length),m=SC.missed(w,t);d.heard=`El navegador entendió: <b lang="en">${esc(t)}</b>. ${Math.min(...bad)===0?'Coincide con una respuesta correcta.':`Del modelo faltó: <span lang="en">${m.map(j=>`<mark>${esc(w[j].replace(/[.,?]$/,''))}</mark>`).join(' ')}</span>. Si lo dijiste de otra forma correcta, también vale.`}`;open()}catch{ears=null;if(b.isConnected)b.textContent='Hablar y comprobar';toast('Permite el micrófono o revisa la conexión')}}};

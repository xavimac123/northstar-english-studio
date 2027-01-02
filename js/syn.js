// Sinónimos, contrarios y matices. SYN (content-syn.js) explica la diferencia; data/s1/syn.json trae las parejas de WordNet que confirma al menos un diccionario de sinónimos.
import {all} from './store.js';
import {esc,shuffle,icon} from './ui.js';
import {SYN,EQ} from './content-syn.js';
import {VARIAS} from './content-dilo.js';
import * as A from './adult.js';
import {brief} from './help.js';
export const FILE='data/s1/syn.json';
let D=null,wt=null;
export const loadSyn=()=>D?Promise.resolve(D):wt??=fetch(FILE).then(r=>{if(!r.ok)throw Error('syn');return r.json()}).then(x=>D=x).catch(()=>{wt=null;return{}});
const IDX=new Map();for(const g of SYN)for(const x of g.l)for(const k of new Set([x[0],x[0].replace(/ at$/,'')])){IDX.set(k,[...(IDX.get(k)||[]),[g,x]])}
// Grupos donde aparece una palabra. Con la categoría se evita mezclar «mean» verbo con «mean» adjetivo.
export const groups=(w,p)=>(IDX.get(w)||[]).filter(([g])=>!p||!'nvar'.includes(p)||g.p===p);
// [sinónimos, contrarios] para una palabra y su categoría.
const GRAMW=/^(before|after|about|over|under|in|on|off|out|up|down|by|through|across|along|around|behind|below|above|near|past|since|as|so|but|for|to|like|than|that|there|then|no|not|any|some|all|more|most|much|little|very|well|just|still|even|yet|once|be|do|have|go|get|make|take)$/;
export async function near(w,p){if(!p&&GRAMW.test(w))return[[],[]];const d=(await loadSyn())[w]||{},g=groups(w,p),ks=p&&d[p]?[p]:p&&'nvar'.includes(p)?[]:Object.keys(d).length===1?Object.keys(d):[],s=ks.flatMap(k=>d[k][0]),a=ks.flatMap(k=>d[k][1]);
 return[[...new Set(s)].filter(x=>x!==w),[...new Set([...g.filter(([q])=>q.l[0][0]===w).flatMap(([q])=>q.an),...a])].filter(x=>x!==w)]}
export const eq=n=>EQ[n];
// Filas para la ventana que se abre al tocar una palabra.
export async function rows(w,p){const [s,a]=await near(w,p),g=groups(w,p)[0];return`${g?`<dt>Matiz</dt><dd>${esc(g[1][1][0].toUpperCase()+g[1][1].slice(1))}</dd><dt>Compara con</dt><dd lang="en">${esc(g[0].l.map(x=>x[0]).filter(x=>x!==g[1][0]).join(', '))}</dd>`:''}${s.length&&!g?`<dt>Parecidas</dt><dd lang="en">${esc(s.slice(0,5).join(', '))}</dd>`:''}${a.length?`<dt>Contrario</dt><dd lang="en">${esc(a.slice(0,3).join(', '))}</dd>`:''}`}
export const eqRows=n=>{const e=EQ[n];return e?`<dt>Equivale a</dt><dd lang="en">${esc(e[0])}</dd>${e[1]?`<dt>Contrario</dt><dd lang="en">${esc(e[1])}</dd>`:''}`:''};
// Tabla de un grupo. go enlaza cada palabra con su ficha.
export const table=(g,go,on='')=>`<div class="syg">${g.l.map(([w,m,x])=>`<div class="${w===on?'on':''}"><b>${go(w)}</b><p>${esc(m[0].toUpperCase()+m.slice(1))}.</p><p class="eg" lang="en">${esc(x)}</p></div>`).join('')}</div>${g.an.length?`<p class="dsy">Contrario: ${g.an.map(x=>go(x)).join(', ')}</p>`:''}<p class="warn">${esc(g.tip)}</p>`;
// Bloque de la ficha del diccionario.
export async function panel(w,P,go){const d=(await loadSyn())[w]||{},g=groups(w),r=P.map(([p])=>p).filter((p,i,l)=>l.indexOf(p)===i&&d[p]);if(!g.length&&!r.length)return'';const N={n:'Como sustantivo',v:'Como verbo',a:'Como adjetivo',r:'Como adverbio'};
 return`<section class="synb"><h2>Sinónimos, contrarios y matices</h2>${g.map(([q])=>`<h3>«${esc(q.es)}»: cuál elegir</h3>${table(q,go,groups(w).find(x=>x[0]===q)[1][0])}<p>${`<a href="#/sinonimos/${q.id}">Practicar esta diferencia</a>`}</p>`).join('')}${r.length?`${g.length?'<h3>Otras parecidas</h3>':''}${r.map(p=>`<p class="dsy">${r.length>1?`<b>${N[p]||''}.</b> `:''}${d[p][0].length?`Parecidas: ${d[p][0].map(x=>go(x)).join(', ')}. `:''}${d[p][1].length?`Contrario: ${d[p][1].map(x=>go(x)).join(', ')}.`:''}</p>`).join('')}<p class="fine">Se parecen en alguno de sus sentidos, no en todos. Mira el ejemplo de cada significado antes de cambiar una por otra.</p>`:''}</section>`}

// ---------- Páginas
const best=id=>{const l=all('attempts').filter(a=>a.ex===id);return l.length?Math.round(Math.max(...l.map(a=>a.score/a.max))*100):null};
// Una palabra en español, varias en inglés. Su dirección lleva «es-» delante.
const VA=VARIAS.map(v=>({...v,id:'es-'+v.id}));
export const synDone=()=>[[...SYN,...VA].filter(g=>best('sy-'+g.id)>=80).length,SYN.length+VA.length];
const PN={n:'Sustantivos',v:'Verbos',a:'Adjetivos',r:'Adverbios'},link=w=>`<a href="#/diccionario/${encodeURIComponent(w)}" data-a="dopen" data-v="${esc(w)}" lang="en">${esc(w)}</a>`;
export function vSyn(id){const g=SYN.find(x=>x.id===id);if(g)return one(g);const v=VA.find(x=>x.id===id);if(v)return many(v);
 return A.head('Sinónimos con matiz',`${SYN.length} grupos de palabras que en español se traducen casi igual. Elegir bien entre ellas es lo que pide Use of English 1 y lo que sube Language en Writing.`,'#/aprender')+`<section class="card list" style="--k:var(--r)"><h2>Una palabra en español, varias en inglés</h2><p>Aquí no se parecen entre sí: dependen de lo que quieres decir.</p>${VA.map(v=>A.row('#/sinonimos/'+v.id,v.es,v.l.map(x=>x[0]).join(', '),best('sy-'+v.id))).join('')}</section>`+['v','a','n','r'].map(p=>`<section class="card list" style="--k:var(--r)"><h2>${PN[p]}</h2>${SYN.filter(g=>g.p===p).sort((a,b)=>a.es.localeCompare(b.es,'es')).map(g=>A.row('#/sinonimos/'+g.id,g.es[0].toUpperCase()+g.es.slice(1),g.l.map(x=>x[0]).join(', '),best('sy-'+g.id))).join('')}</section>`).join('')+'<p class="fine">Las notas y los ejemplos son propios. <a href="#/metodo">Ver las fuentes</a></p>'}
// La definición de la pregunta no puede contener la propia palabra.
const ask=(g,m)=>{const st=g.l.map(x=>x[0].split(' ')[0].toLowerCase()),l=m.split(/(?<=[;.]) /).filter(s=>!st.some(w=>new RegExp(`\\b${w}\\b`,'i').test(s))).join(' ').replace(/[;.]$/,'')||m;return l[0].toUpperCase()+l.slice(1)};
function one(g){A.start();const i=SYN.indexOf(g),n=SYN[i+1],Q=shuffle(g.l,i*7+3),W=g.l.map(x=>x[0]);
 A.setCur({id:'sy-'+g.id,k:'',kind:'rule',title:'Matices: '+g.es,next:n?'#/sinonimos/'+n.id:'#/sinonimos',items:Q.map(x=>({ok:a=>W[+a]===x[0],right:x[0],note:x[2],front:`«${g.es}»: ${ask(g,x[1])}`,back:x[0],tag:'Sinónimos'}))});
 return A.head(g.es[0].toUpperCase()+g.es.slice(1),`${W.join(', ')}.`,'#/sinonimos')+brief('syn')+`<section class="card">${table(g,link)}</section><h2>Comprueba la diferencia</h2><form id="ex" style="--k:var(--r)">${Q.map((x,k)=>`<fieldset class="q card" id="q${k}"><legend>${k+1}. ${esc(ask(g,x[1]))}</legend>${A.opts(k,W,0)}${A.why(k)}</fieldset>`).join('')}${A.tail()}`}
const hear=t=>`<button type="button" class="ear sm" data-a="say" data-v="${esc(t)}" aria-label="Escuchar: ${esc(t)}">${icon('sound')}</button>`;
function many(g){A.start();const n=VA[VA.indexOf(g)+1];
 A.setCur({id:'sy-'+g.id,k:'',kind:'rule',title:g.es+' en inglés',next:n?'#/sinonimos/'+n.id:'#/sinonimos',items:g.q.map(([f,o,a,w])=>({ok:v=>+v===a,right:o[a],note:w,front:f,back:o[a],tag:'Sinónimos'}))});
 return A.head(`«${esc(g.es)}» en inglés`,esc(g.s),'#/sinonimos')+brief('syn')+`<section class="card"><div class="syg">${g.l.map(([w,m,x,t])=>`<div><b lang="en">${esc(w)}</b> ${/[+]/.test(w)?'':hear(w)}<p>${esc(m[0].toUpperCase()+m.slice(1))}.</p><p class="eg">${hear(x)} <span lang="en">${esc(x)}</span> <span class="fine">${esc(t)}</span> </p></div>`).join('')}</div><p class="warn">${esc(g.w)}</p></section><h2>¿Cuál va en cada frase?</h2><form id="ex" style="--k:var(--r)">${g.q.map(([f,o],k)=>`<fieldset class="q card" id="q${k}"><legend lang="en">${k+1}. ${esc(f)}</legend>${A.opts(k,o,0)}${A.why(k)}</fieldset>`).join('')}${A.tail()}`}

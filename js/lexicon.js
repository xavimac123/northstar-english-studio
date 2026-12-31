// Diccionario completo sin conexión. data/d1/index.json trae la lista de entradas; data/d1/<inicial>.json, las fichas.
// Ficha: [IPA británica, IPA americana, nivel, español, formas, [categoría, sentidos][], familia, incontable, traducciones por sentido, expresiones, definición sencilla]
// Sentido: [definición, español, ejemplo, sinónimos, antónimos, uso]
import {S,put,iso} from './store.js';
import {$,$$,esc,icon,btn,toast,copy,speak,accent,usIpa} from './ui.js';
import {hidePop} from './help.js';
import {head} from './adult.js';
import {native} from './native.js';
import {panel,FILE} from './syn.js';
import {people,known as voices,playUrl,has,load as loadVoices} from './bank.js';

const DIR='data/d1/',C={},HK='northstar-dic';let X=null,wx=null;
const get=f=>fetch(DIR+f).then(r=>{if(!r.ok)throw Error(f);return r.json()});
export const index=()=>X?Promise.resolve(X):wx??=get('index.json').then(x=>{x.at=new Map(x.w.map((w,i)=>[w,i]));return X=x}).catch(e=>{wx=null;throw e});
const chunk=c=>C[c]??=get(c+'.json').catch(e=>{delete C[c];throw e});
export const entry=async w=>{await index();return X.at.has(w)?(await chunk(w[0]))[w]:null};
// Forma flexionada -> entrada: irregulares por lista, regulares por terminación.
const RULE=[[/ies$/,['y','ie']],[/ied$/,['y','ie']],[/(ch|sh|s|x|z|o)es$/,['$1','$1e']],[/s$/,['']],[/(.)\1(ed|ing|er|est)$/,['$1','$1$1']],[/(ed|er|est)$/,['','e']],[/ing$/,['','e']],[/(ier|iest)$/,['y']],[/(ier|iest|ily)$/,['y']],[/ly$/,['']]];
export function lemma(s){s=s.toLowerCase().replace(/’/g,"'").trim();if(X.at.has(s))return s;if(X.i[s])return X.i[s][0];s=s.replace(/'s$/,'');if(X.at.has(s))return s;for(const [r,t] of RULE)if(r.test(s))for(const x of t){const q=s.replace(r,x);if(q.length>1&&X.at.has(q))return q}
 const p=s.split(' ');if(p.length>1){const a=lemma(p[0]);if(a&&a!==p[0]&&X.at.has([a,...p.slice(1)].join(' ')))return[a,...p.slice(1)].join(' ')}return''}
export const lookup=async s=>{await index();const w=lemma(s);return w?{w,e:await entry(w)}:null};
const flat=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'");
// Busca en inglés por el comienzo y en español por palabra. Primero lo exacto y después lo más frecuente.
export function search(q){q=flat(q).trim();if(!q)return[[],[]];const en=[],es=[],l=lemma(q);X.fe??=X.e.map(flat);const rx=q.length>2?new RegExp('(^|[^a-z])'+q.replace(/[^a-z ]/g,'')):null;
 for(let i=0;i<X.w.length;i++){const w=X.w[i];if(w.startsWith(q))en.push([w===q?-1e3:-X.r[i]+(w.includes(' ')?18:0),i]);else if(rx){const f=X.fe[i],m=f.search(rx);if(m>=0){const p=f.split(/[,;] ?/),k=p.indexOf(q);es.push([(k===0?-300:k>0?-200:0)-X.r[i]+(w.includes(' ')?40:0),i])}}}
 const top=(a,n)=>a.sort((x,y)=>x[0]-y[0]).slice(0,n).map(x=>X.w[x[1]]),E=top(en,9);if(l&&l!==q&&!E.includes(l))E.unshift(l);return[E.slice(0,9),top(es,8)]}

// ---------- Preferencias de este equipo
const pref=()=>{try{return JSON.parse(localStorage.getItem(HK))||{}}catch{return{}}},keep=o=>{try{localStorage.setItem(HK,JSON.stringify({...pref(),...o}))}catch{}};
const cid=w=>'v'+w,card=w=>{const c=S.custom[cid(w)];return c&&!c.del?c:null};
const mark=w=>keep({h:[w,...(pref().h||[]).filter(x=>x!==w)].slice(0,24)});

// ---------- Ficha
const PN={n:'Sustantivo',v:'Verbo',a:'Adjetivo',r:'Adverbio',o:'Preposición',c:'Conjunción',p:'Pronombre',d:'Determinante',i:'Interjección',m:'Número',x:'Expresión'};
const go=(w,t=w)=>`<a href="#/diccionario/${encodeURIComponent(w)}" data-a="dgo" data-v="${esc(w)}" lang="en">${esc(t)}</a>`,known=w=>X.at.has(w)?go(w):`<span lang="en">${esc(w)}</span>`;
const forms=(p,f)=>p==='v'?`<table class="dforms"><tbody>${[['He, she, it',f[0]],['Pasado',f[2]],['Participio',f[3]],['Forma en -ing',f[1]]].map(([a,b])=>`<tr><th>${a}</th><td lang="en">${esc(b)}</td><td>${say(b.split(', ')[0])}</td></tr>`).join('')}</tbody></table>`:p==='n'?`<p>Plural: <b lang="en">${esc(f[0])}</b></p>`:`<p>Comparativo: <b lang="en">${esc(f[0])}</b>. Superlativo: <b lang="en">${esc(f[1])}</b></p>`;
const say=(t,v='')=>`<button type="button" class="ear sm" data-a="dsay" data-v="${v}|${esc(t)}" aria-label="Escuchar ${esc(t)}">${icon('sound')}</button>`;
const bold=(x,w,F)=>{const l=[w,...Object.values(F).flat().flatMap(y=>y.split(', '))].sort((a,b)=>b.length-a.length).map(y=>y.replace(/[^\w' -]/g,''));return esc(x).replace(new RegExp(`\\b(${l.join('|')})\\b`,'gi'),'<b>$1</b>')};
const sense=(s,w,F)=>`<li><p lang="en">${esc(s[0])}</p>${s[1]?`<p class="des">${esc(s[1])}</p>`:''}${s[2]?`<p class="dex" lang="en">${bold(s[2],w,F)}</p>`:''}${s[3].length?`<p class="dsy">Sinónimos: ${s[3].map(known).join(', ')}</p>`:''}${s[4].length?`<p class="dsy">Contrario: ${s[4].map(known).join(', ')}</p>`:''}${s[5]?`<p class="dsy">${esc(s[5])}</p>`:''}</li>`;
function body(w,e,syn){const [uk,us,lv,es,F,P,fam,unc,T,ex,easy]=e,c=card(w),pv=[];if(!w.includes(' ')){let i=X.at.get(w)+1;for(;i<X.w.length&&X.w[i].startsWith(w);i++)if(X.w[i].startsWith(w+' '))pv.push(X.w[i])}
 const sec=(p,L)=>{const n=L.length>4?3:4;return`<ol class="dsen">${L.slice(0,n).map(s=>sense(s,w,F)).join('')}</ol>${L.length>n?`<details class="dmore"><summary>Ver ${L.length-n} significados más</summary><ol class="dsen" start="${n+1}">${L.slice(n).map(s=>sense(s,w,F)).join('')}</ol></details>`:''}`};
 return`<div class="dsum"><p class="dmain">${es?esc(es):'Sin traducción disponible'}</p>${easy?`<p lang="en">${esc(easy)}</p>`:''}<p class="dtags">${lv?`<span class="tag">${lv}</span>`:''}${unc?'<span class="tag">Incontable: no lleva plural ni a</span>':''}</p></div>${syn}
 ${uk||us||has(w)?`<section><h2>Pronunciación</h2>${uk||has(w)?`<p>${say(w,'GB')} ${uk?`<span class="ipa">/${esc(uk)}/</span>`:''} británica</p>`:''}${us||has(w)?`<p>${say(w,'US')} ${us?`<span class="ipa">/${esc(usIpa(us))}/</span>`:''} americana</p>`:''}<div class="hum" data-hum="${esc(w)}"></div></section>`:`<section><h2>Pronunciación</h2><div class="hum" data-hum="${esc(w)}"></div></section>`}
 ${c?.mine?`<section class="dnote"><h2>Tu nota</h2><p>${esc(c.mine)}</p></section>`:''}
 ${P.map(([p,L])=>{const g=new Map();for(const [h,x] of T.find(x=>x[0]===p)?.[1]||[])g.set(x,[...(g.get(x)||[]),h].filter(Boolean));const t=[...g].map(([x,h])=>[h.join('; '),x]);return`<section><h2>${PN[p]||''}</h2>${F[p]?forms(p,F[p]):''}${t.length?`<div class="dtr">${t.slice(0,4).map(x=>`<p><b>${esc(x[1])}</b>${x[0]?` <span lang="en">${esc(x[0])}</span>`:''}</p>`).join('')}${t.length>4?`<details class="dmore"><summary>Más traducciones</summary>${t.slice(4).map(x=>`<p><b>${esc(x[1])}</b>${x[0]?` <span lang="en">${esc(x[0])}</span>`:''}</p>`).join('')}</details>`:''}</div>`:''}${L.length?sec(p,L):''}</section>`}).join('')}
 ${pv.length?`<section><h2>Phrasal verbs con ${esc(w)}</h2><ul class="dlist">${pv.slice(0,30).map(x=>`<li>${go(x)} <span>${esc(X.e[X.at.get(x)])}</span></li>`).join('')}</ul></section>`:''}
 ${ex.length?`<section><h2>Expresiones y palabras compuestas</h2><ul class="dlist">${ex.map(([a,b])=>`<li><b lang="en">${esc(a)}</b> <span>${esc(b)}</span></li>`).join('')}</ul></section>`:''}
 ${fam.length?`<section><h2>Familia de palabras</h2><ul class="dlist">${fam.map(([a,p])=>`<li>${go(a)} <span>${PN[p].toLowerCase()}</span></li>`).join('')}</ul></section>`:''}
 <p class="fine"><a href="https://dictionary.cambridge.org/dictionary/english/${encodeURIComponent(w)}" target="_blank" rel="noopener">Contrastar en Cambridge Dictionary</a></p>`}
// Grabaciones de hablantes en Wikimedia Commons. Se piden al abrir la ficha, si hay internet.
async function hum(o,w){const b=$('[data-hum]',o);if(!b)return;const say=t=>b.innerHTML=`<h3>Voces de personas</h3><p class="fine">${t}</p>`;if(navigator.onLine===false)return say('Sin conexión no se pueden buscar grabaciones de personas.');say('Buscando grabaciones de personas…');const l=await people(w);if(!b.isConnected)return;if(!l?.length)return say(l?'No hay grabaciones de personas para esta entrada.':'Sin conexión no se pueden buscar grabaciones de personas.');
 b.innerHTML=`<h3>Voces de personas</h3><ul class="huml">${l.map((x,i)=>`<li><button type="button" class="btn" data-a="dhum" data-v="${i}|${esc(w)}">${icon('sound')}<span>${x.land}</span>${x.kind?` <small>${x.kind}</small>`:''}</button><small><a href="${esc(x.page)}" target="_blank" rel="noopener" lang="en">${esc(x.by)}, ${esc(x.lic)}</a></small></li>`).join('')}</ul><p class="fine">De Wikimedia Commons. Al abrir la ficha, la palabra se consulta en Wikcionario.</p>`}
const near=(w,d)=>X.w[(X.at.get(w)+d+X.w.length)%X.w.length];
const page=(w,e,syn)=>`<article class="dent" data-w="${esc(w)}"><div class="dbar"><button type="button" data-a="dsay" data-v="|${esc(w)}" aria-label="Escuchar">${icon('sound')}</button><h1 lang="en">${esc(w)}</h1><button type="button" class="dslow" data-a="dsay" data-v="|${esc(w)}|1">Lento</button><button type="button" class="dstar ${card(w)?'on':''}" data-a="dstar" data-v="${esc(w)}" aria-pressed="${!!card(w)}" aria-label="Guardar en mi repaso">${icon('fav')}</button></div>
 <div class="dbody">${body(w,e,syn)}</div><div class="dpill"><button type="button" data-a="dgo" data-v="${esc(near(w,-1))}" aria-label="Entrada anterior">${icon('back')}</button><button type="button" data-a="drnd" aria-label="Palabra al azar">${icon('mix')}</button><button type="button" data-a="dshare" data-v="${esc(w)}" aria-label="Compartir">${icon('share')}</button><button type="button" data-a="dnote" data-v="${esc(w)}" aria-label="Escribir una nota">${icon('w')}</button><button type="button" class="fw" data-a="dgo" data-v="${esc(near(w,1))}" aria-label="Entrada siguiente">${icon('back')}</button></div></article>`;
const box=(q='')=>`<div class="dsearch"><label class="dq">${icon('search')}<input type="search" data-dq autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" value="${esc(q)}" placeholder="Busca en inglés o en español" aria-label="Buscar una palabra"></label><div class="dres" hidden></div></div>`;
const home=()=>{const h=(pref().h||[]).filter(w=>X.at.has(w)),st=Object.values(S.custom).filter(c=>!c.del&&c.deck==='voc'&&X.at.has(c.back)).sort((a,b)=>b.u-a.u),ch=l=>`<p class="chipsv">${l.map(w=>`<a class="chip" href="#/diccionario/${encodeURIComponent(w)}" data-a="dgo" data-v="${esc(w)}" lang="en">${esc(w)}</a>`).join('')}</p>`;
 return`${h.length?`<section class="card"><h2>Consultadas hace poco</h2>${ch(h)}</section>`:''}${st.length?`<section class="card"><h2>Guardadas en tu repaso</h2>${ch(st.slice(0,24).map(c=>c.back))}</section>`:''}<section class="card"><h2>Explorar</h2><p>Abre una palabra frecuente al azar, o recorre las listas de A1 a C2.</p><div class="row">${btn('Palabra al azar','drnd',{i:'mix',c:'main'})}<a class="btn" href="#/sinonimos">Sinónimos con matiz</a><a class="btn" href="#/palabras">Listas por nivel</a></div></section><p class="fine" id="doff"></p>`};

// ---------- Pantalla y ventana
export function vDict(w){setTimeout(()=>paint($('#dic'),w));return `${w?'':head('Diccionario','Más de 23 000 entradas en inglés y español, con sinónimos, contrarios y matices. Funciona sin conexión.')}<div id="dic" class="dic"><p>Abriendo el diccionario…</p></div>`}
async function paint(o,w){if(!o)return;try{await Promise.all([index(),loadVoices()]);if(!w){o.innerHTML=box()+home();status();if(matchMedia('(pointer:fine)').matches)$('input',o).focus();return}
  const l=lemma(w),e=l&&await entry(l);if(!o.isConnected)return;if(!e){const [a]=search(w.slice(0,4));o.innerHTML=box(w)+`<section class="card"><h2>«${esc(w)}» no está en el diccionario</h2>${a.length?`<p>Quizá buscabas: ${a.map(x=>go(x)).join(', ')}.</p>`:''}<p><a href="https://dictionary.cambridge.org/dictionary/english/${encodeURIComponent(w)}" target="_blank" rel="noopener">Buscar en Cambridge Dictionary</a></p></section>`;return}
  mark(l);const syn=await panel(l,e[5],known);if(!o.isConnected)return;o.innerHTML=box()+(l!==w.toLowerCase()?`<p class="dfrom"><b lang="en">${esc(w)}</b> es una forma de <b lang="en">${esc(l)}</b>.</p>`:'')+page(l,e,syn);hum(o,l);const d=o.closest('dialog');d?d.scrollTop=0:scrollTo(0,0)}catch(e){console.error(e);if(o.isConnected)o.innerHTML='<section class="card"><p>El diccionario aún no está guardado en este equipo. Conéctate una vez y se descargará solo.</p></section>'}}
// Dentro de un ejercicio se abre encima, para no perder las respuestas.
export function openDict(w){hidePop();let d=$('#ddlg');if(!d){d=document.createElement('dialog');d.id='ddlg';d.setAttribute('aria-label','Diccionario');document.body.append(d);d.addEventListener('click',e=>{if(e.target===d)d.close()})}
 d.innerHTML=`<div class="dhead"><b>Diccionario</b><button type="button" class="x" data-a="dclose" aria-label="Cerrar">×</button></div><div class="dic"></div>`;if(!d.open)d.showModal();paint($('.dic',d),w)}
export const closeDict=()=>{const d=$('#ddlg');if(d?.open)d.close()};
const open=(w,b)=>{const d=b?.closest?.('#ddlg');if(d)paint($('.dic',d),w);else location.hash='#/diccionario/'+encodeURIComponent(w)};

// ---------- Guardado sin conexión
const files=()=>['index',...new Set(X.w.map(w=>w[0]))].map(f=>DIR+f+'.json').concat(FILE);
const saved=async f=>{try{return!!await caches.match(new URL(f,location.href).href)}catch{return false}};
let busy=0;
async function status(){const o=$('#doff');if(!o)return;if(native){o.textContent='Guardado en este equipo.';return}const l=files(),n=(await Promise.all(l.map(saved))).filter(Boolean).length;if(o.isConnected)o.textContent=n===l.length?'Guardado en este equipo: puedes consultarlo sin internet.':`Guardando para usar sin internet: ${n} de ${l.length} partes.`;if(n<l.length)prefetch()}
export async function prefetch(){if(busy||native||!navigator.onLine||!navigator.serviceWorker?.controller)return;busy=1;try{await index();for(const f of files())if(!await saved(f)){await (await fetch(f)).blob();const o=$('#doff');if(o)status()}}catch{}busy=0}
export const allFiles=async()=>{await index();return files()};

// ---------- Búsqueda y acciones
const line=w=>`<button type="button" data-a="dgo" data-v="${esc(w)}"><b lang="en">${esc(w)}</b> <span>${esc(X.e[X.at.get(w)])}</span></button>`;
export async function input(t){if(!('dq' in t.dataset))return;const r=$('.dres',t.closest('.dsearch'));if(!t.value.trim()){r.hidden=true;return}await index().catch(()=>{});if(!X)return;const [a,b]=search(t.value);r.hidden=false;r.innerHTML=(a.map(line).join('')+(b.length?`<small>En español</small>${b.map(line).join('')}`:''))||'<p>Sin coincidencias. Revisa cómo se escribe.</p>'}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches?.('[data-dq]')){e.preventDefault();const b=$('.dres button',e.target.closest('.dsearch')),q=e.target.value.trim();if(q)open(X&&lemma(q)||b?.dataset.v||q,e.target);e.target.blur()}});
document.addEventListener('click',e=>{if(!e.target.closest('.dsearch'))$$('.dres').forEach(x=>x.hidden=true)});
const voice=l=>{const v=(window.speechSynthesis?.getVoices()||[]).find(v=>v.lang.replace('_','-')==='en-'+l);return v?.voiceURI||S.settings.voice};
async function save(w,x={}){const e=await entry(w),s=e[5].flatMap(p=>p[1]).find(s=>s[2])?.[2]||'';put('custom',cid(w),{deck:'voc',front:e[3]||e[5][0]?.[1][0]?.[0]||w,back:w,note:s,date:iso(),del:undefined,...x})}
export const actions={
 dopen(v){openDict(v||'')},dclose(){closeDict()},
 dgo(v,b){open(v,b)},
 async drnd(v,b){await index();let i;do i=Math.random()*X.w.length|0;while(X.r[i]<35||X.w[i].includes(' ')||!X.e[i]);open(X.w[i],b)},
 async dsay(v){const [l,t,s]=v.split('|'),a=l?{GB:'uk',US:'us'}[l]:accent();await loadVoices();const h=has(t)?0:voices(t).find(x=>x.acc===a);if(h&&await playUrl(h.src,s?.7:1))return;speak(t,l?voice(l):S.settings.voice,s?.55:.9,a)},
 async dhum(v){const [i,w]=v.split('|'),x=voices(w)[i];if(x&&!await playUrl(x.src))toast('No se pudo cargar esta grabación')},
 async dstar(v,b){if(card(v)){if(card(v).mine)toast('Tiene una nota tuya. Borra antes la nota.');else{put('custom',cid(v),{del:1});b.classList.remove('on');b.setAttribute('aria-pressed',false);toast('Quitada de tu repaso')}return}await save(v);b.classList.add('on');b.setAttribute('aria-pressed',true);toast('Guardada en tu repaso')},
 async dshare(v){const e=await entry(v),t=`${v}${e[0]?` /${e[0]}/`:''}\n${e[3]}\n${e[5][0]?.[1][0]?.[0]||''}`;if(navigator.share){try{await navigator.share({title:v,text:t});return}catch(x){if(x.name==='AbortError')return}}copy(t,'Copiado')},
 dnote(v,b){const a=b.closest('.dent'),o=$('.dedit',a);if(o){o.remove();return}$('.dsum',a).insertAdjacentHTML('afterend',`<form class="dedit" data-w="${esc(v)}"><label class="f">Tu nota sobre ${esc(v)}<textarea name="n" rows="3" maxlength="400" placeholder="Un ejemplo tuyo, un truco para recordarla…">${esc(card(v)?.mine||'')}</textarea></label><button class="btn main">Guardar nota</button></form>`);$('.dedit textarea',a).focus();$('.dedit',a).scrollIntoView({block:'center'})}};
export function forms_(f){if(!f.classList.contains('dedit'))return 0;const w=f.dataset.w,n=new FormData(f).get('n').trim(),o=f.closest('.dic');(card(w)?Promise.resolve(put('custom',cid(w),{mine:n})):n?save(w,{mine:n}):Promise.resolve()).then(()=>paint(o,w)).then(()=>toast(n?'Nota guardada':'Nota borrada'));return 1}

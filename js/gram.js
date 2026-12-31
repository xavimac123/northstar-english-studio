// Reglas desarrolladas y diagnóstico: qué punto falló, qué se pudo entender mal y cómo comprobarlo.
import {S,all,put,iso} from './store.js';
import {$,$$,esc,btn,link,icon,norm} from './ui.js';
import {GRAM} from './content-learn.js';
import {G2} from './content-gram.js';
import {IRR} from './content-verbs.js';
import * as TN from './tense.js';
export {G2};
const rule=id=>GRAM.find(g=>g.id===id);
// Qué regla y qué punto prueba cada pregunta de las partes 2 y 4 del examen. Vacío: es vocabulario o una expresión fija.
const X={'s1-2':'- narrative.2 - so.0 - relative.0 - gerund.0','s1-4':'perfect.0 modalpast.1 reported.2 cond3.0 so.0 wish.1','s2-2':'indirectq.0 compare.0 - perfect.2 - linkers.1 - linkers.0','s2-4':'passive.1 wish.3 linkers.0 obligation.2 perfect.1 passive2.2','s3-2':'- linkers.2 narrative.0 - gerund.1 compare.0 adj.2 compare.0','s3-4':'compare.0 reported.2 usedto.2 gerund.1 passive.0 gerund.1','s4-2':'preps.1 articles.0 relative.2 so.1 passive.2 linkers.0 - -','s4-4':'compare.0 repverbs.3 wish.0 passive.0 so.2 perfect.2','s5-2':'perfect.1 - preps.2 relative.2 - compare.0 - preps.2','s5-4':'passive2.0 modalpast.1 condlink.0 compare.1 gerund.1 -','s6-2':'passive.1 relative.0 - quant.0 linkers.0 - - cond3.0','s6-4':'modalpast.2 passive2.2 repverbs.2 compare.0 indirectq.0 gerund.0','s7-2':'perfect.2 - repverbs.0 - relative.0 - preps.1 preps.2','s7-4':'futurep.1 repverbs.3 - relative.0 advice.2 narrative.2','s8-2':'- deduction.2 preps.1 - - obligation.2 condlink.1 -','s8-4':'narrative.2 repverbs.1 obligation.2 so.2 wish.1 passive.2'};
const NEG=/^(un|in|im|il|ir|dis|mis)|less(ly)?$/;
// Punto de una pregunta: [regla, número de punto] o null.
export function pointOf(c,i){const it=c.items[i];if(it.gp)return it.gp;let m;if((m=/^u-(s\d+)-([234])$/.exec(c.id))){if(m[2]==='3'){const b=norm(/\(([^)]+)\)$/.exec(it.front||'')?.[1]||''),r=norm(it.right.split(' / ')[0]);return['wordform',NEG.test(r)&&!NEG.test(b)?1:/en(s|ed)?$/.test(r)||b&&r.slice(0,3)!==b.slice(0,3)?2:0]}const p=X[m[1]+'-'+m[2]]?.split(' ')[i];if(p&&p!=='-'){const [g,k]=p.split('.');return[g,+k]}}return null}

// ---------- Qué forma escribió y qué forma iba
const PP=new Set,PS=new Set;for(const g of IRR)for(const v of g.l){v[1].split(/[ /,]+/).forEach(x=>PS.add(x));v[2].split(/[ /,]+/).forEach(x=>PP.add(x))}
const ing=w=>/..ing$/.test(w)&&!/^(thing|bring|king|ring|sing|spring|string|swing|nothing|anything|something|everything|during|morning|evening)$/.test(w),pp=w=>PP.has(w)||/..ed$/.test(w),ps=w=>PS.has(w)||/..ed$/.test(w);
export function shape(v,base=''){const w=norm(v).replace(/\b(not|never|ever|already|just|i|you|he|she|it|we|they)\b/g,' ').replace(/\s+/g,' ').trim().split(' '),[a,b,c,d]=w,l=w[w.length-1];if(!a)return'';
 if(/^(have|has)$/.test(a))return b==='been'&&ing(l)?'present perfect continuous':b&&pp(l)?b==='been'&&w.length>2?'present perfect en pasiva':'present perfect':'';
 if(a==='had')return b==='been'&&ing(l)?'past perfect continuous':b&&pp(l)?'past perfect':'';
 if(/^(am|is|are)$/.test(a))return b==='going'&&c==='to'?'be going to':ing(l)?b==='being'?'':'present continuous':b&&pp(l)?'pasiva en presente':'';
 if(/^(was|were)$/.test(a))return b&&ing(l)?'past continuous':b&&pp(l)?'pasiva en pasado':'';
 if(a==='will')return b==='have'?c==='been'&&ing(l)?'future perfect continuous':'future perfect':b==='be'&&ing(l)?'future continuous':b?'futuro con will':'';
 if(a==='would')return b==='have'?'would have + participio':b?'would + verbo':'';
 if(/^(do|does|did)$/.test(a)&&b)return'auxiliar + verbo base';
 if(a==='to'&&b)return b==='have'?'to have + participio':'infinitivo con to';
 if(w.length>1)return'';
 const B=norm(base);if(ing(a)&&a!==B)return'forma en -ing';if(B&&a===B)return'verbo base';if(B&&a!==B&&a.slice(0,2)===B.slice(0,2)&&/s$/.test(a)&&!ps(a))return'presente con -s';
 const s=ps(a),p=pp(a);return s&&p?'pasado o participio':s?'past simple':p?'participio':''}
function told(it,v){const base=(/\(([a-z' /]+)[^)]*\)/i.exec(it.front||'')||[])[1]||'',l=it.right.split(' / '),a=shape(v,base.split('/').pop()),b=shape(l[0],base.split('/').pop()),A=norm(v),R=norm(l[0]);if(!A)return'La dejaste en blanco. Si no sabes por dónde empezar, usa las preguntas para decidir.';
 if(a&&b&&a!==b)return`Usaste ${a} y aquí va ${b}.`;
 if(a&&a===b)return A.split(' ').slice(1).join(' ')===R.split(' ').slice(1).join(' ')?`Elegiste bien la forma (${a}), pero el auxiliar no concuerda con el sujeto.`:`Elegiste bien la forma (${a}). El fallo está en cómo se escribe.`;
 const x=A.split(' '),y=R.split(' ');if(x.length!==y.length&&y.every(w=>x.includes(w)))return`Sobra «${x.filter(w=>!y.includes(w)).join(' ')||x.slice(y.length).join(' ')}».`;if(x.length<y.length&&x.every(w=>y.includes(w)))return`Falta «${y.filter(w=>!x.includes(w)).join(' ')}».`;return''}

// ---------- Puntos
const key=(g,k)=>`gp-${g}-${k}`;
export const state=(g,k)=>S.cando[key(g,k)]?.v||0;
export const pending=()=>all('cando').filter(c=>c.id.startsWith('gp-')&&c.v===1).sort((a,b)=>(b.n||1)-(a.n||1)||b.u-a.u).map(c=>{const [,g,k]=c.id.split('-');return{g,k:+k,n:c.n||1,r:rule(g),p:G2[g]?.p[+k]}}).filter(x=>x.p);
const check=(g,k)=>`<form class="pchk" data-g="${g}" data-k="${k}"><p class="fine">Dos preguntas nuevas sobre este punto.</p>${G2[g].p[k].q.map((q,i)=>`<p lang="en">${esc(q[0]).replace('___',`<input class="mid" name="c${i}" aria-label="Respuesta ${i+1}" autocomplete="off" autocapitalize="off" spellcheck="false">`)}<span class="cr"></span></p>`).join('')}<div class="row"><button class="btn main">Comprobar</button><span class="cm" aria-live="polite"></span></div></form>`;
export function form(f){if(!f.matches('.pchk'))return 0;const {g,k}=f.dataset,p=G2[g].p[k];let ok=0;p.q.forEach((q,i)=>{const e=f.elements['c'+i],r=e.value.trim()!==''&&q[1].some(x=>norm(x)===norm(e.value));ok+=r;e.disabled=true;e.classList.add(r?'okb':'badb');$$('.cr',f)[i].innerHTML=`<b class="${r?'ok':'bad'}">${r?'Correcto.':'Era '+`<span lang="en">${esc(q[1][0])}</span>.`}</b> ${esc(q[2])}`});
 const o=S.cando[key(g,k)];put('cando',key(g,k),{v:ok===p.q.length?2:1,n:o?.n||1,date:iso()});$('.row',f).innerHTML=ok===p.q.length?'<b class="ok">Punto recuperado. Mañana vuelve a hacer el ejercicio completo.</b>':`<b>${ok} de ${p.q.length}.</b> ${btn('Otra vez','gcheck',{v:g+'|'+k})}${link('Revisar la regla completa',`#/gramatica/${g}/${k}`)}`;return 1}
const steps=o=>`<ol class="dec">${o.d.map(([q,r])=>`<li><span>${esc(q)}</span><b>${esc(r)}</b></li>`).join('')}</ol>`;

// ---------- Panel tras corregir
// En las fichas de un solo tiempo: si la forma es de otro tiempo, se envía al contraste; si no, a la tabla de formación.
function panelT(c){const t=TN.byId(c.id.slice(2)),l=c.items.map((it,i)=>[it,c.ans?.[i]??'',i]).filter(([it,v])=>!String(v).trim()||!it.ok(v)),mix=[...new Set(l.map(([it,v])=>{const a=shape(v),b=shape(it.right.split(' / ')[0]);return a&&b&&a!==b?TN.ofShape(a):null}).filter(x=>x&&x!==t))];
 return`<section class="card missbox"><h2>Qué te faltó</h2><ul>${l.map(([it,v,i])=>{const x=told(it,v);return`<li><b>${i+1}.</b> ${v?`<del lang="en">${esc(v)}</del> `:''}<ins lang="en">${esc(it.right.split(' / ')[0])}</ins>${x?` <span>${esc(x)}</span>`:''}</li>`}).join('')}</ul>
 <p>${mix.length?`Usaste otro tiempo: ${mix.map(x=>x.n).join(', ')}. Antes de repetir, mira en qué se diferencian.`:'El tiempo era este. Lo que falló es cómo se forma: vuelve a la tabla y di las tres frases en voz alta antes de repetir.'}</p><div class="row">${mix.length?t.vs.map((g,i)=>link(esc(rule(g).t),'#/gramatica/'+g,i?'btn':'btn main')).join(''):btn('Volver a la tabla','gform',{c:'main'})}</div></section>`}
const sheets=x=>{const s=new Set;for(const [it,v] of x){const a=TN.ofShape(shape(v)),b=TN.ofShape(shape(it.right.split(' / ')[0]));if(b)s.add(b);if(a&&b)s.add(a)}return s.size?`<p class="tlk"><span>Ficha de cada tiempo:</span> ${[...s].slice(0,3).map(t=>`<a href="#/gramatica/tiempos/${t.id}">${t.n}</a>`).join(', ')}</p>`:''};
export function panel(c){if(/^t-/.test(c.id))return panelT(c);const G=new Map(),loose=[];let wrong=0;c.items.forEach((it,i)=>{const v=c.ans?.[i]??'',m=it.max||1;if((String(v).trim()===''?0:Number(it.ok(v)))>=m)return;wrong++;const p=pointOf(c,i);if(!p||!G2[p[0]]?.p[p[1]]){loose.push(i);return}const k=p.join('.');G.set(k,[...(G.get(k)||[]),[it,v,i]])});
 if(!G.size)return'';const l=[...G].sort((a,b)=>b[1].length-a[1].length),ids=[...new Set(l.map(([k])=>k.split('.')[0]))],exam=/^u-/.test(c.id),many=wrong>=(exam?3:2);
 for(const [k,x] of l){const [g,n]=k.split('.'),o=S.cando[key(g,n)];put('cando',key(g,n),{v:1,n:(o?.n||0)+x.length,date:iso()})}
 const one=([k,x],j)=>{const [g,n]=k.split('.'),r=rule(g),o=G2[g],p=o.p[n];return`<article class="miss"><header><h3>${esc(p.t)}</h3><small>${esc(r.t)}. ${x.length===1?'1 fallo':x.length+' fallos'}</small></header>
 <ul>${x.map(([it,v,i])=>{const t=told(it,v);return`<li><b>${i+1}.</b> ${v?`<del lang="en">${esc(v)}</del> `:''}<ins lang="en">${esc(it.right.split(' / ')[0])}</ins>${t?` <span>${esc(t)}</span>`:''}</li>`}).join('')}</ul>
 <p><b>Qué pudo pasar.</b> ${esc(p.m)}</p><p><b>Lo que faltó.</b> ${esc(p.b)}</p><details><summary>Cómo decidirlo la próxima vez</summary>${steps(o)}<p>${esc(o.t)}</p></details>${sheets(x)}<div class="chkbox">${btn('Comprobar este punto','gcheck',{v:g+'|'+n,c:j?'':'main'})}${link('Revisar la regla completa',`#/gramatica/${g}/${n}`)}</div></article>`};
 return`<section class="card missbox"><h2>${many?'Antes de seguir, repasa esto':'Qué te faltó'}</h2><p>${ids.length===1?`${wrong-loose.length===1?'El fallo viene':'Los fallos vienen'} de una sola regla: ${esc(rule(ids[0]).t)}.`:`Tus fallos vienen de ${ids.length} reglas. Empieza por la primera, que es la que más se repite o la que apareció antes.`}${loose.length?` ${loose.length===1?'Otro es':`Otros ${loose.length} son`} de vocabulario o de expresiones fijas: ${loose.length===1?'su tarjeta ya está':'sus tarjetas ya están'} en Repaso.`:''}</p>${l.slice(0,3).map(one).join('')}${l.length>3?`<details class="dmore"><summary>Ver ${l.length-3} más</summary>${l.slice(3).map((x,i)=>one(x,i+1)).join('')}</details>`:''}</section>`}

// ---------- Ficha de la regla
const PART={1:['Use of English 1','#/uoe/1'],2:['Use of English 2','#/uoe/2'],3:['Use of English 3','#/uoe/3'],4:['Use of English 4','#/uoe/4'],W:['Writing','#/escribir'],S:['Speaking','#/hablar']};
export const examChips=id=>`<p class="exch"><span>Sirve en</span>${G2[id].ex.map(k=>`<a href="${PART[k][1]}">${PART[k][0]}</a>`).join('')}</p>`;
export function sheet(t,k){const o=G2[t.id],sec=(h,b,open)=>`<details class="card gsec" ${open?'open':''}><summary>${h}</summary>${b}</details>`,at=k!==undefined;
 return`<section class="card guse"><p class="lead">${esc(o.u)}</p>${examChips(t.id)}<div class="row">${btn('Ir a practicar','gjump',{c:'main'})}</div></section>
 ${TN.contrast(t.id,at)}
 ${sec('Cómo se forma',`<div class="ftab">${o.f.map(([a,b,c])=>`<div><b>${esc(a)}</b><span class="pat">${esc(b)}</span><i lang="en">${esc(c)}</i></div>`).join('')}</div>`,!at)}
 ${sec('Cómo decidir',steps(o)+`<h3>Palabras que dan la pista</h3><div class="sig">${o.s.map(([a,b])=>`<p><span lang="en">${esc(a)}</span><b>${esc(b)}</b></p>`).join('')}</div>`,!at)}
 <section class="card"><h2>Los ${o.p.length} puntos que debes dominar</h2>${o.p.map((p,i)=>{const s=state(t.id,i);return`<details class="gp" id="gp${i}" ${at&&+k===i?'open':''}><summary><span><b>${esc(p.t)}</b><small>${s===1?'Pendiente de repasar':s===2?'Recuperado':''}</small></span></summary><p>${esc(p.b)}</p><p class="mis"><b>Lo que suele confundir.</b> ${esc(p.m)}</p>${(e=>e?`<p><b>Ejemplo.</b> <span lang="en">${esc(e[0].replace('___',e[1][0]).replace(/\s*\([^)]*\)/g,''))}</span></p>`:'')(t.q[o.m.indexOf(i)])}<div class="chkbox">${btn('Comprobar este punto','gcheck',{v:t.id+'|'+i})}</div></details>`}).join('')}</section>
 ${TN.CON[t.id]?'':sec('Si piensas en español',`<p>${esc(o.c)}</p>`,!at)}<section class="card tip"><h2>Truco</h2><p>${esc(o.t)}</p><h3>En el examen</h3><p>${esc(t.x)}</p></section>
 ${sec('Errores típicos',t.e.map(([a,b,c])=>`<div class="err"><p lang="en"><del>${esc(a)}</del></p><p lang="en"><ins>${esc(b)}</ins></p><small>${esc(c)}</small></div>`).join(''))}
 ${sec('Leer más en fuentes oficiales',`<p>Páginas en inglés, con explicación y más ejercicios.</p><ul>${o.src.map(([w,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${w==='b'?'British Council':'Cambridge Dictionary'}: ${esc(u.split('/').pop().replaceAll('-',' '))}</a></li>`).join('')}</ul>`)}`}
export const pendBox=()=>{const l=pending();return l.length?`<section class="card list"><h2>Puntos que fallaste</h2><p>Repasa el punto concreto y compruébalo con dos preguntas nuevas.</p>${l.slice(0,5).map(x=>`<a class="lrow" href="#/gramatica/${x.g}/${x.k}"><span><b>${esc(x.p.t)}</b><small>${esc(x.r.t)}</small></span><em>${x.n===1?'1 fallo':x.n+' fallos'}</em></a>`).join('')}</section>`:''};
export const actions={gcheck(v,b){const [g,k]=v.split('|'),o=b.closest('.chkbox,.pchk');o.outerHTML=`<div class="chkbox">${check(g,+k)}</div>`;$(`.pchk[data-g="${g}"][data-k="${k}"] input:not(:disabled)`)?.focus()},
 gform(){$('.ftab')?.scrollIntoView({behavior:'smooth',block:'center'})},
 gjump(){const f=$('#ex');f?.scrollIntoView({behavior:'smooth',block:'start'});$('input',f)?.focus({preventScroll:true})}};
export function onRender(k){if(k!==undefined)$('#gp'+k)?.scrollIntoView({block:'center'})}

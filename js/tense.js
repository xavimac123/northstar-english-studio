// Líneas de tiempo, fichas de los 12 tiempos y explicación ampliada de los contrastes.
import {TENSE,GRID,CON} from './content-tense.js';
import {S} from './store.js';
import {esc,btn,link} from './ui.js';
export {TENSE,CON};
export const byId=id=>TENSE.find(t=>t.id===id);
const W=360,AX=70,CL=['tref','t1','t2'];
const lab=(x,y,s,c)=>{const w=s.length*6.9/2+4,k=Math.max(w,Math.min(W-w,x));return`<text x="${k.toFixed(1)}" y="${y}" class="${c}">${esc(s)}</text>`};
// Dibuja una línea. mini: sin textos, para la tabla general.
export function line(o,mini){const z=mini?.5:1,W=360*z,X=v=>z*16+v*3.28*z,wave=(a,b)=>{let d=`M${a} ${AX}`,s=1;const n=Math.max(2,Math.round((b-a)/14)),h=(b-a)/n;for(let i=0;i<n;i++,s=-s)d+=`q${(h/2).toFixed(1)} ${-13*s} ${h.toFixed(1)} 0`;return d};const N=X(o.n);let g='',t='';
 for(const [k,...a] of o.m){if(k==='p'){const c=CL[a[2]];g+=`<circle cx="${X(a[0])}" cy="${AX}" r="8" class="${c}"/>`;t+=lab(X(a[0]),a[2]===1?46:104,a[1],c)}
  if(k==='t')t+=lab(X(a[0]),104,a[1],'tref'),g+=`<path d="M${X(a[0])} ${AX-9}v22" class="tick"/>`;
  if(k==='b'){const c=CL[a[3]];g+=`<path d="M${X(a[0])} ${AX}H${X(a[1])}" class="${c} seg3"/>`;t+=lab((X(a[0])+X(a[1]))/2,a[3]===1?46:104,a[2],c)}
  if(k==='w'){const c=CL[a[3]];g+=`<path d="${wave(X(a[0]),X(a[1]))}" class="${c} wav"/>`;t+=lab((X(a[0])+X(a[1]))/2,a[3]===1?46:104,a[2],c)}
  if(k==='r'){const c=CL[a[4]],n=a[2];for(let i=0;i<n;i++)g+=`<circle cx="${X(a[0]+(a[1]-a[0])*i/(n-1)).toFixed(1)}" cy="${AX}" r="6" class="${c}"/>`;t+=lab((X(a[0])+X(a[1]))/2,46,a[3],c)}
  if(k==='l'){const x=X(a[0])+9,y=X(a[1])-3;g+=`<path d="M${x} ${AX-6}Q${(x+y)/2} ${AX-26} ${y} ${AX-7}m-8 -4l8 4l-3 -8" class="lnk"/>`}}
 return`<svg class="tl ${mini?'mini':''}" viewBox="0 ${mini?44:0} ${W} ${mini?44:122}" aria-hidden="true"><path d="M8 ${AX}H${W-10}m-7 -5l7 5l-7 5" class="ax"/><path d="M${N} ${mini?50:18}V${mini?86:84}" class="now"/>${g}${mini?'':`<text x="${Math.max(26,Math.min(W-26,N))}" y="13" class="nowt">AHORA</text>${t}<text x="8" y="119" class="end">pasado</text><text x="${W-8}" y="119" class="end r">futuro</text>`}</svg>`}
const say=s=>btn('Oír','ssay',{v:(S.settings.acc==='uk'?'uk':'us')+'|'+s,i:'sound',c:'mini'});
const legend=`<details class="tleg"><summary>Cómo leer las líneas</summary><ul><li><b>Punto:</b> un hecho que empieza y acaba.</li><li><b>Varios puntos:</b> algo que se repite.</li><li><b>Barra:</b> una situación que dura.</li><li><b>Onda:</b> una acción en marcha.</li><li><b>Flecha de trazos:</b> el hecho se conecta con otro momento.</li></ul></details>`;
// Ficha de un tiempo
export const sheetT=t=>`<section class="card"><p class="lead">${esc(t.one)}</p><p class="tes">En español, sobre todo <b>«${esc(t.es)}»</b>.</p><div class="row">${btn('Ir a practicar','gjump',{c:'main'})}</div></section>
 <section class="card"><h2>Cómo se forma</h2><div class="ftab">${['Afirmativa','Negativa','Pregunta'].map((n,i)=>`<div><b>${n}</b><span class="pat">${esc(t.f[i][0])}</span><i lang="en">${esc(t.f[i][1])}</i></div>`).join('')}</div></section>
 <section class="card"><h2>Cuándo se usa</h2>${t.u.map(([h,en,es,x,l])=>`<article class="use"><h3>${esc(h)}</h3><p class="uex"><b lang="en">${esc(en)}</b> ${say(en)}<small>${esc(es)}</small></p>${line(l)}<p>${esc(x)}</p></article>`).join('')}${legend}</section>
 <section class="card"><h2>Palabras que dan la pista</h2><p lang="en" class="clue">${esc(t.s)}</p><h2>Cómo suena</h2><p>${esc(t.say)}</p></section>
 <section class="card"><h2>Si piensas en español</h2><p>${esc(t.c)}</p>${t.e.map(([a,b,c])=>`<div class="err"><p lang="en"><del>${esc(a)}</del></p><p lang="en"><ins>${esc(b)}</ins></p><small>${esc(c)}</small></div>`).join('')}</section>
 <section class="card tip"><h2>En una conversación</h2><p lang="en" class="tk2"><b>A</b> ${esc(t.t[0])}</p><p lang="en" class="tk2"><b>B</b> ${esc(t.t[1])}</p><p>${esc(t.t[2])}</p></section>`;
export const grid=pc=>`<section class="card tgrid"><div class="tgh" aria-hidden="true"><span>Pasado</span><span>Presente</span><span>Futuro</span></div>${GRID.map(([n,d,ids])=>`<div class="tgr"><h2>${n}</h2><p>${d}</p><div>${ids.map(id=>{const t=byId(id),p=pc('t-'+id);return`<a href="#/gramatica/tiempos/${id}"><b lang="en">${t.n}</b>${line(t.u[0][4],1)}<small>${esc(t.es)}${p===null?'':`, ${p} %`}</small></a>`}).join('')}</div></div>`).join('')}${legend}</section>`;
// Explicación ampliada en las páginas que comparan tiempos
export function contrast(id,at){const c=CON[id];if(!c)return'';const sec=(h,b,o)=>`<details class="card gsec" ${o&&!at?'open':''}><summary>${h}</summary>${b}</details>`,one=([en,es,l])=>`<div class="pr"><p class="uex"><b lang="en">${esc(en)}</b> ${say(en)}<small>${esc(es)}</small></p>${line(l)}</div>`;
 return`<section class="card"><h2>Antes, cada tiempo por separado</h2><p>Si dudas en cómo se forma alguno, empieza por su ficha.</p><div class="chips">${c.te.map(i=>link(byId(i).n,'#/gramatica/tiempos/'+i)).join('')}</div></section>
 ${sec('Por qué se confunden',c.w.map(x=>`<p>${esc(x)}</p>`).join(''),1)}
 ${sec('Frente a frente',c.p.map(([a,b,d])=>`<article class="tcmp"><div class="prs">${one(a)}${one(b)}</div><p class="dif"><b>Qué cambia.</b> ${esc(d)}</p></article>`).join('')+legend,1)}
 ${sec('Lo que piensas en español',`<div class="esen">${c.e.map(([a,b,d])=>`<div><span>${esc(a)}</span><b lang="en">${esc(b)}</b><small>${esc(d)}</small></div>`).join('')}</div>`,1)}
 ${sec('En una conversación',`<ul class="ktips">${c.k.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h3>Léelo en voz alta y mira por qué va cada tiempo</h3>${c.d.map(([w,x,n])=>`<div class="dl"><b>${w}</b><p><span lang="en">${esc(x)}</span>${n?`<small>${esc(n)}</small>`:''}</p>${say(x)}</div>`).join('')}`,1)}`}
// De la forma escrita a su ficha
const F={'present perfect':'present-perfect','present perfect continuous':'present-perfect-continuous','past perfect':'past-perfect','past perfect continuous':'past-perfect-continuous','present continuous':'present-continuous','past continuous':'past-continuous','past simple':'past-simple','presente con -s':'present-simple','future perfect':'future-perfect','future perfect continuous':'future-perfect-continuous','future continuous':'future-continuous','futuro con will':'future-simple'};
export const ofShape=s=>byId(F[s]);

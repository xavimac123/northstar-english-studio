// Líneas de tiempo, fichas de los 12 tiempos y explicación ampliada de los contrastes.
import {TENSE,GRID,CON} from './content-tense.js';
import {S} from './store.js';
import {esc,btn,link} from './ui.js';
export {TENSE,CON};
export const byId=id=>TENSE.find(t=>t.id===id);
// Se dibuja con elementos HTML: el texto conserva su tamaño en celular y PC. Posiciones en porcentaje.
const P=v=>(3+v*.94).toFixed(2),K=['ref','a','b'];
// Etiqueta centrada en su punto y siempre dentro del recuadro.
const wide=(s,pad)=>Math.ceil(s.length*7.3/2+pad),tag=(v,s,c,pad=12)=>{const w=wide(s,pad);return`<span class="tg ${c}" style="left:clamp(${w}px,${P(v)}%,calc(100% - ${w}px))">${esc(s)}</span>`};
const stem=(v,c)=>`<i class="st ${c}" style="left:${P(v)}%"></i>`,span=(a,b)=>`left:${P(a)}%;width:${((b-a)*.94).toFixed(2)}%`;
const ARC='<svg viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0 20C18 -5 82 -5 100 18"/></svg><b></b>';
// mini: sin textos, para la tabla general.
export function line(o,mini){let g='',t='';const put=(v,s,c)=>{if(!mini&&s)t+=stem(v,c)+tag(v,s,c)};
 for(const [k,...a] of o.m){
  if(k==='p'){g+=`<i class="dot ${K[a[2]]}" style="left:${P(a[0])}%"></i>`;put(a[0],a[1],K[a[2]])}
  if(k==='t'&&!mini){g+=`<i class="tk" style="left:${P(a[0])}%"></i>`;t+=tag(a[0],a[1],'ref',4)}
  if(k==='b'||k==='w'){g+=`<i class="${k==='b'?'bar':'run'} ${K[a[3]]}" style="${span(a[0],a[1])}"></i>`;put((a[0]+a[1])/2,a[2],K[a[3]])}
  if(k==='r'){for(let i=0;i<a[2];i++)g+=`<i class="dot sm ${K[a[4]]}" style="left:${P(a[0]+(a[1]-a[0])*i/(a[2]-1))}%"></i>`;if(!mini)g+=`<i class="brk ${K[a[4]]}" style="${span(a[0],a[1])}"></i>`;put((a[0]+a[1])/2,a[3],K[a[4]]+' up')}
  if(k==='l')g+=`<i class="arc" style="${span(a[0],a[1])}">${ARC}</i>`+(mini&&a[1]!==o.n&&!o.m.some(z=>z[0]==='p'&&z[1]===a[1])?`<i class="tk" style="left:${P(a[1])}%"></i>`:'')}
 return`<div class="tl ${mini?'mini':''}" aria-hidden="true"><i class="past" style="width:${P(o.n)}%"></i><i class="ax"></i><i class="now" style="left:${P(o.n)}%"></i>${g}${mini?'':`${t}<span class="nw" style="left:clamp(30px,${P(o.n)}%,calc(100% - 30px))">AHORA</span><span class="zn">pasado</span><span class="zn r">futuro</span>`}</div>`}
const say=s=>btn('Oír','ssay',{v:(S.settings.acc==='uk'?'uk':'us')+'|'+s,i:'sound',c:'mini'});
const LG=[['<i class="dot a"></i>','Punto:','un hecho que empieza y acaba.'],['<i class="dot sm a"></i><i class="dot sm a"></i><i class="dot sm a"></i>','Varios puntos:','algo que se repite.'],['<i class="bar a"></i>','Barra:','una situación que dura.'],['<i class="run a"></i>','Flechas:','una acción en marcha.'],['<i class="dot b"></i>','Círculo abierto:','el otro hecho de la frase.'],[`<i class="arc">${ARC}</i>`,'Arco:','el hecho se conecta con otro momento.']];
const legend=`<details class="tleg"><summary>Cómo leer las líneas</summary><ul>${LG.map(([i,h,x])=>`<li><span class="lgi" aria-hidden="true">${i}</span><span><b>${h}</b> ${x}</span></li>`).join('')}</ul></details>`;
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

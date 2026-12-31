// Precisión: corregir errores típicos y taller de párrafos. Los datos están en content-fix.js.
import {S,all} from './store.js';
import {esc,norm,link} from './ui.js';
import {FIX,PAR,LONGMAN} from './content-fix.js';
import * as A from './adult.js';
import {drill} from './results.js';
import {brief} from './help.js';
const best=id=>{const l=all('attempts').filter(a=>a.ex===id);return l.length?Math.round(Math.max(...l.map(a=>a.score/a.max))*100):null};
export const progress=()=>[...FIX.map(s=>best('fx-'+s.id)),best('fx-parrafo')];
const DESC='Aquí se trabaja lo que se puntúa en Language y en Use of English: escribir la forma exacta.';
export function vFix(id){const s=FIX.find(x=>x.id===id);if(s)return page(s);if(id==='parrafo')return par();
 return A.head('Precisión','Encuentra el error y corrígelo. '+DESC,'#/practicar')+`<div class="card list" style="--k:var(--g)">${FIX.map(s=>A.row('#/afinar/'+s.id,s.t,s.s,best('fx-'+s.id))).join('')}</div><div class="card list" style="--k:var(--w)">${A.row('#/afinar/parrafo','Taller de párrafos','Abrir, desarrollar, enlazar y cerrar una idea en Writing',best('fx-parrafo'))}</div><p class="fine">Las frases son propias. Cada regla indica la entrada y la página donde comprobarla en ${LONGMAN}. <a href="#/metodo">Ver las fuentes</a></p>`}
function page(s){A.start();const i=FIX.indexOf(s),n=FIX[i+1];
 A.setCur({id:'fx-'+s.id,k:'',kind:'rule',title:'Precisión: '+s.t,next:n?'#/afinar/'+n.id:'#/afinar/parrafo',items:s.q.map(q=>{const seg=/\[(.+?)\]/.exec(q[0])[1],good=q[1][0]==='OK',f=x=>norm(x);
  return{ok:a=>q[1].some(x=>f(x)===f(a)),right:q[1].join(' / '),note:`${q[2]} Longman, «${q[4]}», p. ${q[5]}.`,tag:'Precisión',front:good?q[0].replace(/\[(.+?)\]/,'___'):`${q[0].replace(/\[(.+?)\]/,'___')} (no: ${seg})`,back:good?seg:q[1][0],
   bad:v=>!v.trim()?['blank','']:good?[q[3],'La frase ya estaba bien. Cambiar lo correcto también resta en Writing.']:f(v)==='ok'||f(v)===f(seg)?[q[3],`La diste por buena, y «${seg}» es un error.`]:[q[3],drill(q[1].join(' / '),'')(v)[1]],
   hint:v=>good?'Piensa si de verdad hay un error.':f(v)==='ok'||f(v)===f(seg)?'Aquí sí hay un error. '+tip(q):tip(q)}})});
 return A.head(s.t,s.s,'#/afinar')+brief('fix')+`<form id="ex" style="--k:var(--g)"><section class="card"><p>Escribe la forma correcta de lo que está marcado. Alguna frase puede estar bien: en ese caso, escribe OK.</p>${s.q.map((q,i)=>{const [,a,m,b]=/^(.*?)\[(.+?)\](.*)$/.exec(q[0]);return`<fieldset class="q tight" id="q${i}"><p lang="en">${i+1}. ${esc(a)}<mark>${esc(m)}</mark>${esc(b)}</p><input class="long" name="q${i}" aria-label="Respuesta ${i+1}" autocomplete="off" autocapitalize="off" spellcheck="false">${A.why(i)}</fieldset>`}).join('')}</section>${A.tail()}`}
const tip=q=>{const w=q[1][0].split(' ');return w.length>1?`Una respuesta válida tiene ${w.length} palabras y empieza por «${w[0]}».`:`Una respuesta válida empieza por «${w[0][0]}» y tiene ${w[0].length} letras.`};
function par(){A.start();A.setCur({id:'fx-parrafo',k:'',kind:'rule',title:'Taller de párrafos',next:'#/escribir',items:PAR.map(q=>({ok:a=>+a===q[3],right:q[2][q[3]],note:`${q[4]} ${q[5]}.`,tag:'Taller de párrafos',nocard:1,front:[q[0],q[1]].filter(Boolean).join(' ')}))});
 return A.head('Taller de párrafos','Ocho decisiones que tomas en cada texto. Es lo que se puntúa en Organisation.','#/afinar')+brief('par')+`<form id="ex" style="--k:var(--w)">${PAR.map((q,i)=>`<fieldset class="q card" id="q${i}"><legend>${i+1}. ${esc(q[0])}</legend>${q[1]?`<p lang="en">${esc(q[1])}</p>`:''}${A.opts(i,q[2])}${A.why(i)}</fieldset>`).join('')}${A.tail()}`}

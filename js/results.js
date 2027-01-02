// Control de resultados: qué falló, por qué no era correcto, si se repite y si ya se superó. También las etapas de dificultad.
import {S,all,iso,addDays} from './store.js';
import {esc,fmt,bar,seg,link,norm,$} from './ui.js';
import {WRONG,TIPS,LEVEL} from './content-why.js';
import {PART} from './content-help.js';
import {cat,kindOf} from './help.js';
import {mock} from './learn.js';
import * as A from './adult.js';

// ---------- Etapas
export const partOf=ex=>{let m;return(m=/^u-.+-(\d)$/.exec(ex))||(m=/^r([567])/.exec(ex))?'g'+m[1]:(m=/^l([1-4])b?$/.exec(ex))?'l'+m[1]:''};
const byU=l=>l.sort((a,b)=>(a.u||0)-(b.u||0)),pc=l=>{const m=l.reduce((t,a)=>t+a.max,0);return m?Math.round(l.reduce((t,a)=>t+a.score,0)/m*100):null};
export function stage(k){if(k[0]==='w'){const l=byU(all('writings').filter(w=>w.done&&w.m?.length&&(/^e/.test(w.task)?1:2)===+k[1])).slice(-3),p=l.length?Math.round(l.reduce((t,w)=>t+w.m.reduce((a,b)=>a+b,0)*5,0)/l.length):null;return{n:p===null||p<60?1:p<80?2:3,p,c:l.length}}
 if(k[0]==='s'){const l=byU(all('talks').filter(t=>t.part===+k[1]&&t.avg!=null)).slice(-3),p=l.length?Math.round(l.reduce((t,x)=>t+x.avg*20,0)/l.length):null;return{n:p===null||p<60?1:p<80?2:3,p,c:l.length}}
 const l=byU(all('attempts').filter(a=>partOf(a.ex)===k)).slice(-3),p=pc(l);return{n:p===null||p<60?1:p<80||l.length<2?2:3,p,c:l.length}}
const SN=['','base','desarrollo','nivel de examen'];
export function stageBody(k){if(!TIPS[k])return'';const s=stage(k),t=TIPS[k][s.n-1],own=/^[ws]/.test(k)?'puntuaciones':'intentos';
 return `<h3>Etapa ${s.n} de 3: ${SN[s.n]}</h3><ul>${t.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p>${s.p===null?`Todavía no hay ${own} de esta parte.`:`La media de tus últimos ${own} es ${s.p} %.`} ${s.n===1?'Cuando llegues a 60 %, los consejos cambian.':s.n===2?'Con 80 % en al menos dos, pasas a trabajar con el tiempo del examen.':'Mantén 80 % en modo «Como en el examen».'}</p><details class="dmore"><summary>Consejos de las otras etapas</summary>${[1,2,3].filter(i=>i!==s.n).map(i=>`<h3>Etapa ${i}: ${SN[i]}</h3><ul>${TIPS[k][i-1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`).join('')}</details>`}
const LV=['','Más accesible','Intermedio','Más exigente'];
export const level=ex=>LV[LEVEL[ex]]||'';
// De menor a mayor dificultad, con el siguiente recomendado según la etapa.
export function advise(k,list){const s=stage(k).n,done=id=>all('attempts').some(a=>a.ex===id),f=[0,1,2,3].flatMap(d=>list.filter(x=>Math.abs((LEVEL[x.ex]||2)-s)===d));return(f.find(x=>!done(x.ex))||null)?.ex}

// ---------- Tipos de error
export const TYPE={blank:['Sin responder','En el examen no se resta por fallar. Contesta siempre, aunque dudes.','#/tecnica'],
 col:['Combinación de palabras','Las opciones significan casi lo mismo: decide la que se combina. Guarda la expresión entera, no la palabra.','#/vocabulario'],
 gram:['Palabra gramatical','Antes de escribir, di qué falta: artículo, auxiliar, preposición, relativo o conector.','#/gramatica'],
 form:['Formación de palabras','Decide la categoría, el sentido negativo y el plural antes de escribir.','#/uoe/3'],
 spell:['Ortografía','Sabías la respuesta y la perdiste al escribirla. Revisa letra por letra.','#/repaso/sesion/err'],
 key:['Reglas de la palabra clave','La clave va sin cambios y el máximo son cinco palabras. Las contracciones valen dos.','#/uoe/4'],
 half:['Media respuesta','Tienes la mitad de la estructura. Aprende el patrón completo.','#/uoe/4'],
 struct:['Estructura','Estudia qué construcción exige cada palabra clave.','#/gramatica'],
 detail:['Detalle o intención del texto','Señala la frase que prueba tu respuesta antes de marcarla.','#/lectura/5/r5a'],
 link:['Conexión entre frases','Busca a qué se refieren this, they, it y los conectores.','#/lectura/6/r6a'],
 find:['Localizar información','Busca la idea dicha de otra manera y comprueba la condición completa.','#/lectura/7/r7a'],
 ear:['Comprensión auditiva','Escucha otra vez leyendo la transcripción y repite la frase que decide.','#/escucha/1/1'],
 order:['Orden de las palabras','En inglés el orden es fijo: sujeto, verbo, complemento. Di la frase en voz alta en ese orden.','#/gramatica/questions'],
 rule:['Regla de gramática','Vuelve a la explicación y escribe dos frases tuyas.','#/gramatica'],verb:['Forma del verbo irregular','Practica la familia completa del verbo, no la forma suelta.','#/irregulares'],voc:['Vocabulario y phrasal verbs','Apréndelo dentro de una frase y añádelo a tu repaso.','#/phrasal']};
function lev(a,b){let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]}
const near=(v,l)=>l.map(x=>[lev(norm(v),norm(x)),x]).sort((a,b)=>a[0]-b[0])[0],spell=(v,r)=>['spell',`Es la palabra correcta mal escrita: «${v.trim()}» en lugar de «${r}».`],BL=['blank','No contestaste. En el examen no se resta: escribe siempre algo.'];
// Listening, parte 2: Cambridge no descuenta una falta de ortografía si la palabra se reconoce. Solo palabras largas y una letra de diferencia.
export const clear=(v,r)=>r.length>5&&!/\d/.test(r)&&v.split(' ').length===r.split(' ').length&&v.replace(/s$/,'')!==r.replace(/s$/,'')&&lev(v,r)===1;
const words=s=>norm(s).split(' ').filter(Boolean);
// Cada función devuelve [tipo de error, por qué no era correcto].
export const choice=(key,i,opts,type)=>v=>{if(v==='')return BL;const o=opts[+v],w=WRONG[key]?.[i]?.[o];return[type,w||`«${o}» no encaja en esta frase.`]};
export const open=(q)=>v=>{if(!v.trim())return BL;const w=words(v);if(w.length>1)return['gram','Escribiste más de una palabra, y en cada hueco cabe solo una. Las contracciones cuentan como dos, salvo can’t, que vale como cannot.'];const [d,r]=near(v,q[0]);if(d===1&&r.length>4||d===2&&r.length>6)return spell(v,r);const a=cat(norm(v)),b=cat(q[0][0]);
 return['gram',a&&b&&a!==b?`«${v.trim()}» es ${a}, y aquí hace falta ${b}.`:`«${v.trim()}» no completa la estructura.${b?` Hace falta ${b}.`:''}`]};
const PRE=['un','in','im','dis','ir','il','mis','under','over'];
export const family=(q)=>v=>{if(!v.trim())return BL;const n=norm(v),b=norm(q[0]),[d,r]=near(v,q[1]),x=norm(r);if(n===b)return['form','Dejaste la palabra base sin cambiar. En esta parte siempre hay que transformarla.'];
 if(x===n+'s'||x===n+'es')return['form','Falta el plural: mira si hay un número, many o un verbo en plural.'];if(n===x+'s')return['form','Sobra la -s: la frase pide singular.'];
 const p=PRE.find(p=>x===p+n);if(p)return['form',`Falta el prefijo ${p}-: el sentido de la frase es el contrario.`];const p2=PRE.find(p=>n===p+x);if(p2)return['form',`Sobra el prefijo ${p2}-: la frase no pide un sentido negativo.`];
 if(d<=2&&n.slice(-2)===x.slice(-2)&&x.length>5)return spell(v,r);
 const c=n.replace(/^(un|in|im|dis|ir|il|mis|under|over)/,''),k=b.slice(0,3);return c.startsWith(k)||n.startsWith(k)?['form',`«${v.trim()}» es de la misma familia, pero aquí hace falta ${kindOf(r)}.`]:['form',`«${v.trim()}» no sale de ${q[0]}. Hay que partir de la palabra dada.`]};
export const transform=(q)=>v=>{if(!v.trim())return BL;const n=' '+norm(v)+' ',w=words(v),k=norm(q[1]),h=(q[4]||[]).map(s=>n.includes(' '+norm(s)+' '));
 if(!n.includes(' '+k+' '))return['key',`Falta la palabra clave ${q[1]}, tal como está y sin cambiarla.`];if(w.length>5)return['key',`Escribiste ${w.length} palabras y el máximo es cinco.`];if(w.length<2)return['key','Hacen falta de dos a cinco palabras.'];
 if(h.some(Boolean)&&q[4].length>1)return['half',`«${q[4][h.indexOf(true)]}» está bien. Falta «${q[4][h.indexOf(false)]??''}», la otra mitad.`];const [d,r]=near(v,q[3]);if(d<=2)return spell(v,r);
 return['struct',`Usas la clave, pero no con la construcción que exige. Compárala con «${r}».`]};
export const heard=(q)=>v=>{if(!v.trim())return BL;const [d,r]=near(v,q[1]);if(d<=2&&r.length>4)return spell(v,r);if((' '+norm(v)+' ').includes(' '+norm(r)+' '))return['ear','Escribiste palabras de más. Copia solo lo que falta.'];return['ear',`En la grabación no se dice «${v.trim()}» en ese punto. Búscalo en la transcripción.`]};
export const gapped=(s,i)=>v=>{if(v==='')return BL;const j=s.a.indexOf(+v),o=s.o[+v].split(' ').slice(0,5).join(' ');return['link',j<0?`«${o}…» es la frase que sobra: no va en ningún hueco.`:`«${o}…» va en el hueco ${j+1}. Allí conecta con lo que hay antes y después; aquí no.`]};
export const person=(s,i)=>v=>{if(v==='')return BL;const l=s.q.map((q,k)=>q[1]===+v?k+1:0).filter(Boolean),n=s.people[+v][1];return['find',`${esc0(n)} no cumple esta condición.${l.length?` Sí responde a ${l.length===1?'la pregunta '+l[0]:'las preguntas '+l.join(', ')}.`:''}`]};
const esc0=x=>String(x);
export const speaker=(d,i)=>v=>{if(v==='')return BL;const j=d.a.indexOf(+v);return['ear',j<0?'Esa idea no la dice ningún hablante: es una de las opciones que sobran.':`Esa idea es del hablante ${j+1}.`]};
export const drill=(right,ex,opts)=>v=>{const t=/^irr/.test(ex)?'verb':/^([pv]|sy)-/.test(ex)?'voc':'rule';if(v==='')return BL;if(opts)return[t,`«${opts(v)}» tiene otro significado o no completa la frase.`];const l=String(right).split(' / '),[,r]=near(v,l),a=words(v),b=words(r),x=a.filter(w=>!b.includes(w)),y=b.filter(w=>!a.includes(w));
 if(!x.length&&!y.length)return['order','Están las palabras, pero en otro orden.'];
 return[t,x.length&&y.length?`Pusiste «${x.join(' ')}», y la regla pide «${y.join(' ')}».`:y.length?`Falta «${y.join(' ')}».`:x.length?`Sobra «${x.join(' ')}».`:'']};
// Registro compacto de los fallos dentro de cada intento: [pregunta, respuesta, tipo] y, si el ejercicio cambia cada vez, también el enunciado y la solución.
export const log=(c,i,v)=>{const it=c.items[i],t=v===''?'blank':it.bad?it.bad(v)[0]:'rule',o=[i,String(v).slice(0,80),t];if(!partOf(c.id))o.push(String(it.front||'').slice(0,160),String(it.right).slice(0,80),String(it.note||'').slice(0,200));return o};

// Diagnóstico que acompaña a la tarjeta de repaso. a es la respuesta tal como la recibe el ejercicio.
export const dx=(it,a)=>{const [t,y]=it.bad?it.bad(a):['rule',''];return{t,y:t==='blank'?'La dejaste sin responder.':y,v:String(a===''?'':it.txt?it.txt(a):a).slice(0,120)}};

// ---------- Página
let fl='p',cache=new Map();
const items=ex=>{if(!cache.has(ex))cache.set(ex,A.itemsFor(ex));return cache.get(ex)};
export function collect(){const at=byU(all('attempts').filter(a=>!/^(mock|s-|say-)/.test(a.ex))),M=new Map(),last={};for(const a of at){last[a.ex]=a;for(const w of a.w||[]){const [i,v,t,q,r,n]=w,key=q?a.ex.replace(/-g?\d+$/,'')+q:a.ex+'#'+i,o=M.get(key)||{key,ex:a.ex,i,q,r,n,c:0,log:[]};o.c++;o.v=v;o.t=t;o.date=a.date;o.u=a.u;o.log.push([a.date,v]);M.set(key,o)}}
 for(const o of M.values()){const L=last[o.ex];if(o.q){const later=at.filter(a=>a.u>o.u&&a.ex===o.ex&&!/^(mix|irr)/.test(a.ex));o.ok=later.length>0||Object.values(S.custom).some(c=>!c.del&&c.deck==='err'&&c.front===o.q&&(S.cards[c.id]?.box||0)>=3)}else o.ok=L.u>o.u&&(L.score===L.max||!!L.w)&&!(L.w||[]).some(w=>w[0]===o.i)}
 return{at,l:[...M.values()].sort((a,b)=>b.u-a.u)}}
const NAME=k=>({g1:'Use of English 1',g2:'Use of English 2',g3:'Use of English 3',g4:'Use of English 4',g5:'Reading 5',g6:'Reading 6',g7:'Reading 7',l1:'Listening 1',l2:'Listening 2',l3:'Listening 3',l4:'Listening 4'}[k]);
const href=ex=>{let m;return(m=/^u-(.+)-(\d)$/.exec(ex))?`#/uoe/${m[2]}/${m[1]}`:(m=/^r(\d)/.exec(ex))?`#/lectura/${m[1]}/${ex}`:(m=/^l(\d)(b?)$/.exec(ex))?`#/escucha/${m[1]}/${m[2]?2:1}`:(m=/^t-(.+)/.exec(ex))?'#/gramatica/tiempos/'+m[1]:(m=/^g-(.+)/.exec(ex))?'#/gramatica/'+m[1]:(m=/^p-(.+)/.exec(ex))?'#/phrasal/'+m[1]:(m=/^v-(.+)/.exec(ex))?'#/vocabulario/'+m[1]:/^fx-/.test(ex)?'#/afinar/'+ex.slice(3):/^law-/.test(ex)?'#/juridico/'+ex.slice(4):/^sy-/.test(ex)?'#/sinonimos/'+ex.slice(3):/^ei-/.test(ex)?'#/expresiones/'+ex.slice(3):/^le-/.test(ex)?'#/lecturas/'+ex.slice(3):/^ew-/.test(ex)?'#/escritura/'+ex.slice(3):/^et-/.test(ex)?'#/aprender/prueba/'+ex.slice(3):/^bi-(claves|expresiones)$/.test(ex)?'#/biblia/'+ex.slice(3):/^bi-/.test(ex)?'#/biblia/vocabulario/'+ex.slice(3):/^rd-b-/.test(ex)?'#/leer/'+ex.slice(3).replace(/-(\d+)-(\d+)$/,'/$1/$2'):/^rd-/.test(ex)?'#/leer/'+ex.slice(3).split('-').join('/'):/^irr/.test(ex)?'#/irregulares/practica':'#/gramatica/mezcla'};
const kind=ex=>NAME(partOf(ex))||(/^fx-/.test(ex)?'Precisión':/^law-/.test(ex)?'Inglés jurídico':/^sy-/.test(ex)?'Sinónimos':/^ei-/.test(ex)?'Expresiones':/^le-/.test(ex)?'Lecturas guiadas':/^ew-/.test(ex)?'Escritura guiada':/^(bi-|rd-b-)/.test(ex)?'Biblia y teología':/^rd-/.test(ex)?'Lectura de novelas':/^irr/.test(ex)?'Verbos irregulares':/^p-/.test(ex)?'Phrasal verbs':/^v-/.test(ex)?'Vocabulario':'Gramática');
const TABS=[['p','Pendientes'],['r','Repetidos'],['s','Superados']],sel=l=>l.filter(o=>fl==='s'?o.ok:fl==='r'?o.c>1&&!o.ok:!o.ok);
function list(l){const x=sel(l);if(!x.length)return`<p>${{p:'No te queda ningún error pendiente.',r:'No has repetido ningún error.',s:'Aquí aparecerán los errores que aciertes al repetir el ejercicio.'}[fl]}</p>`;
 const one=o=>{let q=o.q,r=o.r,n=o.n,a=o.v,why='';if(!q){const s=items(o.ex),it=s?.items[o.i];if(!it)return'';q=it.ask||it.front||'Pregunta '+(o.i+1);r=it.txt?it.txt(it.key):it.right;n=it.note;if(it.txt&&o.v!=='')a=it.txt(o.v);why=it.bad(o.v)[1]}else if(o.v)why=drill(o.r,o.ex,/^p-/.test(o.ex)?x=>o.v:0)(o.v)[1];
  return`<details class="er"><summary><span><b lang="en">${esc(q)}</b><small>${kind(o.ex)}, pregunta ${o.i+1}. ${fmt(o.date)}.${o.c>1?` Fallada ${o.c} veces.`:''}</small></span></summary><dl><dt>Tu respuesta</dt><dd>${a===''?'Sin responder':`<del lang="en">${esc(a)}</del>`}</dd><dt>Correcta</dt><dd><b lang="en">${esc(r)}</b></dd>${why?`<dt>Por qué no</dt><dd>${esc(why)}</dd>`:''}${n?`<dt>Por qué sí</dt><dd>${esc(n)}</dd>`:''}</dl>${link('Repetir el ejercicio',href(o.ex))}</details>`};
 const G=new Map();for(const o of x)G.set(o.t,[...(G.get(o.t)||[]),o]);return[...G].sort((a,b)=>b[1].length-a[1].length).map(([t,l])=>`<details class="etop"><summary><span><b>${TYPE[t]?.[0]||'Error'}</b><small>${l.length} ${l.length===1?'error':'errores'}</small></span></summary>${TYPE[t]?`<p>${TYPE[t][1]}</p>`:''}${l.slice(0,15).map(one).join('')}${l.length>15?`<p class="fine">Se muestran los 15 más recientes de ${l.length}.</p>`:''}</details>`).join('')}
export function vErrors(){cache=new Map();const {at,l}=collect(),t=iso(),A30=at.filter(a=>a.date>addDays(t,-30)),B30=at.filter(a=>a.date<=addDays(t,-30)&&a.date>addDays(t,-60)),p=pc(A30),q=pc(B30),pend=l.filter(o=>!o.ok),types=Object.entries(l.filter(o=>o.date>addDays(t,-45)).reduce((m,o)=>(m[o.t]=(m[o.t]||0)+o.log.filter(x=>x[0]>addDays(t,-45)).length,m),{})).sort((a,b)=>b[1]-a[1]),tot=types.reduce((s,x)=>s+x[1],0);
 const h=A.head('Control de errores','Qué fallas, por qué no era correcto y qué has superado ya. Cuenta siempre el primer intento, sin pistas.','#/progreso');
 if(!at.length)return h+`<section class="card"><h2>Aún no hay resultados</h2><p>Haz un ejercicio y aquí aparecerá cada fallo con su explicación.</p>${link('Ir a practicar','#/practicar','btn main')}</section>`;
 const old=at.some(a=>a.score<a.max&&!a.w);
 return h+`<section class="card nums"><div><strong>${p??'–'}${p===null?'':' %'}</strong><span>Aciertos en 30 días${p!==null&&q!==null?`, ${p===q?'igual que':p>q?`${p-q} puntos más que`:`${q-p} puntos menos que`} el mes anterior`:''}</span></div><div><strong>${pend.length}</strong><span>${pend.length===1?'error pendiente':'errores pendientes'}</span></div><div><strong>${pend.filter(o=>o.c>1).length}</strong><span>repetidos sin superar</span></div><div><strong>${l.length-pend.length}</strong><span>superados</span></div></section>
 <div class="two"><section class="card"><h2>Por qué fallas</h2>${tot?`<p>Últimos 45 días, ${tot} ${tot===1?'fallo':'fallos'}.</p>${types.slice(0,6).map(([k,n],i)=>`<div class="ty2"><div class="prow plain"><span>${TYPE[k][0]}</span>${bar(n/types[0][1]*100)}<em>${n}</em></div>${i<3?`<p>${TYPE[k][1]} <a href="${TYPE[k][2]}">Trabajarlo</a></p>`:''}</div>`).join('')}`:'<p>Sin fallos registrados en este periodo.</p>'}</section>
 <section class="card"><h2>Por parte del examen</h2><div class="tw"><table class="pt"><thead><tr><th>Parte</th><th>Media</th><th>Cambio</th></tr></thead><tbody>${['g1','g2','g3','g4','g5','g6','g7','l1','l2','l3','l4'].map(k=>{const x=at.filter(a=>partOf(a.ex)===k),s=stage(k),b=pc(x.slice(-6,-3)),d=s.p!==null&&b!==null?s.p-b:null,m=x.filter(a=>a.m).slice(-3),mm=m.length?Math.round(m.reduce((t,a)=>t+a.m,0)/m.length):0,g=PART[k]?.[1];return`<tr><td>${NAME(k)}${x.length?`<small>Etapa ${s.n} de 3${mm?`. ${mm} min${g?` de ${g}`:''}`:''}</small>`:''}</td><td>${s.p===null?'Sin datos':`<b>${s.p} %</b>`}</td><td>${d===null?'':d>4?`<span class="up">Sube ${d}</span>`:d<-4?`<span class="dn">Baja ${-d}</span>`:'Estable'}</td></tr>`}).join('')}</tbody></table></div><p class="fine">Media de los tres últimos intentos. El cambio la compara con los tres anteriores. Los minutos son los tuyos frente a los que tendrías en el examen.</p></section></div>
 <section class="card"><div class="row between"><h2>Tus errores por tipo</h2>${link('Repasarlos con tarjetas','#/repaso')}</div>${seg('erf',TABS.map(([v,n])=>[v,n+' ('+(fl=v,sel(l).length)+')']),fl='p')}<div id="erl">${list(l)}</div>${old?'<p class="fine">Los ejercicios hechos antes de esta versión cuentan en los porcentajes, pero no guardaron qué respondiste.</p>':''}</section>`}
export const change=t=>{if(t.name==='erf'){fl=t.value;$('#erl').innerHTML=list(collect().l)}};
export const summary=()=>{const {l}=collect(),p=l.filter(o=>!o.ok).length,s=l.length-p;return l.length?`${p} ${p===1?'pendiente':'pendientes'} y ${s} ${s===1?'superado':'superados'}`:'Cada fallo, con su explicación y su seguimiento'};

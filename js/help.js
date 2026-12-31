import {S,all,put,setting,iso} from './store.js';
import {$,$$,esc,icon,btn,seg,toast,norm,playSeg,speak} from './ui.js';
import {EV,PART,TASK} from './content-help.js';
import {AIM,KIND,FOCUS} from './content-focus.js';
import {PV,PVG,PVX,PVEN} from './content-pv.js';
import {PHV} from './content-verbs.js';
import {TECH} from './content-tech.js';
import {mock,pattern} from './learn.js';
import {formOf} from './dict.js';
import {eqRows} from './syn.js';
import {stage,stageBody} from './results.js';

// ---------- Con ayuda o como en el examen
export const guided=()=>!mock()&&S.settings.help!=='exam';
let seen=new Set(),tk=null;
const mm=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
export const goal=k=>PART[k]?.[1]||0;
let mute=0;export const quiet=v=>{mute=v};
const times=k=>{if(mute)return 9;try{const m=JSON.parse(localStorage.getItem('northstar-guias')||'{}'),n=m[k]||0;m[k]=n+1;localStorage.setItem('northstar-guias',JSON.stringify(m));return n}catch{return 0}};
// Finalidad e instrucciones. Se muestra abierto las tres primeras veces; después queda plegado.
export function brief(k){if(mock())return'';const p=PART[k];let why,st,trap='',meta='';
 if(p){const t=TECH.find(x=>x.k===k[0]).parts[k[1]-1];why=p[0];st=t[3];trap=t[4];meta=[p[1]?`En el examen, unos ${p[1]} minutos.`:'',p[2]?`Vale ${p[2]}.`:''].filter(Boolean).join(' ')}else[why,st]=TASK[k];const [ev,as]=AIM[k]||TASK[k].slice(2);
 return `<details class="brief" ${times(k)<3?'open':''}><summary><span><b>Objetivo.</b> ${why}</span></summary><div>${aims(ev,as)}<h3>Cómo se hace</h3><ol>${st.map(x=>`<li>${x}</li>`).join('')}</ol>${trap?`<p class="warn"><b>Trampa habitual.</b> ${trap}</p>`:''}${meta?`<p class="fine">${meta}</p>`:''}</div></details>`}
const aims=(ev,as)=>`<dl class="aim"><dt>Qué se evalúa</dt><dd>${ev}</dd><dt>Por qué así</dt><dd>${as}</dd></dl>`;
// Lo que mide una pregunta concreta, para mostrarlo al corregir.
export const kind=(id,i)=>KIND[FOCUS[id]?.[i]]||'';
// Barra de herramientas de cada ejercicio: modo arriba y paneles que se abren de uno en uno.
const TK='northstar-texto',txt=()=>{try{return{s:18,l:'n',f:'a',...JSON.parse(localStorage.getItem(TK))}}catch{return{s:18,l:'n',f:'a'}}};
export function applyText(){const t=txt(),r=document.documentElement;r.style.setProperty('--ts',t.s+'px');r.style.setProperty('--tl',t.l==='g'?2:1.72);r.dataset.tf=t.f}
const setText=o=>{localStorage.setItem(TK,JSON.stringify({...txt(),...o}));applyText()};
export function tools(k,id,o={}){if(mock())return'';const g=guided(),n=(PV[id]||[]).length,first=times(k)<1,st=stage(k),b=(p,i,t)=>`<button type="button" data-a="xpan" data-v="${p}" aria-expanded="${p==='g'&&first}" aria-controls="xp-${p}">${icon(i)}<span>${t}</span></button>`,P=PART[k],T=TECH.find(x=>x.k===k[0]).parts[k[1]-1];
 return `<div class="xbar">${o.mode===0?'':`<div class="xmode">${seg('gmode',[['guide','Con ayuda'],['exam','Como en el examen']],g?'guide':'exam')}${goal(k)?`<b id="tclk" data-goal="${goal(k)}" title="Tiempo"></b>`:''}</div>`}
 <div class="xt">${b('g','guide','Cómo se hace')}${b('s','steps',`Etapa ${st.n} de 3`)}${o.text?b('t','text','Texto'):''}<button type="button" data-a="dopen" class="xd">${icon('search')}<span>Diccionario</span></button></div>
 <div class="xpan" id="xp-g" ${first?'':'hidden'}><p><b>Objetivo.</b> ${P[0]}</p>${aims(...AIM[k])}<h3>Cómo se hace</h3><ol>${T[3].map(x=>`<li>${x}</li>`).join('')}</ol><p class="warn"><b>Trampa habitual.</b> ${T[4]}</p><p class="fine">${[P[1]?`En el examen, unos ${P[1]} minutos.`:'',P[2]?`Vale ${P[2]}.`:''].filter(Boolean).join(' ')}</p></div>
 <div class="xpan" id="xp-s" hidden>${stageBody(k)}</div>
 ${o.text?`<div class="xpan" id="xp-t" hidden><div class="xset"><span>Tamaño</span><div class="row">${btn('A−','tsize',{v:-1,x:'aria-label="Letra más pequeña"'})}<b id="tsz">${txt().s}</b>${btn('A+','tsize',{v:1,x:'aria-label="Letra más grande"'})}</div><span>Interlineado</span>${seg('tline',[['n','Normal'],['g','Amplio']],txt().l)}<span>Letra</span>${seg('tfont',[['a','Sencilla'],['s','De libro']],txt().f)}</div></div>`:''}
 ${o.mode===0?'':`<p id="gnote">${note(g,n)}</p>`}</div>`}
const note=(g,n)=>g?`${n?'Toca lo resaltado para ver qué significa: con puntos, phrasal verbs y verbos con preposición; con línea continua, colocaciones y expresiones. ':'Toca cualquier palabra para ver qué significa. '}Si fallas, tendrás una pista y un segundo intento.`:'Sin resaltados, sin diccionario, sin pistas y con el reloj a la vista.';
export function setMode(v){setting('help',v);document.body.classList.toggle('exam',v==='exam');const e=$('#gnote'),f=$('#ex');if(e)e.textContent=note(v!=='exam',f?.querySelectorAll('.phv').length);hidePop();tick()}
export function onRender(){hidePop();seen=new Set();document.body.classList.toggle('exam',!guided());pos={};count();clearInterval(tk);t0=Date.now();if($('#tclk')){tick();tk=setInterval(tick,1000)}}
let t0=0;
function tick(){const e=$('#tclk');if(!e)return clearInterval(tk);if(!$('.fin'))return clearInterval(tk);const s=Math.floor((Date.now()-t0)/1000),l=e.dataset.goal*60-s;e.textContent=guided()?'':l>=0?mm(l):'+'+mm(-l);e.classList.toggle('low',l<0)}

// ---------- Marcas dentro del texto
const find=b=>{b=b.replace('*','');for(const g of PHV){const i=g.l.findIndex(x=>x[0]===b);if(i>=0)return{g,i,x:g.l[i]}}};
// Recibe texto sin escapar y devuelve texto escapado con los phrasals y las pruebas marcados. st guarda lo ya colocado entre párrafos.
export function marker(id){const pv=(PV[id]||[]).map((x,i)=>[x.split('|')[0],i,/[cx]/.test(typ(x.split('|')[1]))?' ex':'']),ev=(EV[id]||[]).map((x,i)=>[x,i]);
 return raw=>{const at=[];for(const L of[[pv,'p'],[ev,'e']])for(const it of[...L[0]]){const i=raw.search(new RegExp((/^\w/.test(it[0])?'\\b':'')+it[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+(/\w$/.test(it[0])?'\\b':'')));if(i<0)continue;at.push([i,i+it[0].length,L[1],it[1],it[2]]);L[0].splice(L[0].indexOf(it),1)}
  const pts=new Map(),add=(i,s,o)=>pts.set(i,[...(pts.get(i)||[]),[o,s]]);for(const [a,b,k,n,z] of at){const len=b-a;add(a,k==='p'?`<span class="phv${z}" role="button" tabindex="0" data-a="pv" data-v="${id}|${n}">`:`<span class="evi" data-q="${n}">`,1000-len);add(b,'</span>',-1000+len)}
  let o='',p=0;for(const i of[...pts.keys()].sort((a,b)=>a-b)){o+=esc(raw.slice(p,i));const l=pts.get(i);o+=l.sort((x,y)=>x[0]-y[0]).map(x=>x[1]).join('');p=i}return o+esc(raw.slice(p))}}
// Ventana pequeña: significado, sentido aquí y uso.
const TY={p:'Phrasal verb',v:'Verbo con preposición',c:'Colocación',x:'Expresión fija'};
// Cómo se reconoce cada tipo. La prueba del pronombre separa los phrasal verbs de los verbos con preposición (Downing, 6.4.2).
const SEE={p:'La partícula cambia el sentido del verbo. Se aprenden juntos, como una sola palabra.',S:'La partícula cambia el sentido del verbo y se separa: si el objeto es un pronombre, va en medio.',v:'La preposición es fija y el objeto va siempre detrás, también si es un pronombre.',c:'Son palabras que suelen ir juntas. El sentido es literal: lo que se aprende es la pareja.',x:'El sentido no sale de traducir palabra por palabra. Se aprende entera.'};
const typ=n=>n.endsWith('*')?PVX[n.slice(0,-1)][3]:'p';
const entry=v=>{const [id,n]=v.split('|');return id[0]==='='?['',PVG[id.slice(1)][n]].join('|').split('|'):PV[id][n].split('|')};
function info(v){const [,b,here]=entry(v),own=b.endsWith('*'),name=b.replace('*',''),f=find(b),x=own?PVX[name]:null;
 return{name,here,es:x?x[0]:f.x[2],en:x?x[1]:PVEN[name],use:x?x[2]:f.x[5],ty:TY[x?x[3]:'p'],see:SEE[x?/^Separable/.test(x[2])&&x[3]==='p'?'S':x[3]:f.x[1]==='S'?'S':f.x[1]==='N'?'v':'p'],pat:x?'':pattern(f.x).at(-1)||'',au:f?`pv-${f.g.v}|${f.i*3}`:'',f,x}}
export function hidePop(){const p=$('#pop');if(p&&!p.hidden){p.hidden=true;try{CSS.highlights.delete('word')}catch{};$('.phv.on')?.classList.remove('on')}}
// Una sola ventana para phrasals y diccionario, siempre dentro de la pantalla.
export function openPop(label,html,r){let p=$('#pop');if(!p){p=document.createElement('div');p.id='pop';p.setAttribute('role','dialog');document.body.append(p)}
 p.setAttribute('aria-label',label);p.innerHTML=html;p.hidden=false;p.scrollTop=0;py=sy();pw=innerWidth;const w=p.offsetWidth,h=p.offsetHeight,vw=document.documentElement.clientWidth,nav=innerWidth<=860?84:8,up=r.bottom+h+10>innerHeight-nav&&r.top-h-10>0;
 p.style.left=Math.max(10,Math.min(vw-w-10,r.left+r.width/2-w/2))+'px';p.style.top=Math.max(8,up?r.top-h-8:Math.min(r.bottom+8,innerHeight-nav-h))+'px'}
async function showPop(v,b){if(b.classList.contains('on'))return hidePop();hidePop();b.classList.add('on');const d=info(v);seen.add(v);const r=b.getClientRects()[0],fo=await formOf(b);if(!b.classList.contains('on'))return;
 openPop(d.name,`<div class="poph"><b lang="en">${esc(d.name)}</b><button type="button" class="ear" data-a="pvsay" data-v="${esc(v)}" aria-label="Escuchar">${icon('sound')}</button><button type="button" class="x" data-a="pvx" aria-label="Cerrar">×</button></div><p class="ty">${d.ty}<span>${d.see}</span></p><dl><dt>Significa</dt><dd>${esc(d.es)}</dd><dt>In English</dt><dd lang="en">${esc(d.en)}</dd>${eqRows(d.name)}<dt>Aquí</dt><dd>«${esc(d.here)}»${fo?`<small>${fo}</small>`:''}</dd><dt>Uso</dt><dd>${esc(d.use)}${d.pat?` <span class="pp" lang="en">${esc(d.pat)}</span>`:''}</dd></dl>${btn(saved(d)?'Ya está en tu repaso':'Añadir a mi repaso','pvadd',{v,x:saved(d)?'disabled':''})}`,r)}
const cid=d=>`pv${d.name}${d.f&&!d.x?d.f.x[1]:'x'}`.replace(/\W/g,''),saved=d=>S.custom[cid(d)]&&!S.custom[cid(d)].del;
const sentence=v=>{const s=$(`.phv[data-v="${v}"]`)?.closest('p,li')?.textContent||'',w=$(`.phv[data-v="${v}"]`)?.textContent||'';return(s.match(/[^.!?]+[.!?'’]*/g)||[]).find(x=>x.includes(w))?.trim()||''};
function save(v){const d=info(v);if(saved(d))return 0;const s=sentence(v);put('custom',cid(d),{deck:'phr',front:`${d.name.split(' ')[0]} …`,es:d.es,back:d.name,note:[s||d.here,d.en].filter(Boolean).join(' · '),...(d.f&&!d.x?{au:`pv-${d.f.g.v}|${d.f.i*3+1}`}:{}),date:iso()});return 1}
export const consulted=()=>[...new Map([...seen].map(v=>[info(v).name,v])).values()];
// Los phrasals que eran la respuesta de un hueco se enseñan al terminar.
export const gapBox=id=>{const l=PVG[id];return l?`<div class="cons"><p><b>Phrasal verbs y expresiones que estaban en los huecos.</b> Toca cada uno para ver qué significa.</p><p class="chipsv" lang="en">${l.map((x,i)=>`<span class="phv${/[cx]/.test(typ(x.split('|')[0]))?' ex':''}" role="button" tabindex="0" data-a="pv" data-v="=${id}|${i}">${esc(x.split('|')[0].replace('*',''))}</span>`).join('')}</p></div>`:''};
export const consultedBox=()=>{const l=consulted().filter(v=>!saved(info(v)));return l.length?`<div class="cons"><p><b>Lo que consultaste:</b> <span lang="en">${l.map(v=>esc(info(v).name)).join(', ')}</span></p>${btn(l.length===1?'Añadirlo a mi repaso':'Añadirlos a mi repaso','pvall')}</div>`:''};
let py=0,pw=0;const sy=()=>scrollY+($('.text')?.scrollTop||0);addEventListener('scroll',e=>{if((e.target===document||e.target.classList?.contains('text'))&&Math.abs(sy()-py)>40)hidePop()},true);addEventListener('resize',()=>{if(innerWidth!==pw)hidePop()});
document.addEventListener('click',e=>{if(!e.target.closest('#pop,.phv')&&!e.wd)hidePop()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hidePop();if((e.key==='Enter'||e.key===' ')&&e.target.classList?.contains('phv')){e.preventDefault();e.target.click()}});

// ---------- Pestañas del celular: texto y preguntas
let pos={};
export function tab(t,keep){const f=$('#ex');if(!f?.dataset.tab||f.dataset.tab===t)return;pos[f.dataset.tab]=scrollY;f.dataset.tab=t;const r=$(`input[name=rtab][value=${t}]`);if(r)r.checked=true;hidePop();if(!keep&&matchMedia('(max-width:980px)').matches){const y=$('.rtabs')?.getBoundingClientRect().top+scrollY;scrollTo(0,pos[t]??y)}}
export function goto(e,o={}){if(!e)return;const z=e.closest('.text')?'t':e.closest('.qs')?'q':'';if(z)tab(z,1);e.scrollIntoView({block:'center',behavior:'smooth',...o})}
export const tabs=(q,n)=>`<div class="rtabs">${seg('rtab',[['t','Texto'],['q',q]],'t')}<span id="rcount" data-n="${n}"></span></div>`;
export function count(){const e=$('#rcount'),f=$('#ex');if(!e||!f)return;const d=new FormData(f);let k=0;for(let i=0;i<+e.dataset.n;i++)if(String(d.get('q'+i)??'').trim())k++;e.textContent=`${k} de ${e.dataset.n}`}

// ---------- Pruebas en el texto
export function proof(q,go){const l=$$(`.evi[data-q="${q}"]`);l.forEach(x=>x.classList.add('on'));if(go&&l[0]){$$('.evi.now').forEach(x=>x.classList.remove('now'));l[0].classList.add('now');goto(l[0])}}
export const hasProof=q=>!!$(`.evi[data-q="${q}"]`);
const parN=q=>{const e=$(`.evi[data-q="${q}"]`),p=e?.closest('p');return p?[...p.parentElement.querySelectorAll('p')].indexOf(p)+1:0};

// ---------- Pistas
const CAT=[[/^(until|till|before|than|as|because|so|though|although|but|yet|if|while)$/,'un conector o una palabra de comparación'],[/^(himself|someone|somebody|whoever|each|anything|much|any|what|how|when|who|which|that|whose)$/,'un pronombre, un relativo o una palabra de cantidad'],[/^(of|for|in|at|to|with|by|on|up|over|like|without|still)$/,'una preposición o una partícula'],[/^(been|be|had|have|has|done|need|made|is|was)$/,'una forma verbal, quizá un auxiliar'],[/^(a|an|the)$/,'un artículo']];
const SPEC={so:'una palabra que intensifica o conecta',then:'una palabra de tiempo',even:'una palabra que refuerza la idea',still:'una palabra de tiempo',ever:'una palabra de tiempo',never:'una palabra negativa',hardly:'una palabra negativa',not:'una palabra negativa',last:'una palabra de orden',only:'una palabra que limita',spite:'parte de una expresión fija',well:'parte de una expresión fija',far:'parte de una expresión fija',most:'un superlativo',more:'un comparativo',than:'una palabra de comparación',one:'un número'};
export const cat=w=>SPEC[w]||CAT.find(c=>c[0].test(w))?.[1];
export const kindOf=w=>/ly$/.test(w)&&w!=='likely'?'un adverbio':/^(researchers|visitors|scientists|strengths)$/.test(w)?'un sustantivo en plural':/(ance|ment|ity|ion|ledge|ship|dom|ness|ence|age|ism|wth|ight)$/.test(w)||/^(understanding|warning|safety)$/.test(w)?'un sustantivo':w==='safest'?'un superlativo':'un adjetivo';
const neg=w=>/^(un|in(?!cre)|dis(?!app))/.test(w)&&!/^understanding/.test(w)||/less$/.test(w);
const lets=w=>`Empieza por «${w[0]}» y tiene ${w.length} letras.`;
export function hintUoe(p,q,text,n,ans,v){
 if(p===1){const t=text.replace(/\n/g,' ').replace(/\{(\d+)\}/g,(m,i)=>+i===n?'\u0001':ans[i-1]),i=t.indexOf('\u0001'),a=t.slice(0,i).trim().split(' ').slice(-3).join(' '),b=t.slice(i+1).trim().split(' ').slice(0,3).join(' ');return`${v===''?'Sin respuesta.':`«${q[0][v]}» no combina con lo que hay al lado.`} Lee en voz alta «${a} ___ ${b}» con ${v===''?'cada opción':'las otras tres'}.`}
 if(p===2){const c=cat(q[0][0]);return`${c?`Falta ${c}. `:''}${lets(q[0][0])}`}
 if(p===3){const w=q[1][0];return`Hace falta ${kindOf(w)}${neg(w)?', con un prefijo o sufijo negativo':''}. Tiene ${w.length} letras.`}
 const x=' '+norm(v)+' ',h=(q[4]||[]).map(s=>x.includes(' '+norm(s)+' ')),w=q[3][0].split(' ');
 return h.some(Boolean)&&q[4].length>1?`La parte «${q[4][h.indexOf(true)]}» está bien. Falta arreglar lo demás.`:`Empieza por «${w[0]}». La respuesta tiene ${w.length} palabras${q[3].length>1?', aunque hay más de una válida':''}.`}
export function hint(it,i,v,f){if(it.hint)return it.hint(v);if(f.querySelector(`input[type=radio][name="q${i}"]`)){const n=f.querySelectorAll(`input[name="q${i}"]`).length-1,p=parN(i);return`${v===''?'':`«${it.show?it.show(v):(x=>x.querySelector('b')?.textContent||x.textContent.trim())(f.querySelector(`input[name="q${i}"][value="${v}"]`).nextElementSibling)}» no es. `}${it.para&&p?`Relee el párrafo ${p}. `:it.again||''}${n>1?`Quedan ${n} opciones.`:'Queda la otra opción.'}`}
 if(f.querySelector(`select[name="q${i}"]`))return hasProof(i)?'Fíjate en la frase que acabo de subrayar en el texto y busca qué opción conecta con ella.':(it.again||'')+'Descarta las letras que ya usaste con seguridad.';
 const w=it.right.split(' / ')[0],k=w.split(' ').length;return k>1?`Son ${k} palabras y empieza por «${w.split(' ')[0]}».`:lets(w)}

// ---------- Revisión rápida del Writing: solo patrones de los que se puede estar seguro
const FIX=[[/\bdespite of\b/i,'Despite va solo. Con of, es in spite of.'],[/\bassist(ed|s)? to\b/i,'Asistir a un acto es attend, sin to.'],[/\bdiscuss(ed|ing|es)? about\b/i,'Discuss lleva el objeto directo: discuss the problem.'],[/\bmarried with\b/i,'Es married to.'],[/\barriv(e|ed|es|ing) to\b/i,'Arrive at un edificio, arrive in una ciudad.'],[/\bsuggest(ed|s)? (me|you|him|her|us|them) to\b/i,'Suggest that + sujeto + verbo.'],[/\bmost of people\b/i,'Es most people.'],[/\blook(ing)? forward to (hear|meet|see|visit|receive|start|work)\b/i,'Look forward to + -ing.'],[/\bin the (recent|last) years\b/i,'In recent years, sin the.'],[/\bwants? that\b/i,'Want + persona + to + verbo.'],[/\b(do|did|doing|does) an? (big |great |huge )?effort\b/i,'Es make an effort.'],[/\bpeople (is|was|has|wants|needs|thinks)\b/i,'People es plural: people are, have, want.'],[/\b(I|we|they|you) am agree\b|\b(I'm|we're|they're) agree\b|\bare agree\b/i,'Agree ya es verbo: I agree.'],[/\bdepends? (of|from)\b/i,'Depend va con on.'],[/\b(informations|advices|furnitures|homeworks|equipments|knowledges|researches)\b/i,'Es incontable: no lleva -s.'],[/\bin the other hand\b/i,'Es on the other hand.'],[/\bexplain (me|you|us|them|him|her)\b/i,'Explain something to someone: explain it to me.'],[/\bfor to\b/i,'Para indicar finalidad usa solo to: to learn.'],[/\b(can|must|should|could|may|might) to\b/i,'Los modales van sin to.'],[/\bmore (better|easier|worse|bigger|cheaper|faster)\b/i,'El comparativo ya está hecho: better, easier.'],[/(^|[.!?]\s+)Is (important|necessary|possible|difficult|easy|true|good)\b/,'Falta el sujeto: It is important.'],[/\bevery (days|weeks|years|people|persons)\b/i,'Every va con singular: every day.'],[/\b(everybody|everyone|nobody|somebody) (are|have|were|think|want|need)\b/i,'Lleva verbo en singular: everybody is.'],[/\binterested on\b/i,'Interested va con in.'],[/\bthe most of\b/i,'Most of the people, o most people.']],
 LINK=['however','although','though','while','whereas','in addition','furthermore','moreover','for instance','for example','as a result','therefore','on the other hand','to sum up','in conclusion','because','since','despite','in spite of','so that','such as','firstly','finally','unless','instead','besides','even if','also'],WEAK={very:'extremely, o un adjetivo más fuerte',good:'useful, enjoyable, effective',bad:'harmful, poor, disappointing',nice:'pleasant, charming, friendly',thing:'aspect, problem, activity',things:'aspects, problems, activities',big:'huge, significant, major','a lot of':'plenty of, a great deal of, many',important:'essential, crucial, key',think:'believe, feel, consider'};
export function review(t,task){const o=[],w=(t.match(/\S+/g)||[]).length,ps=t.split(/\n\s*\n|\n/).filter(x=>x.trim()).length,formal=/^(Essay|Report|Letter)$/.test(task.type),low=t.toLowerCase().replace(/’/g,"'");if(w<30)return[['bad','Escribe al menos treinta palabras y vuelve a pulsar.']];
 o.push(w<140?['bad',`Faltan ${140-w} palabras para el mínimo.`]:w>190?['bad',`Sobran ${w-190} palabras. Recorta ejemplos repetidos.`]:['ok',`Extensión correcta: ${w} palabras.`]);
 if(ps<3)o.push(['bad',`Solo hay ${ps===1?'un párrafo':ps+' párrafos'}. Separa cada idea con una línea en blanco.`]);
 const c=[...new Set(low.match(/\b\w+'(?:t|re|ve|ll|m|d)\b|\b(?:it|that|there|he|she)'s\b/g)||[])];if(formal&&c.length)o.push(['bad',`Este género pide un tono formal. Escribe sin contracciones: ${c.slice(0,5).map(x=>x.replace(/^i'/,"I'")).join(', ')}.`]);if(task.type==='Email'&&!c.length)o.push(['bad','Un email a un amigo suena mejor con contracciones: I’m, you’ll, don’t.']);
 const l=LINK.filter(x=>new RegExp(`\\b${x}\\b`).test(low));if(l.length<4)o.push(['bad',`Usas ${l.length} ${l.length===1?'conector':'conectores'} de los que busco. Prueba although, as a result o for instance.`]);else o.push(['ok',`Conectores variados: ${l.slice(0,6).join(', ')}.`]);
 for(const [k,r] of Object.entries(WEAK)){const n=(low.match(new RegExp(`\\b${k}\\b`,'g'))||[]).length;if(n>=3)o.push(['bad',`«${k}» aparece ${n} veces. Alternativas: ${r}.`])}
 for(const [r,m] of FIX){const x=r.exec(t);if(m&&x)o.push(['bad',`«${x[0].replace(/^[.!?]\s*/,'').trim()}». ${m}`])}
 const lg=t.replace(/\n/g,' ').match(/[^.!?]+[.!?]*/g)?.filter(s=>s.trim().split(/\s+/).length>35)||[];if(lg.length)o.push(['bad',`Frase muy larga: «${lg[0].trim().split(/\s+/).slice(0,7).join(' ')}…». Divídela en dos.`]);
 const st=(t.match(/(^|[.!?]\s+|\n)I\b/g)||[]).length;if(st>=5)o.push(['bad',`${st} frases empiezan por I. Cambia el arranque de algunas.`]);return o}

export const actions={
 xpan(v,b){const p=$('#xp-'+v),o=p.hidden;$$('.xpan').forEach(x=>x.hidden=true);$$('.xt [aria-expanded]').forEach(x=>x.setAttribute('aria-expanded',false));p.hidden=!o;b.setAttribute('aria-expanded',o)},
 tsize(v){const s=Math.max(15,Math.min(26,txt().s+ +v));setText({s});$('#tsz').textContent=s},
 pers(v){goto($('#p'+v),{block:'start'})},
 pv(v,b){if(guided()||!$('.fin'))showPop(v,b)},pvx(){hidePop()},pvsay(v){const d=info(v);d.au?playSeg(...d.au.split('|').map((x,i)=>i?+x:x)):speak(d.name,S.settings.voice)},
 pvadd(v,b){save(v);b.textContent='Ya está en tu repaso';b.disabled=true},
 pvall(v,b){const n=consulted().reduce((t,v)=>t+save(v),0);toast(`${n} ${n===1?'tarjeta nueva':'tarjetas nuevas'} en tu repaso`);b.closest('.cons').remove()},
 proof(v){proof(v,1)}};
export const change=t=>{if(t.name==='gmode')setMode(t.value);if(t.name==='tline')setText({l:t.value});if(t.name==='tfont')setText({f:t.value});if(t.name==='rtab'){const v=t.value;$('#ex').dataset.tab===v||tab(v)}if(/^q\d+$/.test(t.name)&&t.closest('#ex')){count();const g=$('#g'+t.name.slice(1));if(t.type==='radio'&&g?.classList.contains('gap'))g.textContent=t.nextElementSibling.lastChild.textContent;if(t.closest('.gapin')&&$('.sents',t.form)){const u=new Set($$('.gapin select').map(x=>x.value).filter(Boolean));$$('.sents li').forEach((l,i)=>l.classList.toggle('used',u.has(String(i))))}}};

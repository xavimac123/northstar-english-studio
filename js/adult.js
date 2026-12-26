import {S,all,put,drop,setting,iso,addDays,uid,grade,addError,logTime,scale,media,save} from './store.js';
import {$,$$,esc,fmt,icon,btn,link,bar,seg,toast,ask,copy,download,norm,shuffle,speak} from './ui.js';
import {WRITING,GENRES,CRITERIA,SPEAKING,SCALE,LINKS} from './content-exam.js';
import {CARDS,DECKS} from './content-cards.js';
import {UOE,READING,LIS} from './exam-index.js';
import {mock,ruleOfDay} from './learn.js';
import {GRAM} from './content-learn.js';
import {SCENES} from './scenes.js';

export const SK={uoe:['Use of English','g'],reading:['Reading','r'],listening:['Listening','l'],writing:['Writing','w'],speaking:['Speaking','s'],test:['Evaluación','g'],rest:['Descanso','g']};
const PART={1:'Multiple-choice cloze',2:'Open cloze',3:'Word formation',4:'Key word transformations'};
const HOW={1:'Elige la palabra que encaja en cada hueco.',2:'Escribe una sola palabra en cada hueco.',3:'Transforma la palabra en mayúsculas para que encaje en el hueco.',4:'Completa la segunda frase para que signifique lo mismo. Usa de dos a cinco palabras, incluida la palabra clave sin cambiarla. Las contracciones cuentan como dos.'};
const day=()=>new Date().getDay();
const packs=()=>all('packs');
const uoeSets=p=>[...UOE.map(s=>({id:s.id,...s.parts[p]})),...packs().filter(x=>x.part===p).map(x=>({id:x.id,title:x.title,text:x.text,q:x.q}))];
const best=ex=>all('attempts').filter(a=>a.ex===ex).sort((a,b)=>b.date<a.date?-1:1);
const last=ex=>best(ex)[0];
export const head=(t,s,back)=>`<header class="ph">${back?`<a class="back" href="${back}">${icon('back')}Volver</a>`:''}<h1>${t}</h1>${s?`<p>${s}</p>`:''}</header>`;
let started=Date.now();
export const start=()=>{started=Date.now()},getCur=()=>cur,setCur=c=>{cur=c};
export const spent=()=>{const m=Math.min(90,(Date.now()-started)/6e4);started=Date.now();return m};

// Nivel estimado: última muestra oficial registrada o, si no hay, ejercicios de la app.
export function level(){const sc=all('scores').sort((a,b)=>a.date<b.date?1:-1),at=all('attempts'),out={};
 for(const k in SCALE){const o=sc.find(x=>Number.isFinite(x[k])&&x.kind!=='Autoevaluación'&&x.kind!=='Simulacro Northstar');if(o){out[k]={v:scale(k,o[k]),src:'muestra',date:o.date};continue}
  const auto=sc.find(x=>Number.isFinite(x[k]));if(auto){out[k]={v:scale(k,auto[k]),src:'propia'};continue}
  const m=at.filter(x=>x.k===k).slice(-8),got=m.reduce((t,x)=>t+x.score,0),max=m.reduce((t,x)=>t+x.max,0);if(max>=8)out[k]={v:scale(k,got/max*SCALE[k].max),src:'app'}}
 return out}
export function sky(){const L=level(),ks=['r','g','w','l','s'],Y=v=>196-(Math.max(118,Math.min(190,v))-118)*2.15,X=i=>84+i*80;
 const pts=ks.map((k,i)=>[X(i),Y(L[k]?L[k].v:122+[8,2,11,5,0][i]),L[k],k]),star=(x,y,r)=>`M${x} ${y-r}l${r*.26} ${r*.74}l${r*.74} ${r*.26}l${-r*.74} ${r*.26}l${-r*.26} ${r*.74}l${-r*.26} ${-r*.74}l${-r*.74} ${-r*.26}l${r*.74} ${-r*.26}z`;
 return `<svg class="sky" viewBox="0 0 440 236" role="img" aria-label="Tu nivel por habilidad en la escala de Cambridge. ${ks.map(k=>SCALE[k].n+': '+(L[k]?L[k].v:'sin datos')).join('. ')}">
 ${[[20,30],[118,22],[205,48],[300,18],[402,34],[372,88],[30,96],[250,92],[160,70]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?1.1:1.7}" fill="#fff" opacity=".45"/>`).join('')}
 <path d="M14 ${Y(160)}H430" stroke="#ffc53d" stroke-width="1.5" stroke-dasharray="2 6" stroke-linecap="round"/><text x="14" y="${Y(160)-8}" fill="#ffc53d" class="t2" style="text-anchor:start;fill:#ffc53d">160</text><text x="14" y="${Y(160)+17}" fill="#ffc53d" class="t1">B2</text>
 <polyline points="${pts.map(p=>p[0]+','+p[1]).join(' ')}" fill="none" stroke="#8fa4ff" stroke-width="1.5" opacity=".7"/>
 ${pts.map(([x,y,d,k])=>`<path d="${star(x,y,d?15:8)}" fill="${d?(d.v>=160?'#ffc53d':'#fff'):'#1b2558'}" stroke="${d?'none':'#8fa4ff'}" stroke-width="1.5"/>${d?`<text x="${x}" y="${y-20}" class="t2">${d.src==='muestra'?'':'≈ '}${d.v}</text>`:''}<text x="${x}" y="222" class="t3">${SCALE[k].n==='Use of English'?'Use of Eng.':SCALE[k].n}</text>`).join('')}</svg>`}
function verdict(){const L=level(),ks=Object.keys(SCALE),have=ks.filter(k=>L[k]);if(have.length<5)return have.length?`Faltan datos de ${ks.filter(k=>!L[k]).map(k=>SCALE[k].n).join(', ')}.`:'Haz tu primer ejercicio y aparecerá tu estrella. La línea dorada es el aprobado.';
 const avg=Math.round(ks.reduce((t,k)=>t+L[k].v,0)/5),low=ks.reduce((a,b)=>L[a].v<=L[b].v?a:b);
 return avg>=165?`Media de ${avg}. Tienes margen: es momento de inscribirte.`:avg>=160?`Media de ${avg}: aprobarías justo. Sube ${SCALE[low].n} antes de inscribirte.`:`Media de ${avg}. Te faltan ${160-avg} puntos, y ${SCALE[low].n} es lo que más rinde trabajar.`}

// ---------- Hoy
const allCards=()=>[...CARDS,...all('custom').map(c=>({...c,deck:c.deck||'voc'}))];
export function due(deck){const t=iso(),cs=allCards().filter(c=>!deck||c.deck===deck),old=cs.filter(c=>S.cards[c.id]&&S.cards[c.id].due<=t);
 const newToday=Object.values(S.cards).filter(c=>c.seen===1&&iso(new Date(c.u))===t).length;
 const fresh=cs.filter(c=>!S.cards[c.id]);const mine=fresh.filter(c=>c.deck==='err'||c.deck==='voc'),rest=shuffle(fresh.filter(c=>c.deck!=='err'&&c.deck!=='voc'),+t.replaceAll('-',''));
 return[...old.sort((a,b)=>S.cards[a.id].due<S.cards[b.id].due?-1:1),...[...mine,...rest].slice(0,deck?12:Math.max(0,S.settings.newCards-newToday))]}
const LT=[['ocho extractos','un voluntario en una isla','aprender a conducir','la constructora de violines'],['ocho extractos','un jardín comunitario','hablar en público','los sonidos de la naturaleza']];
function pick(kind){const least=l=>l.sort((a,b)=>(a.n-b.n)||(a.d<b.d?-1:1))[0],w=(id,t,h)=>{const b=best(id);return{n:b.length,d:b[0]?.date||'',t,h}};
 if(kind==='uoe')return least([1,2,3,4].flatMap(p=>uoeSets(p).map(s=>w(`u-${s.id}-${p}`,`Parte ${p}: ${s.title}`,`#/uoe/${p}/${s.id}`))));
 if(kind==='reading')return least([5,6,7].flatMap(p=>READING[p].map(s=>w(s.id,`Parte ${p}: ${s.title}`,`#/lectura/${p}/${s.id}`))));
 if(kind==='listening')return least([1,2].flatMap(t=>[1,2,3,4].map(p=>w('l'+p+(t>1?'b':''),`Parte ${p}: ${LT[t-1][p-1]}`,`#/escucha/${p}/${t}`))));
 if(kind==='writing')return least(WRITING.map(t=>({n:all('writings').filter(x=>x.task===t.id&&x.done).length,d:'',t:`${t.type}: ${t.task.match(/(?:essay\.\n\n|WANTED: |NEEDED for )(.+?)(?:\n|\.|$)/)?.[1]||'escribe a un amigo'}`,h:'#/escribir/'+t.id})));
 if(kind==='speaking')return least([2,1,3,4].map(p=>({n:all('talks').filter(x=>x.part===p).length,d:'',t:`Parte ${p}: ${['preguntas personales','comparar dos fotos','decidir en pareja','dar tu opinión'][p-1]}`,h:'#/hablar/'+p})));
 if(kind==='test'){const s=least(UOE.map(s=>({n:Math.min(...[1,2,3,4].map(p=>best(`u-${s.id}-${p}`).length)),d:'',id:s.id})));const i=[1,2,3,4].find(p=>!best(`u-${s.id}-${p}`).some(a=>a.date>=addDays(iso(),-1)))||1;return{t:`Use of English completo, conjunto ${s.id[1]}. Sigue la parte ${i}`,h:`#/uoe/${i}/${s.id}`}}
 return{t:'Hoy toca descansar. Repasa si te apetece.',h:'#/repaso'}}
// Hasta tres prioridades, calculadas con resultados propios.
export function focus(){const out=[],at=all('attempts'),by={};for(const a of at)if(/^(u-|r\d|l\d)/.test(a.ex))(by[a.ex]??=[]).push(a);
 const redo=Object.entries(by).map(([ex,l])=>[ex,l.sort((a,b)=>b.date<a.date?-1:1)[0]]).filter(([,a])=>a.score/a.max<.7&&a.date<=addDays(iso(),-5)).sort((a,b)=>a[1].score/a[1].max-b[1].score/b[1].max)[0];
 if(redo){const [ex,a]=redo,u=/^u-(.+)-(\d)$/.exec(ex),r=/^r(\d)/.exec(ex),l=/^l(\d)(b?)/.exec(ex);out.push([`Repite ${u?`Use of English, parte ${u[2]}`:r?`Reading, parte ${r[1]}`:`Listening, parte ${l[1]}`}`,`Sacaste ${a.score} de ${a.max} el ${fmt(a.date)}. Rehacerlo días después te dice si de verdad lo aprendiste.`,u?`#/uoe/${u[2]}/${u[1]}`:r?`#/lectura/${r[1]}/${ex}`:`#/escucha/${l[1]}/${l[2]?2:1}`])}
 const n={};for(const c of all('custom'))if(c.deck==='err'&&c.date>=addDays(iso(),-45)&&GRAM.some(t=>t.id===c.tag))n[c.tag]=(n[c.tag]||0)+1;const g=Object.entries(n).sort((a,b)=>b[1]-a[1])[0];
 if(g&&g[1]>1)out.push([GRAM.find(t=>t.id===g[0]).t,`Es la regla donde más fallas: ${g[1]} errores en 45 días.`,'#/gramatica/'+g[0]]);
 const w=all('writings').find(x=>x.done&&!x.text2);if(w)out.push(['Escribe la segunda versión',`Ya corregiste «${pickTitle({id:w.task})}». Falta usar la corrección.`,`#/escribir/${w.task}`]);
 if(out.length<3){const L=level(),k=Object.keys(SCALE).find(k=>!L[k]);if(k&&at.length)out.push([`Mide tu ${SCALE[k].n}`,'Aún no hay datos de esta habilidad, y sin ellos no se sabe si aprobarías.',{r:'#/lectura/5/r5a',g:'#/uoe/4/s1',w:'#/practicar',l:'#/escucha/1/1',s:'#/hablar/4'}[k]])}
 return out.slice(0,3)}
export function vToday(){const fo=focus();const k=S.settings.week[day()],[n]=SK[k],d=S.days[iso()]||{min:0,done:{}},c=due(),p=pick(k),q=SPEAKING.p1[Math.floor(Date.now()/864e5)%SPEAKING.p1.length],m=S.settings.minutes,x=S.settings.exam,left=x?Math.ceil((new Date(x+'T08:00')-Date.now())/864e5):0;
 const g=ruleOfDay();
 const step=(done,t,s,min,href,lab,col)=>`<li class="step ${done?'done':''}" style="--k:var(--${col})"><span class="dot">${done?icon('check'):''}</span><div><h3>${t}</h3><p>${s}</p></div><small>${min} min</small><a class="btn ${done?'':'main'}" href="${href}">${done?'Repetir':lab}</a></li>`;
 const mon=addDays(iso(),-((day()+6)%7));
 return `<section class="hero"><div class="herot"><h1>${fmt(iso(),{weekday:'long',day:'numeric',month:'long'}).replace(/^./,c=>c.toUpperCase())}</h1>
 <p>${verdict()}</p>${x&&left>=0?`<p class="count"><b>${left}</b> ${left===1?'día':'días'} para tu examen, el ${fmt(x,{day:'numeric',month:'long',year:'numeric'})}</p>`:`<a class="btn star" href="#/ajustes">Poner fecha al examen</a>`}</div>${sky()}</section>
 ${S.settings.migrated?`<div class="note">Tus registros de la versión anterior ya están aquí. Los errores y frases del diario pasaron a Repaso. ${btn('Entendido','migok')}</div>`:''}
 <section><h2>Tu sesión de hoy: ${n}</h2><ol class="steps">
 ${step(d.done.cards||!c.length,'Repasa',c.length?`${c.length} tarjetas, con tus errores primero.`:'No tienes tarjetas pendientes.',Math.max(3,Math.round(m*.2)),'#/repaso/sesion','Repasar','g')}
 ${step(d.done.rule,'Una regla',esc(g.t),Math.max(3,Math.round(m*.2)),'#/gramatica/'+g.id,'Estudiar','w')}
 ${step(d.done[k==='test'?'uoe':k],'Practica '+n,esc(p.t),Math.round(m*.5),p.h,'Empezar',SK[k][1])}
 ${step(d.done.talk,'Responde en voz alta',esc(q),Math.max(2,Math.round(m*.1)),'#/hablar/1','Hablar','s')}</ol></section>
 ${fo.length?`<section class="card list"><h2>Tu foco</h2><p>Lo que más te conviene ahora, según tus resultados. Si hoy tienes poco tiempo, haz solo lo primero.</p>${fo.map(([t,s,h])=>row(h,t,s)).join('')}</section>`:''}
 <section><h2>Tu semana</h2><div class="week">${[1,2,3,4,5,6,0].map((w,i)=>{const dt=addDays(mon,i),z=S.days[dt],kk=S.settings.week[w];return `<div class="wd ${dt===iso()?'now':''}" style="--k:var(--${SK[kk][1]})"><b>${'DLMXJVS'[w]}</b><span class="orb ${z?.min>=1?'on':''}">${z?.min>=1?icon('check'):''}</span><small>${SK[kk][0]}</small><small class="mm">${z?.min>=1?Math.round(z.min)+' min':''}</small></div>`}).join('')}</div></section>`}

// ---------- Practicar
const pct=a=>a?Math.round(a.score/a.max*100):null;
export const row=(href,t,s,a)=>`<a class="lrow" href="${href}"><span><b>${esc(t)}</b>${s?`<small>${esc(s)}</small>`:''}</span>${a===undefined?'':`<em>${a===null?'Nuevo':a+' %'}</em>`}</a>`;
export function vPractice(){return head('Practicar','Los cuatro papeles del examen, con el formato y los tiempos reales.')+`<div class="row" style="margin:0">${link('Simulacro y técnica por parte','#/tecnica','btn main')}</div><div class="papers">
 <section class="paper" style="--k:var(--g)"><h2>${icon('g')}Use of English</h2>${[1,2,3,4].map(p=>{const s=uoeSets(p),d=s.filter(x=>last(`u-${x.id}-${p}`)).length;return row('#/uoe/'+p,`Parte ${p}: ${PART[p]}`,`${d} de ${s.length} hechos`)}).join('')}</section>
 <section class="paper" style="--k:var(--r)"><h2>${icon('r')}Reading</h2>${[5,6,7].map(p=>`<h3>Parte ${p}: ${{5:'Multiple choice',6:'Gapped text',7:'Multiple matching'}[p]}</h3>`+READING[p].map(s=>row(`#/lectura/${p}/${s.id}`,s.title,'',pct(last(s.id)))).join('')).join('')}</section>
 <section class="paper" style="--k:var(--l)"><h2>${icon('l')}Listening</h2>${[1,2].map(t=>`<h3>Examen ${t}</h3>`+[1,2,3,4].map(p=>row(`#/escucha/${p}/${t}`,`Parte ${p}: ${['Extractos breves','Completar frases','Relacionar hablantes','Entrevista'][p-1]}`,LT[t-1][p-1],pct(last('l'+p+(t>1?'b':''))))).join('')).join('')}</section>
 <section class="paper" style="--k:var(--s)"><h2>${icon('s')}Speaking</h2>${[1,2,3,4].map(p=>row('#/hablar/'+p,`Parte ${p}: ${['Preguntas personales','Comparar dos fotos','Decidir en pareja','Dar tu opinión'][p-1]}`,(n=>n===1?'1 grabación':n+' grabaciones')(all('talks').filter(t=>t.part===p).length))).join('')}</section>
 <section class="paper wide" style="--k:var(--w)"><h2>${icon('w')}Writing</h2><div class="cols">${WRITING.map(t=>{const w=all('writings').find(x=>x.task===t.id);return row('#/escribir/'+t.id,t.type+(t.part===1?' (parte 1)':' (parte 2)'),pickTitle(t),w?.done?Math.round((w.m||[]).reduce((a,b)=>a+b,0)*5):w?.text?undefined:null)}).join('')}</div></section></div>
 <section class="card"><h2>¿Ya los hiciste todos?</h2><p>Copia el pedido, pégalo en Claude y trae la respuesta aquí. Tendrás ejercicios nuevos centrados en tus errores.</p><div class="row">${[1,2,3,4].map(p=>btn('Pedir parte '+p,'askpack',{v:p})).join('')}</div>
 <label class="f">Respuesta de Claude<textarea id="packin" rows="3" placeholder="Pega aquí el texto que empieza con {"></textarea></label>${btn('Añadir ejercicio','addpack',{c:'main'})}${packs().length?`<p class="row">${packs().map(p=>`<span class="chip">Parte ${p.part}: ${esc(p.title)} <button data-a="delpack" data-v="${p.id}" aria-label="Quitar ${esc(p.title)}">×</button></span>`).join('')}</p>`:''}</section>`}
const pickTitle=t=>({e1:'La tecnología y la familia',e2:'Prohibir autos en el centro',e3:'Oficio o universidad',e4:'Trabajar desde casa',a1:'Una habilidad útil',a2:'Un lugar para relajarse',m1:'Consejos para un amigo que viaja',m2:'Voluntario en un festival',v1:'Un libro o película que te cambió',v2:'Un restaurante para familias',r1:'Instalaciones deportivas',r2:'Visita de estudiantes'}[t.id]);
export function vUoeList(p){p=+p;return head(`Parte ${p}: ${PART[p]}`,HOW[p],'#/practicar')+`<div class="card list" style="--k:var(--g)">${uoeSets(p).map(s=>row(`#/uoe/${p}/${s.id}`,s.title,p===4?`${s.q.length} transformaciones`:`${s.q.length} huecos`,pct(last(`u-${s.id}-${p}`)))).join('')}</div>`}

// ---------- Motor de ejercicios
let cur=null; // {id,k,kind,title,items:[{ok(ans),right,note,front}]}
const sentence=(text,n,a)=>{const s=text.replace(/\n/g,' ').split(/(?<=[.!?:]) /).find(x=>x.includes(`{${n}}`))||'';return s.replace(`{${n}}`,'___').replace(/\{(\d+)\}/g,(_,i)=>a[i-1]).trim()};
const paras=t=>t.split('\n').map(p=>`<p>${esc(p).replace(/\*(.+?)\*/g,'<i>$1</i>')}</p>`).join('');
export const opts=(i,o,letters=1)=>`<div class="opts">${o.map((x,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}"><span>${letters?`<b>${'ABCDEFGH'[j]}</b>`:''}${esc(x)}</span></label>`).join('')}</div>`;
const sel=(i,o)=>`<select name="q${i}" aria-label="Respuesta ${i+1}"><option value="">Elige</option>${o.map((x,j)=>`<option value="${j}">${esc(x)}</option>`).join('')}</select>`;
export const tail=()=>`<div class="fin"><button class="btn main big">Corregir</button></div></form><div id="result" aria-live="polite"></div>`;
export const why=i=>`<div class="why" id="w${i}" hidden></div>`;
export function vUoe(p,id){p=+p;const s=uoeSets(p).find(x=>x.id===id);if(!s)return vUoeList(p);started=Date.now();
 const ans=s.q.map(q=>p===1?q[0][q[1]]:p===2?q[0][0]:p===3?q[1][0]:q[3][0]);
 cur={id:`u-${id}-${p}`,k:p===1?'r':'g',kind:'uoe',title:`Parte ${p}: ${s.title}`,next:p<4&&UOE.some(x=>x.id===id)?`#/uoe/${p+1}/${id}`:'#/uoe/'+p,items:s.q.map((q,i)=>p===1?{show:v=>q[0][v],ok:a=>+a===q[1],right:ans[i],note:q[2],front:sentence(s.text,i+1,ans)}:p===2?{ok:a=>q[0].some(x=>norm(x)===norm(a)),right:q[0].join(' / '),note:q[1],front:sentence(s.text,i+1,ans)}:p===3?{ok:a=>q[1].some(x=>norm(x)===norm(a)),right:q[1].join(' / '),note:q[2],front:sentence(s.text,i+1,ans)+` (${q[0]})`}:
  {max:2,ok:a=>{const n=' '+norm(a)+' ';if(q[3].some(x=>norm(x)===norm(a)))return 2;return q[4]?.some(h=>n.includes(' '+norm(h)+' '))?1:0},right:q[3].join(' / '),note:q[5],front:`${q[0]} (${q[1]}) ${q[2].replace('{}','___')}`})};
 const gap=n=>p===1?`<a class="gap" href="#" data-a="jump" data-v="${n-1}" id="g${n-1}">${n}</a>`:`<span class="gapin"><input name="q${n-1}" id="g${n-1}" aria-label="Hueco ${n}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${n}">${p===3?`<b>${esc(s.q[n-1][0])}</b>`:''}</span>`;
 const body=p===4?s.q.map((q,i)=>`<fieldset class="q" id="q${i}"><p class="ori">${esc(q[0])}</p><p><b class="key">${esc(q[1])}</b></p><p>${esc(q[2]).replace('{}',`<input class="long" name="q${i}" aria-label="Respuesta ${i+1}" autocomplete="off" autocapitalize="off" spellcheck="false">`)}</p>${why(i)}</fieldset>`).join(''):
 `<div class="text"><h2>${esc(s.title)}</h2>${esc(s.text).split('\n').map(x=>`<p>${x.replace(/\{(\d+)\}/g,(_,n)=>gap(+n))}</p>`).join('')}</div><div class="qs">${s.q.map((q,i)=>p===1?`<fieldset class="q" id="q${i}"><legend>${i+1}</legend>${opts(i,q[0])}${why(i)}</fieldset>`:why(i)).join('')}</div>`;
 return head(`Parte ${p}: ${PART[p]}`,HOW[p],'#/uoe/'+p)+`<form id="ex" class="${p===1?'split':p===4?'':'flow'}" style="--k:var(--g)">${body}${tail()}`}
export function vReading(p,id){const s=READING[p]?.find(x=>x.id===id);if(!s)return vPractice();started=Date.now();const P=+p;
 cur={id,k:'r',kind:'reading',title:`Parte ${p}: ${s.title}`,next:'#/practicar',items:P===6?s.a.map((a,i)=>({show:v=>'ABCDEFG'[v],ok:x=>+x===a,right:'ABCDEFG'[a],note:s.n[i],nocard:1})):s.q.map(q=>({show:v=>'ABCD'[v],ok:x=>+x===(P===5?q[2]:q[1]),right:P===5?'ABCD'[q[2]]:'ABCD'[q[1]],note:P===5?q[3]:q[2],nocard:1})),max2:P!==7};
 if(P!==7)cur.items.forEach(x=>{const o=x.ok;x.max=2;x.ok=a=>o(a)?2:0});
 const L='ABCDEFG'.split('');
 const body=P===5?`<div class="text"><h2>${s.title}</h2>${paras(s.text)}</div><div class="qs">${s.q.map((q,i)=>`<fieldset class="q" id="q${i}"><legend>${i+1}. ${esc(q[0])}</legend>${opts(i,q[1])}${why(i)}</fieldset>`).join('')}</div>`:
 P===6?`<div class="text"><h2>${s.title}</h2>${s.text.split('\n').map(x=>`<p>${esc(x).replace(/\{(\d+)\}/g,(_,n)=>`<span class="gapin" id="g${n-1}">${sel(n-1,L)}</span>`)}</p>`).join('')}</div><div class="qs sticky"><ol class="sents" type="A">${s.o.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${s.a.map((_,i)=>why(i)).join('')}</div>`:
 `<div class="text">${s.people.map(x=>`<h3>${x[0]}. ${x[1]}</h3><p>${esc(x[2])}</p>`).join('')}</div><div class="qs"><p><b>Which person…</b></p>${s.q.map((q,i)=>`<fieldset class="q tight" id="q${i}"><legend>${i+1}. ${esc(q[0])}</legend>${opts(i,['A','B','C','D'],0)}${why(i)}</fieldset>`).join('')}</div>`;
 return head(`Parte ${p}: ${s.title}`,esc(s.intro),'#/practicar')+`<form id="ex" class="split" style="--k:var(--r)">${body}${tail()}`}
const aud=f=>`<audio controls preload="none" src="audio/${f}.mp3"></audio>`;
export function vListening(p,t){p=+p||1;t=+t===2?2:1;started=Date.now();const d=LIS[t-1]['p'+p],o1=t>1?8:0,o3=t>1?5:0,B=t>1?'b':'',mk=(items)=>cur={id:'l'+p+B,k:'l',kind:'listening',title:'Listening '+p,next:p<4?`#/escucha/${p+1}/${t}`:'#/practicar',items:items.map(x=>({nocard:1,...x})),script:1};let body;
 const scr=(t,o='')=>`<details class="script" hidden><summary>Transcripción${o}</summary>${t.map(x=>`<p>${esc(x)}</p>`).join('')}</details>`;
 if(p===1){mk(d.map(x=>({ok:a=>+a===x.a,right:x.o[x.a],note:x.n})));body=d.map((x,i)=>`<fieldset class="q card" id="q${i}"><legend>${i+1}. ${esc(x.t)}</legend>${aud('l1-'+(i+1+o1))}<p><b>${esc(x.q)}</b></p>${opts(i,x.o)}${why(i)}${scr(x.s)}</fieldset>`).join('')}
 if(p===2){mk(d.q.map(q=>({ok:a=>q[1].some(x=>norm(x)===norm(a).replace(/^(a|an|the|his|her) /,'').replace(/^(old|local|nearby) /,'')),right:q[1][0],note:'',front:q[0].replace('{}','___'),nocard:1})));body=`<div class="card player">${aud('l2'+B)}</div><div class="card">${d.q.map((q,i)=>`<fieldset class="q tight" id="q${i}"><p>${i+1}. ${esc(q[0]).replace('{}',`<input class="mid" name="q${i}" aria-label="Respuesta ${i+1}" autocomplete="off" autocapitalize="off" spellcheck="false">`)}</p>${why(i)}</fieldset>`).join('')}</div>${scr(d.s)}`}
 if(p===3){mk(d.a.map((a,i)=>({ok:x=>+x===a,right:'ABCDEFGH'[a],note:d.n[i]})));body=`<div class="card"><ol class="sents" type="A">${d.o.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>${d.a.map((_,i)=>`<fieldset class="q card" id="q${i}"><legend>Speaker ${i+1}</legend><div class="row">${aud('l3-'+(i+1+o3))}${sel(i,'ABCDEFGH'.split(''))}</div>${why(i)}${scr(d.s[i])}</fieldset>`).join('')}`}
 if(p===4){mk(d.q.map(q=>({ok:a=>+a===q[2],right:q[1][q[2]],note:q[3]})));body=`<div class="card player">${aud('l4'+B)}</div>${d.q.map((q,i)=>`<fieldset class="q card" id="q${i}"><legend>${i+1}. ${esc(q[0])}</legend>${opts(i,q[1])}${why(i)}</fieldset>`).join('')}${scr(d.s)}`}
 return head(`Listening ${t}, parte ${p}`,(p===2||p>2?esc(d.t):'Vas a oír a personas en ocho situaciones distintas.')+' Lee primero las preguntas y escucha dos veces, como en el examen.','#/practicar')+`<form id="ex" class="listen" style="--k:var(--l)">${body}${tail()}`}
export function submit(f){if(f.id!=='ex'||!cur||mock())return;const fd=new FormData(f);let score=0,max=0;const empty=cur.items.filter((_,i)=>!String(fd.get('q'+i)||'').trim()).length;
 if(empty&&!f.dataset.sure){f.dataset.sure=1;toast(empty===1?'Falta 1 respuesta. Pulsa otra vez para corregir igual.':`Faltan ${empty} respuestas. Pulsa otra vez para corregir igual.`);const i=cur.items.findIndex((_,i)=>!String(fd.get('q'+i)||'').trim());($('#q'+i)||$('#g'+i))?.scrollIntoView({block:'center',behavior:'smooth'});return}
 let cards=0;cur.items.forEach((it,i)=>{const a=String(fd.get('q'+i)??''),m=it.max||1,g=a===''?0:Number(it.ok(a));score+=g;max+=m;const st=g===m?'ok':g?'half':'bad',w=$('#w'+i);
  w.hidden=false;w.className='why '+st;w.innerHTML=`<b>${i+1}. ${st==='ok'?'Correcto':st==='half'?'1 de 2 puntos':'Revisa'}</b> ${st==='ok'&&!it.right.includes('/')?'':`<span lang="en">${esc(it.right)}</span>`} ${it.note?`<span>${esc(it.note)}</span>`:''}`;
  $('#g'+i)?.classList.add(st);const g1=$('#g'+i);if(g1?.classList.contains('gap'))g1.textContent=it.right;
  $$(`[name="q${i}"]`,f).forEach(x=>{x.disabled=true;if(x.type==='radio'&&+it.ok(x.value)===m)x.parentElement.classList.add('ok');else if(x.checked)x.parentElement.classList.add('bad')});
  if(g<m&&!it.nocard){addError(it.front,it.back||it.right.split(' / ')[0],it.note,it.tag||cur.title);cards++}});
 const id=uid();put('attempts',id,{ex:cur.id,k:cur.k||'',score,max,date:iso()});logTime(spent(),cur.kind);$$('.script').forEach(x=>x.hidden=false);$('.fin').remove();
 const p=Math.round(score/max*100);$('#result').innerHTML=`<div class="card res"><strong>${score} de ${max}</strong><div><h2>${cur.kind==='rule'?(p>=80?'Dominado':'Repásalo mañana'):p>=80?'Por encima del aprobado':p>=60?'En zona de aprobado':'Por debajo del aprobado'}</h2><p>${cards?`Guardé ${cards} ${cards===1?'error':'errores'} en tu repaso. Volverán mañana.`:p===100?'Sin errores.':'Lee las explicaciones antes de seguir.'}</p><div class="row">${link('Siguiente',cur.next,'btn main')}${btn('Repetir','reload')}</div></div></div>`;$('#result').scrollIntoView({behavior:'smooth',block:'center'})}

// ---------- Repaso
let sess=null;
export function vCards(){const d=due(),cs=allCards();return head('Repaso','Las tarjetas vuelven justo antes de que las olvides. Tus errores tienen prioridad.')+`<div class="card big2"><div><strong>${d.length}</strong><span>para hoy</span></div>${d.length?link('Empezar repaso','#/repaso/sesion','btn main big'):'<p>Vuelve mañana o elige un mazo.</p>'}</div>
 <div class="two"><section class="card"><h2>Mazos</h2>${Object.entries(DECKS).map(([k,n])=>{const c=cs.filter(x=>x.deck===k),ok=c.filter(x=>(S.cards[x.id]?.box||0)>=4).length;return `<a class="lrow" href="#/repaso/sesion/${k}"><span><b>${n}</b><small>${c.length?`${ok} dominadas de ${c.length}`:'Aún vacío'}</small></span>${bar(c.length?ok/c.length*100:0)}</a>`}).join('')}</section>
 <section class="card"><h2>Anotar un error o una palabra</h2><form id="addcard">${seg('deck',[['err','Error'],['voc','Palabra']],'err')}<label class="f">Lo que dijiste o la frase con un hueco<input name="front" required maxlength="300" placeholder="He depends of his brother"></label><label class="f">Forma correcta<input name="back" required maxlength="200" placeholder="He depends on his brother"></label><label class="f">Regla o significado (opcional)<input name="note" maxlength="300" placeholder="Depend siempre va con on"></label><button class="btn main">Guardar en repaso</button></form></section></div>
 <section class="card"><h2>Mis tarjetas</h2>${all('custom').length?`<div class="mine">${all('custom').sort((a,b)=>b.u-a.u).slice(0,60).map(c=>`<div><span lang="en">${esc(c.front)}</span><b lang="en">${esc(c.back||'Sin corregir')}</b><button class="x" data-a="delcard" data-v="${c.id}" aria-label="Eliminar tarjeta">×</button></div>`).join('')}</div><div class="row">${btn('Exportar a Anki','anki')}</div>`:'<p>Cuando falles una pregunta, aparecerá aquí con su explicación.</p>'}</section>`}
export function vSession(deck){if(!sess||sess.deck!==deck||!sess.q.length)sess={deck,q:due(deck),n:0,open:0,good:0};started=started||Date.now();return cardView()}
function cardView(){const c=sess.q[0];if(!c){const n=sess.n;if(n){logTime(spent(),'cards')}sess=null;return head('Repaso terminado',n?`Repasaste ${n} tarjetas.`:'No hay tarjetas pendientes en este mazo.')+`<div class="row">${link('Volver a hoy','#/','btn main')}${link('Ver mazos','#/repaso')}</div>`}
 return `<div class="cardwrap"><div class="cardtop"><a class="back" href="#/repaso">${icon('back')}Salir</a>${bar(sess.n/(sess.n+sess.q.length)*100)}<span>${sess.q.length}</span></div>
 <article class="flash"><small>${DECKS[c.deck]}</small><p class="front" lang="en">${esc(c.front).replace(/___/g,sess.open&&c.back&&!c.back.includes('…')?`<mark>${esc(c.back)}</mark>`:'<i class="hole"></i>')}</p>${c.es?`<p class="cue">${esc(c.es)}</p>`:''}
 ${sess.open?`<div class="ans">${/___/.test(c.front)&&!c.back.includes('…')?'':c.back?`<p class="back2" lang="en">${esc(c.back)}</p>`:`<form id="fixcard" data-id="${c.id}"><label class="f">Esta nota viene de tu diario. Escribe la forma correcta<input name="back" required autocomplete="off"></label><button class="btn main">Guardar</button></form>`}${c.note?`<p>${esc(c.note)}</p>`:''}${!c.back?'':btn('Escuchar','say',{i:'sound',v:c.front.includes('___')&&!c.back.includes('…')&&!c.back.includes('(')?c.front.replace(/\([^)]*\)/g,'').replace('___',c.back.split(' / ')[0]):c.back})}</div>`:''}</article>
 ${sess.open?`<div class="grades">${btn('No la sabía','grade',{v:0,c:'g0'})}${btn('Bien','grade',{v:1,c:'g1'})}${btn('Fácil','grade',{v:2,c:'g2'})}</div>`:`<div class="grades">${btn('Mostrar respuesta','reveal',{c:'main big'})}</div><p class="hint">Dila en voz alta antes de mirar.</p>`}</div>`}

// ---------- Writing
let tick=0,timer=null;
export function vWrite(id){const t=WRITING.find(x=>x.id===id);if(!t)return vPractice();const w=all('writings').find(x=>x.task===id)||{},g=GENRES[t.type];started=Date.now();
 return head(`${t.type}: ${pickTitle(t).toLowerCase()}`,`Parte ${t.part}. Escribe de 140 a 190 palabras en unos 40 minutos.`,'#/practicar')+`<div class="split write" style="--k:var(--w)"><div><section class="card task" lang="en">${paras(t.task)}</section>
 <section class="card"><div class="row between"><h2>Tu texto</h2>${btn('Iniciar 40 min','timer',{v:40})}</div><textarea id="txt" data-task="${id}" rows="16" spellcheck="false" lang="en" placeholder="Start here…">${esc(w.text||'')}</textarea><div class="wc" id="wc"></div>
 <div class="row">${btn('Copiar para corregir con Claude','fixw',{v:id,c:'main'})}</div></section>
 <section class="card"><h2>Puntúa tu texto</h2><p>Usa la corrección de Claude o de un profesor. De 0 a 5 en cada criterio.</p><form id="wscore" data-task="${id}">${CRITERIA.w.map(([n,q],i)=>`<div class="crit"><div><b>${n}</b><small>${q}</small></div>${seg('c'+i,[0,1,2,3,4,5].map(x=>[x,x]),w.m?.[i])}</div>`).join('')}<button class="btn main">Guardar puntuación</button></form></section>
 <section class="card"><h2>Segunda versión</h2><p>Reescribe el texto entero con la corrección delante, sin copiarla.</p><ul class="checks">${checks().map(x=>`<li><label class="ck"><input type="checkbox"><span>${x}</span></label></li>`).join('')}</ul><textarea id="txt2" data-task="${id}" rows="${w.text2||w.done?14:5}" spellcheck="false" lang="en" aria-label="Segunda versión" placeholder="Second draft…">${esc(w.text2||'')}</textarea></section></div>
 <div class="side"><section class="card"><h2>Plan</h2><ol>${g.plan.map(x=>`<li>${x}</li>`).join('')}</ol><p><b>Registro.</b> ${g.reg}</p></section><section class="card"><h2>Frases útiles</h2><p>Toca una para insertarla.</p><div class="phr" lang="en">${g.lang.map(x=>`<button class="chip" data-a="ins" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div></section>
 <details class="card"><summary>Ver un texto modelo</summary><p class="hint">Léelo después de escribir el tuyo. El tema puede ser otro.</p><div class="model" lang="en">${paras(g.model.replace(/\n\n/g,'\n'))}</div></details></div></div>`}
const checks=()=>{const e=all('custom').filter(c=>c.deck==='err'&&c.back).sort((a,b)=>b.u-a.u).slice(0,4).map(c=>`<span lang="en">${esc(c.back)}</span>${c.note?`. ${esc(c.note)}`:''}`);return[...e.length?['Revisé si repetí alguno de mis últimos errores: '+e.map(x=>`<br>${x}`).join('')]:[],'Contesté todos los puntos de la tarea, incluida mi idea propia.','Cada verbo tiene el tiempo correcto y la <i>s</i> de tercera persona.','Cambié tres palabras simples por otras más precisas.','Cada párrafo tiene una sola idea y conecta con el anterior.']};
export function saveText2(t){const o=all('writings').find(x=>x.task===t.dataset.task);put('writings',o?.id||uid(),{task:t.dataset.task,text2:t.value,date:iso()})}
export function wcount(){const t=$('#txt');if(!t)return;const n=(t.value.trim().match(/\S+/g)||[]).length,ok=n>=140&&n<=190;$('#wc').innerHTML=`${bar(n/190*100,ok?'ok':n>190?'over':'')}<span><b>${n}</b> palabras${n<140?`, faltan ${140-n}`:ok?', extensión correcta':`, sobran ${n-190}`}</span>`}
export function saveText(){const t=$('#txt');if(!t)return;const o=all('writings').find(x=>x.task===t.dataset.task);put('writings',o?.id||uid(),{task:t.dataset.task,text:t.value,date:iso()});wcount()}

// ---------- Speaking
let rec=null,sp={part:1,i:0};
const secs={1:30,2:60,3:180,4:60},LAPS=[120,90,60],lim=()=>sp.lap>=0&&sp.part===4?LAPS[sp.lap]:secs[sp.part];
export function vSpeak(p){p=+p||1;if(sp.part!==p)sp={part:p,i:0};started=Date.now();const D=SPEAKING;let task,n;
 if(p===1){n=D.p1.length;if(sp.i===0&&!sp.moved)sp.i=Math.floor(Date.now()/864e5)%n;task=`<p class="ask">${esc(D.p1[sp.i%n])}</p>`}
 if(p===2){n=D.p2.length;const x=D.p2[sp.i%n];task=`<p>${esc(x.t)}</p><p class="ask">${esc(x.q)}</p><div class="pics">${SCENES[x.a]()}${SCENES[x.b]()}</div><p><b>Pregunta breve para tu compañero:</b> ${esc(x.f)}</p>`}
 if(p===3){n=D.p3.length;const x=D.p3[sp.i%n];task=`<p>${esc(x.t)}</p><div class="mind"><p class="ask">${esc(x.q)}</p>${x.i.map(y=>`<span>${esc(y)}</span>`).join('')}</div><p>Discutan todas las ideas durante dos minutos. Después: <b>${esc(x.d)}</b></p>`}
 if(p===4){const l=D.p4.flat();n=l.length;task=`<p class="ask">${esc(l[sp.i%n])}</p>`}
 sp.n=n;const key=`${p}-${sp.i%n}`,ts=all('talks').filter(t=>t.part===p).sort((a,b)=>b.u-a.u);
 return head(`Speaking, parte ${p}`,{1:'Responde con dos o tres frases y una razón.',2:'Habla un minuto sin parar: compara las fotos y responde la pregunta. No las describas una por una.',3:'Practícala con otra persona o haz las dos voces. Lo que se evalúa es la interacción.',4:'Da tu opinión, justifícala y añade un ejemplo.'}[p],'#/practicar')+`<div class="split" style="--k:var(--s)"><div><section class="card" lang="en">${task}</section>
 <section class="card rec"><div class="clock" id="clock">${mmss(lim())}</div><div class="row">${btn('Grabar','rec',{c:'main big',i:'s',v:key})}${('webkitSpeechRecognition' in window)?btn('Hablar y transcribir','stt',{v:key}):''}${btn('Otra pregunta','nextq')}</div>${p===4?`<div class="laps">${sp.lap>=0?`<p><b>Vuelta ${sp.lap+1} de 3: ${LAPS[sp.lap]} segundos.</b> ${['Di todo lo que se te ocurra, con ejemplos.','Las mismas ideas, con menos pausas.','Solo lo esencial, sin correr.'][sp.lap]}</p>${btn('Dejar las vueltas','lapoff')}`:`<p><b>Tres vueltas.</b> Responde lo mismo en 120, 90 y 60 segundos. Después, una pregunta nueva para comprobar si la soltura se mantiene.</p>${btn('Hacer tres vueltas','lapon')}`}</div>`:''}<div id="recout" aria-live="polite"></div></section></div>
 <div class="side"><section class="card"><h2>Frases que suman</h2>${D.lang[p].map(([h,l])=>`<h3>${h}</h3><ul lang="en">${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`).join('')}</section>
 <section class="card"><h2>Tus grabaciones</h2>${ts.length?ts.slice(0,8).map(t=>`<div class="talk"><b>${fmt(t.date)}</b><small>${t.sec} s${t.avg!=null?`, ${t.avg} de 5`:''}</small><div class="row">${t.audio?btn('Oír','playt',{v:t.id}):''}<button class="x" data-a="delt" data-v="${t.id}" aria-label="Eliminar grabación">×</button></div></div>`).join(''):'<p>Graba hoy y compárate dentro de un mes. Se guardan solo en este dispositivo.</p>'}</section></div></div>`}
const mmss=s=>`${Math.floor(Math.abs(s)/60)}:${String(Math.abs(s)%60).padStart(2,'0')}`;
function clock(from,end){clearInterval(timer);let t=0;const c=$('#clock');timer=setInterval(()=>{t++;if(!c.isConnected){clearInterval(timer);rec?.stop?.();return}c.textContent=t<=from?mmss(from-t):'+'+mmss(t-from);c.classList.toggle('over',t>=from);tick=t;if(t===from)toast('Tiempo cumplido. Termina la idea.');if(t>=from*2)end()},1000);tick=0}
const rate=(id,txt)=>`<form id="tscore" data-id="${id}"><h2>Escúchate y puntúa</h2>${CRITERIA.s.map(([n,q],i)=>`<div class="crit"><div><b>${n}</b><small>${q}</small></div>${seg('c'+i,[0,1,2,3,4,5].map(x=>[x,x]))}</div>`).join('')}<div class="row"><button class="btn main">Guardar puntuación</button>${txt?btn('Copiar para corregir con Claude','fixs'):''}</div></form>`;
async function toggleRec(b){if(rec){rec.stop();return}let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch{toast('Permite el micrófono para poder grabar');return}
 const ch=[],m=new MediaRecorder(st),part=sp.part;rec={stop:()=>m.state!=='inactive'&&m.stop()};m.ondataavailable=e=>ch.push(e.data);
 m.onstop=async()=>{clearInterval(timer);st.getTracks().forEach(t=>t.stop());rec=null;const sec=tick,id=uid(),blob=new Blob(ch,{type:m.mimeType});let ok=true;try{await media.set(id,blob)}catch{ok=false}put('talks',id,{part,sec,date:iso(),audio:ok});logTime(spent(),part===1?'talk':'speaking');if(part===1&&S.settings.week[day()]==='speaking')logTime(0,'speaking');const o=$('#recout');if(o)o.innerHTML=`<audio controls src="${URL.createObjectURL(blob)}"></audio>${sp.lap>=0&&part===4?(sp.lap<2?btn('Siguiente vuelta','lapnext',{c:'main'}):`<p>Terminaste las tres vueltas. Ahora pasa la soltura a otra pregunta.</p>${btn('Pregunta nueva','lapend',{c:'main'})}`):''}${sp.lap>=0&&sp.lap<2&&part===4?'':rate(id)}`;if(b.isConnected){b.lastChild.textContent='Grabar otra vez';b.classList.remove('live')}};
 m.start();b.lastChild.textContent='Detener';b.classList.add('live');clock(lim(),()=>rec?.stop())}
let heard='';
function stt(b){if(rec){rec.stop();return}const R=new webkitSpeechRecognition(),part=sp.part;R.lang='en-US';R.continuous=true;R.interimResults=true;heard='';let fin=0;$('#recout').innerHTML='<p class="hint">Tu navegador convierte la voz en texto con su propio servicio en línea.</p><p class="heard" id="heard" lang="en"></p>';
 rec={stop:()=>{fin=1;R.stop()}};R.onresult=e=>{heard=[...e.results].map(r=>r[0].transcript).join(' ').replace(/\s+/g,' ');const h=$('#heard');if(h)h.textContent=heard};R.onerror=e=>{if(e.error==='not-allowed'){fin=1;toast('Permite el micrófono para transcribir')}};
 R.onend=()=>{clearInterval(timer);rec=null;b.textContent='Hablar y transcribir';if(!heard)return;const id=uid();put('talks',id,{part,sec:tick,date:iso(),text:heard});logTime(spent(),part===1?'talk':'speaking');$('#recout')?.insertAdjacentHTML('beforeend',rate(id,1))};R.start();b.textContent='Detener';clock(lim(),()=>rec?.stop())}

// ---------- Progreso
export function vProgress(){const at=all('attempts'),L=level(),sc=all('scores').sort((a,b)=>a.date<b.date?1:-1),days=Object.values(S.days),wk=addDays(iso(),-6),min=days.filter(d=>d.id>=wk).reduce((t,d)=>t+(d.min||0),0);
 const parts=[...[1,2,3,4].map(p=>['Use of English '+p,at.filter(a=>a.ex.startsWith('u-')&&a.ex.endsWith('-'+p)),'#/uoe/'+p,'g']),...[5,6,7].map(p=>['Reading '+p,at.filter(a=>a.ex.startsWith('r'+p)),`#/lectura/${p}/r${p}a`,'r']),...[1,2,3,4].map(p=>['Listening '+p,at.filter(a=>a.ex==='l'+p||a.ex==='l'+p+'b'),'#/escucha/'+p,'l'])];
 return head('Progreso')+`<section class="hero solo"><div class="herot"><h2>¿Estás listo?</h2><p>${verdict()}</p><p class="fine">El signo ≈ marca una estimación hecha con ejercicios y simulacros de la app, o tu autoevaluación. Solo un simulacro oficial corregido mide bien tu nivel.</p></div>${sky()}</section>
 <div class="two"><section class="card"><h2>Aciertos por parte</h2>${parts.map(([n,a,h,c])=>{const l=a.slice(-3),m=l.reduce((t,x)=>t+x.max,0),p=m?Math.round(l.reduce((t,x)=>t+x.score,0)/m*100):0;return `<a class="prow" href="${h}" style="--k:var(--${c})"><span>${n}</span>${bar(p)}<em>${m?p+' %':'Sin datos'}</em></a>`}).join('')}<p class="fine">Media de tus tres últimos intentos. La marca vertical está en 60 %, cerca del aprobado.</p></section>
 <div><section class="card"><h2>Registrar un simulacro oficial</h2><p>Escribe tus aciertos y la app los convierte a la escala de Cambridge.</p><form id="score"><label class="f">Fecha<input type="date" name="date" value="${iso()}" max="${iso()}" required></label><div class="marks">${Object.entries(SCALE).map(([k,x])=>`<label class="f">${x.n}<span class="of"><input type="number" name="${k}" min="0" max="${x.max}" step="0.5" inputmode="decimal"> de ${x.max}</span></label>`).join('')}</div><button class="btn main">Guardar simulacro</button></form></section>
 <section class="card"><h2>Últimos siete días</h2><p class="huge">${Math.round(min)} <small>minutos de estudio</small></p></section></div></div>
 <section class="card"><h2>Simulacros y puntuaciones</h2>${sc.length?`<div class="tw"><table><thead><tr><th>Fecha</th>${Object.values(SCALE).map(x=>`<th>${x.n}</th>`).join('')}<th></th></tr></thead><tbody>${sc.map(s=>`<tr><td>${fmt(s.date,{day:'numeric',month:'short',year:'numeric'})}<small>${esc(s.kind)}</small></td>${Object.keys(SCALE).map(k=>`<td>${Number.isFinite(s[k])?`<b>${scale(k,s[k])}</b><small>${s[k]} de ${SCALE[k].max}</small>`:''}</td>`).join('')}<td><button class="x" data-a="delscore" data-v="${s.id}" aria-label="Eliminar">×</button></td></tr>`).join('')}</tbody></table></div>`:`<p>Todavía no hay simulacros. Haz una muestra oficial completa y registra aquí el resultado.</p>${link('Abrir muestras oficiales',LINKS[0][3]+'" target="_blank" rel="noopener')}`}</section>`}

// ---------- Acciones
const errs=()=>all('custom').filter(c=>c.deck==='err').sort((a,b)=>b.u-a.u).slice(0,12).map(c=>`- ${c.front} => ${c.back}`).join('\n');
const FORM={1:'"text" con huecos {1} a {8} y "q": 8 elementos [["a","b","c","d"], índice_correcto, "explicación breve en español"]',2:'"text" con huecos {1} a {8} y "q": 8 elementos [["respuesta","alternativa válida"], "explicación breve en español"]',3:'"text" con huecos {1} a {8} y "q": 8 elementos ["PALABRA BASE", ["respuesta"], "explicación breve en español"]',4:'"q": 6 elementos ["frase original", "PALABRA CLAVE", "segunda frase con {} en el hueco", ["respuesta completa","otra válida"], ["primera mitad","segunda mitad"], "explicación breve en español"]'};
export const actions={
 migok(){setting('migrated',0);return 1},reload:()=>1,
 jump(v){$('#q'+v)?.scrollIntoView({behavior:'smooth',block:'center'})},
 reveal(){sess.open=1;$('#main').innerHTML=cardView()},
 grade(v){const c=sess.q.shift();grade(c.id,+v);sess.n++;sess.open=0;if(+v===0)sess.q.splice(Math.min(4,sess.q.length),0,c);$('#main').innerHTML=cardView()},
 say(v){speak(v,S.settings.voice)},
 async delcard(v){if(await ask('¿Eliminar esta tarjeta?')){drop('custom',v);return 1}},
 anki(){download('northstar-anki.txt',all('custom').map(c=>[c.front,c.back+(c.note?'<br>'+c.note:'')].map(x=>x.replace(/[\t\n]/g,' ')).join('\t')).join('\n'),'text/plain')},
 ins(v){const t=$('#txt');t.setRangeText(v.replace('…','')+' ',t.selectionStart,t.selectionEnd,'end');t.focus();saveText()},
 timer(v,b){clearInterval(timer);let s=v*60;timer=setInterval(()=>{if(!b.isConnected)return clearInterval(timer);s--;b.textContent=mmss(s)+(s<0?' de más':'');if(s===0)toast('Se cumplieron los 40 minutos')},1000)},
 fixw(v){const t=WRITING.find(x=>x.id===v),x=$('#txt').value;if(!x.trim()){toast('Escribe tu texto primero');return}logTime(spent(),'writing');copy(`Actúa como examinador estricto de Cambridge B2 First. Corrige mi texto de Writing Part ${t.part} (${t.type}).\n\nTAREA:\n${t.task}\n\nMI TEXTO:\n${x}\n\nResponde en español con:\n1. Puntuación de 0 a 5 en Content, Communicative Achievement, Organisation y Language, con una razón por cada una.\n2. Tabla de errores: lo que escribí, la corrección y la regla.\n3. Tres cambios que más subirían mi nota.\n4. Un párrafo mío reescrito a nivel B2 alto, sin cambiar mis ideas.\nNo suavices la evaluación.`,'Copiado. Pégalo en Claude.')},
 fixs(){copy(`Actúa como examinador estricto de Cambridge B2 First Speaking, parte ${sp.part}. Esta es la transcripción automática de mi respuesta. Ignora la falta de puntuación.\n\nTAREA:\n${$('.split .card').innerText}\n\nTRANSCRIPCIÓN:\n${heard}\n\nEn español: puntúa de 0 a 5 Grammar and Vocabulary y Discourse Management, corrige cada error con su regla, y dame una versión B2 de mi respuesta que yo pueda decir en el mismo tiempo.`,'Copiado. Pégalo en Claude.')},
 nextq(){if(rec)return;sp.i=(sp.i+1)%sp.n;sp.moved=1;return 1},
 lapon(){if(rec)return;sp.lap=0;return 1},lapoff(){if(rec)return;sp.lap=-1;return 1},lapnext(){if(rec)return;sp.lap++;return 1},lapend(){if(rec)return;sp.lap=-1;sp.i=(sp.i+1)%sp.n;sp.moved=1;return 1},
 rec:(v,b)=>{toggleRec(b)},stt:(v,b)=>stt(b),
 async playt(v,b){const f=await media.get(v);if(!f){toast('La grabación está en otro dispositivo');return}b.parentElement.innerHTML=`<audio controls autoplay src="${URL.createObjectURL(f)}"></audio>`},
 async delt(v){if(await ask('¿Eliminar esta grabación?')){media.del(v).catch(()=>{});drop('talks',v);return 1}},
 async delscore(v){if(await ask('¿Eliminar este resultado?')){drop('scores',v);return 1}},
 addw(v){const [w,e]=v.split('|');put('custom','v'+w,{deck:'voc',front:e,back:w,note:'',date:iso()});toast(w+' está en tu repaso')},
 askpack(v){copy(`Crea un ejercicio original de B2 First Reading and Use of English, parte ${v} (${PART[v]}), con la dificultad y las reglas reales del examen. No copies exámenes publicados. Cada hueco debe tener una única respuesta posible, o lista todas las válidas.\n${errs()?`Incluye varios huecos que trabajen mis errores recientes:\n${errs()}\n`:''}\nResponde solo con JSON válido, sin comentarios, con esta forma:\n{"part":${v},"title":"título corto en inglés",${v==='4'?'':'"text":"…",'}"q":[…]}\ndonde ${FORM[v]}.`,'Copiado. Pégalo en Claude.')},
 addpack(){try{const t=$('#packin').value,o=JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1)),p=+o.part,str=x=>typeof x==='string'&&x.length<1500,arr=a=>Array.isArray(a)&&a.length&&a.every(str);
  if(![1,2,3,4].includes(p)||!Array.isArray(o.q)||!o.q.length||o.q.length>12||!str(o.title))throw 0;const good=q=>Array.isArray(q)&&(p===1?arr(q[0])&&q[0].length>1&&Number.isInteger(q[1])&&q[1]>=0&&q[1]<q[0].length&&str(q[2]):p===2?arr(q[0])&&str(q[1]):p===3?str(q[0])&&arr(q[1])&&str(q[2]):str(q[0])&&str(q[1])&&str(q[2])&&q[2].includes('{}')&&arr(q[3])&&arr(q[4])&&str(q[5]));
  if(!o.q.every(good)||p<4&&(typeof o.text!=='string'||o.text.length>6000||!o.q.every((_,i)=>o.text.split(`{${i+1}}`).length===2)))throw 0;const id='p'+uid();put('packs',id,{part:p,title:o.title.slice(0,80),text:o.text||'',q:o.q});toast('Ejercicio añadido');location.hash=`#/uoe/${p}/${id}`}catch{toast('El texto no tiene el formato esperado. Copia la respuesta completa, desde { hasta }.')}},
 async delpack(v){if(await ask('¿Quitar este ejercicio?','Quitar')){drop('packs',v);return 1}}
};
export function forms(f){const d=new FormData(f);
 if(f.id==='fixcard'){const b=d.get('back').trim();put('custom',f.dataset.id,{back:b});sess.q[0].back=b;$('#main').innerHTML=cardView();return}
 if(f.id==='addcard'){const id=uid();put('custom',id,{deck:d.get('deck'),front:d.get('front').trim(),back:d.get('back').trim(),note:d.get('note').trim(),date:iso()});toast('Guardada. Aparecerá en tu próximo repaso.');return 1}
 if(f.id==='wscore'||f.id==='tscore'){const m=[0,1,2,3].map(i=>d.get('c'+i));if(m.some(x=>x===null)){toast('Puntúa los cuatro criterios');return}const n=m.map(Number),sum=n.reduce((a,b)=>a+b,0);
  if(f.id==='wscore'){const o=all('writings').find(x=>x.task===f.dataset.task);if(!o?.text){toast('Escribe tu texto primero');return}put('writings',o.id,{m:n,done:1});put('scores','w'+o.id,{date:iso(),kind:'Autoevaluación',w:sum*2});logTime(spent(),'writing')}
  else{put('talks',f.dataset.id,{m:n,avg:sum/4});put('scores','t'+f.dataset.id,{date:iso(),kind:'Autoevaluación',s:sum*3})}toast('Puntuación guardada');return 1}
 if(f.id==='score'){const o={date:d.get('date'),kind:'Simulacro'};let n=0;for(const k in SCALE){const v=d.get(k);if(v!==''){o[k]=Number(v);n++}}if(!n){toast('Escribe al menos una puntuación');return}put('scores',uid(),o);toast('Simulacro guardado');return 1}}
export const stopAll=()=>{rec?.stop?.();clearInterval(timer);window.speechSynthesis?.cancel()};

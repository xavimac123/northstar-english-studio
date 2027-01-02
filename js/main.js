import {S,load,save,setting,merge,decode,replace,onSave,canSave,iso,media,all} from './store.js';
import {$,$$,esc,icon,btn,link,toast,ask,download,seg,speak,accent} from './ui.js';
import {load as loadVoices} from './bank.js';
import * as A from './adult.js';
import {EDITION} from './config.js';
import {native} from './native.js';
import * as CL from './cloud.js';
import * as L from './learn.js';
import * as DK from './decks.js';
import * as VB from './verbs.js';
import {vMethod} from './method.js';
import * as H from './help.js';
import * as T from './results.js';
import * as D from './dict.js';
import * as LX from './lexicon.js';
import {vArea} from './errors.js';
import * as SY from './say.js';
import * as GM from './gram.js';
import {TIMES} from './times.js';
import * as I18 from './i18n.js';
import * as SN from './sound.js';
import {vFix} from './fix.js';
import * as RD from './reader.js';
import * as LW from './law.js';
import {vExams} from './exams.js';
import {vSyn} from './syn.js';
import * as DI from './dilo.js';
import * as LC from './lect.js';
const K=EDITION.kids?await import('./kids.js'):null;
load();
const NAV={b2:[['','Hoy','today'],['practicar','Practicar','practice'],['aprender','Aprender','learn'],['repaso','Repaso','cards'],['progreso','Progreso','progress'],['diccionario','Diccionario','search']]};if(K)NAV.kids=K.NAV;
const PARENT={uoe:'practicar',lectura:'practicar',escucha:'practicar',escribir:'practicar',hablar:'practicar',gramatica:'aprender',phrasal:'aprender',mazos:'aprender',frases:'aprender',irregulares:'aprender',vocabulario:'aprender',palabras:'aprender',diccionario:'diccionario',sonidos:'aprender',tecnica:'aprender',examen:'aprender',mas:'aprender',mcer:'aprender',simulacro:'aprender',ajustes:'-',metodo:'aprender',cuenta:'ajustes',errores:'progreso',decir:'practicar',afinar:'practicar',leer:'aprender',juridico:'aprender',expresiones:'aprender',examenes:'aprender',sinonimos:'aprender',dilo:'practicar',lecturas:'practicar'};if(K)Object.assign(PARENT,K.PARENT);
const V={'':A.vToday,practicar:A.vPractice,uoe:(p,i)=>i?A.vUoe(p,i):A.vUoeList(p),lectura:A.vReading,escucha:A.vListening,escribir:A.vWrite,hablar:A.vSpeak,progreso:A.vProgress,aprender:L.vLearn,mas:L.vLearn,examen:L.vTech,tecnica:L.vTech,gramatica:L.vGram,mazos:DK.vDecks,phrasal:L.vPhr,frases:VB.vDaily,irregulares:VB.vIrr,vocabulario:L.vVoc,palabras:L.vWords,diccionario:LX.vDict,sonidos:L.vSounds,mcer:L.vCefr,simulacro:L.vMockEnd,ajustes:settings,metodo:vMethod,
 repaso:(x,d)=>x==='sesion'?A.vSession(d):x==='errores'&&vArea(d)||(x==='tarjetas'?A.vMine():A.vCards()),cuenta:CL.vAccount,errores:T.vErrors,decir:SY.vSay,afinar:vFix,leer:RD.vRead,juridico:LW.vLaw,expresiones:LW.vExpr,examenes:vExams,sinonimos:vSyn,dilo:DI.vDilo,lecturas:LC.vLect};if(K)V.k=K.route;
function render(keep){LX.closeDict();A.stopAll();L.stop();DK.stop();SY.stop();RD.stop();DI.stop();native?.quiet?.();const h=location.hash.replace(/^#\/?/,''),[r,...a]=h.split('/').map(decodeURIComponent);
 let sp='b2';if(K){if(r==='k'&&S.settings.space!=='kids')setting('space','kids');else if(r!=='k'&&r!=='ajustes'&&S.settings.space!=='b2')setting('space','b2');sp=S.settings.space}
 document.body.dataset.space=sp;const key=r==='k'&&a[0]?'k/'+a[0]:r,act=sp==='kids'&&r==='ajustes'?'ajustes':PARENT[key]??key;
 $('#nav').innerHTML=NAV[sp].map(([p,t,i])=>`<a href="#/${p}" ${p===act?'aria-current="page"':''}>${icon(i)}<span>${t}</span></a>`).join('');
 $$('#space a').forEach(x=>x.toggleAttribute('aria-current',x.dataset.s===sp));
 $('#main').innerHTML=(canSave?'':'<div class="note bad">Este navegador no permite guardar. Descarga una copia en Ajustes antes de salir.</div>')+(V[r]||A.vToday)(...a);
 if(!keep){scrollTo(0,0);document.title=($('#main h1')?.textContent||'Hoy')+' | Northstar'}A.wcount();native?.screen?.(r);H.onRender();SY.onRender();SN.onRender();D.unmark();if($('#ex'))D.loadDict().catch(()=>{});if(sp==='b2'){L.mockUI();H.count()}}
const DAYS=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
function settings(){const s=S.settings,vs=(window.speechSynthesis?.getVoices()||[]).filter(v=>/^en/i.test(v.lang));return `<header class="ph"><h1>Ajustes y copias</h1></header>${CL.settingsCard()}<div class="two"><section class="card"><h2>Mi examen</h2><label class="f">Fecha del B2 First<input type="date" data-set="exam" value="${s.exam}"></label><p class="fine">¿Aún sin fecha? <a href="https://www.cambridgeenglish.org/exams-and-tests/first/exam-dates/" target="_blank" rel="noopener">Mira las fechas de 2027</a> y confirma con el centro. Una fecha real es lo que convierte el estudio en un plan.</p>
 <label class="f">Minutos por día<select data-set="minutes">${[15,30,45,60].map(n=>`<option ${n==s.minutes?'selected':''}>${n}</option>`).join('')}</select></label><label class="f">Tarjetas nuevas por día<select data-set="newCards">${[4,8,12,16].map(n=>`<option ${n==s.newCards?'selected':''}>${n}</option>`).join('')}</select></label>
 <fieldset class="f"><legend>Acento de palabras y frases</legend>${seg("acc",[["us","Estados Unidos"],["uk","Reino Unido"]],accent())}</fieldset><label class="f">Voz de respaldo<select data-set="voice"><option value="">Automática, según el acento</option>${vs.map(v=>`<option value="${esc(v.voiceURI)}" ${v.voiceURI===s.voice?'selected':''}>${esc(v.name)}</option>`).join('')}</select></label><p class="fine">El respaldo solo habla cuando una palabra o frase no está grabada en la app.</p>${btn('Probar voz','testv',{i:'sound'})}</section>
 <section class="card"><h2>Mi semana</h2>${[1,2,3,4,5,6,0].map(d=>`<label class="f line2">${DAYS[d]}<select data-week="${d}">${Object.entries(A.SK).map(([k,v])=>`<option value="${k}" ${s.week[d]===k?'selected':''}>${v[0]}</option>`).join('')}</select></label>`).join('')}</section></div>
 <div class="two"><section class="card"><h2>Copia de seguridad</h2><p>Tus datos viven en este navegador. Guarda una copia cada semana.</p><div class="row">${btn('Guardar copia','export',{c:'main'})}${btn('Copia con fotos','exportp')}</div>
 <h3>Pasar datos entre el celular y la computadora</h3><p>Guarda la copia en uno y ábrela en el otro. Los registros se combinan solos: en cada uno se conserva el cambio más reciente.</p><label class="btn">Abrir una copia<input type="file" id="imp" accept=".json,application/json" hidden></label><p class="fine">También acepta copias de la versión anterior de Northstar.</p>
 ${window.showSaveFilePicker?`<details><summary>Guardar automáticamente en una carpeta de Drive</summary><p>En la computadora, con Drive para ordenadores, elige un archivo dentro de Mi unidad. Northstar lo actualizará mientras esté abierto.</p><div class="row">${btn('Crear archivo','fnew')}${btn('Usar uno existente','fopen')}${btn('Dejar de usarlo','foff')}</div><p id="fst" class="fine">${esc(fmsg)}</p></details>`:''}</section>
 <section class="card"><h2>Apariencia</h2><h3>Fondo</h3>${seg('theme',[['light','Blanco'],['dark','Oscuro'],['system','Como el equipo']],localStorage.getItem('northstar-theme')||'system')}<h3>Idioma de los menús</h3><div data-noi18n>${seg('ui',[['es','Español'],['en','English']],I18.lang())}</div><p class="fine">Menús, botones, instrucciones y mensajes. Las reglas y las explicaciones de tus errores siguen en español.</p>${K?K.settingsBit():''}${native?'':`<h2>Usar sin conexión</h2><p>Todo funciona sin internet, salvo los audios que aún no hayas abierto.</p><div class="row">${btn('Descargar los audios','offline')}${installEv?btn('Instalar app','install',{c:'main'}):''}</div><p id="ofl" class="fine"></p>`}${native?.adsPrivacy?`<h2>Anuncios</h2>${btn('Preferencias de privacidad','adspriv')}`:''}</section></div>${CL.legal()}`}
const theme=t=>{localStorage.setItem('northstar-theme',t);applyTheme()},applyTheme=()=>{const t=localStorage.getItem('northstar-theme')||'system';document.documentElement.dataset.theme=t==='dark'||t==='system'&&matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';$('meta[name=theme-color]').content=document.documentElement.dataset.theme==='dark'?'#0a0e22':'#151c44'};
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',applyTheme);
let installEv=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEv=e});
const b64=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});
async function send(name,body){if(native?.share)return native.share(name,body);const f=new File([body],name,{type:'application/json'});if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}download(name,body)}
async function imp(f){try{const raw=JSON.parse(await f.text()),n=decode(raw);if(raw.photos)for(const [k,v] of Object.entries(raw.photos))if(/^f\w+$/.test(k)&&/^data:image\/jpeg;base64,/.test(v))await media.set(k,await (await fetch(v)).blob());replace(merge(S,n));toast('Copia combinada con tus datos');render()}catch(e){console.error(e);toast('Ese archivo no es una copia de Northstar')}}
// Archivo vinculado en Drive (solo escritorio)
let fh=null,fmsg='',ft=0;const fsay=t=>{fmsg=t;const e=$('#fst');if(e)e.textContent=t};
async function fsync(ask){if(!fh)return;try{const o={mode:'readwrite'};if(await fh.queryPermission(o)!=='granted'&&(!ask||await fh.requestPermission(o)!=='granted')){fsay('Pulsa «Usar uno existente» para volver a dar permiso.');return}
 const t=await (await fh.getFile()).text();if(t.trim()){const m=merge(S,decode(JSON.parse(t)));if(JSON.stringify(m)!==JSON.stringify(S)){localStorage.setItem('northstar-v3',JSON.stringify(m));replaceQuiet(m)}}
 const w=await fh.createWritable();await w.write(JSON.stringify(S));await w.close();fsay('Guardado en '+fh.name+' a las '+new Date().toLocaleTimeString('es',{hour:'2-digit',minute:'2-digit'}))}catch(e){fsay('No se pudo guardar en el archivo. Tus datos siguen en este navegador.')}}
let quiet=0;const replaceQuiet=m=>{quiet=1;replace(m);quiet=0};
onSave(()=>{if(fh&&!quiet){clearTimeout(ft);ft=setTimeout(fsync,2500)}});
const acts={idioma(){I18.set(I18.lang()==='en'?'es':'en')},tema(){const d=document.documentElement.dataset.theme==='dark'?'light':'dark';theme(d);const r=$(`[name=theme][value=${d}]`);if(r)r.checked=true},adspriv(){native.adsPrivacy()},...A.actions,...K?.actions,...CL.actions,...L.actions,...VB.actions,...DK.actions,...H.actions,...D.actions,...LX.actions,...SY.actions,...GM.actions,...SN.actions,...RD.actions,...LW.actions,...DI.actions,...LC.actions,
 addw(v){A.actions.addw(v);if($('#wl'))L.paintWords()},
 testv(){speak('What I like most about it is the peace and quiet.',S.settings.voice)},
 async export(){await send(`northstar-${iso()}.json`,JSON.stringify(S))},
 async exportp(){const p={};for(const c of all('classes'))for(const k of c.photos||[]){const b=await media.get(k).catch(()=>0);if(b)p[k]=await b64(b)}await send(`northstar-fotos-${iso()}.json`,JSON.stringify({...S,photos:p}))},
 async fnew(){try{fh=await showSaveFilePicker({suggestedName:'northstar.json',types:[{accept:{'application/json':['.json']}}]});await media.set('file',fh);fsync(1)}catch{}},
 async fopen(){try{[fh]=await showOpenFilePicker({types:[{accept:{'application/json':['.json']}}]});await media.set('file',fh);await fsync(1);render(1)}catch{}},
 async foff(){fh=null;await media.del('file');fsay('Sin archivo vinculado.')},
 async install(){installEv?.prompt();installEv=null},
 async offline(){const o=$('#ofl'),l=[...Object.keys(TIMES),'l2','l4','l2b','l4b','sm-1','sm-2','sm-3','sm-4',...Array.from({length:16},(_,i)=>'l1-'+(i+1)),...Array.from({length:10},(_,i)=>'l3-'+(i+1))].map(x=>`audio/${x}.mp3`);let n=0;const X=[...l,'data/words.json','data/dict.json',...await LX.allFiles().catch(()=>['data/d1/index.json'])];for(const u of X){try{const r=await fetch(u);if(!r.ok)throw 0;await r.blob();n++}catch{}o.textContent=`${n} de ${X.length} archivos`}o.textContent=n===X.length?'Listo: ya puedes usar todo sin conexión. Las palabras sueltas se guardan la primera vez que las oyes.':'Faltaron archivos. Revisa la conexión e inténtalo otra vez.'}};
document.addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;e.preventDefault();if(await acts[b.dataset.a]?.(b.dataset.v,b)===1)render(1)});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;if(f.id==='ex')return A.submit(f);if(SN.forms(f)||LX.forms_(f)||SY.forms(f)||GM.form(f))return;if(DK.forms(f))return;if(A.forms(f)===1||K?.forms(f)===1)render(1)});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='txt')A.saveText();if(t.id==='txt2')A.saveText2(t);L.input(t);RD.input(t);LX.input(t);A.searchMine(t);VB.input(t);DK.input(t)});
document.addEventListener('change',e=>{const t=e.target,k=t.dataset.set;if(k)setting(k,/^(minutes|newCards)$/.test(k)?+t.value:t.value);if(t.dataset.week){const w=[...S.settings.week];w[t.dataset.week]=t.value;setting('week',w)}if(t.name==='theme')theme(t.value);if(t.name==='ui')I18.set(t.value);if(t.id==='imp'&&t.files[0]){imp(t.files[0]);t.value=''}RD.change(t)?.then(r=>{if(r){render(1);if(r.bad.length){const o=$('#rds');if(o)o.textContent=r.bad.join('. ')+'.'}}});const z=K?.change(t);L.change(t);DK.change(t);T.change(t);H.change(t);SN.change(t);if(SY.change(t)?.render)render(1);if(z?.op){render(1);$$('details[data-lv]').forEach(d=>d.open=z.op.includes(d.dataset.lv))}});
document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT|BUTTON|A/.test(e.target.tagName)||!location.hash.startsWith('#/repaso/sesion'))return;if(e.code==='Space'){e.preventDefault();$('[data-a=reveal]')?.click()}if('123'.includes(e.key))$(`[data-a=grade][data-v="${e.key-1}"]`)?.click()});
document.addEventListener('play',e=>{$$('audio').forEach(a=>a!==e.target&&a.pause())},true);
addEventListener('hashchange',()=>render());I18.init();SN.init();
window.speechSynthesis?.addEventListener?.('voiceschanged',()=>{if(location.hash==='#/ajustes')render(1)});
if(K&&!location.hash&&S.settings.space==='kids')history.replaceState(0,'','#/k');
applyTheme();H.applyText();render();
// Tras sincronizar se redibuja la pantalla, salvo que haya un ejercicio o un texto a medias.
RD.onCloud(()=>{if(/^#\/leer/.test(location.hash)&&!$('.rst,#ex,textarea'))render(1)});
CL.init({synced:RD.cloud,redraw(force){if(force||!$('#ex,textarea,.rst,.flash,.mockbar,.live,#kid')&&!/INPUT|SELECT/.test(document.activeElement?.tagName||''))render(1)}});
native?.start?.({ads:EDITION.ads,back(){const h=location.hash;if(!h||h==='#/')return false;history.back();return true}});
media.get('file').then(h=>{if(h){fh=h;fsay('Vinculado a '+h.name);fsync()}}).catch(()=>{});
navigator.storage?.persist?.();
// El diccionario se guarda solo, sin prisa, para tenerlo sin conexión.
if(!navigator.connection?.saveData)setTimeout(LX.prefetch,9000);
if(!native&&'serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
 // Una versión nueva se aplica sola: en cuanto cambies de pantalla, sin cortar un ejercicio a medias.
 const sw=navigator.serviceWorker;let had=!!sw.controller,stale=0;sw.addEventListener('controllerchange',()=>{if(had)stale=1;had=true});addEventListener('hashchange',()=>{if(stale){stale=0;location.reload()}});
 sw.register('sw.js',{updateViaCache:'none'}).then(r=>document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})).catch(()=>{})}
setTimeout(loadVoices,1500);

import {FIREBASE,PERSONAL} from './config.js';
import {S,COLL,merge,replace,onSave,blank,media} from './store.js';
import {esc,btn,link,toast,ask,icon} from './ui.js';
import {native} from './native.js';

// Los datos se guardan primero en el dispositivo. La nube es una copia que se combina registro por registro:
// gana el cambio más reciente. Se divide en partes para subir solo lo que cambió.
const PARTS={cards:16,custom:4,decks:4,attempts:2,writings:2,talks:2},MKEY='northstar-sync',LIMIT=900000;
// La primera vez que abre una versión nueva se baja todo otra vez: así nada queda fuera si la anterior no sabía guardarlo.
const isNew=()=>{try{const v=self.NORTHSTAR||'',o=localStorage.getItem('northstar-ver');return o!==v}catch{return false}},seenVer=()=>{try{localStorage.setItem('northstar-ver',self.NORTHSTAR||'')}catch{}};
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h};
const partOf=(c,id)=>PARTS[c]?`${c}-${hash(id)%PARTS[c]}`:c;
const sorted=o=>Object.fromEntries(Object.keys(o).sort().map(k=>[k,o[k]]));
export function split(s){const out={settings:JSON.stringify(sorted(s.settings))},g={};for(const c of COLL)for(const id of Object.keys(s[c]).sort())(g[partOf(c,id)]??={})[id]=s[c][id];for(const k in g)out[k]=JSON.stringify(g[k]);return out}
export function join(parts){const s=blank();s.settings={u:0};for(const [k,j] of Object.entries(parts)){let o;try{o=JSON.parse(j)}catch{continue}if(k==='settings')s.settings=o;else{const c=k.replace(/-\d+$/,'');if(COLL.includes(c))Object.assign(s[c],o)}}return s}
let B=null,user=null,ready=false,state='',busy=null,timer=0,quiet=0,redraw=()=>{},synced=()=>{},last=0;
const meta=()=>{try{return JSON.parse(localStorage.getItem(MKEY))||{}}catch{return{}}},setMeta=m=>{try{m?localStorage.setItem(MKEY,JSON.stringify(m)):localStorage.removeItem(MKEY)}catch{}};
export const enabled=()=>!!B||!!FIREBASE,who=()=>user;
const say=(t,again=1)=>{state=t;const e=document.querySelector('#cst');if(e)e.textContent=t;else if(again)paintBadge()};
const paintBadge=()=>{const a=document.querySelector('.top .cog:not(.lens)');if(a)a.classList.toggle('in',!!user)};
const hasData=()=>COLL.some(c=>Object.keys(S[c]).length);
const dirty=m=>{const p=split(S);return Object.keys(p).filter(k=>m.h?.[k]!==hash(p[k]))};

// Un ciclo completo: baja lo que otro dispositivo cambió, combina y sube lo que falta.
// Una parte que está en la nube y aquí no existe se baja siempre: una versión anterior de la app pudo marcarla como vista sin saber guardarla (así se perdían los libros). Con all se baja todo.
export async function sync(all){if(!B||!user)return;if(busy)return busy;busy=(async()=>{const uid=user.uid;say('Sincronizando…');try{let changed=false;
  for(let n=0;n<4;n++){const m=meta(),rev=m.uid===uid?m.rev||{}:{},h=m.uid===uid?{...m.h}:{},R=await B.revs(uid),mine=split(S),news=Object.keys(R).filter(k=>R[k]!==rev[k]||!n&&(all||mine[k]===undefined&&COLL.includes(k.replace(/-\d+$/,''))));if(!user||user.uid!==uid)return;
   if(news.length){const got=await B.pull(uid,news),before=JSON.stringify(split(S));quiet=1;replace(merge(S,join(got)));quiet=0;changed||=before!==JSON.stringify(split(S));for(const k of news){rev[k]=R[k];if(got[k]!==undefined)h[k]=hash(got[k])}}
   const p=split(S),up=Object.keys(p).filter(k=>h[k]!==hash(p[k])),big=up.filter(k=>p[k].length>LIMIT),send=up.filter(k=>!big.includes(k));
   if(send.length){const r=await B.push(uid,Object.fromEntries(send.map(k=>[k,p[k]])),rev);if(!r)continue;for(const k of send){rev[k]=r[k];h[k]=hash(p[k])}}
   setMeta({uid,rev,h,at:Date.now()});if(all)seenVer();last=Date.now();say(big.length?'Sincronizado, salvo un mazo demasiado grande. Divídelo en varios.':'Todo sincronizado');if(changed)redraw();setTimeout(synced);return}
  say('No se pudo sincronizar. Se intentará de nuevo.')}catch(e){console.warn('sync',e?.code||e);say(/permission-denied/.test(e?.code||'')?'Esta cuenta no tiene permiso para sincronizar aquí. Entra con la cuenta autorizada.':navigator.onLine===false?'Sin conexión. Se sincronizará cuando vuelva.':'No se pudo sincronizar. Se intentará de nuevo.')}finally{quiet=0;busy=null}})();return busy}
const later=(ms=15000)=>{clearTimeout(timer);timer=setTimeout(()=>{if(user&&dirty(meta()).length)sync()},ms)};

async function enter(u){const m=meta();if(m.uid&&m.uid!==u.uid&&hasData()){if(!await ask('En este dispositivo hay datos de otra cuenta. Para no mezclarlos, se quitarán de aquí y se cargarán los tuyos. Los de la otra cuenta siguen guardados en ella si estaba sincronizada.','Continuar')){await B.signOut();return}
  wipeLocal()}
 const guest=!meta().uid&&hasData();user=u;paintBadge();await sync(isNew());if(guest&&meta().uid)toast('Los datos de este dispositivo se añadieron a tu cuenta');redraw()}
export async function init(opt={}){redraw=opt.redraw||redraw;synced=opt.synced||synced;if(opt.backend)B=opt.backend;else if(FIREBASE)try{B=await (await import('./firebase-backend.js')).default(FIREBASE,native)}catch(e){console.warn('nube',e);return}else return;
 B.onUser(async u=>{if(u&&u.uid!==user?.uid)await enter(u);else if(!u&&user){user=null;state='';paintBadge();redraw()}ready=true});
 onSave(()=>{if(!quiet&&user)later()});document.addEventListener('visibilitychange',()=>{if(!user)return;if(document.hidden){if(dirty(meta()).length)sync()}else if(Date.now()-last>6e4)sync()});setInterval(()=>{if(user&&!document.hidden&&Date.now()-last>3e5)sync()},6e4);addEventListener('online',()=>user&&sync())}

const date=t=>new Date(t).toLocaleString('es',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
export function vAccount(){const m=meta();return `<header class="ph"><a class="back" href="#/ajustes">${icon('back')}Volver</a><h1>Tu cuenta</h1><p>${user?esc(user.email||''):'La app funciona sin cuenta. Con una, tu avance te sigue a otro dispositivo.'}</p></header>`+(user?`<section class="card"><h2>Sincronización</h2><p id="cst" role="status">${esc(state||'Sesión iniciada')}</p>${m.at?`<p class="fine">Última vez: ${date(m.at)}</p>`:''}<div class="row">${btn('Sincronizar ahora','csync',{c:'main'})}</div>${what}</section>
 <section class="card"><h2>Cerrar sesión</h2><p>Si el dispositivo es compartido, borra también lo que queda en él, incluidas grabaciones y mazos importados.</p><div class="row">${btn('Cerrar sesión','cout')}${btn('Cerrar y borrar de este dispositivo','coutx')}</div></section>
 <section class="card"><h2>Eliminar la cuenta</h2><p>Borra tu cuenta y todo lo que hay en la nube. No se puede deshacer. Lo que está en este dispositivo se queda, salvo que también lo borres.</p>${btn('Eliminar mi cuenta','cdel')}</section>`:
 `<section class="card"><h2>Entrar con Google</h2><p>Si ya tienes avance en este dispositivo, se añade a tu cuenta. No se publica nada ni se accede a tu correo, tu Drive o tus contactos.</p><div class="row">${btn('Continuar con Google','cin',{c:'main big'})}</div>${what}</section>`)+legal()}
const what='<details><summary>Qué se guarda en tu cuenta</summary><p>Tu correo, tus resultados, tarjetas, textos y ajustes, y el registro de clases de tus hijos. No se suben las grabaciones, ni las fotos: esas siguen solo en cada dispositivo. Los mazos importados se suben solo si lo eliges en cada mazo. Los libros de Leer novelas y sus lecturas con voz natural se guardan en tu cuenta para abrirlos en tus otros equipos. Solo tú puedes verlos.</p></details>';
export const legal=()=>`<p class="fine">${enabled()&&!PERSONAL?`<a href="legal/privacidad.html" target="_blank" rel="noopener">Privacidad</a>. <a href="legal/terminos.html" target="_blank" rel="noopener">Condiciones</a>. `:''}<a href="legal/licencias.html" target="_blank" rel="noopener">Licencias</a>. App independiente: ni Cambridge University Press &amp; Assessment ni ninguna otra institución la patrocina o avala.</p>`;
export const settingsCard=()=>enabled()?`<section class="card"><h2>Tu cuenta</h2><p>${user?`${esc(user.email||'Sesión iniciada')}. ${esc(state)}`:'Guarda tu avance y continúa en otro dispositivo.'}</p>${link(user?'Ver mi cuenta':'Entrar con Google','#/cuenta','btn '+(user?'':'main'))}</section>`:'';
export const invite=()=>enabled()&&ready&&!user&&!localStorage.getItem('northstar-sin-cuenta')?`<div class="note"><span>Entra con Google para no perder tu avance si cambias de teléfono.</span><span class="row">${link('Entrar','#/cuenta','btn main')}${btn('Ahora no','cno')}</span></div>`:'';
// Mazos importados: se guardan y se bajan a pedido, porque con audio pueden pesar mucho.
export const deckUp=(id,blob,c,step)=>B.deckPut(user.uid,id,blob,c,step),deckDown=(id,step)=>B.deckGet(user.uid,id,step),deckOff=id=>B&&user?B.deckDel(user.uid,id):null;
const wipeLocal=()=>{quiet=1;replace(blank());quiet=0;setMeta(null);media.clear().catch(()=>{})};
async function out(clear){if(dirty(meta()).length)await sync();if(clear&&dirty(meta()).length&&!await ask('Hay cambios que no llegaron a la nube. Si sigues, se pierden.','Borrar de todos modos'))return;await B.signOut();user=null;state='';if(clear)wipeLocal();paintBadge();redraw(1);toast('Sesión cerrada')}
const fail=e=>{const c=e?.code||'';if(/popup-closed|cancel/i.test(c+(e?.message||'')))return;console.warn(e);toast(/popup-blocked/.test(c)?'El navegador bloqueó la ventana de Google. Permítela e inténtalo otra vez.':navigator.onLine===false?'Necesitas conexión para esto':'No se pudo completar. Inténtalo otra vez.')};
export const actions={async cin(){if(!B)return toast('Todavía no está disponible');try{await B.signIn()}catch(e){fail(e)}},csync(){return sync(true)},cout(){return out(false)},coutx(){return out(true)},cno(){localStorage.setItem('northstar-sin-cuenta','1');return 1},
 async cdel(){if(!await ask('¿Eliminar tu cuenta y todos los datos de la nube? No se puede deshacer.','Eliminar'))return;clearTimeout(timer);try{const u=user;await B.reauth();if(busy)await busy;user=null;await B.remove(u.uid);setMeta(null);state='';paintBadge();redraw(1);toast('Cuenta eliminada')}catch(e){B.current&&(user=B.current());fail(e)}}};

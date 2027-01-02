// Actualizaciones: busca versiones nuevas, avisa, sincroniza y recarga.
// sw.js descarga la versión nueva completa antes de activarla; aquí solo se decide cuándo recargar.
import {native} from './native.js';
import {$,$$,esc,btn,ask,toast} from './ui.js';
import * as CL from './cloud.js';
export const VER=self.NORTHSTAR||'';
const can=!native&&'serviceWorker' in navigator&&/^https?:$/.test(location.protocol);
let reg=null,ready=0,busy=0,last=0,msg='';
const say=t=>{msg=t;const o=$('#upst');if(o)o.textContent=t};
export const card=()=>can?`<section class="card"><h2>Versión de la app</h2><p>${ready?'Hay una versión nueva lista.':`Tienes la versión ${esc(VER)}.`}</p><p class="fine">Las versiones nuevas llegan solas. Tu avance se conserva y se sincroniza.</p><div class="row">${ready?btn('Actualizar ahora','upgo',{c:'main'}):btn('Buscar actualizaciones','upcheck')}</div><p id="upst" class="fine" role="status">${esc(msg)}</p></section>`:'';
const show=()=>{const o=$('#upd');if(!o)return;o.hidden=false;o.innerHTML=`<p><b>Hay una versión nueva lista.</b><small>Tu avance se conserva y se sincroniza. Si sigues, se aplicará al cambiar de pantalla.</small></p>${btn('Actualizar','upgo',{c:'main'})}<button type="button" class="x" data-a="uphide" aria-label="Ocultar aviso">×</button>`};
const found=()=>{if(ready)return;ready=1;msg='';show();const b=$('[data-a=upcheck]');if(b){b.dataset.a='upgo';b.textContent='Actualizar ahora';b.classList.add('main');say('Hay una versión nueva lista.')}};
// Sube lo pendiente, con un límite de espera. Si no hay conexión, los datos siguen en el equipo y se suben después.
async function apply(){if(busy)return;busy=1;const o=$('#upd p');if(o)o.textContent='Sincronizando y actualizando…';say('Sincronizando y actualizando…');await Promise.race([Promise.resolve(CL.sync()).catch(()=>{}),new Promise(r=>setTimeout(r,8000))]);location.reload()}
// Al pedir una comprobación, espera a que termine la descarga si hay versión nueva.
async function check(){if(!reg||!navigator.onLine)return null;last=Date.now();try{const r=await reg.update()||reg,w=r.installing||r.waiting;if(ready)return true;if(!w)return false;say('Descargando la versión nueva…');return await new Promise(ok=>{const f=()=>{if(w.state==='activated')ok(true);else if(w.state==='redundant')ok(null)};w.addEventListener('statechange',f);f()})}catch{return null}}
const quiet=ms=>{if(!document.hidden&&!ready&&Date.now()-last>ms)check()};
export function init(){try{const o=localStorage.getItem('northstar-app');if(o&&VER&&o!==VER)toast('Actualizada a la versión '+VER);localStorage.setItem('northstar-app',VER)}catch{}
 if(!can)return;const sw=navigator.serviceWorker;let had=!!sw.controller;sw.addEventListener('controllerchange',()=>{if(had)found();had=true});
 addEventListener('hashchange',()=>{if(ready&&!busy)location.reload()});
 sw.register('sw.js',{updateViaCache:'none'}).then(r=>{reg=r;last=Date.now();document.addEventListener('visibilitychange',()=>quiet(3e4));addEventListener('online',()=>quiet(0));setInterval(()=>quiet(9e5),6e4)}).catch(()=>{})}
export const actions={async upgo(){const f=$('#ex');if(f&&$('.fin')&&($$('input:checked',f).length||$$('input:not([type=radio]),select,textarea',f).some(e=>e.value))&&!await ask('Perderás las respuestas de este ejercicio que aún no corregiste. ¿Actualizar ahora?','Actualizar'))return;apply()},
 uphide(){$('#upd').hidden=true},
 async upcheck(v,b){b.disabled=true;say('Buscando…');const r=await check();b.disabled=false;if(r)found();else say(r===false?'Ya tienes la versión más reciente.':'No se pudo comprobar. Revisa la conexión.')}};

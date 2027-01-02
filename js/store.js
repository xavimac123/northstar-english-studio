import {SCALE} from './content-exam.js';
export const KEY='northstar-v3',OLD='northstar-studio-v2';
export const iso=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
export const addDays=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
export const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
// domingo = 0
const WEEK=['reading','uoe','listening','writing','speaking','test','speaking'];
export const COLL=['cards','custom','attempts','scores','writings','talks','days','packs','students','classes','sentences','cando','decks','books'];
const fresh=()=>({v:3,settings:{exam:'',minutes:30,week:WEEK,voice:'',newCards:8,space:'b2',u:0},...Object.fromEntries(COLL.map(c=>[c,{}]))});
export const blank=()=>fresh();
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
export let S=fresh(),canSave=true;
const listeners=[];export const onSave=f=>listeners.push(f);
export function save(){try{localStorage.setItem(KEY,JSON.stringify(S));canSave=true}catch{canSave=false}listeners.forEach(f=>f())}
export function put(coll,id,data){S[coll][id]={...S[coll][id],...data,id,u:Date.now()};save();return S[coll][id]}
export function drop(coll,id){S[coll][id]={id,del:1,u:Date.now()};save()}
export const all=coll=>Object.values(S[coll]).filter(x=>!x.del);
export function setting(k,v){S.settings={...S.settings,[k]:v,u:Date.now()};save()}

// Combina dos copias: en cada registro gana el cambio más reciente.
export function merge(a,b){const out=fresh();out.settings=(b.settings?.u||0)>(a.settings?.u||0)?{...out.settings,...b.settings}:{...out.settings,...a.settings};
 for(const c of COLL){out[c]={...obj(a[c])};for(const [k,v] of Object.entries(obj(b[c]))){if(['__proto__','constructor','prototype'].includes(k)||!v||typeof v!=='object')continue;const w=out[c][k];
  if(c==='days'&&w)out[c][k]={...w,...v,min:Math.max(w.min||0,v.min||0),done:{...w.done,...v.done}};else if(c==='books'&&w&&!w.del&&!v.del){const [x,y]=(v.u||0)>(w.u||0)?[w,v]:[v,w];out[c][k]={...x,...y,d:{...x.d,...y.d},r:{...x.r,...y.r},...(x.v||y.v?{v:{...x.v,...y.v}}:{}),nube:y.nube||x.nube||0}}else if(!w||(v.u||0)>(w.u||0))out[c][k]=v}}
 return out}
const SKILLMAP={'Reading and Use of English':null,Listening:'l',Writing:'w',Speaking:'s'};
// Lee registros de la versión anterior (copia JSON, archivo de Drive o navegador).
export function fromOld(o){const s=fresh(),t=1;if(!o?.adult||!o?.kids)throw Error('formato');
 const ad=o.adult,notes=[];
 for(const [i,n] of Object.entries(obj(ad.notes))){for(const [k,l] of [['errors','Errores'],['phrases','Frases'],['reflection','Reflexión']])if(n?.[k])String(n[k]).split('\n').filter(x=>x.trim()).forEach((line,j)=>{const id='old'+i+k+j;s.custom[id]={id,deck:k==='errors'?'err':'voc',front:line.trim().slice(0,400),back:'',note:l+' del diario, semana '+(+i+1),raw:1,u:t}})}
 (ad.clips||[]).forEach((c,i)=>{if(c?.phrase)s.custom['oldc'+i]={id:'oldc'+i,deck:'voc',front:String(c.phrase),back:'',note:[c.time,c.note,c.url].filter(Boolean).join(' '),raw:1,u:t}});
 for(const [k,v] of Object.entries(obj(ad.vocabProgress)))if(v==='repasar'){const w=k.slice(2);s.custom['oldv'+w]={id:'oldv'+w,deck:'voc',front:w,back:'',note:'Marcada para repasar',raw:1,u:t}}
 (ad.scores||[]).forEach((x,i)=>{const k=SKILLMAP[x.skill],id='olds'+i;if(k===undefined)return;const pct=x.got/x.total;s.scores[id]={id,date:String(x.date||iso()),kind:'Versión anterior',u:t,...(k?{[k]:Math.round(pct*SCALE[k].max)}:{r:Math.round(pct*42),g:Math.round(pct*28)})}});
 for(const st of o.kids.students||[]){const rs=obj(o.kids.records?.[st.id]),used=Object.values(rs).some(r=>r?.status||r?.notes||r?.taught);if(!used&&/^Alumno \d+$/.test(st.alias))continue;
  s.students[st.id]={id:st.id,name:String(st.alias).slice(0,50),level:st.level==='A2'?'B':'A',u:t};
  for(const [i,r] of Object.entries(rs)){if(!r||r.status==='Ausente'||!(r.status==='Impartida'||r.taught||r.notes))continue;const id='oldk'+st.id+i,ob={};for(const k of ['Listening','Speaking','Reading','Writing'])if(r[k]&&r[k]!=='Sin evaluar')ob[k]=r[k]==='Independiente'?2:0;
   s.classes[id]={id,date:r.date||iso(),lesson:+i+1,min:o.kids.schedule?.duration||45,who:[st.id],did:String(r.taught||''),home:String(r.homework||''),obs:{[st.id]:{...ob,note:String(r.notes||'')}},photos:[],u:t}}}
 return s}
export function decode(raw){if(raw?.format==='northstar-sync-v1')raw=raw.snapshot;if(raw?.v===3){const f=fresh(),out=merge(f,raw);return out}return fromOld(raw)}
export function load(){try{const x=localStorage.getItem(KEY);if(x){S=decode(JSON.parse(x));return}const o=localStorage.getItem(OLD);if(o){S=fromOld(JSON.parse(o));S.settings.migrated=1;save()}}catch(e){console.error(e);if(localStorage.getItem?.(KEY)){try{localStorage.setItem(KEY+'-recuperar',localStorage.getItem(KEY))}catch{}}}}
export function replace(n){S=n;save()}

// Audio y fotos en IndexedDB
let dbp;const idb=()=>dbp??=new Promise((ok,no)=>{const r=indexedDB.open('northstar-media',1);r.onupgradeneeded=()=>r.result.createObjectStore('m');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(mode,f)=>{const d=await idb();return new Promise((ok,no)=>{const t=d.transaction('m',mode),q=f(t.objectStore('m'));t.oncomplete=()=>ok(q.result);t.onerror=()=>no(t.error)})};
export const media={get:k=>tx('readonly',s=>s.get(k)),set:(k,v)=>tx('readwrite',s=>s.put(v,k)),del:k=>tx('readwrite',s=>s.delete(k)),clear:()=>tx('readwrite',s=>s.clear())};

// Repaso espaciado
const GAP=[0,1,3,7,14,30,60,120];
export function grade(id,g){const c=S.cards[id]||{box:0,seen:0,lapses:0},box=g===0?0:Math.min(GAP.length-1,c.box+g);put('cards',id,{box,seen:c.seen+1,lapses:c.lapses+(g===0?1:0),due:addDays(iso(),GAP[box])})}
export const addError=(front,back,note,tag,x={})=>{const id='e'+[...front+back].reduce((h,c)=>(h*33^c.charCodeAt(0))>>>0,5381).toString(36);const o=S.custom[id];put('custom',id,{deck:'err',front,back,note,tag:tag||'',date:iso(),n:(o&&!o.del&&o.n||(o&&!o.del?1:0))+1,...x});if(S.cards[id])put('cards',id,{box:0,due:iso()});return id};
export function logTime(min,done){const d=iso(),x=S.days[d]||{min:0,done:{}};put('days',d,{min:Math.round(((x.min||0)+min)*10)/10,done:{...x.done,...(done?{[done]:1}:{})}})}

export function scale(k,v){const p=SCALE[k].p;if(v<p[0][0])return Math.max(100,Math.round(p[0][1]-(p[0][0]-v)*2));for(let i=1;i<p.length;i++)if(v<=p[i][0]){const [a,b]=p[i-1],[c,d]=p[i];return Math.round(b+(v-a)/(c-a)*(d-b))}return 190}

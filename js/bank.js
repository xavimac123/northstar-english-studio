// Voces de la app para palabras y frases sueltas.
// 1) audio/v1, v2, v3 y v4: grabadas con una voz neuronal, en dos acentos y sin conexión una vez oídas. 2) Personas: Wikimedia Commons, por internet.
// El navegador guarda cada índice: para añadir voces se crea otra carpeta y se suma aquí.
const DIRS=['audio/v1/','audio/v2/','audio/v3/','audio/v4/'];let ids=null,wait=null,cur=null,late=0;
export const norm=t=>t.toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').replace(/^[^a-z0-9]+|[^a-z0-9]+$/g,'');
// El nombre del archivo sale del texto. Debe dar lo mismo que tools/voces.py.
export function fid(t){const n=norm(t);if(n.length<33&&/^[a-z' -]+$/.test(n))return n.replace(/ /g,'_').replace(/'/g,'.');let h=5381;for(let i=0;i<n.length;i++){const c=n.charCodeAt(i);h=((h*33)^(c&255))>>>0;h=((h*33)^(c>>8))>>>0}return'x'+h.toString(16).padStart(8,'0')}
export const load=()=>ids?Promise.resolve(ids):wait??=Promise.all(DIRS.map(d=>fetch(d+'index.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(l=>l.map(f=>[f,d])))).then(l=>ids=new Map(l.flat())).catch(()=>{wait=null;return new Map});
export const has=t=>!!ids?.has(fid(t));
export function hush(){late++;cur?.pause();cur=null}
// Espera a que termine lo que suena. Devuelve false si no suena nada.
export const ended=()=>new Promise(r=>{const a=cur;if(!a||a.paused)return r(false);a.addEventListener('ended',()=>r(true),{once:true});a.addEventListener('pause',()=>r(true),{once:true})});
export async function playUrl(u,rate=1){hush();const a=cur=new Audio(u);a.playbackRate=rate;try{await a.play();return true}catch(e){return e.name==='AbortError'}}
// Devuelve false si la frase no está grabada o no hay conexión: entonces habla el dispositivo.
export async function bank(t,acc,slow){const k=++late;const l=await load();if(k!==late)return true;const f=fid(t);return l.has(f)?playUrl(`${l.get(f)}${acc}/${f}.mp3`,slow?.7:1):false}

// ---------- Personas reales
const API='https://en.wiktionary.org/w/api.php?action=query&format=json&origin=*&generator=images&gimlimit=200&prop=videoinfo&viprop=url%7Cderivatives%7Cextmetadata&viextmetadatafilter=Artist%7CLicenseShortName&titles=';
const LAND={us:'Estados Unidos',uk:'Reino Unido',gb:'Reino Unido',au:'Australia',ca:'Canadá',nz:'Nueva Zelanda',ie:'Irlanda',in:'India',za:'Sudáfrica'},KIND={noun:'sustantivo',verb:'verbo',adj:'adjetivo',adjective:'adjetivo',adverb:'adverbio'},memo=new Map;
const plain=h=>(new DOMParser().parseFromString(h||'','text/html').body.textContent||'').replace(/\s+/g,' ').trim();
const from=u=>typeof u==='string'&&/^https:\/\/upload\.wikimedia\.org\//.test(u)?u:'';
export function parse(p,w){const f=p.title.replace(/^File:/i,'').replace(/_/g,' '),v=p.videoinfo?.[0],m=/^(?:en[- ](us|uk|gb|au|ca|nz|ie|in|za)[- ](.+)|LL-Q1860 \(eng\)-(.+?)-(.+))\.(ogg|oga|wav|mp3|flac|opus)$/i.exec(f);if(!m||!v)return null;
 const L=x=>x.toLowerCase().replace(/[’]/g,"'"),said=L(m[2]||m[4]),x=L(w);let kind='';if(m[4]){if(said!==x)return null}else{const rest=(' '+said.replace(/[-()]/g,' ')+' ').replace(/\s+/g,' '),q=' '+x.replace(/-/g,' ')+' ';if(!rest.includes(q))return null;const o=rest.replace(q,' ').trim().split(' ').filter(Boolean);kind=o.map(y=>KIND[y]).find(Boolean)||'';if(o.some(y=>y.length>3&&!KIND[y]))return null}
 const src=from(v.derivatives?.find(d=>/mp3/.test(d.transcodekey||d.src))?.src)||from(v.url);if(!src)return null;const c=(m[1]||'').toLowerCase();
 return{src,acc:c==='gb'?'uk':c,land:LAND[c]||'Voluntario',kind,by:plain(v.extmetadata?.Artist?.value).slice(0,40)||m[3]||'autor en la ficha',lic:plain(v.extmetadata?.LicenseShortName?.value)||'ver ficha',page:'https://commons.wikimedia.org/wiki/'+encodeURIComponent('File:'+f.replace(/ /g,'_'))}}
export const people=w=>{if(!memo.has(w))memo.set(w,fetch(API+encodeURIComponent(w)).then(r=>r.ok?r.json():Promise.reject()).then(j=>{const o={us:0,uk:1};return Object.values(j.query?.pages||{}).map(p=>parse(p,w)).filter(Boolean).sort((a,b)=>(o[a.acc]??2)-(o[b.acc]??2)).slice(0,6)}).then(l=>(memo.get(w).l=l,l)).catch(()=>{memo.delete(w);return null}));return memo.get(w)};
export const known=w=>memo.get(w)?.l||[];

// Lee paquetes de Anki (.apkg) en el propio dispositivo, sin subirlos a ningún sitio.
// Incluye un lector mínimo de ZIP y de SQLite: solo recorre tablas, no ejecuta consultas.
const u16=(b,o)=>b[o]|b[o+1]<<8,u32=(b,o)=>(b[o]|b[o+1]<<8|b[o+2]<<16|b[o+3]<<24)>>>0,buf=async b=>new Uint8Array(await b.arrayBuffer()),dec=new TextDecoder();
const inflate=async b=>buf(await new Response(b.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob());
const zstd=async b=>(await import('./fzstd.js')).decompress(b),isZ=b=>b[0]===0x28&&b[1]===0xb5&&b[2]===0x2f&&b[3]===0xfd;
export async function zip(file){const tail=await buf(file.slice(Math.max(0,file.size-66000)));let i=tail.length-22;while(i>=0&&u32(tail,i)!==0x06054b50)i--;if(i<0)throw Error('zip');
 const n=u16(tail,i+10),size=u32(tail,i+12),off=u32(tail,i+16);if(off===0xffffffff)throw Error('zip64');const cd=await buf(file.slice(off,off+size)),m=new Map();let p=0;
 for(let k=0;k<n&&u32(cd,p)===0x02014b50;k++){const nl=u16(cd,p+28),xl=u16(cd,p+30),cl=u16(cd,p+32);m.set(dec.decode(cd.subarray(p+46,p+46+nl)),[u32(cd,p+42),u32(cd,p+20),u16(cd,p+10)]);p+=46+nl+xl+cl}return m}
export async function entry(file,[o,s,c]){const h=await buf(file.slice(o,o+30));if(u32(h,0)!==0x04034b50)throw Error('zip');const a=o+30+u16(h,26)+u16(h,28),b=file.slice(a,a+s);return c===8?inflate(b):buf(b)}
export async function media(file,ref){let b=await entry(file,ref);if(isZ(b))b=await zstd(b);return new Blob([b],{type:'audio/mpeg'})}

function sqlite(b){const dv=new DataView(b.buffer,b.byteOffset,b.byteLength);if(dec.decode(b.subarray(0,15))!=='SQLite format 3')throw Error('sqlite');let ps=dv.getUint16(16);if(ps===1)ps=65536;const us=ps-b[20];
 const vi=o=>{let v=0;for(let i=0;i<8;i++){const x=b[o+i];v=v*128+(x&127);if(x<128)return[v,o+i+1]}return[v*256+b[o+8],o+9]};
 const payload=(o,P,leaf)=>{const X=leaf?us-35:Math.floor((us-12)*64/255)-23,M=Math.floor((us-12)*32/255)-23;if(P<=X)return b.subarray(o,o+P);const K=M+(P-M)%(us-4),l=K<=X?K:M,r=new Uint8Array(P);r.set(b.subarray(o,o+l));let n=l,pg=dv.getUint32(o+l);while(pg&&n<P){const q=(pg-1)*ps,k=Math.min(us-4,P-n);r.set(b.subarray(q+4,q+4+k),n);n+=k;pg=dv.getUint32(q)}return r};
 const rec=(d,id)=>{const v2=o=>{let v=0;for(let i=0;i<9;i++){const x=d[o+i];v=v*128+(x&127);if(x<128)return[v,o+i+1]}return[v,o+9]};let [h,o]=v2(0),p=h;const r=[],q=new DataView(d.buffer,d.byteOffset,d.byteLength);
  while(o<h){let t;[t,o]=v2(o);if(t===0)r.push(null);else if(t<=6){const n=[0,1,2,3,4,6,8][t];let v=q.getInt8(p);for(let i=1;i<n;i++)v=v*256+d[p+i];r.push(v);p+=n}else if(t===7){r.push(q.getFloat64(p));p+=8}else if(t===8)r.push(0);else if(t===9)r.push(1);else{const n=(t-(t%2?13:12))/2,x=d.subarray(p,p+n);r.push(t%2?dec.decode(x):x);p+=n}}
  if(id!==undefined&&r[0]===null)r[0]=id;return r};
 function*walk(pg){const base=(pg-1)*ps,h=base+(pg===1?100:0),t=b[h],n=dv.getUint16(h+3),c=h+(t===2||t===5?12:8);
  for(let i=0;i<n;i++){let o=base+dv.getUint16(c+i*2);if(t===5)yield*walk(dv.getUint32(o));else if(t===13){let P,id;[P,o]=vi(o);[id,o]=vi(o);yield rec(payload(o,P,1),id)}else if(t===2||t===10){if(t===2){yield*walk(dv.getUint32(o));o+=4}let P;[P,o]=vi(o);yield rec(payload(o,P,0))}else throw Error('sqlite')}
  if(t===2||t===5)yield*walk(dv.getUint32(h+8))}
 const T={};for(const r of walk(1))if(r[0]==='table')T[r[1]]=r[3];
 return{has:t=>t in T,rows:t=>walk(T[t])}}
// Índice de medios de los paquetes nuevos (protobuf: lista de entradas con nombre).
function protoNames(b){const r=[];let p=0;const v=()=>{let x=0,s=1;for(;;){const c=b[p++];x+=(c&127)*s;s*=128;if(c<128)return x}};while(p<b.length){v();const e=v()+p;let n='';while(p<e){const k=v();if((k&7)===2){const l=v();if(k>>3===1)n=dec.decode(b.subarray(p,p+l));p+=l}else v()}r.push(n)}return r}

export async function readApkg(file){const z=await zip(file),k=['collection.anki21b','collection.anki21','collection.anki2'].find(x=>z.has(x));if(!k)throw Error('anki');
 let b=await entry(file,z.get(k));if(k.endsWith('b'))b=await zstd(b);const db=sqlite(b),models={},names=[];
 if(db.has('fields')&&db.has('notetypes')){for(const r of db.rows('notetypes'))models[r[0]]={name:r[1],f:[]};for(const [nt,ord,name] of db.rows('fields'))if(models[nt])models[nt].f[ord]=name;for(const r of db.rows('decks'))names.push(r[1].split('\x1f').pop())}
 else for(const r of db.rows('col')){for(const [i,m] of Object.entries(JSON.parse(r[9])))models[i]={name:m.name,f:m.flds.map(x=>x.name)};for(const d of Object.values(JSON.parse(r[10])))names.push(d.name.split('::').pop())}
 const by={};for(const r of db.rows('notes'))(by[r[2]]??=[]).push(String(r[6]).split('\x1f'));const [mid,notes]=Object.entries(by).sort((x,y)=>y[1].length-x[1].length)[0]||[];if(!notes)throw Error('vacio');
 const md={};if(z.has('media')){let m=await entry(file,z.get('media'));if(isZ(m))m=await zstd(m);const L=m[0]===123?Object.entries(JSON.parse(dec.decode(m))):protoNames(m).map((n,i)=>[i,n]);for(const [i,n] of L)if(z.has(String(i)))md[n]=z.get(String(i))}
 return{name:names.find(n=>!/^(default|predeterminado|por defecto)$/i.test(n))||file.name.replace(/\.apkg$/i,''),fields:models[mid]?.f||notes[0].map((_,i)=>'Campo '+(i+1)),notes,media:md}}

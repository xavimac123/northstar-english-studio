// Voz natural (Kokoro-82M) dentro del navegador. Corre aparte para no frenar la pantalla. No se envía ningún texto a un servicio de voz.
import {Fonemas,deEspeak} from './fonemas.js';
const D=new URL('../data/voz1/',import.meta.url).href,SR=24000,FR=600;
// Velocidad propia de cada voz, para que todas lean a unas 160 palabras por minuto.
const BASE={af_heart:.93,bf_emma:.88,am_michael:1.02,bm_george:.95};
let ort,ses,M,modo='',dic={},est={},esp=null,nom={};
const J=async u=>{const r=await fetch(D+u);if(!r.ok)throw Error('falta '+u);return r.json()};
async function init({man,buf,bin,gpu}){M=man;modo=gpu?'gpu':'cpu';ort=await import(D+(gpu?'ort.webgpu.min.js':'ort.wasm.min.js'));ort.env.logLevel='error';ort.env.wasm.numThreads=1;const Z=D+'ort-wasm-simd-threaded'+(gpu?'.asyncify':'');ort.env.wasm.wasmPaths={mjs:Z+'.js'};ort.env.wasm.wasmBinary=bin;
 ses=await ort.InferenceSession.create(buf,{executionProviders:[gpu?'webgpu':'wasm'],logSeverityLevel:3});
 // Prueba corta. Si la tarjeta gráfica calcula mal, el equipo usa el procesador.
 const t=performance.now(),r=await infer([...M.ref.p].map(c=>M.vocab[c]),'af_heart',1),env=Array.from({length:40},(_,i)=>{const a=Math.floor(i*r.w.length/40),b=Math.floor((i+1)*r.w.length/40);let s=0;for(let k=a;k<b;k++)s+=r.w[k]**2;return Math.sqrt(s/(b-a))}),c=corr(env,M.ref.e);
 if(!(c>.9)||Math.abs(r.w.length-M.ref.n)>FR*8)throw Error('control '+c);return{ms:performance.now()-t}}
const corr=(a,b)=>{const n=a.length,x=a.reduce((s,v)=>s+v,0)/n,y=b.reduce((s,v)=>s+v,0)/n;let p=0,q=0,r=0;for(let i=0;i<n;i++){p+=(a[i]-x)*(b[i]-y);q+=(a[i]-x)**2;r+=(b[i]-y)**2}return p/Math.sqrt(q*r)};
function f16(u){const o=new Float32Array(u.length);for(let i=0;i<u.length;i++){const h=u[i],s=h&0x8000?-1:1,e=h>>10&31,m=h&1023;o[i]=e===0?s*m*2**-24:s*(1+m/1024)*2**(e-15)}return o}
const voz=async v=>est[v]??=f16(new Uint16Array(await (await fetch(D+v+'.bin')).arrayBuffer()));
async function infer(ids,v,sp){const V=await voz(v),n=Math.min(ids.length,509),o=await ses.run({tokens:new ort.Tensor('int64',BigInt64Array.from([0,...ids,0],BigInt),[1,ids.length+2]),style:new ort.Tensor('float32',V.slice(n*256,n*256+256),[1,256]),speed:new ort.Tensor('float32',[sp],[1])});
 const w=Float32Array.from(await o.audio.getData()),d=Array.from(await o.dur.getData());for(const k in o)o[k].dispose?.();return{w,d}}
// Sonidos de cada frase. Lo que no está en el diccionario (nombres inventados) se consulta una vez a espeak.
async function sonidos(T,acc){const d=dic[acc]??=await J(`fon-${acc}.json`),N=nom[acc]??={},miss=new Set(),F=new Fonemas(d,acc,w=>{if(Object.hasOwn(N,w))return N[w];miss.add(w);return''});let o=T.map(t=>F.run(t));
 if(miss.size){try{esp??=(await import(D+'phonemizer.js')).phonemize}catch(e){console.warn('espeak',e);return o}for(const w of miss)try{N[w]=deEspeak((await esp(w,acc==='uk'?'en':'en-us')).join(''),acc==='uk')}catch{N[w]=''}F.memo.clear();o=T.map(t=>F.run(t))}return o}
// T: frases seguidas [{t,fin}]. fin: 'f' sigue otra frase, 'p' acaba el párrafo. Devuelve el sonido, el inicio y fin de cada frase y de cada palabra.
const PAUSA={f:.45,p:.72};
async function habla({T,v}){const acc=v[0]==='b'?'uk':'us',S=await sonidos(T.map(x=>x.t),acc),tk=[];
 S.forEach((L,s)=>{for(const x of L)for(const c of x.p){const id=M.vocab[c];if(id!==undefined)tk.push({id,c,s,x})}if(tk.length&&tk.at(-1).c!==' ')tk.push({id:M.vocab[' '],c:' ',s,x:null})});
 while(tk.length&&tk.at(-1).c===' ')tk.pop();if(!tk.length)return{pcm:new Int16Array(SR/4),F:T.map(()=>[0,.25]),W:[]};
 // El modelo admite 510 sonidos. Una frase larguísima se corta en la coma más cercana.
 const G=[];let R=tk;while(R.length>470){let k=-1;for(let i=440;i>150;i--)if(R[i].c===' '&&/[,;:—…]/.test(R[i-1].c)){k=i;break}if(k<0)for(let i=440;i>150;i--)if(R[i].c===' '){k=i;break}if(k<0)k=440;G.push(R.slice(0,k));R=R.slice(k+1)}G.push(R);
 const out=[],F=T.map(()=>[1e9,0]),W=[];let base=0;
 for(const [gi,g] of G.entries()){const n=g.length,sp=BASE[v]*(1+.32*Math.max(0,Math.min(1,(58-n)/42))),{w,d}=await infer(g.map(x=>x.id),v,sp),at=[d[0]*FR];for(let i=0;i<n;i++)at.push(at[i]+d[i+1]*FR);
  // Recorta el silencio inicial y final.
  const E=en(w),pk=Math.max(...E),th=Math.max(.004,pk*.03);let a=E.findIndex(x=>x>th),b=E.length-1;while(b>0&&E[b]<th)b--;const A=Math.max(0,a*240-720),B=Math.min(w.length,b*240+1900);
  // Pausa entre frases: se completa hasta la duración natural, en el punto más callado.
  const cut=[];for(let i=1;i<n;i++)if(g[i].s!==g[i-1].s&&g[i-1].s!==undefined){let j=i;while(j>0&&(!g[j-1].x?.w))j--;let k=i;while(k<n&&!g[k].x?.w)k++;const q=Math.round(at[j]),z=Math.round(k<n?at[k]:w.length);cut.push({...valle(w,E,th,q,z+900),s:g[i-1].s})}
  let gain=rms(w,E,th);gain=Math.min(2,Math.max(.6,.105/gain));let mx=0;for(let i=A;i<B;i++){const q=Math.abs(w[i]);if(q>mx)mx=q}if(mx*gain>.94)gain=.94/mx;
  const seg=[];let p=A,add=0;const shift=[];for(const c of cut){const want=PAUSA[T[c.s].fin]*(.94+.12*((c.s*7+T[c.s].t.length)%10)/10),ex=Math.max(0,Math.round((want-c.q)*SR));seg.push([p,c.m,ex]);shift.push([c.m,ex]);p=c.m}seg.push([p,B,0]);
  const total=seg.reduce((s,[x,y,z])=>s+y-x+z,0),o=new Float32Array(total);let k=0;for(const [x,y,z] of seg){for(let i=x;i<y;i++){let f=1;if(i-x<96)f=(i-x)/96;if(y-i<96)f=Math.min(f,(y-i)/96);o[k++]=w[i]*gain*f}k+=z}
  const mapT=(s,d)=>{let r=s-A;for(const [m,e] of shift)if(d!==undefined?d>=m:s>=m)r+=e;else if(d!==undefined&&s>m)r-=s-m;return Math.max(0,Math.min(total,r))+base};
  let px=null;for(let i=0;i<n;i++){const x=g[i].x;if(!x)continue;const s0=mapT(at[i])/SR,s1=mapT(at[i+1]-1,at[i])/SR,f=F[g[i].s];if(g[i].c!==' '){f[0]=Math.min(f[0],s0);f[1]=Math.max(f[1],s1)}if(x.w){if(x!==px){W.push([s0,s1,g[i].s,x.a,x.b]);px=x}else if(g[i].c!==' ')W.at(-1)[1]=s1}}
  out.push(o);base+=total;if(gi<G.length-1){out.push(new Float32Array(SR*.16));base+=SR*.16}}
 const fin=Math.round(PAUSA[T.at(-1).fin]*SR*.8);const N=base+fin,pcm=new Int16Array(N);let k=0;for(const o of out)for(let i=0;i<o.length;i++)pcm[k++]=Math.max(-32768,Math.min(32767,o[i]*32767));
 F.forEach((f,i)=>{if(f[0]>1e8){const p=F[i-1]?.[1]||0;f[0]=f[1]=p}});return{pcm,F,W}}
const en=w=>{const o=new Float32Array(Math.ceil(w.length/240));for(let i=0;i<o.length;i++){let s=0;const a=i*240,b=Math.min(w.length,a+240);for(let k=a;k<b;k++)s+=w[k]*w[k];o[i]=Math.sqrt(s/(b-a))}return o};
const rms=(w,E,th)=>{let s=0,n=0;for(const x of E)if(x>th*2){s+=x*x;n++}return Math.sqrt(s/Math.max(1,n))||.1};
// Punto más callado entre q y z, y cuánto silencio hay ya alrededor.
function valle(w,E,th,q,z){const a=Math.max(0,Math.floor(q/240)-2),b=Math.min(E.length-1,Math.ceil(z/240));let m=a;for(let i=a;i<=b;i++)if(E[i]<E[m])m=i;let l=m,r=m;const t=Math.max(th*.8,E[m]*1.5);while(l>0&&E[l-1]<t)l--;while(r<E.length-1&&E[r+1]<t)r++;return{m:Math.min(w.length,((l+r)>>1)*240+120),q:(r-l)*240/SR}}
let cola=Promise.resolve();
self.onmessage=({data:m})=>{cola=cola.then(async()=>{try{const t=performance.now(),r=m.init?await init(m.init):await habla(m.gen);self.postMessage({id:m.id,ok:1,ms:performance.now()-t,...r},r.pcm?[r.pcm.buffer]:[])}catch(e){self.postMessage({id:m.id,err:String(e?.message||e)})}})};

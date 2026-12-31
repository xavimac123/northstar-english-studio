// Compara una grabación con el modelo, sin conexión y sin enviar la voz a ningún sitio.
const SR=16000,HOP=160,WIN=400,NF=512,NB=22;
let ctx=null;const AC=()=>ctx||=new (window.AudioContext||window.webkitAudioContext)();
export const wake=()=>AC().resume?.();
export async function pcm(src){const b=src instanceof Blob?await src.arrayBuffer():src,a=await AC().decodeAudioData(b.slice(0)),n=Math.ceil(a.duration*SR),o=new OfflineAudioContext(1,Math.max(1,n),SR),s=o.createBufferSource();s.buffer=a;s.connect(o.destination);s.start();return (await o.startRendering()).getChannelData(0)}
const HAN=Float32Array.from({length:WIN},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/(WIN-1)));
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]]}}
 for(let l=2;l<=n;l<<=1){const a=-2*Math.PI/l,wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=l){let r=1,m=0;for(let k=0;k<l/2;k++){const p=i+k,q=p+l/2,x=re[q]*r-im[q]*m,y=re[q]*m+im[q]*r;re[q]=re[p]-x;im[q]=im[p]-y;re[p]+=x;im[p]+=y;const t=r*wr-m*wi;m=r*wi+m*wr;r=t}}}}
const mel=f=>1127*Math.log(1+f/700),EDGE=(()=>{const a=mel(120),b=mel(6500);return Array.from({length:NB+2},(_,i)=>700*(Math.exp((a+(b-a)*i/(NB+1))/1127)-1)*NF/SR)})();
// Un cuadro cada 10 ms: energía en dB y espectro en bandas.
function frames(x){const n=Math.max(0,Math.floor((x.length-WIN)/HOP)+1),E=new Float32Array(n),M=[];for(let i=0;i<n;i++){const re=new Float32Array(NF),im=new Float32Array(NF);let e=0;for(let k=0;k<WIN;k++){const v=x[i*HOP+k];e+=v*v;re[k]=v*HAN[k]}E[i]=10*Math.log10(e/WIN+1e-10);fft(re,im);
 const m=new Float32Array(NB);for(let b=0;b<NB;b++){const [l,c,r]=[EDGE[b],EDGE[b+1],EDGE[b+2]];let s=0;for(let k=Math.ceil(l);k<r;k++)s+=(re[k]*re[k]+im[k]*im[k])*(k<c?(k-l)/(c-l):(r-k)/(r-c));m[b]=Math.log(s+1e-7)}M.push(m)}return{E,M,n}}
const pctl=(a,p)=>{const s=[...a].sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.floor(s.length*p))]};
// Altura de la voz por autocorrelación normalizada. Devuelve [segundo, Hz].
export function pitch(x,E,floor){const o=[],W=640,lo=Math.floor(SR/420),hi=Math.floor(SR/68);for(let i=0;i<E.length;i+=1){if(E[i]<floor)continue;const s=Math.round(i*HOP+WIN/2-W/2);if(s<0||s+W+hi>=x.length)continue;let e0=0;for(let k=0;k<W;k++)e0+=x[s+k]**2;const R=new Float32Array(hi+2);let best=0;
 for(let L=lo;L<=hi+1;L++){let c=0,e=0;for(let k=0;k<W;k+=2){c+=x[s+k]*x[s+k+L];e+=x[s+k+L]**2}R[L]=c*2/Math.sqrt(e0*e*2+1e-9)}
 for(let L=lo;L<=hi;L++)best=Math.max(best,R[L]);if(best<.62)continue;
 // El primer máximo casi tan alto como el mejor evita oír una octava más grave.
 for(let L=lo+1;L<=hi;L++)if(R[L]>best*.9&&R[L]>=R[L-1]&&R[L]>=R[L+1]){const d=R[L-1]-2*R[L]+R[L+1];o.push([i/100+.0125,SR/(L+(d?(R[L-1]-R[L+1])/(2*d):0))]);break}}
 const f=o.map((p,i)=>{const w=o.slice(Math.max(0,i-3),i+4).filter(q=>Math.abs(q[0]-p[0])<.05).map(q=>q[1]).sort((a,b)=>a-b);return w.length<3?null:[p[0],w[w.length>>1]]}).filter(Boolean),md=pctl(f.map(p=>p[1]),.5);return f.filter(p=>p[1]>md/2.1&&p[1]<md*2.4)}
// Solo cuenta como habla lo que tiene voz: el ruido inicial del micrófono, una tos o un clic quedan fuera.
function speech(x){const F=frames(x);if(F.n<20)return null;const low=pctl(F.E,.08),P0=pitch(x,F.E,Math.max(-55,low+4));if(P0.length<12)return null;const vo=new Uint8Array(F.n);for(const p of P0)vo[Math.min(F.n-1,Math.round(p[0]*100-1.25))]=1;const top=pctl(P0.map(p=>F.E[Math.min(F.n-1,Math.round(p[0]*100-1.25))]),.9);if(top<-42)return null;
 const thr=Math.max(top-32,Math.min(top-14,low+9)),seg=[];for(let i=0,s=-1;i<=F.n;i++){const on=i<F.n&&F.E[i]>thr;if(on&&s<0)s=i;if(!on&&s>=0){seg.push([s,i-1]);s=-1}}
 const V=([a,b])=>{let n=0,e=-99;for(let i=a;i<=b;i++)if(vo[i]){n++;e=Math.max(e,F.E[i])}return n>=4&&e>top-22};let l=0,r=seg.length-1;while(l<r&&!V(seg[l])&&seg[l+1][0]-seg[l][1]>12)l++;while(l<r&&!V(seg[r])&&seg[r][0]-seg[r-1][1]>18)r--;if(!seg.length)return null;
 // Ruido pegado a la voz: se recorta hasta 0,25 s antes del primer sonido con voz.
 let a=seg[l][0],b=seg[r][1],fv=a,lv=b;while(fv<b&&!vo[fv])fv++;while(lv>a&&!vo[lv])lv--;a=Math.max(a,fv-25);b=Math.min(b,lv+30);return b-a<18?null:{F,a,b,thr,top}}
function norm(S,keep){const mean=new Float32Array(NB);for(const i of keep)for(let k=0;k<NB;k++)mean[k]+=S.F.M[i][k]/keep.length;return keep.map(i=>S.F.M[i].map((y,k)=>Math.max(-6,y-mean[k])))}
function dtw(A,B){const n=A.length,m=B.length,D=new Float32Array((n+1)*(m+1)).fill(1e9),P=new Uint8Array((n+1)*(m+1)),w=m+1;D[0]=0;for(let i=1;i<=n;i++)for(let j=1;j<=m;j++){let c=0;const p=A[i-1],q=B[j-1];for(let k=0;k<NB;k++){const d=p[k]-q[k];c+=d*d}c=Math.sqrt(c);const x=D[(i-1)*w+j-1]+c,y=D[(i-1)*w+j]+c*1.08,z=D[i*w+j-1]+c*1.08;const v=Math.min(x,y,z);D[i*w+j]=v;P[i*w+j]=v===x?0:v===y?1:2}
 const map=Array.from({length:n},()=>[]);let i=n,j=m;while(i&&j){map[i-1].push(j-1);const p=P[i*w+j];if(p===0){i--;j--}else if(p===1)i--;else j--}return map}
const st=(f,b)=>12*Math.log2(f/b);
// user y model: Float32Array a 16 kHz. words: límites de cada palabra en el modelo, en segundos.
export function compare(user,model,words){const U=speech(user);if(!U)return null;const M=speech(model);if(!M)return null;
 // Silencios de 150 ms o más. Se quitan antes de alinear: así no desplazan las palabras.
 const gaps=S=>{const g=[];let s=-1;for(let i=S.a;i<=S.b;i++){if(S.F.E[i]<S.thr){if(s<0)s=i}else if(s>=0){if(i-s>=15)g.push([s,i]);s=-1}}return g},keep=(S,g)=>{const o=[];for(let i=S.a;i<=S.b;i++)if(!g.some(([a,b])=>i>=a&&i<b))o.push(i);return o};
 const gu=gaps(U),gm=gaps(M),ku=keep(U,gu),km=keep(M,gm);if(ku.length<18)return null;const map=dtw(norm(M,km),norm(U,ku)),idx=t=>{let i=km.findIndex(x=>x>=t*100);if(i<0)i=km.length-1;const l=map[i];return(l[0]+l[l.length-1])/2},n=words.length,C=words.map((w,i)=>i?idx((words[i-1][1]+w[0])/2):0),u0=U.a/100,u1=(U.b+3)/100;
 const pm=words.map(()=>0);for(const [a,b] of gm){const c=(a+b)/200;let k=1;for(let i=1;i<n;i++)if(Math.abs(words[i][0]-c)<Math.abs(words[k][0]-c))k=i;pm[k]+=(b-a)/100}
 // Cada pausa va al límite de palabra más cercano; las que caen dentro de una palabra se guardan en la posición 0.
 const pu=words.map(()=>0),at={};for(const [a,b] of gu){const cut=ku.findIndex(x=>x>=b);let k=0,d=22;for(let i=1;i<n;i++){const x=Math.abs(C[i]-cut);if(x<d){d=x;k=i}}pu[k]=k?pu[k]+(b-a)/100:Math.max(pu[0],(b-a)/100);if(k&&(!at[k]||b-a>at[k][1]-at[k][0]))at[k]=[a,b,cut]}
 for(const k in at){const c=at[k][2];C[k]=c;for(let i=1;i<n;i++)if(i<k)C[i]=Math.min(C[i],c-3*(k-i));else if(i>k)C[i]=Math.max(C[i],c+3*(i-k))}
 const T=i=>ku[Math.max(0,Math.min(ku.length-1,Math.round(i)))]/100,W=words.map((_,i)=>[i?at[i]?at[i][1]/100:T(C[i]):u0,i<n-1?at[i+1]?at[i+1][0]/100:T(C[i+1]):u1]);
 const pause=pu.map((x,i)=>Math.max(0,x-pm[i]));
 const pu2=pitch(user,U.F.E,U.thr),pm2=pitch(model,M.F.E,M.thr),bu=pu2.length?pctl(pu2.map(p=>p[1]),.4):0,bm=pm2.length?pctl(pm2.map(p=>p[1]),.4):1,cu=pu2.filter(p=>p[0]>=u0&&p[0]<=u1).map(p=>[p[0],Math.round(st(p[1],bu)*10)/10]),cm=pm2.map(p=>[p[0],st(p[1],bm)]);
 const end=c=>{if(c.length<8)return 0;const z=c[c.length-1][0],t=c.slice(-4).reduce((s,p)=>s+p[1],0)/4,w=c.filter(p=>p[0]>z-.45),lo=Math.min(...w.map(p=>p[1])),hi=Math.max(...w.map(p=>p[1]));return t-lo>2.2&&t-lo>hi-t?1:hi-t>1.8?-1:0};
 const prom=(c,B,S)=>B.map(([a,b])=>{const p=c.filter(q=>q[0]>=a&&q[0]<=b).map(q=>q[1]);let e=-99;for(let i=Math.floor(a*100);i<b*100&&i<S.F.n;i++)e=Math.max(e,S.F.E[i]);return(p.length>2?pctl(p,.9):-4)+(e-S.top)*.35});
 const span=c=>c.length>8?pctl(c.map(p=>p[1]),.95)-pctl(c.map(p=>p[1]),.05):0;
 return{w:W,c:cu,pause,dur:u1-u0,mdur:(M.b-M.a+3)/100,end:end(cu),mend:end(cm),prom:prom(cu,W,U),mprom:prom(cm,words,M),span:span(cu),mspan:span(cm),t0:u0,t1:u1}}
// Pausas de un segundo o más dentro de una respuesta larga y parte del tiempo con voz.
export function flow(x){const n=Math.floor(x.length/HOP)-3,E=new Float32Array(Math.max(0,n));for(let i=0;i<n;i++){let e=0;for(let k=0;k<WIN;k+=2)e+=x[i*HOP+k]**2;E[i]=10*Math.log10(e*2/WIN+1e-10)}if(n<200)return null;const top=pctl(E,.93),low=pctl(E,.05);if(top<-42||top-low<10)return null;const thr=Math.max(top-28,Math.min(top-12,low+8));const on=[];for(let i=0;i<n;i++)if(E[i]>thr)on.push(i);let c=0,mx=0,sil=0;for(let i=1;i<on.length;i++){const g=(on[i]-on[i-1])/100;if(g>=.35)sil+=g;if(g>=1){c++;mx=Math.max(mx,g)}}const T=(on[on.length-1]-on[0])/100;return{n:c,max:mx,talk:Math.max(0,1-sil/T),T}}
export function wav(x){const b=new ArrayBuffer(44+x.length*2),v=new DataView(b),s=(o,t)=>[...t].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));s(0,'RIFF');v.setUint32(4,36+x.length*2,1);s(8,'WAVEfmt ');v.setUint32(16,16,1);v.setUint16(20,1,1);v.setUint16(22,1,1);v.setUint32(24,SR,1);v.setUint32(28,SR*2,1);v.setUint16(32,2,1);v.setUint16(34,16,1);s(36,'data');v.setUint32(40,x.length*2,1);x.forEach((y,i)=>v.setInt16(44+i*2,Math.max(-1,Math.min(1,y))*32767,1));return new Blob([b],{type:'audio/wav'})}

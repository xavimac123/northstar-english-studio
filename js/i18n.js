// Idioma de la interfaz. La app se escribe en español y, si se elige inglés, se traducen los textos ya pintados.
// Lo que no esté en el diccionario se queda en español: nunca se adivina una traducción.
const KEY='northstar-ui',ATTR=['aria-label','placeholder','title'];
const SKIP='script,style,textarea,body [lang=en],[data-noi18n],body[data-space=kids] #main,body[data-space=kids] #nav';
const WD={L:'M',M:'T',X:'W',J:'T',V:'F',D:'S'};
let D=null,P=[],on=false,obs=null;const orig=new Map(),oat=new Map();
export const lang=()=>on?'en':'es';
const one=s=>{let x=D.get(s);if(x!==undefined)return x;if(/[^.]\.$/.test(s)&&(x=D.get(s.slice(0,-1)))!==undefined)return x+'.';for(const [r,f] of P){const m=s.match(r);if(m){const o=f(m,q=>tr(q)??q);if(o)return o}}return null};
export function tr(s){const x=one(s);if(x!==null)return x;const l=s.split(/(?<=[.!?…]) (?=[¿¡«A-ZÁÉÍÓÚÑ\d])/);if(l.length<2)return null;const o=[];for(let i=0;i<l.length;){let k=l.length,y=null;for(;k>i;k--){y=one(l.slice(i,k).join(' '));if(y!==null)break}if(y===null)return null;o.push(y);i=k}return o.join(' ')}
// Una palabra suelta solo se traduce en botones, títulos y rótulos: en otro sitio puede ser el significado de una palabra inglesa.
const LABEL='button,a,h1,h2,h3,h4,label,nav,summary,legend,em,th,dt,.seg,.fine,.stn,.bdg,svg,.sc,.list b,.rows b,.rb,.week,.ftab,.tgh,.tl,.wk,.xset,.plan,.lst span,#ex .bar';
function text(n){const p=n.parentElement;if(!p||p.closest(SKIP))return;const v=n.nodeValue,s=v.replace(/\s+/g,' ').trim();if(s.length===1&&p.parentElement?.matches('.wd')&&WD[s]){orig.set(n,[v,WD[s]]);n.nodeValue=WD[s];return}if(s.length<2||!/[a-záéíóú]/i.test(s))return;if(!/ /.test(s)&&!p.closest(LABEL))return;const t=tr(s);if(t===null||t===s)return;orig.set(n,v);n.nodeValue=v.match(/^\s*/)[0]+t+v.match(/\s*$/)[0];const q=orig.get(n);orig.set(n,[q,n.nodeValue])}
function attrs(e){if(e.closest(SKIP))return;for(const a of ATTR){const v=e.getAttribute(a);if(!v)continue;const t=tr(v.trim());if(t===null||t===v)continue;const o=oat.get(e)||{};o[a]=[v,t];oat.set(e,o);e.setAttribute(a,t)}}
function walk(r){if(r.nodeType===3)return text(r);if(r.nodeType!==1)return;const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),l=[];while(w.nextNode())l.push(w.currentNode);l.forEach(text);if(r.matches('[aria-label],[placeholder],[title]'))attrs(r);r.querySelectorAll('[aria-label],[placeholder],[title]').forEach(attrs)}
const clean=()=>{for(const n of orig.keys())if(!n.isConnected)orig.delete(n);for(const n of oat.keys())if(!n.isConnected)oat.delete(n)};
async function start(){if(!D){const m=await import('./i18n-en.js');D=new Map(m.EN.trim().split('\n').map(l=>{const i=l.indexOf(' | ');return[l.slice(0,i),l.slice(i+3)]}));P=m.PAT}
 on=true;walk(document.body);obs=new MutationObserver(l=>{for(const m of l){if(m.type==='characterData')text(m.target);else if(m.type==='attributes')attrs(m.target);else m.addedNodes.forEach(walk)}if(orig.size>4000)clean()});obs.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR})}
function stop(){on=false;obs?.disconnect();for(const [n,[a,b]] of orig)if(n.nodeValue===b)n.nodeValue=a;for(const [e,o] of oat)for(const a in o)if(e.getAttribute(a)===o[a][1])e.setAttribute(a,o[a][0]);orig.clear();oat.clear()}
const mark=()=>{const b=document.querySelector('.lang');document.documentElement.lang=on?'en':'es';if(b){b.textContent=on?'ES':'EN';b.setAttribute('aria-label',on?'Interfaz en español':'Interface in English')}};
export async function set(l){try{localStorage.setItem(KEY,l)}catch{}if((l==='en')===on)return;if(l==='en')await start();else stop();mark();document.querySelectorAll('[name=ui]').forEach(r=>r.checked=r.value===l)}
export const init=()=>{let l;try{l=localStorage.getItem(KEY)}catch{}return l==='en'?set('en'):0};

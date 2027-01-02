// Inglés antiguo de los textos de dominio público: reconoce thou, hath, walketh, goest… y da su forma de hoy.
import {OLD,CAMBIO} from './content-biblia.js';
import {index} from './lexicon.js';
import {words} from './learn.js';
// Estas cinco llevan casi siempre el sentido antiguo. Las demás (let, suffer, meet…) se usan también como hoy: solo se avisa en el versículo citado en CAMBIO.
const SIEMPRE=['conversation','prevent','quicken','peculiar','meat'],falso=c=>({w:c[0],hoy:'',es:c[1],nota:`Hoy significa «${c[2]}». Aquí, «${c[1]}».`,falso:1}),CH=new Map(CAMBIO.filter(x=>SIEMPRE.includes(x[0])).map(x=>[x[0],x]));let X=null,VB=null;
export const ready=async()=>{X??=await index();VB??=new Set((await words()).filter(w=>/v/.test(w[1])).map(w=>w[0].toLowerCase()))};
const IR={goeth:'go',goest:'go',doeth:'do',doest:'do',lieth:'lie',dieth:'die',seest:'see',seeth:'see',sayest:'say',saidst:'say',knowest:'know',camest:'come',gavest:'give',madest:'make',tookest:'take',heardest:'hear',sawest:'see',broughtest:'bring',wentest:'go',foundest:'find'};
const s3=v=>v==='have'?'has':v==='be'?'is':/(s|x|z|ch|sh|o)$/.test(v)?v+'es':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':v+'s';
// Verbo base de una forma en -eth o -est. Si no está en el diccionario, no se adivina.
function base(w){if(IR[w])return IR[w];const st=w.replace(/(eth|est)$/,'');if(st===w||st.length<2)return'';const c=[st,st+'e',st.replace(/i$/,'y'),st.replace(/(.)\1$/,'$1')];if(/ed$/.test(st))c.push(st.slice(0,-2),st.slice(0,-1));return c.find(v=>v.length>1&&VB?.has(v))||(/eth$/.test(w)?c.find(v=>v.length>2&&X?.at.has(v)):'')||''}
const SUP=/^(great|high|low|strong|old|young|near|small|wise|rich|poor|mean|swift|sweet|choice|short|long|dear|deep|chief|harv|for|int|temp|hon|mod|ear|b|r|l|gu|qu|w|t|n|ch|br|cr|pr|lat|eld|bless)est$|^(teeth|sheweth)$/;
// Devuelve {hoy, es, nota} o null.
export function old(t){const w=t.toLowerCase().replace(/[^a-z]/g,'');if(OLD[w])return{w,hoy:OLD[w][0],es:OLD[w][1],nota:OLD[w][2]||''};const c=CH.get(w);if(c)return falso(c);
 if(/(eth|est)$/.test(w)&&!SUP.test(w)&&(IR[w]||!X?.at.has(w))){const v=base(w);if(v){const e=/eth$/.test(w),ed=/edest$/.test(w)||/^(saidst|camest|gavest|madest|tookest|heardest|sawest|broughtest|wentest|foundest)$/.test(w);return{w,v,hoy:e?s3(v):'you '+v+(ed?' (pasado)':''),es:'',nota:e?'-eth es la -s de he, she o it':'-est acompaña a thou'}}}return null}
// Las formas de un tramo, de la más útil a la menos: primero las que cambian de sentido.
export function oldIn(ps){const m=new Map();for(const p of ps)for(const c of CAMBIO)if(!CH.has(c[0])&&p.includes(c[3]))m.set(c[0],{...falso(c),n:1,raw:c[0],p});for(const p of ps)for(const x of p.matchAll(/[A-Za-z]+/g)){const o=old(x[0]);if(!o)continue;const y=m.get(o.w);if(y)y.n++;else m.set(o.w,{...o,n:1,raw:x[0],p})}return[...m.values()].sort((a,b)=>(b.falso||0)-(a.falso||0)||b.n-a.n)}

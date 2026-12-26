import {UOE as A,READING as R1} from './content-exam.js';
import {UOE2,READING2 as R2} from './content-exam2.js';
import L1 from './listening.js';
import L2 from './listening2.js';
// Reordena las opciones siempre igual para que la letra correcta no siga un patrón.
const mix=(q,o,a,seed)=>{const idx=[0,1,2,3];let s=[...seed].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);for(let i=3;i>0;i--){s=(s*1103515245+12345)&0x7fffffff;const j=(s>>8)%(i+1);[idx[i],idx[j]]=[idx[j],idx[i]]}const c=q[a];q[o]=idx.map(i=>q[o][i]);q[a]=idx.indexOf(c)};
export const UOE=[...A,...UOE2],READING={5:[...R1[5],...R2[5]],6:[...R1[6],...R2[6]],7:[...R1[7],...R2[7]]},LIS=[L1,L2];
for(const s of UOE)s.parts[1].q.forEach((q,i)=>mix(q,0,1,s.id+i));
for(const s of READING[5])s.q.forEach((q,i)=>mix(q,1,2,s.id+i));
export const MOCKS=['a','b','c'].map((r,i)=>({n:i+1,u:['s1','s4','s7'][i],r}));

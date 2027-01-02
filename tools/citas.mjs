// Comprueba que cada cita de js/content-biblia.js sea literal. Uso: node tools/citas.mjs
import * as B from '../js/content-biblia.js';import fs from 'fs';
const D=new URL('../data/b1/',import.meta.url).pathname,T={};for(const n of['romans','proverbs','psalms','pilgrim'])T[n]=JSON.parse(fs.readFileSync(D+n+'.json')).ch;
const ck=(q,r)=>{const[b,cv]=r.split(' ');let t;if(!cv)t=T[b].flatMap(c=>c.p).join(' ');else{const[c,v]=cv.split(':').map(Number);t=T[b][c-1].p[v-1].replace(/^\d+\| /,'')}if(!t.includes(q.replace(/\.$/,'')))console.log('NO',r,'|',q,'|',cv?t:'')};let n=0;
for(const x of B.CAMBIO){ck(x[3],x[4]);n++}for(const x of B.CLAVES)for(const y of x[2]){ck(y[0],y[1]);n++}for(const g of B.TEO)for(const x of g[2]){ck(x[3],x[4]);n++}for(const x of B.EXB){ck(x[2],x[3]);n++}console.log(n,'citas')

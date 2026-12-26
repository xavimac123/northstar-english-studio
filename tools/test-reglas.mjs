// Prueba las cuentas contra los emuladores: solo el correo autorizado puede leer y guardar.
import backend from '../js/firebase-backend.js';import assert from 'node:assert/strict';
const FS=(process.env.FIRESTORE_EMULATOR_HOST||'127.0.0.1:8088').split(':'),AU='http://'+(process.env.FIREBASE_AUTH_EMULATOR_HOST||'127.0.0.1:9099');
process.on('unhandledRejection',e=>{console.error('Error:',e.message);process.exit(1)});
setTimeout(()=>{console.error('Error: la prueba se quedó esperando');process.exit(1)},90000);
let n=0;async function person(sub){let F,db,auth;const B=await backend({apiKey:'demo',projectId:'demo-northstar',appId:'x'+n},{googleToken:async()=>JSON.stringify({sub,email:sub+'@example.com',email_verified:true})},{app:'p'+n++,setup(f,a,d){F=f;db=d;auth=a;f.connectAuthEmulator(a,AU,{disableWarnings:true});f.connectFirestoreEmulator(d,FS[0],+FS[1])}});return{B,F,db,auth}}
const no=async(p,t)=>{await assert.rejects(p,e=>/permission|PERMISSION/.test(e.code+e.message),t);console.log('ok',t)};
const a=await person('ana'),b=await person('beto'),x=await person('nadie');await a.B.signIn();await b.B.signIn();const A=a.B.current().uid,Z=b.B.current().uid;assert.notEqual(A,Z);
assert.deepEqual(await a.B.revs(A),{});const r=await a.B.push(A,{settings:'{"u":1}','cards-3':'{"x":{"id":"x","u":1}}'},{});assert.deepEqual(r,{settings:1,'cards-3':1});assert.equal((await a.B.pull(A,['cards-3']))['cards-3'],'{"x":{"id":"x","u":1}}');console.log('ok subir y bajar');
assert.equal(await a.B.push(A,{settings:'{"u":2}'},{}),null);assert.equal((await a.B.push(A,{settings:'{"u":2}'},{settings:1})).settings,2);console.log('ok conflicto detectado');
await no(b.B.revs(A),'otra cuenta no lee');await no(b.B.pull(A,['cards-3']),'otra cuenta no lee partes');await no(b.B.push(A,{settings:'{}'},{settings:2}),'otra cuenta no escribe');await no(x.B.revs(A),'sin sesión no lee');
const {F,db}=b;await no(b.B.revs(Z),'otra cuenta tampoco lee en su propia carpeta');await no(b.B.push(Z,{settings:'{}'},{}),'otra cuenta tampoco guarda en su propia carpeta');await no(F.getDocs(F.collection(db,'users')),'no se puede listar usuarios');
const f=await person('ana2');await f.B.signIn();await no(f.B.push(f.B.current().uid,{settings:'{}'},{}),'un correo parecido no entra');await no(a.B.push(A,{settings:'x'.repeat(950001)},{settings:2}),'tamaño limitado');
await a.B.remove(A);assert.equal(a.B.current(),null);await a.B.signIn();assert.deepEqual(await a.B.revs(a.B.current().uid),{});console.log('ok eliminar la cuenta borra los datos');console.log('TODO BIEN');process.exit(0);
